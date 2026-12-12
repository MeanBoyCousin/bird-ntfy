import fetchMock from '@fetch-mock/vitest'
import { setTimeout as sleep } from 'timers/promises'

import { redis } from '../../utils/redis'
import { mockRedisClient } from '../../vitest.setup'
import { eBird } from '../ebird'
import { goingBirding } from '../going-birding'

// Only the outside world is faked: the scheduler, the clock, the network and
// Redis. Everything in utils runs for real.
const schedule = vi.hoisted(() => ({ tick: () => Promise.resolve() }))

vi.mock('croner', () => ({
    Cron: class {
        constructor(_: string, tick: () => Promise<void>) {
            schedule.tick = tick
        }
    }
}))
vi.mock('timers/promises', () => ({ setTimeout: vi.fn() }))

const NEWS_URLS = [
    'https://one.example.com/birdnews.aspx',
    'https://two.example.com/birdnews.aspx'
]
const OBS_URL = 'https://ebird.example.com/recent'
const NTFY_URL = 'https://ntfy.sh'

// A species that can't be on the life list.
const newsPage = (species: string) =>
    `<table><tbody><tr><td>30/11/26</td><td>${species}</td><td>Test Site</td><td>1</td><td>A Lark</td></tr><tr><td>07:00</td><td></td></tr></tbody></table>`

const notifications = () =>
    fetchMock.callHistory
        .calls(NTFY_URL)
        .map(call => JSON.parse(String(call.options.body)).title)

const store = new Map<string, string>()
const client = redis.client as unknown as { isOpen: boolean }

beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-30T12:30:00Z'))
    vi.spyOn(console, 'log').mockImplementation(() => undefined)
    vi.spyOn(process, 'on').mockImplementation(() => process)

    store.clear()
    store.set('time:SUNRISE', '2026-11-30T07:00:00Z')
    store.set('time:SUNSET', '2026-11-30T17:00:00Z')
    mockRedisClient.get.mockImplementation(
        async (key: string) => store.get(key) ?? null
    )
    mockRedisClient.exists.mockImplementation(async (key: string) =>
        Number(store.has(key))
    )
    mockRedisClient.set.mockImplementation(async (key: string, value: string) =>
        store.set(key, value)
    )
    client.isOpen = true

    fetchMock.post(NTFY_URL, 200)
})

describe('goingBirding', () => {
    beforeEach(async () => {
        fetchMock.get(NEWS_URLS[0] as string, newsPage('Dodo'))
        fetchMock.get(NEWS_URLS[1] as string, newsPage('Great Auk'))

        await goingBirding('* * * * *', NEWS_URLS)
    })

    it('should notify each sighting once across polls', async () => {
        await schedule.tick()
        await schedule.tick()

        expect(notifications()).toEqual(['Dodo spotted!', 'Great Auk spotted!'])
    })

    it('should pause before each page to avoid rate limiting', async () => {
        const requestsAtPause: number[] = []
        vi.mocked(sleep).mockImplementation(async ms => {
            if (ms === 2_500) {
                requestsAtPause.push(fetchMock.callHistory.calls().length)
            }
        })

        await schedule.tick()

        expect(requestsAtPause).toEqual([0, 1])
    })

    it.each([
        ['20:30:00', 0],
        ['20:02:00', 2]
    ])('should only poll hourly after dark (%s)', async (time, sent) => {
        vi.setSystemTime(new Date(`2026-11-30T${time}Z`))

        await schedule.tick()

        expect(notifications()).toHaveLength(sent)
    })

    it('should reconnect to Redis if the connection is closed', async () => {
        client.isOpen = false

        await schedule.tick()

        expect(mockRedisClient.connect).toHaveBeenCalled()
    })
})

describe('eBird', () => {
    beforeEach(async () => {
        fetchMock.get(OBS_URL, [
            {
                comName: 'Dodo',
                sciName: 'Raphus cucullatus',
                locName: 'Test Site',
                obsDt: '2026-11-30 07:00',
                lat: 50.8,
                lng: -1.2,
                subId: 'S1'
            }
        ])
        fetchMock.get('begin:https://router.project-osrm.org', 500)

        await eBird('* * * * *', [OBS_URL])
    })

    it('should notify each sighting once across polls', async () => {
        await schedule.tick()
        await schedule.tick()

        expect(notifications().filter(t => t.includes('Dodo'))).toHaveLength(1)
    })

    it.each([
        ['20:30:00', 0],
        ['20:02:00', 1]
    ])('should only poll hourly after dark (%s)', async (time, requests) => {
        vi.setSystemTime(new Date(`2026-11-30T${time}Z`))

        await schedule.tick()

        expect(fetchMock.callHistory.calls(OBS_URL)).toHaveLength(requests)
    })

    it('should reconnect to Redis if the connection is closed', async () => {
        client.isOpen = false

        await schedule.tick()

        expect(mockRedisClient.connect).toHaveBeenCalled()
    })
})
