import fetchMock from '@fetch-mock/vitest'

import { mockBirdData } from '../../__mock__/fixtures'
import type { BirdData } from '../../types'
import { mockRedisClient } from '../../vitest.setup'
import { redis } from '../redis'
import { startService } from '../service'

const schedule = vi.hoisted(() => ({ tick: () => Promise.resolve() }))

vi.mock('croner', () => ({
    Cron: class {
        constructor(_: string, tick: () => Promise<void>) {
            schedule.tick = tick
        }
    }
}))
vi.mock('timers/promises', () => ({ setTimeout: vi.fn() }))

const NTFY_URL = 'https://ntfy.sh'

// Species that can't be on the life list.
const birds = ['Dodo', 'Great Auk'].map(species => ({
    ...(mockBirdData[0] as BirdData),
    species,
    notes: ''
}))

const getSightings = vi.fn(async () => birds)

const notifications = () =>
    fetchMock.callHistory
        .calls(NTFY_URL)
        .map(call => JSON.parse(String(call.options.body)).title)

const store = new Map<string, string>()
const client = redis.client as unknown as { isOpen: boolean }

describe('startService', () => {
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
        mockRedisClient.set.mockImplementation(
            async (key: string, value: string) => store.set(key, value)
        )
        client.isOpen = true

        fetchMock.post(NTFY_URL, 200)
        startService('* * * * *', getSightings)
    })

    it('should notify each sighting once across polls', async () => {
        await schedule.tick()
        await schedule.tick()

        expect(notifications()).toEqual(['Dodo spotted!', 'Great Auk spotted!'])
    })

    it.each([
        ['20:30:00', 0],
        ['20:02:00', 1]
    ])('should only poll hourly after dark (%s)', async (time, polls) => {
        vi.setSystemTime(new Date(`2026-11-30T${time}Z`))

        await schedule.tick()

        expect(getSightings).toHaveBeenCalledTimes(polls)
    })

    it('should reconnect to Redis if the connection is closed', async () => {
        client.isOpen = false

        await schedule.tick()

        expect(mockRedisClient.connect).toHaveBeenCalled()
    })
})
