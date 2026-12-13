import fetchMock from '@fetch-mock/vitest'
import { readFileSync } from 'fs'
import { appendFile } from 'fs/promises'

import { mockBirdData, mockBirdNewsHTML } from '../../__mock__/fixtures'
import type { BirdData, EBirdObservationEntry } from '../../types'
import { mockRedisClient } from '../../vitest.setup'
import { ESCAPEE_LIST_FILE } from '../constants'
import {
    eBirdObservationEntryToBirdData,
    fetchHTML,
    fetchJSON,
    filterDataMap,
    parseHTML
} from '../data'

vi.mock('fs', async importOriginal => {
    const actual = await importOriginal<typeof import('fs')>()

    return {
        ...actual,
        mkdirSync: vi.fn(),
        readFileSync: vi.fn(actual.readFileSync)
    }
})

const NEWS_URL = 'https://example.com/hants/birdnews.aspx?date_search=0'
const SITE_URL = 'begin:https://example.com/hants/site.aspx'

// The live site has no whitespace between tags.
const minify = (html: string) => html.replace(/>\s+</g, '><').trim()

const row = ({ site = 'Test Site', notes = '', href = '' } = {}) => {
    const siteCell = href ? `<a href="${href}">${site}</a>` : site

    return `<tr><td>28/11/26</td><td>Smew</td><td>${siteCell}</td><td>1</td><td>A Lark</td></tr><tr><td>07:00</td><td>${notes}</td></tr>`
}

const table = (...rows: string[]) =>
    `<table><tbody>${rows.join('')}</tbody></table>`

const parseRows = (...rows: string[]) => parseHTML([NEWS_URL, table(...rows)])

describe('fetchHTML', () => {
    it('should return the URL and body', async () => {
        fetchMock.get(NEWS_URL, '<p>hi</p>')

        expect(await fetchHTML(NEWS_URL)).toEqual([NEWS_URL, '<p>hi</p>'])
    })

    it('should return an empty body and log on an HTTP error', async () => {
        fetchMock.get(NEWS_URL, 403)

        expect(await fetchHTML(NEWS_URL)).toEqual([NEWS_URL, ''])
        expect(console.error).toHaveBeenCalledWith(
            'Failed to fetch',
            new Error('HTTP 403 for https://example.com/hants/birdnews.aspx')
        )
    })
})

describe('fetchJSON', () => {
    const url = 'https://example.com/obs?key=secret'

    it('should return the parsed body', async () => {
        fetchMock.get(url, [{ a: 1 }])

        expect(await fetchJSON(url)).toEqual([{ a: 1 }])
    })

    it('should return an empty list without leaking the query string', async () => {
        fetchMock.get(url, 500)

        expect(await fetchJSON(url)).toEqual([])
        expect(console.error).toHaveBeenCalledWith(
            'Failed to fetch',
            new Error('HTTP 500 for https://example.com/obs')
        )
    })
})

