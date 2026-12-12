import fetchMock from '@fetch-mock/vitest'

import { mockRedisClient } from '../../vitest.setup'
import { driveMinutes, formatDriveTime } from '../routing'

const ROUTE_URL =
    'begin:https://router.project-osrm.org/route/v1/driving/-1.46,51.224;'

describe('formatDriveTime', () => {
    it.each([
        [0, '<1 min'],
        [1, '1 min'],
        [34, '34 min'],
        [60, '1 h'],
        [65, '1 h 5 min'],
        [125, '2 h 5 min']
    ])('formats %i minutes as "%s"', (minutes, expected) => {
        expect(formatDriveTime(minutes)).toBe(expected)
    })
})

describe('driveMinutes', () => {
    it('should fetch from OSRM (lon,lat order), round to minutes and cache', async () => {
        fetchMock.get(ROUTE_URL, {
            code: 'Ok',
            routes: [{ duration: 2070 }]
        })

        expect(await driveMinutes(50.8, -1.2)).toBe(35)
        expect(fetchMock.callHistory.lastCall()?.url).toBe(
            'https://router.project-osrm.org/route/v1/driving/-1.46,51.224;-1.2,50.8?overview=false'
        )
        expect(mockRedisClient.set).toHaveBeenCalledWith(
            'drive:50.800,-1.200',
            '35'
        )
    })

    it('should use the cached value without fetching', async () => {
        mockRedisClient.get.mockResolvedValueOnce('42')

        expect(await driveMinutes(50.8, -1.2)).toBe(42)
        expect(fetchMock.callHistory.calls()).toHaveLength(0)
    })

    it('should log and still fetch if reading Redis throws', async () => {
        const error = new Error('Redis down')
        mockRedisClient.get.mockRejectedValueOnce(error)
        fetchMock.get(ROUTE_URL, {
            code: 'Ok',
            routes: [{ duration: 600 }]
        })

        expect(await driveMinutes(50.8, -1.2)).toBe(10)
        expect(console.error).toHaveBeenCalledWith(
            'Failed to get drive time from Redis',
            error
        )
    })

    it('should log and return the time if writing to Redis throws', async () => {
        const error = new Error('Redis down')
        mockRedisClient.set.mockRejectedValueOnce(error)
        fetchMock.get(ROUTE_URL, {
            code: 'Ok',
            routes: [{ duration: 600 }]
        })

        expect(await driveMinutes(50.8, -1.2)).toBe(10)
        expect(console.error).toHaveBeenCalledWith(
            'Failed to cache drive time in Redis',
            error
        )
    })

    it('should give the request a timeout', async () => {
        fetchMock.get(ROUTE_URL, 500)

        await driveMinutes(50.8, -1.2)

        expect(
            fetchMock.callHistory.lastCall(ROUTE_URL)?.options.signal
        ).toBeInstanceOf(AbortSignal)
    })

    it('should ignore a cached value that is not a number', async () => {
        mockRedisClient.get.mockResolvedValueOnce('nonsense')
        fetchMock.get(ROUTE_URL, { code: 'Ok', routes: [{ duration: 600 }] })

        expect(await driveMinutes(50.8, -1.2)).toBe(10)
    })

    it.each([
        ['an HTTP error', 500, 'HTTP 500 for router.project-osrm.org'],
        [
            'an error code',
            { code: 'NoRoute', routes: [{ duration: 600 }] },
            'OSRM returned code "NoRoute"'
        ],
        ['no routes', { code: 'Ok', routes: [] }, 'OSRM returned code "Ok"'],
        ['a missing route list', { code: 'Ok' }, 'OSRM returned code "Ok"'],
        ['a failed request', { throws: new Error('timeout') }, 'timeout']
    ])('should log and not cache %s', async (_, response, message) => {
        fetchMock.get(ROUTE_URL, response)

        expect(await driveMinutes(50.8, -1.2)).toBeUndefined()
        expect(console.error).toHaveBeenCalledWith(
            'Failed to fetch drive time',
            new Error(message)
        )
        expect(mockRedisClient.set).not.toHaveBeenCalled()
    })
})
