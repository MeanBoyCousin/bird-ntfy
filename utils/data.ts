import dayjs from 'dayjs'
import { readFileSync } from 'fs'
import { type HTMLElement, parse } from 'node-html-parser'
import Papa from 'papaparse'

import type {
    BirdData,
    EBirdLifeListRow,
    EBirdObservationEntry,
    ObservationLogEntry
} from '../types'
import {
    ESCAPEE_LIST_FILE,
    KNOWN_NAME_MATCH_MAP,
    LIFE_LIST_FILE
} from './constants'
import { ENV } from './env'
import { logObservations } from './logging'
import { gridRefToLatLon, toGoogleMapsLink } from './maps'
import { redis } from './redis'
import { logError } from './sys'

const assertOk = (res: Response, url: string) => {
    if (!res.ok) {
        const { origin, pathname } = new URL(url)

        throw new Error(`HTTP ${res.status} for ${origin}${pathname}`)
    }
}

export const fetchHTML = async (url: string): Promise<[string, string]> => {
    try {
        const res = await fetch(url)
        assertOk(res, url)

        return [url, await res.text()]
    } catch (error) {
        await logError('Failed to fetch', error)

        return [url, '']
    }
}

export const fetchJSON = async <T>(url: string): Promise<T[]> => {
    try {
        const res = await fetch(url)
        assertOk(res, url)

        const data: unknown = await res.json()

        return data as T[]
    } catch (error) {
        await logError('Failed to fetch', error)

        return []
    }
}

const setCoords = (birdData: BirdData, gridRef: string) => {
    try {
        const { lat, lon } = gridRefToLatLon(gridRef)

        birdData.lat = lat
        birdData.lon = lon
    } catch {
        //
    }
}

type DataCells = [
    HTMLElement,
    HTMLElement,
    HTMLElement,
    HTMLElement,
    HTMLElement
]
type NotesCells = [HTMLElement, HTMLElement]

const isDataRow = (cells: HTMLElement[]): cells is DataCells =>
    cells.length === 5

const isNotesRow = (cells?: HTMLElement[]): cells is NotesCells =>
    cells?.length === 2

export const parseHTML = async ([url, html]: [string, string]) => {
    const dataMap: BirdData[] = []
    const rows = parse(html).querySelector('tbody')?.children

    if (!rows?.length) {
        return dataMap
    }

    for (const [index, row] of rows.entries()) {
        const cells = row.children
        const nextCells = rows[index + 1]?.children

        // Each sighting is a data row followed by a notes row.
        if (!(isDataRow(cells) && isNotesRow(nextCells))) continue

        const [dateCell, speciesCell, siteCell, countCell, observerCell] = cells
        const [timeCell, notesCell] = nextCells

        const notes = notesCell.text.trim()
        const notesGridRef = notes.match(/\b[a-zA-Z]{2}\d{4,}\b/)?.[0]

        const siteNode = parse(siteCell.toString())
        const siteName = siteNode.text.trim()
        const sitePath = siteNode.querySelector('a')?.getAttribute('href')
        const siteId = sitePath?.match(/\d+/)?.[0]

        const birdData: BirdData = {
            count: countCell.text.trim(),
            date: dateCell.text.trim(),
            mapLink: await toGoogleMapsLink(siteName),
            notes,
            observer: observerCell.text.trim(),
            siteName,
            species: speciesCell.text.trim(),
            time: timeCell.text.trim(),
            topic: ENV.TOPIC
        }

        if (notesGridRef) {
            birdData.mapLink = await toGoogleMapsLink(siteName, {
                gridRef: notesGridRef
            })
            setCoords(birdData, notesGridRef)
        } else if (siteId) {
            const cachedGridRef = await redis.getGridRef(siteId)

            if (cachedGridRef) {
                birdData.mapLink = await toGoogleMapsLink(siteName, {
                    gridRef: cachedGridRef
                })
                setCoords(birdData, cachedGridRef)
            } else {
                try {
                    const siteUrl = url.split('birdnews')[0] + sitePath
                    console.log(`Fetching grid ref for site: "${siteUrl}"`)

                    const res = await fetch(siteUrl)
                    assertOk(res, siteUrl)

                    const text = await res.text()
                    const siteGridRef = parse(text)
                        .getElementById('GridRefLink')
                        ?.text.trim()

                    if (siteGridRef) {
                        birdData.mapLink = await toGoogleMapsLink(siteName, {
                            gridRef: siteGridRef
                        })
                        setCoords(birdData, siteGridRef)
                        await redis.setGridRef(siteId, siteGridRef)
                    }
                } catch (error) {
                    await logError(
                        `Failed to fetch page for site id "${siteId}"`,
                        error
                    )
                }
            }
        }

        dataMap.push(birdData)
    }

    // Every row should be part of a sighting, so leftovers mean the layout changed.
    if (
        rows.length !== dataMap.length * 2 &&
        (await redis.shouldReportLayout(url))
    ) {
        const cellCounts = new Set(rows.map(row => row.children.length))

        await logError(
            'Unexpected goingbirding table layout',
            new Error(
                `${url} had ${rows.length} rows but ${dataMap.length} sightings. Cells per row: ${[...cellCounts].join(', ')}`
            )
        )
    }

    return dataMap
}

