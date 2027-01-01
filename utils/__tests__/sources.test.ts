import fetchMock from '@fetch-mock/vitest'
import { setTimeout as sleep } from 'timers/promises'

import { eBirdSightings, goingBirdingSightings } from '../sources'

const URLS = ['https://one.example.com/', 'https://two.example.com/']

const newsPage = (species: string) =>
    `<table><tbody><tr><td>30/11/26</td><td>${species}</td><td>Test Site</td><td>1</td><td>A Lark</td></tr><tr><td>07:00</td><td></td></tr></tbody></table>`

const observation = (comName: string) => ({
    comName,
    speciesCode: comName,
    subId: 'S1',
    locName: 'Test Site',
    obsDt: '2026-11-30 07:00',
    lat: 50.8,
    lng: -1.2
})

describe('goingBirdingSightings', () => {
    beforeEach(() => {
        fetchMock.get(URLS[0] as string, newsPage('Dodo'))
        fetchMock.get(URLS[1] as string, newsPage('Great Auk'))
    })

    it('should combine the sightings from every page', async () => {
        expect(await goingBirdingSightings(URLS)).toMatchObject([
            { species: 'Dodo' },
            { species: 'Great Auk' }
        ])
    })

    it('should pause before each page to avoid rate limiting', async () => {
        const requestsAtPause: number[] = []
        vi.mocked(sleep).mockImplementation(async () => {
            requestsAtPause.push(fetchMock.callHistory.calls().length)
        })

        await goingBirdingSightings(URLS)

        expect(requestsAtPause).toEqual([0, 1])
    })
})

describe('eBirdSightings', () => {
    it('should combine the observations from every URL', async () => {
        fetchMock.get(URLS[0] as string, [observation('Dodo')])
        fetchMock.get(URLS[1] as string, [observation('Great Auk')])

        expect(await eBirdSightings(URLS)).toMatchObject([
            { species: 'Dodo' },
            { species: 'Great Auk' }
        ])
    })

    it('should only keep observations from the given counties', async () => {
        fetchMock.get(URLS[0] as string, [
            { ...observation('Dodo'), subnational2Code: 'GB-ENG-DOR' },
            { ...observation('Great Auk'), subnational2Code: 'GB-ENG-LND' }
        ])

        expect(
            await eBirdSightings([URLS[0] as string], new Set(['GB-ENG-DOR']))
        ).toMatchObject([{ species: 'Dodo' }])
    })

    it('should drop an observation of a species already seen at that site that day', async () => {
        fetchMock.get(URLS[0] as string, [observation('Dodo')])
        fetchMock.get(URLS[1] as string, [
            { ...observation('Dodo'), subId: 'S2', obsDt: '2026-11-30 16:00' },
            { ...observation('Dodo'), locName: 'Other Site' },
            { ...observation('Dodo'), obsDt: '2026-12-01 07:00' }
        ])

        expect(await eBirdSightings(URLS)).toHaveLength(3)
    })
})
