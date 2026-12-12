import { GOING_BIRDING_HANTS_URLS } from '../utils/constants'
import { startService } from '../utils/service'
import { goingBirdingSightings } from '../utils/sources'

// Every 5 mins from 4am until midnight.
startService('*/5 4-23 * * *', () =>
    goingBirdingSightings(GOING_BIRDING_HANTS_URLS)
)
