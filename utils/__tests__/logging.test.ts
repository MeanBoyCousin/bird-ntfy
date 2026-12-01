import { mkdirSync } from 'fs'
import { appendFile } from 'fs/promises'
import { join } from 'path'

import { mockObservationLogEntries } from '../../__mock__/fixtures'
import { logErrorToFile, logObservations } from '../logging'

describe('logObservations', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-11-30T09:15:00Z'))
    })

    it('should do nothing if entries is an empty list', async () => {
        await logObservations([])

        expect(mkdirSync).not.toHaveBeenCalled()
        expect(appendFile).not.toHaveBeenCalled()
    })

    it('should mkdir and append log lines for all observations', async () => {
        await logObservations(mockObservationLogEntries)

        expect(mkdirSync).toHaveBeenCalledWith('/test-logs', {
            recursive: true
        })
        expect(appendFile).toHaveBeenCalledWith(
            join('/test-logs', 'observations-test-topic-30-11-2026.ndjson'),
            expect.any(String)
        )
        expect(vi.mocked(appendFile).mock.calls[0]?.[1]).toMatchSnapshot()
    })
})

describe('logErrorToFile', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-11-30T09:15:00Z'))
    })

    it('should mkdir and append log lines for an error', async () => {
        await logErrorToFile('test error', new Error('Something went wrong'))

        expect(mkdirSync).toHaveBeenCalledWith('/test-logs', {
            recursive: true
        })
        expect(appendFile).toHaveBeenCalledWith(
            join('/test-logs', 'errors-test-topic-30-11-2026.ndjson'),
            expect.any(String)
        )
        expect(vi.mocked(appendFile).mock.calls[0]?.[1]).toMatchSnapshot()
    })
})
