import fetchMock, { manageFetchMockGlobally } from '@fetch-mock/vitest'
import { vi } from 'vitest'

fetchMock.mockGlobal()
manageFetchMockGlobally()

export const mockRedisClient = {
    on: vi.fn(
        (_event: string, _handler: (err: unknown) => void): unknown =>
            mockRedisClient
    ),
    connect: vi.fn(async () => undefined),
    set: vi.fn(async (_key: string, _value: string) => 'OK' as unknown),
    get: vi.fn(async (_key: string): Promise<string | null> => null),
    exists: vi.fn(async (_key: string) => 0),
    destroy: vi.fn()
}

vi.mock('fs', async importOriginal => ({
    ...(await importOriginal<typeof import('fs')>()),
    mkdirSync: vi.fn()
}))

vi.mock('fs/promises', async importOriginal => ({
    ...(await importOriginal<typeof import('fs/promises')>()),
    appendFile: vi.fn(async () => undefined)
}))

vi.mock('redis', () => ({
    createClient: vi.fn(() => mockRedisClient)
}))

vi.mock('timers/promises', () => ({ setTimeout: vi.fn() }))

beforeEach(() => {
    vi.resetAllMocks()
    vi.useFakeTimers({ toFake: ['Date'] })
    fetchMock.removeRoutes()
    fetchMock.clearHistory()
    fetchMock.post('begin:https://ntfy.sh', 200)
    vi.spyOn(console, 'log').mockImplementation(() => undefined)
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.spyOn(process, 'exit').mockImplementation(code => code as never)
})

afterEach(() => {
    vi.useRealTimers()
})
