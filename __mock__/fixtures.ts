import type {
    BirdData,
    ObservationLogEntry,
    SunriseSunsetResponse
} from '../types'

export const mockBirdData: BirdData[] = [
    {
        count: '2',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: 'rh.',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Goldeneye',
        time: '19:05',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: 'ad fem. SU150086',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Marsh Harrier',
        time: '19:05',
        topic: 'test'
    },
    {
        count: '2',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: 'rh.',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Goosander',
        time: '19:03',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: '',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Common Sandpiper',
        time: '19:03',
        topic: 'test'
    },
    {
        count: '2',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: '',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Green Sandpiper',
        time: '19:03',
        topic: 'test'
    },
    {
        count: '5',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: '3x adult, 2x 1cy.',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Common Gull',
        time: '19:03',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: 'Female-type.',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Ruddy Duck',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '7',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.7179092289625,-1.5905771653427738',
        notes: '4 west, 3 east.',
        observer: 'H Tern',
        siteName: 'Milford Shelter',
        species: 'Common Scoter',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.7179092289625,-1.5905771653427738',
        notes: 'East.',
        observer: 'H Tern',
        siteName: 'Milford Shelter',
        species: 'Eurasian Whimbrel',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '9',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.7179092289625,-1.5905771653427738',
        notes: 'East.',
        observer: 'H Tern',
        siteName: 'Milford Shelter',
        species: 'Black-tailed Godwit',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '100',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.7179092289625,-1.5905771653427738',
        notes: "Minimum. In addition, around 40 unidentified auks, but given all those close enough were Razorbill it's probable the others were too.",
        observer: 'H Tern',
        siteName: 'Milford Shelter',
        species: 'Razorbill',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '2',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.7179092289625,-1.5905771653427738',
        notes: 'ad and 1cy. East.',
        observer: 'H Tern',
        siteName: 'Milford Shelter',
        species: 'Kittiwake',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '2',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
        notes: 'ad male and fem.',
        observer: 'H Tern',
        siteName: 'Blashford Lakes - Ibsley Water',
        species: 'Yellow-legged Gull',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '150',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.7179092289625,-1.5905771653427738',
        notes: 'mostly ad.',
        observer: 'H Tern',
        siteName: 'Milford Shelter',
        species: 'Gannet',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.93410442581405,-1.7167591959503101',
        notes: '',
        observer: 'H Tern',
        siteName: 'Leaden Hall, NF',
        species: 'Fieldfare',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '2',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.93410442581405,-1.7167591959503101',
        notes: '',
        observer: 'H Tern',
        siteName: 'Leaden Hall, NF',
        species: 'Ring Ouzel',
        time: '18:55',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.79811823462688,-1.419604517210476',
        notes: 'Perched on yacht mast.',
        observer: 'D G Heron',
        siteName: 'Gilbury Hard, Beaulieu River',
        species: 'Peregrine',
        time: '18:00',
        topic: 'test'
    },
    {
        count: '52',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.82430184980622,-1.27730607414604',
        notes: 'In large field just east of Solent Breezes.',
        observer: 'J Kite',
        siteName: 'Chilling Cliffs',
        species: 'Egyptian Goose',
        time: '14:45',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.82430184980622,-1.27730607414604',
        notes: 'In with the Egyptian Geese; thanks to John Ex for earlier report.',
        observer: 'J Kite',
        siteName: 'Chilling Cliffs',
        species: 'Ruddy Shelduck',
        time: '14:45',
        topic: 'test'
    },
    {
        count: '4',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.8247197313646,-1.3482873721053186',
        notes: '',
        observer: 'D G Heron',
        siteName: 'Ashlett Mill Pond',
        species: 'Greenshank',
        time: '12:45',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.8247197313646,-1.3482873721053186',
        notes: '',
        observer: 'D G Heron',
        siteName: 'Ashlett Mill Pond',
        species: 'Yellow-legged Gull',
        time: '12:45',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.8247197313646,-1.3482873721053186',
        notes: '',
        observer: 'D G Heron',
        siteName: 'Ashlett Creek',
        species: 'Marsh Harrier',
        time: '12:45',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.8247197313646,-1.3482873721053186',
        notes: '',
        observer: 'D G Heron',
        siteName: 'Ashlett Mill Pond',
        species: 'Kingfisher',
        time: '12:45',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.8247197313646,-1.3482873721053186',
        notes: '',
        observer: 'D G Heron',
        siteName: 'Ashlett Creek',
        species: 'Peregrine',
        time: '12:45',
        topic: 'test'
    },
    {
        count: '10',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.74467370693792,-1.5336511279685',
        notes: '',
        observer: 'M Teal',
        siteName: 'Normandy Marsh/Lagoon',
        species: 'Spoonbill',
        time: '12:13',
        topic: 'test'
    },
    {
        count: '8',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.87882639697414,-1.3759611621791625',
        notes: '',
        observer: 'C R Finch',
        siteName: 'Weston Shore, Southampton',
        species: 'Dark-bellied Brent Goose',
        time: '12:00',
        topic: 'test'
    },
    {
        count: '14',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.86998288976105,-1.4045017037398353',
        notes: 'Flying towards fields at Dibden Bay.',
        observer: 'D G Heron',
        siteName: 'Hythe Marina',
        species: 'Greylag Goose',
        time: '11:45',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.82430184980622,-1.27730607414604',
        notes: 'Adult with greylag flock.',
        observer: 'K Merlin',
        siteName: 'Brownwich',
        species: 'Greater White-fronted Goose',
        time: '11:28',
        topic: 'test'
    },
    {
        count: '8',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.92511218954499,-1.7168137503700747',
        notes: 'Regular here but more than usual today.',
        observer: 'G H K Swift',
        siteName: 'Ashley Walk',
        species: 'Red Kite',
        time: '11:00',
        topic: 'test'
    },
    {
        count: '4',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=50.92511218954499,-1.7168137503700747',
        notes: 'Regular here.',
        observer: 'G H K Swift',
        siteName: 'Ashley Walk',
        species: 'Raven',
        time: '11:00',
        topic: 'test'
    },
    {
        count: '1',
        date: '21/10/26',
        mapLink:
            'https://www.google.com/maps/search/?api=1&query=51.08175246812347,-0.8592916261734277',
        notes: '',
        observer: 'L Linnet',
        siteName: 'Woolmer Forest',
        species: 'Chiffchaff',
        time: '',
        topic: 'test'
    }
]

