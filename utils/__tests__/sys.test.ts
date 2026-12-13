import fetchMock from '@fetch-mock/vitest'
import { mkdirSync, readFileSync } from 'fs'
import { appendFile } from 'fs/promises'
import { join } from 'path'

import { mockRedisClient } from '../../vitest.setup'
import { ERROR_NTFY_TOPIC } from '../constants'
import { ENV } from '../env'
import { getVersion, logError, shutdown } from '../sys'

describe('getVersion', () => {
    it('should return a valid version string', () => {
        const packageFile = JSON.parse(readFileSync('./package.json', 'utf8'))

        expect(getVersion()).toBe(`v${packageFile.version}`)
    })
})

describe('logError', () => {
    const NTFY_URL = 'https://ntfy.sh'
    const error = new Error('Something broke')

    beforeEach(() => {
        vi.setSystemTime(new Date('2026-11-30T09:15:00Z'))
    })

    it('should log to console, file and ntfy', async () => {
        await logError('Fetch failed', error)

        expect(console.error).toHaveBeenCalledWith('Fetch failed', error)
        expect(mkdirSync).toHaveBeenCalledWith(ENV.LOG_DIR, { recursive: true })
        expect(appendFile).toHaveBeenCalledWith(
            join(ENV.LOG_DIR, `errors-${ENV.TOPIC}-30-11-2026.ndjson`),
            `${JSON.stringify({
                loggedAt: '2026-11-30T09:15:00',
                level: 'error',
                message: 'Fetch failed',
                error: 'Something broke'
            })}
`
        )
        expect(
            JSON.parse(
                String(fetchMock.callHistory.lastCall(NTFY_URL)?.options.body)
            )
        ).toEqual({
            message: 'Error: Something broke',
            title: 'Fetch failed',
            topic: ERROR_NTFY_TOPIC
        })
    })

    it('should still send a notification if writing the log file fails', async () => {
        const fileError = new Error('EACCES')
        vi.mocked(appendFile).mockRejectedValueOnce(fileError)
        await logError('Fetch failed', error)

        expect(console.error).toHaveBeenCalledWith(
            'Failed to write error log',
            fileError
        )
        expect(fetchMock.callHistory.called(NTFY_URL)).toBe(true)
    })

    it('should not throw if sending the notification fails', async () => {
        const ntfyError = new Error('Network down')
        fetchMock.removeRoutes()
        fetchMock.postOnce(NTFY_URL, { throws: ntfyError })

        await expect(logError('Fetch failed', error)).resolves.toBeUndefined()

        expect(console.error).toHaveBeenCalledWith(
            'Failed to send error notification',
            ntfyError
        )
    })
})

describe('shutdown', () => {
    it('should allow safe exit', () => {
        shutdown()

        expect(console.log).toHaveBeenCalledWith('Shutting down...')
        expect(mockRedisClient.destroy).toHaveBeenCalled()
        expect(vi.mocked(process.exit)).toHaveBeenCalledWith(0)
    })
})
