import { join } from 'path'

import type * as EnvModule from '../env'

// Don't let a local .env file repopulate the variables under test.
vi.mock('dotenv', () => ({ config: vi.fn() }))

describe('ENV', () => {
    it('should fall back to defaults', async () => {
        vi.stubEnv('LOG_DIR', undefined)
        vi.stubEnv('TOPIC', undefined)
        vi.resetModules()

        const { ENV } = await vi.importActual<typeof EnvModule>('../env')

        expect(ENV.LOG_DIR).toBe(join(process.cwd(), 'logs'))
        expect(ENV.TOPIC).toBe('dev-birding')
        expect((await import('dotenv')).config).toHaveBeenCalled()
    })
})
