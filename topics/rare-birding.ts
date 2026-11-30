import { goingBirding } from '../topic-roots/going-birding'
import { GOING_BIRDING_RARE_URLS } from '../utils/constants'

// Every 5 mins from 4am until midnight.
// Offset from hants-birding (*/5) so the two services don't hit the site at once.
goingBirding('2-59/5 4-23 * * *', GOING_BIRDING_RARE_URLS)
