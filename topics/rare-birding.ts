import { GOING_BIRDING_RARE_URLS } from '../utils/constants'
import { startService } from '../utils/service'
import { goingBirdingSightings } from '../utils/sources'

// Every 5 mins from 4am until midnight.
// Offset from hants-birding (*/5) so the two services don't hit the site at once.
startService('2-59/5 4-23 * * *', () =>
    goingBirdingSightings(GOING_BIRDING_RARE_URLS)
)
