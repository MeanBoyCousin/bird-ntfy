import { mockBirdData } from '../../__mock__/fixtures'
import type { BirdData } from '../../types'
import { mockRedisClient } from '../../vitest.setup'
import type * as RedisModule from '../redis'

const load = async () => {
    vi.resetModules()

    return (await vi.importActual<typeof RedisModule>('../redis')).redis
}

describe('redis', () => {
    it.each([
        ['redis://example:1234', 'redis://example:1234'],
        ['', 'redis://localhost:6379']
    ])('should create a client for REDIS_URL %j', async (env, url) => {
        vi.stubEnv('REDIS_URL', env)

        await load()
        const { createClient } = await import('redis')

        expect(createClient).toHaveBeenCalledWith({ url })
    })

    it('should log client errors', async () => {
        await load()
        const [event, handler] = mockRedisClient.on.mock.calls[0] ?? []
        handler?.('boom')

        expect(event).toBe('error')
        expect(console.log).toHaveBeenCalledWith('Redis Client Error', 'boom')
    })

    it('should connect the client', async () => {
        await (await load()).connect()

        expect(mockRedisClient.connect).toHaveBeenCalled()
    })

    it('should flag a sighting as logged under a space-free key', async () => {
        await (await load()).shouldLog(mockBirdData[0] as BirdData)

        expect(mockRedisClient.set).toHaveBeenCalledWith(
            'log:test:21/10/26-Blashford-Lakes---Ibsley-Water-Goldeneye-H-Tern',
            '1',
            expect.anything()
        )
    })

    it('should leave the observer out of eBird keys', async () => {
        await (await load()).shouldLog({
            ...(mockBirdData[0] as BirdData),
            topic: 'e-bird-hants'
        })

        expect(mockRedisClient.set).toHaveBeenCalledWith(
            'log:e-bird-hants:21/10/26-Blashford-Lakes---Ibsley-Water-Goldeneye',
            '1',
            expect.anything()
        )
    })

    it.each(['setBird', 'shouldLog'] as const)(
        'should expire %s keys after 2 days',
        async method => {
            await (await load())[method](mockBirdData[0] as BirdData)

            expect(mockRedisClient.set).toHaveBeenCalledWith(
                expect.any(String),
                expect.any(String),
                { expiration: { type: 'EX', value: 172_800 } }
            )
        }
    )
})
