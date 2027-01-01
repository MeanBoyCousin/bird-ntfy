import { ENV } from './env'

const E_BIRD_QUERY_PARAMS = `key=${ENV.E_BIRD_API_KEY}&back=1&includeProvisional=true`
const eBirdUrls = (region: string) => {
    const base = `https://api.ebird.org/v2/data/obs/${region}/recent`

    return [
        `${base}?${E_BIRD_QUERY_PARAMS}`,
        `${base}/notable?${E_BIRD_QUERY_PARAMS}`
    ]
}

export const E_BIRD_OBS_HANTS_API_URL = eBirdUrls('GB-ENG-HAM')
export const E_BIRD_OBS_WILTS_API_URL = eBirdUrls('GB-ENG-WIL')

// eBird only takes one region per request, so fetch the whole UK and filter.
export const E_BIRD_OBS_RARE_API_URL = [
    `https://api.ebird.org/v2/data/obs/GB/recent/notable?${E_BIRD_QUERY_PARAMS}&detail=full`
]
export const E_BIRD_RARE_COUNTIES = new Set(
    [
        'BKM', // Buckinghamshire
        'BRC', // Berkshire
        'BST', // Bristol
        'DOR', // Dorset
        'GLS', // Gloucestershire
        'IOW', // Isle of Wight
        'OXF', // Oxfordshire
        'SOM', // Somerset
        'SRY', // Surrey
        'WSX' // West Sussex
    ].map(county => `GB-ENG-${county}`)
)

export const GOING_BIRDING_HANTS_URLS = [
    'https://www.goingbirding.co.uk/hants/birdnews.aspx?date_search=0'
]
export const GOING_BIRDING_RARE_URLS = [
    'https://www.berksbirds.co.uk/birdnews.aspx',
    'https://www.goingbirding.co.uk/bucks/birdnews.aspx',
    'https://www.goingbirding.co.uk/hants/birdnews.aspx',
    'https://www.goingbirding.co.uk/oxon/birdnews.aspx',
    'https://www.goingbirding.co.uk/cumbria/birdnews.aspx',
    'https://www.goingbirding.co.uk/isleofwight/birdnews.aspx'
].map(url => `${url}?date_search=1&status_id=2`)
// date_search=8&status_id=2&date=2026-9-29 <-- Useful for testing.

// Approximate location only. It's sent to third-party APIs, so keep it imprecise.
export const HOME = { lat: 51.224, lon: -1.46 }

export const HOME_SUNRISE_SUNSET_URL = `https://api.sunrise-sunset.org/v2?lat=${HOME.lat}&lng=${HOME.lon}`

export const OSRM_ROUTE_URL = 'https://router.project-osrm.org/route/v1/driving'
export const OSRM_TIMEOUT_MS = 3_000

export const GOOGLE_MAPS_ROOT = 'https://www.google.com/maps/'
export const GOOGLE_MAPS_SEARCH = `${GOOGLE_MAPS_ROOT}search/?api=1&query=`
export const GOOGLE_MAPS_TILE_SIZE_PX = 256
export const GOOGLE_MAPS_MAX_ZOOM = 21
export const VIEWPORT_PX = 640

export const DAYTIME_REDIS_KEYS = {
    SUNRISE: 'SUNRISE',
    SUNSET: 'SUNSET'
} as const

export const LIFE_LIST_FILE = './ebird_world_life_list.csv'
// Maintained by hand: the eBird life list download omits "Exotic: Escapee" birds.
export const ESCAPEE_LIST_FILE = './ebird_exotic_escapees.csv'

export const ERROR_NTFY_TOPIC = 'error-birding'

// Must be lowercase.
export const KNOWN_NAME_MATCH_MAP: Record<string, Set<string>> = {
    'brent goose': new Set(['dark-bellied brent goose']),
    'pied wagtail/white wagtail': new Set(['pied wagtail', 'white wagtail'])
}
