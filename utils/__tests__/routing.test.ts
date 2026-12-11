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

    it('should still fetch if reading Redis throws', async () => {
        mockRedisClient.get.mockRejectedValueOnce(new Error('Redis down'))
        fetchMock.get(ROUTE_URL, {
            code: 'Ok',
            routes: [{ duration: 600 }]
        })

        expect(await driveMinutes(50.8, -1.2)).toBe(10)
    })

    it('should still return the time if writing to Redis throws', async () => {
        mockRedisClient.set.mockRejectedValueOnce(new Error('Redis down'))
        fetchMock.get(ROUTE_URL, {
            code: 'Ok',
            routes: [{ duration: 600 }]
        })

        expect(await driveMinutes(50.8, -1.2)).toBe(10)
    })

    it('should return undefined and not cache on an HTTP error', async () => {
        fetchMock.get(ROUTE_URL, 500)

        expect(await driveMinutes(50.8, -1.2)).toBeUndefined()
        expect(mockRedisClient.set).not.toHaveBeenCalledWith(
            expect.stringContaining('drive:'),
            expect.anything()
        )
    })

    it('should return undefined if OSRM finds no route', async () => {
        fetchMock.get(ROUTE_URL, { code: 'NoRoute', routes: [] })

        expect(await driveMinutes(50.8, -1.2)).toBeUndefined()
    })

    it('should return undefined if the request fails', async () => {
        fetchMock.get(ROUTE_URL, { throws: new Error('timeout') })

        expect(await driveMinutes(50.8, -1.2)).toBeUndefined()
    })
})
