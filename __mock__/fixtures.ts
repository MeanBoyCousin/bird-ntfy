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

export const mockBirdNewsHTML = `
<table>
    <thead>
        <tr><th Class="date">Date</th><th class="species">Species</th><th Class="site">Site</th><th class="count">Count</th><th Class="observer">Observer</th></tr>
    </thead>
    <tbody>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=158">Marsh Harrier</a></td><td><a href="site.aspx?site_id=804">Blashford Lakes - Ibsley Water</a></td><td>2</td><td><a href="observer.aspx?observer_id=9001" title="Avery Lark">A Lark</a></td></tr>
        <tr class=" notes"><td>15:30<br></td><td colspan="4">There was also a murmuration of c300 starlings that formed over Ibsley Water and flew for several minutes before disappearing to the west. Never seen one at Blashford before, not confident in my ability to estimate number of birds. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=84">Goosander</a></td><td><a href="site.aspx?site_id=804">Blashford Lakes - Ibsley Water</a></td><td>51</td><td><a href="observer.aspx?observer_id=9001" title="Avery Lark">A Lark</a></td></tr>
        <tr class="odd notes"><td>15:30<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=346">Great White Egret</a></td><td><a href="site.aspx?site_id=804">Blashford Lakes - Ibsley Water</a></td><td>1</td><td><a href="observer.aspx?observer_id=9001" title="Avery Lark">A Lark</a></td></tr>
        <tr class=" notes"><td>15:00<br></td><td colspan="4"></td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=126">Kingfisher</a></td><td><a href="site.aspx?site_id=375">Blashford Lakes - Ivy Lake</a></td><td>1</td><td><a href="observer.aspx?observer_id=9001" title="Avery Lark">A Lark</a></td></tr>
        <tr class="odd notes"><td>12:30<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=82">Goldeneye</a></td><td><a href="site.aspx?site_id=804">Blashford Lakes - Ibsley Water</a></td><td>3</td><td><a href="observer.aspx?observer_id=9001" title="Avery Lark">A Lark</a></td></tr>
        <tr class=" notes"><td>11:00<br></td><td colspan="4">2m, 1f. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=249">Snipe</a></td><td><a href="site.aspx?site_id=714">Titchfield Haven</a></td><td>8</td><td><a href="observer.aspx?observer_id=9002" title="Blake Wren">B Wren</a></td></tr>
        <tr class="odd notes"><td></td><td colspan="4">South Scrape. </td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=6">Avocet</a></td><td><a href="site.aspx?site_id=714">Titchfield Haven</a></td><td>2</td><td><a href="observer.aspx?observer_id=9002" title="Blake Wren">B Wren</a></td></tr>
        <tr class=" notes"><td>11:05<br></td><td colspan="4">South Scrape. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=163">Mediterranean Gull</a></td><td><a href="site.aspx?site_id=1398">Sophie&#39;s Pond, Netley</a></td><td>1</td><td><a href="observer.aspx?observer_id=9003" title="Casey Robin Finch">C R Finch</a></td></tr>
        <tr class="odd notes"><td>10:00<br></td><td colspan="4">2w. Hybrid Med/BHGull. </td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=244">Shoveler</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>9</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class=" notes"><td>10:15<br></td><td colspan="4">Only an occasional visitor here so 9 is quite exceptional. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=178">Oystercatcher</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>2</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class="odd notes"><td>10:15<br></td><td colspan="4">2 feeding in horse field. </td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=22">Black-tailed Godwit</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>48</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class=" notes"><td>10:15<br></td><td colspan="4"></td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=299">Woodcock</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>1</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class="odd notes"><td>10:15<br></td><td colspan="4">First record for Ashlett, flushed from hedge, obviously a day roost. </td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=249">Snipe</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>1</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class=" notes"><td>10:15<br></td><td colspan="4">Flushed from field by water treatment plant. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=100">Greenshank</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>2</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class="odd notes"><td>10:15<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=254">Sparrowhawk</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>1</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class=" notes"><td>10:15<br></td><td colspan="4">With prey. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=126">Kingfisher</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>1</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class="odd notes"><td>10:15<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=197">Raven</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>1</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class=" notes"><td>10:15<br></td><td colspan="4"></td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=70">Firecrest</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>2</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class="odd notes"><td>10:15<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=262">European Stonechat</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>1</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class=" notes"><td>10:15<br></td><td colspan="4">fem. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=106">Grey Wagtail</a></td><td><a href="site.aspx?site_id=15">Ashlett Creek</a></td><td>1</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
        <tr class="odd notes"><td>10:15<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=73">Gannet</a></td><td><a href="site.aspx?site_id=992">Winchester</a></td><td>1</td><td><a href="observer.aspx?observer_id=9005" title="Ellis Jay Plover">E J Plover</a></td></tr>
        <tr class=" notes"><td>10:15<br></td><td colspan="4">Flying north over M3 while watching my granddaughter play football at King George playing fields. <a href="map.aspx?grid_ref=SU493285">SU493285</a>. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=650">Dark-bellied Brent Goose</a></td><td><a href="site.aspx?site_id=756">Weston Shore, Southampton</a></td><td>54</td><td><a href="observer.aspx?observer_id=9003" title="Casey Robin Finch">C R Finch</a></td></tr>
        <tr class="odd notes"><td>08:30<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=145">Little Gull</a></td><td><a href="site.aspx?site_id=1685">Weston Sailing Club</a></td><td>2</td><td><a href="observer.aspx?observer_id=9006" title="Frankie Rook">F Rook</a></td></tr>
        <tr class=" notes"><td>09:09<br></td><td colspan="4">ad. Close inshore flying weakly south. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=91">Great Northern Diver</a></td><td><a href="site.aspx?site_id=1685">Weston Sailing Club</a></td><td>1</td><td><a href="observer.aspx?observer_id=9003" title="Casey Robin Finch">C R Finch</a></td></tr>
        <tr class="odd notes"><td>08:07<br></td><td colspan="4">2nd bird . </td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=91">Great Northern Diver</a></td><td><a href="site.aspx?site_id=756">Weston Shore, Southampton</a></td><td>1</td><td><a href="observer.aspx?observer_id=9003" title="Casey Robin Finch">C R Finch</a></td></tr>
        <tr class=" notes"><td>07:40<br></td><td colspan="4">Going towards Itchen in front of Dock Head. Lost in poor light. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=31">Bittern</a></td><td>Hamble Common</td><td>1</td><td><a href="observer.aspx?observer_id=9002" title="Blake Wren">B Wren</a></td></tr>
        <tr class="odd notes"><td>07:30<br></td><td colspan="4">Site not linked. </td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=255">Spoonbill</a></td><td><a href="site.aspx?site_id=9901">Lymington &amp; Keyhaven Marshes</a></td><td>  c50  </td><td><a href="observer.aspx?observer_id=9001" title="Avery Lark">A Lark</a></td></tr>
        <tr class=" notes"><td>07:15<br></td><td colspan="4">Roosting on Fishtail &amp; Keyhaven lagoons. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=46">Cattle Egret</a></td><td><a href="site.aspx?site_id=9902">Test Valley</a></td><td>3</td><td><a href="observer.aspx?observer_id=9005" title="Ellis Jay Plover">E J Plover</a></td></tr>
        <tr class="odd notes"><td>07:10<br></td><td colspan="4">With cattle at SU12345. </td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=31">Blackcap</a></td><td><a href="site.aspx?site_id=9903">Fareham</a></td><td>1</td><td><a href="observer.aspx?observer_id=9006" title="Frankie Rook">F Rook</a></td></tr>
        <tr class=" notes"><td>07:05<br></td><td colspan="4">Female on garden feeder. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=31">Brambling</a></td><td><a href="site.aspx?site_id=9904">Home, Romsey</a></td><td>2</td><td><a href="observer.aspx?observer_id=9006" title="Frankie Rook">F Rook</a></td></tr>
        <tr class="odd notes"><td>07:00<br></td><td colspan="4"></td></tr>
        <tr><td>28/11/26</td><td><a href="species.aspx?species_id=31">Hawfinch</a></td><td><a href="site.aspx?site_id=9905">Bentley Wood</a></td></tr>
        <tr class=" notes"><td>06:55<br></td><td colspan="4">Row missing count and observer cells. </td></tr>
        <tr class="odd"><td>28/11/26</td><td><a href="species.aspx?species_id=31">Waxwing</a></td><td><a href="site.aspx?site_id=9906">Basingstoke</a></td><td>12</td><td><a href="observer.aspx?observer_id=9004" title="Dana Grey Heron">D G Heron</a></td></tr>
    </tbody>
</table>
`.replace(/>\s+</g, '><')