describe('parseHTML', () => {
    it.each(['', '<p>no table</p>', '<table><tbody></tbody></table>'])(
        'should return nothing for %j',
        async html => {
            expect(await parseHTML([NEWS_URL, html])).toEqual([])
        }
    )

    it.each([
        ['indented', mockBirdNewsHTML],
        ['minified', minify(mockBirdNewsHTML)]
    ])(
        'should parse every complete row of a page that is %s',
        async (_, html) => {
            fetchMock.get(SITE_URL, '<a id="GridRefLink">SU1509</a>')

            const birds = await parseHTML([NEWS_URL, html])

            // The fixture has one row with missing cells and one with no notes row.
            expect(birds).toHaveLength(
                (mockBirdNewsHTML.match(/<td>28\/11\/26/g)?.length ?? 0) - 2
            )
            expect(birds[0]).toMatchObject({
                count: '2',
                date: '28/11/26',
                species: 'Marsh Harrier',
                siteName: 'Blashford Lakes - Ibsley Water',
                observer: 'A Lark',
                time: '15:30',
                topic: 'test-topic'
            })
            expect(birds.map(bird => bird.species)).not.toContain('Hawfinch')
        }
    )

    it('should skip a trailing row with no notes row', async () => {
        const [first] = row().split('</tr>')

        expect(await parseRows(`${first}</tr>`)).toEqual([])
    })

    const oddPage = table(row(), '<tr><td>28/11/26</td></tr>')

    it('should report a row that is not part of a sighting', async () => {
        expect(await parseHTML([NEWS_URL, oddPage])).toHaveLength(1)
        expect(mockRedisClient.set).toHaveBeenCalledWith(
            `layout:${NEWS_URL}`,
            '1',
            { expiration: { type: 'EX', value: 86_400 } }
        )
        expect(console.error).toHaveBeenCalledWith(
            'Unexpected goingbirding table layout',
            new Error(
                `${NEWS_URL} had 3 rows but 1 sightings. Cells per row: 5, 2, 1`
            )
        )
    })

    it('should only report a layout once a day', async () => {
        mockRedisClient.exists.mockResolvedValueOnce(1)

        await parseHTML([NEWS_URL, oddPage])

        expect(console.error).not.toHaveBeenCalled()
    })

    it('should not report a page of complete sightings', async () => {
        await parseRows(row(), row())

        expect(console.error).not.toHaveBeenCalled()
    })

    const cells = (count: number) => '<td>07:00</td>'.repeat(count)

    it.each([
        [0, 2],
        [1, 2],
        [2, 2],
        [3, 2],
        [4, 2],
        [5, 0],
        [5, 1],
        [5, 5]
    ])('should skip a row with %i cells and %i notes cells', async (a, b) => {
        const html = `<tr>${cells(a)}</tr><tr>${cells(b)}</tr>`

        expect(await parseRows(html)).toEqual([])
    })

    it('should trim whitespace from every cell', async () => {
        const pad = (values: string[]) =>
            `<tr>${values.map(value => `<td> ${value} </td>`).join('')}</tr>`

        const birds = await parseRows(
            pad(['28/11/26', 'Smew', 'Test Site', '1', 'A Lark']),
            pad(['07:00', 'Drake.'])
        )

        expect(birds).toMatchObject([
            {
                date: '28/11/26',
                species: 'Smew',
                siteName: 'Test Site',
                count: '1',
                observer: 'A Lark',
                time: '07:00',
                notes: 'Drake.'
            }
        ])
    })

    it.each(['', 'site.aspx'])(
        'should not look up a site without an id (link %j)',
        async href => {
            expect(await parseRows(row({ href }))).toHaveLength(1)
            expect(mockRedisClient.get).not.toHaveBeenCalled()
            expect(fetchMock.callHistory.calls()).toHaveLength(0)
        }
    )

    it('should prefer a grid ref found in the notes', async () => {
        const [bird] = await parseRows(
            row({ notes: 'At SU4904.', href: 'site.aspx?site_id=1' })
        )

        expect(bird?.mapLink).toContain('/maps/place/')
        expect(bird?.lat).toBeCloseTo(50.84, 1)
        expect(fetchMock.callHistory.calls(SITE_URL)).toHaveLength(0)
    })

    it('should leave coordinates unset for an unparseable grid ref', async () => {
        const [bird] = await parseRows(row({ notes: 'Ring ZZ1234.' }))

        expect(bird?.mapLink).toContain('/maps/search/')
        expect(bird?.lat).toBeUndefined()
    })

    it('should use a cached grid ref for the site', async () => {
        mockRedisClient.get.mockImplementationOnce(async () => 'SU4904')

        const [bird] = await parseRows(row({ href: 'site.aspx?site_id=12' }))

        expect(mockRedisClient.get).toHaveBeenCalledWith('site:12')
        expect(bird?.mapLink).toContain('/maps/place/')
        expect(bird?.lat).toBeDefined()
        expect(fetchMock.callHistory.calls(SITE_URL)).toHaveLength(0)
    })

    it('should fetch and cache the grid ref from the site page', async () => {
        fetchMock.get(SITE_URL, '<a id="GridRefLink"> SU4904 </a>')

        const [bird] = await parseRows(row({ href: 'site.aspx?site_id=1' }))

        expect(fetchMock.callHistory.lastCall(SITE_URL)?.url).toBe(
            'https://example.com/hants/site.aspx?site_id=1'
        )
        expect(mockRedisClient.set).toHaveBeenCalledWith('site:1', 'SU4904')
        expect(console.log).toHaveBeenCalledWith(
            'Fetching grid ref for site: "https://example.com/hants/site.aspx?site_id=1"'
        )
        expect(bird?.mapLink).toContain('/maps/place/')
        expect(bird?.lat).toBeDefined()
    })

    it('should fall back to a search link if the site has no grid ref', async () => {
        fetchMock.get(SITE_URL, '<p>nothing</p>')

        const [bird] = await parseRows(row({ href: 'site.aspx?site_id=1' }))

        expect(bird?.mapLink).toContain('/maps/search/')
        expect(mockRedisClient.set).not.toHaveBeenCalled()
        expect(console.error).not.toHaveBeenCalled()
    })

    it('should keep the bird and log if the site page fails', async () => {
        fetchMock.get(SITE_URL, 500)

        const birds = await parseRows(row({ href: 'site.aspx?site_id=1' }))

        expect(birds).toHaveLength(1)
        expect(console.error).toHaveBeenCalledWith(
            'Failed to fetch page for site id "1"',
            expect.any(Error)
        )
    })
})

