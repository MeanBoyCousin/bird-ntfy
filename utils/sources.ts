import { setTimeout as sleep } from 'timers/promises'

import type { EBirdObservationEntry } from '../types'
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
    const pages: Awaited<ReturnType<typeof fetchHTML>>[] = []
    for (const url of urls) {
        await sleep(2_500)
        pages.push(await fetchHTML(url))
    }

    return (await Promise.all(pages.map(page => parseHTML(page)))).flat()
}
