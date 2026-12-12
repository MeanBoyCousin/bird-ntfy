import { Cron } from 'croner'
import dayjs from 'dayjs'
import { setTimeout as sleep } from 'timers/promises'

import type { BirdData } from '../types'
import { filterDataMap } from './data'
import { ENV } from './env'
import { sendBirdNotification } from './ntfy'
import { redis } from './redis'
import { getVersion, shutdown } from './sys'
import { isDaylightHours, isTopOfHour } from './time'

export const startService = (
    cronPattern: string,
    getSightings: () => Promise<BirdData[]>
) => {
    console.log(getVersion())
    console.log(`Topic: "${ENV.TOPIC}"`)

    new Cron(cronPattern, async () => {
        console.log(
            `\nChecking for new sightings... [${dayjs().format('HH:mm:ss')}]`
        )

        if (!redis.client.isOpen) {
            await redis.connect()
        }

        if (!(await isDaylightHours())) {
            if (!isTopOfHour()) {
                console.log(
                    'Outside of daylight hours, slow polling in effect.'
                )
                return
            }
        }

        const filtered = await filterDataMap(await getSightings())

        if (filtered.length) {
            console.log(
                `Found ${filtered.length} new sightings. Sending notifications...`
            )

            for (const bird of filtered) {
                await sendBirdNotification(bird)
                await sleep(1_000)
            }
        } else {
            console.log('No new sightings.')
        }
    })

    console.log('Service started!')

    process.on('SIGTERM', shutdown)
    process.on('SIGINT', shutdown)
}