describe('filterDataMap', () => {
    const [template] = mockBirdData

    const bird = (overrides: Partial<BirdData> = {}): BirdData => ({
        ...(template as BirdData),
        species: 'Smew',
        siteName: 'Test Site',
        notes: '',
        ...overrides
    })

    const lifeList = [
        'Common Name,Scientific Name',
        'Common Chiffchaff,Phylloscopus collybita',
        'Brent Goose,Branta bernicla',
        ''
    ].join('\n')

    const logged = () =>
        String(vi.mocked(appendFile).mock.calls.at(-1)?.[1])
            .trim()
            .split('\n')
            .map(line => JSON.parse(line))

    beforeEach(() => {
        vi.mocked(readFileSync).mockReturnValue(lifeList)
    })

    const cases: [string, Partial<BirdData>, object][] = [
        [
            'garden notes',
            { notes: 'In my garden' },
            { reason: 'private-location', detail: 'Notes: "In my garden"' }
        ],
        [
            'home site',
            { siteName: 'Home, Romsey' },
            { reason: 'private-location', detail: 'Site: "Home, Romsey"' }
        ],
        [
            'partial life list name',
            { species: 'Chiffchaff' },
            {
                reason: 'life-list-match',
                detail: 'Matched "chiffchaff" to "common chiffchaff"'
            }
        ],
        [
            'known name alias',
            { species: 'Dark-bellied Brent Goose' },
            { reason: 'life-list-match' }
        ]
    ]

    it.each(cases)('should filter and log %s', async (_, overrides, entry) => {
        expect(await filterDataMap([bird(overrides)])).toEqual([])
        expect(logged()).toMatchObject([{ decision: 'filtered', ...entry }])
    })

    it.each([
        { species: 'Common Chiffchaff' },
        { species: 'Other', speciesScientific: 'Phylloscopus collybita' }
    ])('should filter an exact match without logging: %j', async overrides => {
        expect(await filterDataMap([bird(overrides)])).toEqual([])
        expect(appendFile).not.toHaveBeenCalled()
    })

    it('should ignore whitespace around names', async () => {
        vi.mocked(readFileSync).mockReturnValue(
            'Common Name,Scientific Name\n" Smew "," Mergellus albellus "\n'
        )

        expect(
            await filterDataMap([
                bird({ species: ' Smew ' }),
                bird({
                    species: 'Other',
                    speciesScientific: ' Mergellus albellus '
                })
            ])
        ).toEqual([])
    })

    it('should filter a bird on the escapee list', async () => {
        vi.mocked(readFileSync).mockImplementation(file =>
            file === ESCAPEE_LIST_FILE
                ? 'Common Name,Scientific Name\nScarlet Ibis,Eudocimus ruber\n'
                : lifeList
        )

        expect(
            await filterDataMap([bird({ species: 'Scarlet Ibis' })])
        ).toEqual([])
    })

    it('should pass and log a new species', async () => {
        const data = bird()

        expect(await filterDataMap([data])).toEqual([data])
        expect(logged()).toMatchObject([{ decision: 'passed' }])
    })

    it('should filter and log an already notified bird', async () => {
        mockRedisClient.exists.mockImplementation(async (key: string) =>
            key.startsWith('log:') ? 0 : 1
        )

        expect(await filterDataMap([bird()])).toEqual([])
        expect(logged()).toMatchObject([
            { decision: 'filtered', reason: 'cached', detail: 'smew' }
        ])
    })

    it('should not log anything already logged', async () => {
        const birds = [
            bird({ species: 'Cached' }),
            bird({ notes: 'garden' }),
            bird({ siteName: 'Home' }),
            bird({ species: 'Chiffchaff' }),
            bird()
        ]
        mockRedisClient.exists.mockImplementation(async (key: string) =>
            key.startsWith('log:') || key.includes('Cached') ? 1 : 0
        )

        expect(await filterDataMap(birds)).toEqual([birds.at(-1)])
        expect(appendFile).not.toHaveBeenCalled()
    })
})

describe('eBirdObservationEntryToBirdData', () => {
    const entry: EBirdObservationEntry = {
        speciesCode: 'smew',
        comName: 'Smew',
        sciName: 'Mergellus albellus',
        locName: 'Test Site',
        obsDt: '2026-11-28 07:05',
        howMany: 3,
        lat: 50.8,
        lng: -1.2,
        subId: 'S1'
    }

    it('should map an eBird observation', async () => {
        expect(await eBirdObservationEntryToBirdData(entry)).toEqual({
            date: '28/11/26',
            time: '07:05',
            species: 'Smew',
            speciesScientific: 'Mergellus albellus',
            siteName: 'Test Site',
            count: '3',
            observer: 'S1',
            notes: '',
            mapLink: 'https://www.google.com/maps/place/50.8,-1.2/@50.8,-1.2',
            lat: 50.8,
            lon: -1.2,
            topic: 'test-topic'
        })
    })

    it('should default the count to 1', async () => {
        const { howMany: _, ...rest } = entry

        expect((await eBirdObservationEntryToBirdData(rest)).count).toBe('1')
    })
})
