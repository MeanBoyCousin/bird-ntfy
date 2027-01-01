import fetchMock from '@fetch-mock/vitest'

import { mockBirdData } from '../../__mock__/fixtures'
import { mockRedisClient } from '../../vitest.setup'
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
    it('should send a normal priority notification linking to Maps', async () => {
        await sendBirdNotification(bird)

        const options = fetchMock.callHistory.lastCall()?.options

        expect(options?.headers).toMatchObject({
            'content-type': 'application/json',
            priority: '3'
        })
        expect(JSON.parse(String(options?.body))).toMatchObject({
            actions: [
                { action: 'view', label: 'Open in Maps', url: bird.mapLink }
            ],
            click: bird.mapLink,
            title: `${bird.species} spotted!`,
            topic: bird.topic
        })
        expect(sentMessage()).toContain(`${bird.date} | ${bird.time}`)
        expect(sentMessage()).not.toContain('RARE')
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
        await sendBirdNotification({ ...bird, notes: '' })

        expect(sentMessage()).toContain(`${seen}.`)
        expect(sentMessage()).not.toContain('Notes:')
        expect(
            fetchMock.callHistory.calls('begin:https://router.project-osrm.org')
        ).toHaveLength(0)
    })

    it.each([{ lat: 50.8 }, { lon: -1.2 }])(
        'should not route with only one coordinate: %j',
        async coords => {
            await sendBirdNotification({ ...bird, ...coords })

            expect(
                fetchMock.callHistory.calls(
                    'begin:https://router.project-osrm.org'
                )
            ).toHaveLength(0)
        }
    )

    it('should not add a suffix when routing fails', async () => {
        fetchMock.get('begin:https://router.project-osrm.org', 500)

        await sendBirdNotification({ ...bird, lat: 50.8, lon: -1.2 })

        expect(sentMessage()).toContain(`${seen}.`)
    })

    it.each(['rare-birding', 'e-bird-rare'])(
        'should mark %s birds as high priority and include notes',
        async topic => {
            await sendBirdNotification({
                ...bird,
                notes: 'ad male',
                time: '',
                topic
            })

            expect(sentMessage()).toContain(`${bird.date} | RARE`)
            expect(sentMessage()).toContain('Notes: ad male')
            expect(
                fetchMock.callHistory.lastCall()?.options.headers
            ).toMatchObject({
                priority: '5'
            })
        }
    )

    it('should log and not cache if sending fails', async () => {
        const error = new Error('Network down')
        fetchMock.removeRoutes()
        fetchMock.post('begin:https://ntfy.sh', { throws: error })

        await sendBirdNotification(bird)

        expect(console.error).toHaveBeenCalledWith(
            'Failed to send bird notification',
            error
        )
        expect(mockRedisClient.set).not.toHaveBeenCalled()
    })
})
