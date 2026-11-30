import fetchMock, { manageFetchMockGlobally } from '@fetch-mock/vitest'
import { vi } from 'vitest'

fetchMock.mockGlobal()
manageFetchMockGlobally()

vi.stubEnv('E_BIRD_API_KEY', 'test-e-bird-key')
vi.stubEnv('LOG_DIR', '/test-logs')
vi.stubEnv('TOPIC', 'test-topic')

export const mockRedisClient = {
    on: vi.fn().mockReturnThis(),
    connect: vi.fn().mockResolvedValue(undefined),
    set: vi.fn().mockResolvedValue('OK'),
    get: vi.fn().mockResolvedValue(null),
    exists: vi.fn().mockResolvedValue(0),
    destroy: vi.fn().mockReturnValue(undefined)
}

vi.mock('fs', async importOriginal => ({
    ...(await importOriginal<typeof import('fs')>()),
    mkdirSync: vi.fn()
}))

vi.mock('fs/promises', async importOriginal => ({
    ...(await importOriginal<typeof import('fs/promises')>()),
    appendFile: vi.fn().mockResolvedValue(undefined)
}))

vi.mock('redis', () => ({
    createClient: vi.fn(() => mockRedisClient)
}))

beforeEach(() => {
    vi.clearAllMocks()
    fetchMock.removeRoutes()
    fetchMock.clearHistory()
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.spyOn(process, 'exit').mockImplementation(code => code as never)
})

afterEach(() => {
    vi.useRealTimers()
})
