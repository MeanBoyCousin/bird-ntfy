import { setTimeout as sleep } from 'timers/promises'

import type { BirdData, EBirdObservationEntry } from '../types'
import {
    eBirdObservationEntryToBirdData,
    fetchHTML,
    fetchJSON,
    parseHTML
} from './data'

export const eBirdSightings = async (urls: string[]) => {
    const entries = (
        await Promise.all(urls.map(fetchJSON<EBirdObservationEntry>))
    ).flat()

    return Promise.all(
        entries.map(entry => eBirdObservationEntryToBirdData(entry))
    )
}

export const goingBirdingSightings = async (urls: string[]) => {
    const sightings: BirdData[] = []

    // One page at a time, including its site lookups, to avoid rate limiting.
    for (const url of urls) {
        await sleep(2_500)
        sightings.push(...(await parseHTML(await fetchHTML(url))))
    }

    return sightings
}
