import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        env: {
            TZ: 'UTC'
        },
        coverage: {
            exclude: ['__mock__/fixtures.ts']
        },
        globals: true,
        setupFiles: ['./vitest.setup.ts']
    }
})