export const filterDataMap = async (dataMap: BirdData[]) => {
    // Parse out life list and escapee CSVs to common/scientific names.
    const rows = [LIFE_LIST_FILE, ESCAPEE_LIST_FILE].flatMap(
        file =>
            Papa.parse<EBirdLifeListRow>(readFileSync(file, 'utf8'), {
                header: true,
                skipEmptyLines: true
            }).data
    )
    const birdsToIgnore = rows.map(row => ({
        common: row['Common Name'].trim().toLowerCase(),
        scientific: row['Scientific Name'].trim().toLowerCase()
    }))

    const filteredResults: BirdData[] = []
    const logEntries: ObservationLogEntry[] = []

    const notesRegex = /(garden)/i
    const siteNameRegex = /(garden|home)/i

    for (const data of dataMap) {
        const species = data.species.trim().toLowerCase()
        const speciesScientific = data.speciesScientific?.trim().toLowerCase()
        const shouldLog = await redis.shouldLog(data)

        if (await redis.existsBird(data)) {
            if (shouldLog) {
                logEntries.push({
                    decision: 'filtered',
                    reason: 'cached',
                    detail: species,
                    data
                })
            }

            continue
        }

        if (notesRegex.test(data.notes)) {
            if (shouldLog) {
                logEntries.push({
                    decision: 'filtered',
                    reason: 'private-location',
                    detail: `Notes: "${data.notes}"`,
                    data
                })
            }

            continue
        }

        if (siteNameRegex.test(data.siteName)) {
            if (shouldLog) {
                logEntries.push({
                    decision: 'filtered',
                    reason: 'private-location',
                    detail: `Site: "${data.siteName}"`,
                    data
                })
            }

            continue
        }

        // Exact match, or life list name with extra leading words ("common chiffchaff, northern lapwing, etc.")
        const match = birdsToIgnore.find(
            ({ common, scientific }) =>
                scientific === speciesScientific ||
                common === species ||
                common.endsWith(` ${species}`) ||
                KNOWN_NAME_MATCH_MAP[common]?.has(species)
        )
        if (match) {
            if (match.common !== species && !speciesScientific) {
                if (shouldLog) {
                    logEntries.push({
                        decision: 'filtered',
                        reason: 'life-list-match',
                        detail: `Matched "${species}" to "${match.common}"`,
                        data
                    })
                }
            }
            continue
        }

        if (shouldLog) {
            logEntries.push({ decision: 'passed', data })
        }

        filteredResults.push(data)
    }

    await logObservations(logEntries)

    return filteredResults
}

export const eBirdObservationEntryToBirdData = async (
    entry: EBirdObservationEntry
): Promise<BirdData> => {
    const dateTime = dayjs(entry.obsDt)

    return {
        date: dateTime.format('DD/MM/YY'),
        species: entry.comName,
        speciesScientific: entry.sciName,
        siteName: entry.locName,
        count: (entry.howMany || 1).toString(),
        observer: entry.subId,
        time: dateTime.format('HH:mm'),
        notes: '',
        mapLink: await toGoogleMapsLink(entry.locName, {
            lat: entry.lat,
            lon: entry.lng
        }),
        lat: entry.lat,
        lon: entry.lng,
        topic: ENV.TOPIC
    }
}
