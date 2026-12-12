import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        env: {
            TZ: 'UTC'
        },
        coverage: {
            include: ['**/*.ts'],
            exclude: ['__mock__/fixtures.ts', 'sand.ts', 'topics/**']
        },
        globals: true,
        setupFiles: ['./vitest.setup.ts']
    }
})
