import { defineConfig } from 'vitest/config'

process.env.TZ = 'UTC'

export default defineConfig({
    test: {
        env: {
            E_BIRD_API_KEY: 'test-e-bird-key',
            LOG_DIR: '/test-logs',
            TOPIC: 'test-topic',
            TZ: 'UTC'
        },
        coverage: {
            include: ['**/*.ts'],
            exclude: ['__mock__/fixtures.ts', 'sand.ts', 'topics/**']
        },
        globals: true,
        unstubEnvs: true,
        setupFiles: ['./vitest.setup.ts']
    }
})
