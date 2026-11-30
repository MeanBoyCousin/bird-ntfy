import dayjs from 'dayjs'
import { mkdirSync } from 'node:fs'
import { appendFile } from 'node:fs/promises'
import { join } from 'node:path'

import type { ObservationLogEntry } from '../types'
import { ENV } from './env'

const logPath = (kind: 'observations' | 'errors') => {
    return join(
        ENV.LOG_DIR,
        `${kind}-${ENV.TOPIC}-${dayjs().format('DD-MM-YYYY')}.ndjson`
    )
}

export const logObservations = async (entries: ObservationLogEntry[]) => {
    if (entries.length === 0) return

    mkdirSync(ENV.LOG_DIR, { recursive: true })

    const lines =
        entries
            .map(entry =>
                JSON.stringify({
                    loggedAt: dayjs().format('YYYY-MM-DDTHH:mm:ss'),
                    ...entry
                })
            )
            .join('\n') + '\n'

    await appendFile(logPath('observations'), lines)
}

export const logErrorToFile = async (message: string, error: unknown) => {
    mkdirSync(ENV.LOG_DIR, { recursive: true })

    const line = JSON.stringify({
        loggedAt: dayjs().format('YYYY-MM-DDTHH:mm:ss'),
        level: 'error',
        message,
        error: error instanceof Error ? error.message : String(error)
    })

    await appendFile(logPath('errors'), line + '\n')
}
