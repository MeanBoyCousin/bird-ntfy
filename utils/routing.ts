import { HOME, OSRM_ROUTE_URL, OSRM_TIMEOUT_MS } from './constants'
import { redis } from './redis'
import { logError } from './sys'

export const formatDriveTime = (minutes: number) => {
    if (minutes < 1) {
        return '<1 min'
    }

    if (minutes < 60) {
        return `${minutes} min`
    }

    const hours = Math.floor(minutes / 60)
    const rest = minutes % 60

    return rest ? `${hours} h ${rest} min` : `${hours} h`
}

const fetchDriveMinutes = async (lat: number, lon: number) => {
    const url = `${OSRM_ROUTE_URL}/${HOME.lon},${HOME.lat};${lon},${lat}?overview=false`
    const res = await fetch(url, {
        signal: AbortSignal.timeout(OSRM_TIMEOUT_MS)
    })

    if (!res.ok) {
        throw new Error(`HTTP ${res.status} for router.project-osrm.org`)
    }

    const json = (await res.json()) as {
        code: string
        routes?: { duration: number }[]
    }
    const duration = json.routes?.[0]?.duration

    if (json.code !== 'Ok' || typeof duration !== 'number') {
        throw new Error(`OSRM returned code "${json.code}"`)
    }

    return Math.round(duration / 60)
}

export const driveMinutes = async (lat: number, lon: number) => {
    try {
        const cached = await redis.getDriveMinutes(lat, lon)

        if (cached !== null && Number.isFinite(cached)) {
            return cached
        }
    } catch (error) {
        await logError('Failed to get drive time from Redis', error)
    }

    const minutes = await fetchDriveMinutes(lat, lon).catch(async error => {
        await logError('Failed to fetch drive time', error)

        return undefined
    })

    if (minutes === undefined) {
        return undefined
    }

    try {
        await redis.setDriveMinutes(lat, lon, minutes)
    } catch (error) {
        await logError('Failed to cache drive time in Redis', error)
    }

    return minutes
}
