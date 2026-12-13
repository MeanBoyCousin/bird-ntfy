import { mockSites } from '../../__mock__/fixtures'
import { mockRedisClient } from '../../vitest.setup'
import { gridRefToLatLon, toGoogleMapsLink } from '../maps'

describe('toGoogleMapsLink', () => {
    it('should return a valid URL when no gridRef is provided', async () => {
        expect(await toGoogleMapsLink(mockSites[0].siteName)).toBe(
            'https://www.google.com/maps/search/?api=1&query=langstone%20harbour%20entrance'
        )
        expect(await toGoogleMapsLink(mockSites[1].siteName)).toBe(
            'https://www.google.com/maps/search/?api=1&query=hook%20links%2C%20hook-with-warsash'
        )
        expect(await toGoogleMapsLink(mockSites[2].siteName)).toBe(
            'https://www.google.com/maps/search/?api=1&query=avon%20flood%2C%20keyhaven'
        )
    })

    it('should return a valid URL when an invalid gridRef is provided', async () => {
        expect(
            await toGoogleMapsLink(mockSites[0].siteName, { gridRef: 'null' })
        ).toBe(
            'https://www.google.com/maps/search/?api=1&query=langstone%20harbour%20entrance'
        )
    })

    it('should return a valid URL when the gridRef format has 2 numbers', async () => {
        expect(
            await toGoogleMapsLink(mockSites[0].siteName, {
                gridRef: mockSites[0].gridRef
            })
        ).toBe(
            'https://www.google.com/maps/place/51.56014266748861,-1.0636792704463005/@51.56014266748861,-1.0636792704463005,12z'
        )
    })

    it('should return a valid URL when the gridRef format has 4 numbers', async () => {
        expect(
            await toGoogleMapsLink(mockSites[1].siteName, {
                gridRef: mockSites[1].gridRef
            })
        ).toBe(
            'https://www.google.com/maps/place/50.8379193812503,-1.2983977049589157/@50.8379193812503,-1.2983977049589157,15z'
        )
    })

    it('should return a valid URL when the gridRef format has 6 numbers', async () => {
        expect(
            await toGoogleMapsLink(mockSites[2].siteName, {
                gridRef: mockSites[2].gridRef
            })
        ).toBe(
            'https://www.google.com/maps/place/50.72546822549272,-1.5671352669596672/@50.72546822549272,-1.5671352669596672,19z'
        )
    })

    it('should return a valid URL when the gridRef format has 8 numbers', async () => {
        expect(
            await toGoogleMapsLink(mockSites[3].siteName, {
                gridRef: mockSites[3].gridRef
            })
        ).toBe(
            'https://www.google.com/maps/place/50.850930212982874,-1.3163148611783981/@50.850930212982874,-1.3163148611783981,21z'
        )
    })

    it('should return a valid URL when the gridRef format has 10 numbers', async () => {
        expect(
            await toGoogleMapsLink(mockSites[4].siteName, {
                gridRef: mockSites[4].gridRef
            })
        ).toBe(
            'https://www.google.com/maps/place/50.81999851590873,-1.2446006387472153/@50.81999851590873,-1.2446006387472153,21z'
        )
    })

    it('should return the cached link if Redis has one', async () => {
        // Deliberately not what the grid ref would resolve to.
        mockRedisClient.get.mockResolvedValueOnce('https://example.com/cached')

        expect(
            await toGoogleMapsLink(mockSites[0].siteName, {
                gridRef: mockSites[0].gridRef
            })
        ).toBe('https://example.com/cached')
        expect(mockRedisClient.get).toHaveBeenCalledWith(
            `maps_link:${mockSites[0].gridRef}`
        )
    })

    it('should return a coordinates URL without zoom when lat and lon are provided', async () => {
        expect(
            await toGoogleMapsLink(mockSites[0].siteName, {
                gridRef: mockSites[0].gridRef,
                lat: 50.7946,
                lon: -1.0236
            })
        ).toBe(
            'https://www.google.com/maps/place/50.7946,-1.0236/@50.7946,-1.0236'
        )
        expect(mockRedisClient.get).not.toHaveBeenCalled()
    })

    it('should ignore coordinates when only lat is provided', async () => {
        expect(
            await toGoogleMapsLink(mockSites[0].siteName, { lat: 50.7946 })
        ).toBe(
            'https://www.google.com/maps/search/?api=1&query=langstone%20harbour%20entrance'
        )
    })

    it('should ignore coordinates when only lon is provided', async () => {
        expect(
            await toGoogleMapsLink(mockSites[0].siteName, { lon: -1.0236 })
        ).toBe(
            'https://www.google.com/maps/search/?api=1&query=langstone%20harbour%20entrance'
        )
    })

    it('should cache a resolved gridRef link in Redis', async () => {
        const link = await toGoogleMapsLink(mockSites[0].siteName, {
            gridRef: mockSites[0].gridRef
        })

        expect(mockRedisClient.set).toHaveBeenCalledWith(
            `maps_link:${mockSites[0].gridRef}`,
            link
        )
    })

    it('should still resolve the gridRef if reading from Redis throws', async () => {
        const error = new Error('Redis down')
        mockRedisClient.get.mockRejectedValueOnce(error)

        expect(
            await toGoogleMapsLink(mockSites[0].siteName, {
                gridRef: mockSites[0].gridRef
            })
        ).toBe(
            'https://www.google.com/maps/place/51.56014266748861,-1.0636792704463005/@51.56014266748861,-1.0636792704463005,12z'
        )
        expect(console.error).toHaveBeenCalledWith(
            `Failed to get maps link from Redis for grid ref "${mockSites[0].gridRef}"`,
            error
        )
    })

    it('should still return the resolved gridRef link if writing to Redis throws', async () => {
        const cacheError = new Error('Redis down')
        mockRedisClient.get.mockRejectedValueOnce(cacheError)
        mockRedisClient.set.mockRejectedValueOnce(cacheError)

        expect(
            await toGoogleMapsLink(mockSites[0].siteName, {
                gridRef: mockSites[0].gridRef
            })
        ).toBe(
            'https://www.google.com/maps/place/51.56014266748861,-1.0636792704463005/@51.56014266748861,-1.0636792704463005,12z'
        )
        expect(console.error).toHaveBeenCalledWith(
            `Failed to cache maps link in Redis for grid ref "${mockSites[0].gridRef}"`,
            cacheError
        )
    })

    it('should return a search URL and log if the gridRef cannot be resolved', async () => {
        expect(
            await toGoogleMapsLink(mockSites[0].siteName, { gridRef: 'null' })
        ).toBe(
            'https://www.google.com/maps/search/?api=1&query=langstone%20harbour%20entrance'
        )
        expect(console.error).toHaveBeenCalledWith(
            'Failed to resolve grid ref "null"',
            expect.any(Error)
        )
        expect(mockRedisClient.set).not.toHaveBeenCalled()
    })
})

describe('gridRefToLatLon', () => {
    it('should return the centre and zoom of the grid square', () => {
        expect(gridRefToLatLon(mockSites[0].gridRef)).toEqual({
            lat: 51.56014266748861,
            lon: -1.0636792704463005,
            zoom: 12
        })
        expect(gridRefToLatLon(mockSites[2].gridRef)).toEqual({
            lat: 50.72546822549272,
            lon: -1.5671352669596672,
            zoom: 19
        })
    })

    it('should throw on an invalid grid ref', () => {
        expect(() => gridRefToLatLon('null')).toThrow()
    })
})
