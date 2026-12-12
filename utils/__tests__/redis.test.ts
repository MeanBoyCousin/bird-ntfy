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
})
