import { setTimeout as sleep } from 'timers/promises'

import type { BirdData, EBirdObservationEntry } from '../types'
import {
    eBirdObservationEntryToBirdData,
    fetchHTML,
    fetchJSON,
    parseHTML
} from './data'

export const eBirdSightings = async (
    urls: string[],
    counties?: Set<string>
) => {
    const entries = (
        await Promise.all(urls.map(fetchJSON<EBirdObservationEntry>))
    )
        .flat()
        .filter(
            entry => !counties || counties.has(String(entry.subnational2Code))
        )

    const unique = [
        ...new Map(
            entries.map(entry => [
                `${entry.obsDt.slice(0, 10)}:${entry.locName}:${entry.speciesCode}`,
                entry
            ])
        ).values()
    ]

    return Promise.all(
        unique.map(entry => eBirdObservationEntryToBirdData(entry))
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
