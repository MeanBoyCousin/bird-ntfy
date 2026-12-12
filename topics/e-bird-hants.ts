import { E_BIRD_OBS_HANTS_API_URL } from '../utils/constants'
import { startService } from '../utils/service'
import { eBirdSightings } from '../utils/sources'

// Every 5 mins from 4am until midnight.
startService('*/5 4-23 * * *', () => eBirdSightings(E_BIRD_OBS_HANTS_API_URL))