export const mockObservationLogEntries: ObservationLogEntry[] = [
    {
        decision: 'filtered',
        reason: 'cached',
        detail: 'goldeneye',
        data: {
            count: '2',
            date: '21/10/26',
            mapLink:
                'https://www.google.com/maps/search/?api=1&query=50.87130887612731,-1.788197176595123',
            notes: 'rh.',
            observer: 'H Tern',
            siteName: 'Blashford Lakes - Ibsley Water',
            species: 'Goldeneye',
            time: '19:05',
            topic: 'test'
        }
    },
    {
        decision: 'filtered',
        reason: 'private-location',
        detail: 'Notes: "Female on garden feeder."',
        data: {
            count: '1',
            date: '28/11/26',
            mapLink:
                'https://www.google.com/maps/search/?api=1&query=50.85178,-1.17914',
            notes: 'Female on garden feeder.',
            observer: 'F Rook',
            siteName: 'Fareham',
            species: 'Blackcap',
            time: '07:05',
            topic: 'test'
        }
    },
    {
        decision: 'filtered',
        reason: 'private-location',
        detail: 'Site: "Home, Romsey"',
        data: {
            count: '2',
            date: '28/11/26',
            mapLink:
                'https://www.google.com/maps/search/?api=1&query=50.98912,-1.49964',
            notes: '',
            observer: 'F Rook',
            siteName: 'Home, Romsey',
            species: 'Brambling',
            time: '07:00',
            topic: 'test'
        }
    },
    {
        decision: 'filtered',
        reason: 'life-list-match',
        detail: 'Matched "chiffchaff" to "common chiffchaff"',
        data: {
            count: '1',
            date: '21/10/26',
            mapLink:
                'https://www.google.com/maps/search/?api=1&query=51.08175246812347,-0.8592916261734277',
            notes: '',
            observer: 'L Linnet',
            siteName: 'Woolmer Forest',
            species: 'Chiffchaff',
            time: '',
            topic: 'test'
        }
    },
    {
        decision: 'passed',
        data: {
            count: '8',
            date: '21/10/26',
            mapLink:
                'https://www.google.com/maps/search/?api=1&query=50.92511218954499,-1.7168137503700747',
            notes: 'Regular here but more than usual today.',
            observer: 'G H K Swift',
            siteName: 'Ashley Walk',
            species: 'Red Kite',
            time: '11:00',
            topic: 'test'
        }
    }
]

export const mockSites = [
    {
        gridRef: 'SU68',
        siteName: 'Langstone Harbour Entrance'
    },
    {
        gridRef: 'SU4904',
        siteName: 'Hook Links, Hook-with-Warsash'
    },
    {
        gridRef: 'SZ306918',
        siteName: 'Avon Flood, Keyhaven'
    },
    { gridRef: 'SU48220593', siteName: 'Hamble Common' },
    {
        gridRef: 'SU5330802544',
        siteName: 'Titchfield Haven National Nature Reserve'
    }
] as const

export const mockSunriseSunsetData: SunriseSunsetResponse = {
    civil_twilight_begin: '2026-10-21T06:12:03+00:00',
    civil_twilight_end: '2026-10-21T17:26:43+00:00',
    first_light: '2026-10-21T04:54:52+00:00',
    last_light: '2026-10-21T18:43:54+00:00'
}
