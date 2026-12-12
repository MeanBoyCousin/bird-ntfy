import fetchMock from '@fetch-mock/vitest'

import { mockSunriseSunsetData } from '../../__mock__/fixtures'
import { mockRedisClient } from '../../vitest.setup'
import { HOME_SUNRISE_SUNSET_URL } from '../constants'
import { isDaylightHours, isTopOfHour } from '../time'

const DAYLIGHT = 1792584000000
const NIGHT = 1792609200000

const daylightCases = [
    { label: 'daylight', now: DAYLIGHT, expected: true },
    { label: 'NOT daylight', now: NIGHT, expected: false }
]

describe('isDaylightHours', () => {
    it.each(daylightCases)(
        'should return $expected if Redis has cached values and is $label',
        async ({ now, expected }) => {
            vi.setSystemTime(now)
            mockRedisClient.get
                .mockResolvedValueOnce('2026-06-21T04:02:49+01:00')
                .mockResolvedValueOnce('2026-10-21T18:43:54+01:00')

            expect(await isDaylightHours()).toBe(expected)
        }
    )

    it.each([
        ['sunrise', '2026-10-21T06:12:03+00:00', null],
        ['sunset', null, '2026-10-21T18:43:54+00:00']
    ])('should fetch if only %s is cached', async (_, sunrise, sunset) => {
        vi.setSystemTime(DAYLIGHT)
        mockRedisClient.get
            .mockResolvedValueOnce(sunrise)
            .mockResolvedValueOnce(sunset)
        fetchMock.getOnce(HOME_SUNRISE_SUNSET_URL, mockSunriseSunsetData)

        expect(await isDaylightHours()).toBe(true)
        expect(fetchMock.callHistory.calls()).toHaveLength(1)
    })

    it('should log and return false without caching on an HTTP error', async () => {
        // A valid body, so only the status can cause the rejection.
        fetchMock.getOnce(HOME_SUNRISE_SUNSET_URL, {
            status: 500,
            body: mockSunriseSunsetData
        })
        vi.setSystemTime(DAYLIGHT)

        expect(await isDaylightHours()).toBe(false)
        expect(mockRedisClient.set).not.toHaveBeenCalled()
        expect(console.error).toHaveBeenCalledWith(
            'Failed to fetch daytime data',
            new Error('HTTP 500 for https://api.sunrise-sunset.org/v2')
        )
    })

    it.each(['Redis', 'fetch'])(
        'should log and return false if %s throws',
        async source => {
            const error = new Error(`${source} down`)
            if (source === 'Redis') {
                mockRedisClient.get.mockRejectedValueOnce(error)
            } else {
                fetchMock.getOnce(HOME_SUNRISE_SUNSET_URL, { throws: error })
            }

            expect(await isDaylightHours()).toBe(false)
            expect(console.error).toHaveBeenCalledWith(
                'Failed to fetch daytime data',
                error
            )
        }
    )

    it.each(daylightCases)(
        'should cache the times and return $expected if fetch succeeds and is $label',
        async ({ now, expected }) => {
            vi.setSystemTime(now)
            fetchMock.getOnce(HOME_SUNRISE_SUNSET_URL, mockSunriseSunsetData)

            expect(await isDaylightHours()).toBe(expected)

            const options = {
                expiration: { type: 'EXAT', value: 1792627140 }
            }
            expect(mockRedisClient.set).toHaveBeenCalledWith(
                'time:SUNRISE',
                '2026-10-21T06:12:03+00:00',
                options
            )
            expect(mockRedisClient.set).toHaveBeenCalledWith(
                'time:SUNSET',
                '2026-10-21T18:43:54+00:00',
                options
            )
        }
    )
})

describe('isTopOfHour', () => {
    it.each([
        ['09:00:00', true],
        ['09:04:59', true],
        ['09:05:00', false],
        ['09:59:59', false]
    ])('should return %s -> %s', (time, expected) => {
        vi.setSystemTime(new Date(`2026-11-30T${time}Z`))

        expect(isTopOfHour()).toBe(expected)
    })
})
