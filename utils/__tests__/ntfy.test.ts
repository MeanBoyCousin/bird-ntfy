import fetchMock from '@fetch-mock/vitest'

import { mockBirdData } from '../../__mock__/fixtures'
import { sendBirdNotification } from '../ntfy'

const [bird] = mockBirdData

if (!bird) {
    throw new Error('mockBirdData is empty')
}

const seen = `${bird.count} seen at ${bird.siteName}`

const sentMessage = () => {
    const body = fetchMock.callHistory.calls('begin:https://ntfy.sh').at(-1)
        ?.options.body

    return JSON.parse(String(body)).message as string
}

describe('sendBirdNotification', () => {
    beforeEach(() => {
        fetchMock.post('begin:https://ntfy.sh', 200)
    })

    it('should append the drive time when coordinates exist', async () => {
        fetchMock.get('begin:https://router.project-osrm.org', {
            code: 'Ok',
            routes: [{ duration: 34 * 60 }]
        })

        await sendBirdNotification({ ...bird, lat: 50.8, lon: -1.2 })

        expect(sentMessage()).toContain(`${seen} (34 min).`)
    })

    it('should not add a suffix when there are no coordinates', async () => {
        await sendBirdNotification(bird)

        expect(sentMessage()).toContain(`${seen}.`)
        expect(
            fetchMock.callHistory.calls('begin:https://router.project-osrm.org')
        ).toHaveLength(0)
    })

    it('should not add a suffix when routing fails', async () => {
        fetchMock.get('begin:https://router.project-osrm.org', 500)

        await sendBirdNotification({ ...bird, lat: 50.8, lon: -1.2 })

        expect(sentMessage()).toContain(`${seen}.`)
    })
})
