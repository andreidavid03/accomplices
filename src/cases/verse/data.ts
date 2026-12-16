import type { CaseFile } from '../../engine/types'

/**
 * THE LAST VERSE
 * A fiction built on the 1948 Somerton Man ("Tamám Shud") case.
 * Every person, place and motive here is invented; the debrief says what was real.
 */
export const verse: CaseFile = {
  id: 'verse',
  number: 'III',
  title: 'The Last Verse',
  tagline: 'No name, no labels, and two words torn from a book of poems.',
  era: 'December 1949',
  place: 'Marlow Sands, South Australia',
  difficulty: 5,
  minutes: 110,
  inspiredBy: 'the 1948 Somerton Man mystery',
  theme: { accent: '#ff9d6b', accent2: '#5b6fb8', ink: '#fff1e6', glow: '#ffd2a8', shader: 2 },
  cover: 'verse.beach',

  intro: [
    {
      scene: 'verse.beach',
      caption: 'Marlow Sands · Thursday 1 December 1949 · 6:30 a.m.',
      text: [
        'A man is sitting against the seawall at the foot of the esplanade steps, legs crossed at the ankle, as if he had come down to watch the sun rise and dozed off.',
        'He has been dead since the evening before.',
      ],
    },
    {
      scene: 'verse.beach',
      caption: 'The foot of the steps',
      text: [
        'A good suit, pressed. Polished shoes. A comb, a box of matches, half a packet of cigarettes. No wallet, no papers, no hat.',
        'Every label has been cut out of every garment he is wearing. Nobody in Marlow Sands knows his face. Nobody anywhere has reported him missing.',
      ],
    },
    {
      scene: 'verse.propertyroom',
      caption: 'Marlow Sands Police Station · four days later',
      text: [
        'The local sergeant has run out of ideas and asked the city for detectives. The city has sent two.',
        '"{A}. {B}. I have a dead man with no name, a doctor who cannot say what killed him, and a town that wants its beach back. Tell me who he is. I shall be grateful for anything after that."',
      ],
    },
  ],

  chapters: [
    {
      id: 'seawall',
      title: 'The Man on the Seawall',
      brief: [
        'Start with him. The beach where he was found, and the table in the property room where everything he owned is laid out.',
        'Someone went to great trouble to make this man nobody. Look at what they took. Then look for what they missed.',
      ],
      goals: [
        { flag: 'ev.posture', text: 'The beach: see where and how he was found' },
        { flag: 'ev.labels', text: 'Property room: examine his clothes' },
        { flag: 'ev.scrap', text: 'Property room: go through every pocket' },
        { flag: 'dd.erased', text: 'On the board: who removed the labels, and who hid the scrap?' },
      ],
      outro: [
        'Somebody cut the name out of everything he wore. But they did not find the little pocket sewn inside his waistband, or the scrap of paper rolled up tight inside it.',
        'Two words in a language neither of you reads, in a typeface from a book. He hid them. That means they mattered to him more than his name.',
      ],
      moment: {
        kind: 'fireside',
        prompt: 'If you had to disappear for a week without saying why, where would your partner look for you first?',
        follow: 'And would they be right?',
      },
    },
    {
      id: 'book',
      title: 'The Book',
      brief: [
        'On Friday a motor dealer named Prosper Harkness walked into the station with a book of poems he had found on the back seat of his Hillman, parked on the esplanade above the steps.',
        'The last page has a piece torn out of it. And pencilled inside the back cover there is a telephone number.',
      ],
      goals: [
        { flag: 'ev.book', text: 'The beach: look at the car, and the book that was left in it' },
        { flag: 'dd.samebook', text: 'On the board: does the scrap belong to the book?' },
        { flag: 'pr.prosper.night', text: 'Find out where Prosper Harkness really was that evening' },
        { flag: 'tp.gray.arrival', text: 'Meet the gentleman from Canberra' },
        { flag: 'pz.ward', text: 'Compare your private files: where did the book come from?' },
      ],
      dossier: 'ward',
      outro: [
        'The scrap fits the tear. The dead man carried this book, and the telephone number in it rings in the house directly above where he died.',
        'A nurse who says she has never seen it. A husband who lied about his evening. And a quiet man from the Commonwealth who would very much like the book handed over, because, he says, those pencilled letters are a foreign cipher.',
      ],
      moment: {
        kind: 'poll',
        id: 'verse-1',
        prompt: 'Who knows more than they are telling you?',
        options: 'suspects',
      },
    },
    {
      id: 'tamam',
      title: 'Tamám Shud',
      brief: [
        'Mr. Gray wants the book by tonight. Sergeant Callan has told him the paperwork will take until tomorrow, and winked at you.',
        'Somebody in the Harkness house has seen that book before. Start there. Then read what is written in it.',
      ],
      goals: [
        { flag: 'pr.jo.book', text: 'Get Jo Harkness to tell you whose book it is' },
        { flag: 'pz.cipher', text: 'The Harkness parlour: read the pencilled lines' },
      ],
      outro: [
        'Three faint lines from 1945 that were never a love letter. And one fresh one, written this week by a dying man\'s hand, addressed to the only other living person who could read it.',
        'He lives. Ask the cloakroom.',
      ],
      moment: {
        kind: 'fireside',
        prompt: 'Jo and Ned had a cipher only two people in the world could read. What is yours? A word, a look, a joke nobody else gets.',
        follow: 'Where did it come from?',
      },
    },
    {
      id: 'cloakroom',
      title: 'The Cloakroom',
      brief: [
        'There is one cloakroom in Marlow Sands, at the railway station. But the attendant gives nothing out without a ticket, not even to detectives.',
        'He was a careful man. If he checked a bag, he kept the stub somewhere. Go back through his things.',
      ],
      goals: [
        { flag: 'ev.keane', text: 'Find the stub, and open his suitcase' },
        { flag: 'ev.clipping', text: 'Find what he was carrying about Mr. Gray' },
        { flag: 'pz.valise', text: 'Open the valise checked the day before' },
        { flag: 'dd.poison', text: 'On the board: what killed him?' },
        { flag: 'dd.flask', text: 'On the board: whose flask was on the beach?' },
        { flag: 'pz.kestrel', text: 'Compare your private files: the night the lieutenant was lost' },
      ],
      dossier: 'kestrel',
      outro: [
        'He has a name now. Tom Keane, once a sergeant of Signals, lately an instrument maker.',
        'And the gentleman who arrived from Canberra on Saturday to investigate his death had a bag in this cloakroom since the Tuesday before it.',
      ],
      moment: {
        kind: 'poll',
        id: 'verse-2',
        prompt: 'Who put the poison in his hand?',
        options: 'suspects',
      },
    },
    {
      id: 'finished',
      title: 'It Is Finished',
      brief: [
        'You know who the dead man is. You very nearly know who the living one is.',
        'There is one person in Marlow Sands who nursed Lieutenant Edmund Fallon for eleven weeks in 1945 and would know him in the dark.',
      ],
      goals: [
        { flag: 'dd.ned', text: 'On the board: who is Mr. Gray?' },
        { flag: 'dd.tailor', text: 'On the board: what cut the labels?' },
        { flag: 'pr.pike.digitalis', text: 'Get the chemist to open his poisons book' },
        { flag: 'dd.early', text: 'On the board: when did Gray really arrive?' },
        { flag: 'pr.jo.gray', text: 'Show Jo Harkness the photograph' },
        { flag: 'tp.gray.reckoning', text: 'Put it to Mr. Gray' },
      ],
      outro: [
        'A man is dead on a beach because he was the last person who could say that Mr. Gray of the security service used to be somebody else, and what that somebody sold.',
        'Gray has not denied it. He has done something worse. He has made you an offer.',
      ],
    },
  ],

  locations: [
    {
      id: 'beach',
      name: 'Marlow Sands',
      sub: 'The seawall, below the esplanade',
      scene: 'verse.beach',
      ambience: 'shore',
      weather: 'dust',
      dark: 0.38,
      intro: ['Dawn, and already warm. The tide has been in and out eight times since he sat down here. The place still has the look of somewhere a thing has happened.'],
      hotspots: [
        {
          id: 'place', x: 640, y: 640, label: 'Where he sat',
          text: [
            'Against the seawall, a yard from the steps, facing the water. Legs out, ankles crossed, left arm along his side. A half-smoked cigarette had fallen from his lips onto his lapel and gone out there.',
            'No sign that he struggled, or tried to rise, or was moved. Whatever happened to him, he sat still for it.',
          ],
          grants: ['ev.posture'],
        },
        {
          id: 'kelp', x: 900, y: 760, label: 'Something in the kelp',
          text: [
            'In the weed along the tide line, four yards from where he sat: a silver screw-cap, the kind that closes a pocket flask. The tide has rolled it about but not far.',
            'Engraved round the rim, very small: "Sigs — 1944".',
          ],
          grants: ['ev.flaskcap'],
        },
        {
          id: 'prints', x: 420, y: 740, label: 'The dry sand',
          text: ['Above the tide line the sand keeps a record for days. The constable who came first had the wit to sketch it before the crowd arrived.', 'Two sets of men\'s shoes come down the steps together. One set goes back up alone.'],
        },
        {
          id: 'shop', x: 1330, y: 300, label: 'A lit shop window',
          text: ['Across the esplanade, directly opposite the head of the steps: "A. PIKE — DISPENSING CHEMIST". He keeps his window lit until nine.', 'From behind that counter you can see every person who goes down to the sand.'],
        },
        {
          id: 'car', x: 1010, y: 330, label: 'A grey Hillman', requires: ['ch.1'],
          text: [
            'Parked where it is always parked, outside the first house on the esplanade, with the rear window wound down for the heat.',
            'Mr. Harkness found a book on the back seat on Thursday and thought nothing of it until he read Friday\'s paper. It is on the bonnet now, in a police envelope, waiting for you.',
          ],
          grants: ['ev.book'],
        },
        {
          id: 'house', x: 1130, y: 200, label: 'The first house',
          text: ['A weatherboard bungalow with a sea view and a brass plate: "Sister J. Harkness — District Nurse".', 'From its front gate to the place where the man died is forty paces and eleven steps.'],
        },
      ],
    },
    {
      id: 'propertyroom',
      name: 'The Property Room',
      sub: 'Marlow Sands Police Station',
      scene: 'verse.propertyroom',
      ambience: 'room',
      weather: 'dust',
      intro: ['A back room with a ceiling fan and a trestle table. Sergeant Callan has laid the dead man\'s things out in the order they came off him.'],
      hotspots: [
        {
          id: 'clothes', x: 560, y: 560, label: 'His clothes',
          text: [
            'A double-breasted grey suit, a white shirt, a knitted pullover, a tie. All good quality, all clean.',
            'Turn any of it inside out. Where the maker\'s label should be there is a neat little absence: the stitches snipped, the label lifted away.',
          ],
          grants: ['ev.labels'],
        },
        {
          id: 'trousers', x: 820, y: 590, label: 'The trousers',
          text: [
            'The pockets were empty when he was found. But run a thumb along the inside of the waistband, to the right of the fly. There is a second, tiny pocket there, home-made, sewn with orange thread.',
            'Inside it, rolled as tight as a cigarette paper: a scrap torn from a printed page.',
          ],
          grants: ['ev.scrap'],
        },
        {
          id: 'report', x: 1180, y: 560, label: "The doctor's report",
          text: ['Two typed pages from the Government pathologist, who is plainly annoyed with the body for not telling him more.'],
          grants: ['ev.autopsy'],
        },
        {
          id: 'ticket', x: 1010, y: 610, label: 'A railway ticket',
          text: ['A second-class single from the city to Marlow Road, dated Wednesday 30 November, clipped. So he came by the morning train on the day he died.', 'He bought no return.'],
        },
        {
          id: 'hands', x: 330, y: 420, label: "The sergeant's notes on the body",
          text: ['"Age about 45. Hands: fine scars across the fingertips of both, and a hard callus on the right thumb, such as comes from years with small tools. A watchmaker? An instrument fitter?"', '"Calves very developed. Toes pinched to a point, as from narrow boots. A dancer, or a soldier."'],
        },
        {
          id: 'cigarettes', x: 700, y: 640, label: 'The cigarette packet', requires: ['pz.cipher'],
          text: [
            'Ask the cloakroom. You go back to the trestle and take everything apart again.',
            'The cigarettes are a dearer brand than the packet they are in: somebody gave him those. And behind the foil, folded to the size of a postage stamp, is a numbered stub: "S.A.R. — MARLOW ROAD — CLOAK ROOM — No. 4107".',
          ],
          grants: ['ev.stub'],
        },
      ],
    },
    {
      id: 'parlour',
      name: 'The Harkness House',
      sub: 'No. 1, The Esplanade',
      scene: 'verse.parlour',
      requires: ['ev.book'],
      ambience: 'shore',
      weather: 'dust',
      intro: ['A front room kept for visitors. A wireless, a piano nobody plays, a window full of sea. Sister Harkness has not asked you to sit.'],
      hotspots: [
        {
          id: 'phone', x: 320, y: 540, label: 'The telephone',
          text: ['The number on the dial card is Marlow 239. It is the number pencilled inside the back cover of the dead man\'s book.', 'It is the district nurse\'s line. People ring it at all hours.'],
        },
        {
          id: 'shelf', x: 620, y: 300, label: 'The bookshelf',
          text: ['Poetry, kept in strict alphabetical order by a tidy mind: Blake, Browning, Burns, Keats. Then a gap the width of one slim volume. Then Kipling, Lawson.', 'Whatever stood between Keats and Kipling has been gone long enough for the dust to settle in its place. She has never filled it.'],
        },
        {
          id: 'jug', x: 1010, y: 420, label: 'A jug on the mantel',
          text: ['A toby jug, the sort of place a man hides things from his wife in plain sight. It is stuffed with totalisator tickets.', 'The top dozen are from the Wayville trots, Wednesday 30 November.'],
          grants: ['ev.slips'],
        },
        {
          id: 'bag', x: 1300, y: 640, label: "A nurse's bag",
          text: ['A black district nurse\'s bag, open by the door. Dressings, a thermometer, a hypodermic case.', 'And a brown bottle: "Tinct. Digitalis". Half the old hearts in Marlow Sands are kept beating out of this bag.'],
        },
        {
          id: 'photo', x: 820, y: 400, label: 'A photograph',
          text: ['A small boy on the beach, squinting, holding up a crab. On the mount: "Robin, aged 3".', 'He has his mother\'s hair. He does not much resemble the man of the house.'],
        },
        {
          id: 'page', x: 760, y: 640, label: "The book's last pages", requires: ['pr.jo.book'],
          text: ['Jo Harkness has put the book down on the table between you, open at the back, and stepped away from it as though it might go off.', 'Four lines of capitals in soft pencil: three so faint they have nearly rubbed away, and one new and black.'],
          puzzle: 'cipher',
        },
      ],
    },
    {
      id: 'cloakroom',
      name: 'The Cloak Room',
      sub: 'Marlow Road railway station',
      scene: 'verse.cloakroom',
      requires: ['pz.cipher'],
      ambience: 'room',
      weather: 'dust',
      intro: ['A counter, a brass bell, and racks of other people\'s luggage going back years. Mrs. Tregenza presides over it like a customs officer.'],
      hotspots: [
        {
          id: 'ledger', x: 520, y: 560, label: 'The cloak room ledger',
          text: ['Every article in, every article out, in Mrs. Tregenza\'s copperplate. She turns it round on the counter for you with one finger.'],
          grants: ['ev.cloakledger'],
        },
        {
          id: 'suitcase', x: 900, y: 420, label: 'A brown suitcase, No. 4107', requires: ['ev.stub'],
          text: [
            'She matches the stub to the tag and lifts it down. Brown fibre, the maker\'s label scraped off the lid.',
            'Inside: shirts, a razor, a card of orange waxed thread, a fitter\'s roll of small tools. The labels are cut from most of the clothes. But not from all of them.',
          ],
          grants: ['ev.keane'],
        },
        {
          id: 'lining', x: 980, y: 480, label: 'The lid pocket', requires: ['ev.keane'],
          text: ['In the elastic pocket inside the lid: a newspaper cutting, folded once. And under it a photograph on stiff card, the corners soft from being carried.'],
          grants: ['ev.clipping', 'ev.unitphoto'],
        },
        {
          id: 'valise', x: 1240, y: 380, label: 'A pigskin valise', requires: ['ev.cloakledger'],
          text: ['Two racks along, a good pigskin valise with a three-wheel brass lock. The tag says E. GRAY, and the date on the tag is not the date he told you he arrived.', '"I can\'t give you that without his stub," says Mrs. Tregenza. "I can go and make the tea, though. I\'m a long time making tea."'],
          puzzle: 'valise',
        },
        {
          id: 'clock', x: 300, y: 220, label: 'The station clock',
          text: ['The morning train from the city gets in at 10.52. There is not another until the evening.', 'A stranger who stepped off it would have a whole day in Marlow Sands with nothing to do but wait.'],
        },
      ],
    },
  ],

  people: [
    {
      id: 'callan',
      name: 'Sergeant Roy Callan',
      role: 'Marlow Sands police',
      age: '51',
      suspect: false,
      portrait: { skin: '#d9a98a', hair: '#6a4a2a', hairStyle: 'short', outfit: 'uniform', cloth: '#20304a', accent: '#c9c9c9', bg: '#5b6fb8', age: 'mid', mood: 'calm', beard: 'moustache', hat: 'cap' },
      bio: ['Twenty-two years in the same seaside station. Knows every dog in Marlow Sands by name.', 'Sent for you himself.'],
      greeting: 'Glad of you. I have done what a sergeant can do, and it has got me a man with no name and a great many theories.',
      deflect: ['You\'d know better than I would what that means.', 'I\'ve looked at that till my eyes crossed. Nothing.', 'Not my department, that.'],
      topics: [
        {
          id: 'found', label: 'How he was found',
          lines: [
            'A: Who found him?',
            'S: A jeweller out for his swim at half past six. But a couple walking on the esplanade saw him the evening before, about eight, sitting just so. They took him for a drunk sleeping it off.',
            'S: And a woman came down the steps at eight and went straight back up again. They did not see her face.',
          ],
        },
        {
          id: 'labels', label: 'The missing labels', requires: ['ev.labels'],
          lines: [
            'B: Somebody cut every label.',
            'S: Every one on him. And cut them well: small tidy snips, close to the cloth. Not a knife. Not a man in a panic.',
            'S: I thought at first he had done it himself. People who mean to do away with themselves sometimes tidy up first. But a man does not cut out his own shirt label and then leave a railway ticket in his pocket.',
          ],
        },
        {
          id: 'gray', label: 'Mr. Gray', requires: ['ev.book'],
          lines: [
            'A: What do you make of the gentleman from Canberra?',
            'S: He turned up Saturday with a warrant card I am not cleared to read past the first line. Very pleasant. Says the lettering in the book is a Soviet cipher and our man was a courier, and that it is all his now.',
            'S: I have told him the property is logged and there are forms. There are no forms. I made them up. I wanted you to see it first.',
          ],
          aside: {
            to: 1,
            cue: 'Callan asks {A} to go out to the front desk and sign the property book. There is nothing in the property book to sign.',
            lines: [
              "S: Now. Just you, {B}. I'd sooner one person thought I was a fool than two.",
              'S: Thursday afternoon the switchboard put a trunk call through to me. A Mr. Gray, of the Commonwealth service. Asked very pleasant whether the man on the beach had any papers on him. "Any book," he said.',
              "S: Thursday. We didn't send the description to Canberra till Friday dinner time, and nobody in this town knew there was a book till Mr. Harkness walked in with it on Friday.",
              'B: Where was the call from?',
              "S: The girl couldn't say. A trunk line is a trunk line. I've twenty-two years in and a pension coming, and he has a warrant card I'm not cleared to read. You tell your partner. I'll not have heard you.",
            ],
            grants: ['ev.thursdaycall'],
          },
        },
        {
          id: 'town', label: 'The Harknesses', requires: ['ev.book'],
          lines: [
            'B: Tell us about the people in the first house.',
            'S: Sister Harkness is the district nurse. Came from Sydney after the war with a baby and a new husband. The town would walk into the sea for her.',
            'S: Him, I am less sure of. Sells motor cars. Owes money he thinks nobody knows about.',
          ],
        },
      ],
    },
    {
      id: 'jo',
      name: 'Josephine "Jo" Harkness',
      role: 'District nurse',
      age: '31',
      suspect: true,
      requires: ['ev.book'],
      portrait: { skin: '#edc9ae', hair: '#8a3f22', hairStyle: 'waves', outfit: 'blouse', cloth: '#2f5a6a', accent: '#e9e2d0', bg: '#6a4a5a', age: 'young', mood: 'wary' },
      bio: ['An army nursing sister in Sydney until 1945. Married Prosper Harkness in 1946.', 'One son, Robin, born February 1946.'],
      greeting: 'I can give you ten minutes. I have a confinement at Seaview Road and she will not wait for the police.',
      deflect: ['I don\'t know what you want me to say to that.', 'That means nothing to me.', 'No. I\'m sorry.'],
      topics: [
        {
          id: 'man', label: 'The man on the beach',
          lines: [
            'A: Have you seen the photograph in the paper? Do you know him?',
            'S: I looked at it for a long time, because one feels one ought. No. I do not know that man.',
            'N: It has the sound of a true answer. She seems almost surprised by it herself.',
          ],
        },
        {
          id: 'book', label: 'The book',
          lines: [
            'B: A book of poems was found in your husband\'s car. It has your telephone number in it.',
            'S: Half of Marlow Sands has my number written somewhere. I have never seen that book.',
          ],
          press: {
            evidence: 'book',
            lines: [
              'B: "For N. — remember LXX. — J." This is your handwriting, Sister. It is on the brass plate outside.',
              'N: She sits down then, after all.',
              'S: I gave that book to a man called Ned Fallon in a hospital in Sydney in March of 1945. He was a lieutenant in Signals and I was twenty-six and a fool.',
              'S: We wrote to each other in a cipher out of it. Ned made it up; ciphers were his trade. You took the last words of the book for a key. He said nobody ever reads to the end of anything.',
              'S: He was posted north in June. He never wrote. In September a sergeant came and told me he had been lost off Borneo. In February I had Robin. So you see why I have never seen that book.',
              'A: And the man on the beach?',
              'S: Is not Ned. I would know Ned in the dark. That is what frightens me. Who else had it?',
            ],
          },
        },
        {
          id: 'call', label: 'Wednesday evening', requires: ['pr.jo.book'],
          lines: [
            'A: A woman came down the steps at eight on Wednesday and went straight back up.',
            'S: A man rang at three. He said, "Sister Lyle? I have something of Ned\'s that you ought to see." Nobody has called me Sister Lyle since the war. I said the steps, at eight, because Prosper would be out.',
            'S: I went down. There was a man sitting against the wall with his chin on his chest. I thought, a drunk, and I thought, whoever rang has seen him and gone. I waited two minutes and went home.',
            'S: I am a nurse. I walked past a dying man and went home and did the ironing.',
          ],
        },
        {
          id: 'lines', label: 'The pencilled lines', requires: ['pz.cipher'],
          lines: [
            'B: "Schedules ready. Ferry steps, nine. Bring the balance."',
            'S: That is our cipher. That is his hand; he made his capitals like that, like an engineer.',
            'S: And that was never written to me. Schedules. He kept the cipher schedules for the whole section in a safe. I used to tease him that he was the most trusted man in Sydney.',
            'S: ...Who is he meeting at a ferry wharf, with something to sell?',
          ],
        },
        {
          id: 'gray', label: 'Mr. Gray', requires: ['ev.unitphoto'],
          lines: [
            'A: Have you met the Commonwealth officer who has come about the case?',
            'S: No. He has not called here. Sergeant Callan says he keeps to the hotel.',
          ],
          press: {
            evidence: 'unitphoto',
            lines: [
              'A: This was in the dead man\'s suitcase. Sydney, March 1945.',
              'N: She does not look at the officer seated in the centre. She looks at the sergeant standing on the right.',
              'S: Oh. Oh, that is Tom. Tom Keane. He was Ned\'s sergeant; he used to bring me Ned\'s letters on his bicycle. He was the one who came to tell me. He cried, and I thought, how kind.',
              'S: I did not know him in the paper. He had got so thin.',
              'A: And this newspaper cutting. The man he has ringed.',
              'N: She takes it to the window.',
              'S: He has grown a moustache. And he has spectacles now, and four years. He still stands with his weight on the left. That is the hip. I nursed that hip for eleven weeks.',
              'S: That is Ned. That is Ned Fallon, and he is alive, and he has been at the hotel for a week, and he has not come to see his son.',
            ],
            grants: ['ev.joident'],
          },
        },
      ],
    },
    {
      id: 'prosper',
      name: 'Prosper Harkness',
      short: 'Mr. Harkness',
      role: 'Motor dealer',
      age: '44',
      suspect: true,
      requires: ['ev.book'],
      portrait: { skin: '#e0b594', hair: '#2a2018', hairStyle: 'slick', outfit: 'suit', cloth: '#6a5a34', accent: '#b8452e', bg: '#6a4a2a', age: 'mid', mood: 'stern', jaw: 'square' },
      bio: ['Sells Hillmans and Humbers from a yard on the Marlow Road.', 'Brought the book to the police himself.'],
      greeting: 'I handed the thing in, didn\'t I? I could have put it in the dustbin. Bear that in mind.',
      deflect: ['What\'s that got to do with the price of fish?', 'Never seen it. Next.', 'You\'re wasting my time and I sell by the hour.'],
      topics: [
        {
          id: 'book', label: 'Finding the book',
          lines: [
            'A: When did you find it?',
            'S: Thursday morning, on the back seat. I leave the rear window down in this weather. I thought one of Jo\'s patients had left it. Then Friday the paper says they want a book with the end torn out, and I look, and the end\'s torn out.',
          ],
        },
        {
          id: 'night', label: 'Wednesday evening',
          lines: [
            'B: Where were you on Wednesday evening?',
            'S: Home. In that front room with the wireless on and my wife ten feet away. All evening.',
          ],
          press: {
            evidence: 'slips',
            lines: [
              'B: Twelve tote tickets from the Wayville trots, Wednesday the thirtieth. The last race went off at twenty past ten.',
              'S: ...Keep your voice down.',
              'S: All right. I was at the trots. I took the tram so the car would sit out the front where she could see it. I dropped forty quid. If Jo knew what I\'ve dropped this year she\'d take the boy and go.',
              'S: I got home near eleven. And if you want to know, that\'s the part that\'s had me awake. She was sitting in the dark with her coat on. She said she\'d been for a walk.',
            ],
          },
        },
        {
          id: 'jo', label: 'Your wife',
          lines: [
            'A: Did your wife know the dead man?',
            'S: My wife knows everybody. She\'s the nurse. If you\'re asking was there a fellow before me, of course there was a fellow before me, there was a war on. He\'s dead. It\'s nobody\'s business.',
          ],
          approach: {
            works: 'hard',
            hard: [
              "H: Your wife's telephone number is in a dead man's book, Mr. Harkness. Her business is our business now.",
              'S: ...All right. All right. Keep your voice down.',
              "S: There was a fellow. An officer, in Signals. She's never once said his name. But there's a photograph in her sewing box, under the tray, that she thinks I've never seen. Him in uniform on a hospital verandah, leaning on a stick.",
              "S: I've never asked her a thing about it. A man who sells cars learns when not to look under the bonnet.",
            ],
            soft: [
              'G: This must be very hard on the family, Mr. Harkness. Take your time.',
              "S: Don't soft-soap me. I do it for a living. Next question.",
            ],
            grants: ['ev.sewingbox'],
          },
        },
      ],
    },
    {
      id: 'gray',
      name: 'Mr. Edmund Gray',
      role: 'Commonwealth Investigation Service',
      age: '38',
      suspect: true,
      requires: ['ev.book'],
      portrait: { skin: '#dfc0a6', hair: '#5a5552', hairStyle: 'side', outfit: 'suit', cloth: '#3a3d44', accent: '#2a3a55', bg: '#4a556a', age: 'mid', mood: 'calm', beard: 'moustache', glasses: true, hat: 'homburg' },
      bio: ['An officer of the Commonwealth\'s security service. His warrant card is real.', 'Arrived, he says, on Saturday.'],
      greeting: 'Detectives. I am sorry to tread on your case. With luck I shall be off it, and it off your hands, by tomorrow.',
      deflect: ['I am afraid that is not something I can discuss.', 'Interesting. Not relevant, but interesting.', 'You will have to put that in writing, to Canberra.'],
      topics: [
        {
          id: 'arrival', label: 'Why you are here',
          lines: [
            'A: What is the Commonwealth\'s interest in a man on a beach?',
            'S: A man with no name and no labels, carrying a book with four lines of cipher in it, six hundred miles from a rocket range. You will understand that we take an interest.',
            'S: I came down from Canberra on Saturday, as soon as the description reached us. We believe he was a courier. I would like the book, please. It is of no use to you. Nobody will ever read those lines without the key.',
          ],
          press: {
            evidence: 'thursdaycall',
            lines: [
              'B: On Thursday afternoon you telephoned Sergeant Callan and asked whether the dead man had a book on him.',
              'B: Nobody knew there was a book until Friday. His description did not reach Canberra until Friday afternoon.',
              'N: He makes a short note in a small black book, without any hurry at all.',
              'S: My service has other sources than the State police, detective. That is rather the point of us.',
              'S: I shall mention to the sergeant that he talks a great deal. Do not let it trouble you.',
            ],
          },
        },
        {
          id: 'cipher', label: 'The cipher', requires: ['dd.samebook'],
          lines: [
            'B: You seem very sure it cannot be read.',
            'S: It is my trade. A keyed alphabet. Without the key phrase one might as well read tea leaves, and the key, you will have noticed, has been torn out of the book and destroyed.',
            'B: How do you know it was destroyed?',
            'S: ...One assumes. It was not on him.',
          ],
          press: {
            evidence: 'tuesdayask',
            lines: [
              'A: On Tuesday night you asked Mrs. Tregenza whether a thin man with a scraped brown case had come off the train. He came the next morning.',
              'N: For a moment he is perfectly still.',
              'S: Mrs. Tregenza has a remarkable memory for luggage. For days of the week, rather less.',
              'S: A homburg is not so very rare a hat, detective.',
              'N: He says it a fraction too quickly, and then looks at the window as though checking the weather.',
            ],
          },
        },
        {
          id: 'when', label: 'When you arrived', requires: ['ev.cloakledger'],
          lines: [
            'A: You told us you came down on Saturday.',
            'S: By the morning train. You may ask at my hotel.',
          ],
          press: {
            evidence: 'cloakledger',
            lines: [
              'A: Your valise went into the station cloakroom on Tuesday the twenty-ninth. A day before he died. Four days before you say you arrived.',
              'N: He takes off his spectacles and polishes them. It is the first unnecessary thing you have seen him do.',
              'S: An officer of my service is not obliged to account for his movements to the State police.',
              'S: But I should be careful, if I were you, about who else you show that ledger to.',
            ],
          },
        },
        {
          id: 'reckoning', label: 'Lieutenant Fallon', requires: ['dd.ned', 'dd.poison', 'dd.flask'],
          lines: [
            'B: Your flask. Your tablets. Your scissors. Your photograph, with his ring round it. Sister Harkness knew you by the way you stand.',
            'N: He is silent for some time. Then he smiles, quite warmly, like a man conceding a hand at cards.',
            'S: Tom was always thorough. He would have made a good officer. He came all this way to show a nurse a book, when he could have posted it to a newspaper. That was the sergeant in him: tell the family first.',
            'S: Now listen to me, because I am going to tell you what will happen. This is a security matter. By tomorrow noon the file will be closed, with or without your signatures. An unknown man, believed a foreign courier, died of natural causes on a beach. Nobody will hang for it. Nobody will even be asked.',
            'S: Or you may insist. In which case there will be an inquest, and at the inquest it will be necessary to explain who Sister Harkness is to me, and whose son a motor dealer has been raising, and the boy can read about it when he is old enough to read.',
            'S: I should not like that. I do not think you would. So. What do we say happened on the beach?',
          ],
        },
      ],
    },
    {
      id: 'pike',
      name: 'Aubrey Pike',
      short: 'Mr. Pike',
      role: 'Dispensing chemist',
      age: '63',
      suspect: true,
      portrait: { skin: '#ecd0b8', hair: '#c9c4bc', hairStyle: 'receding', outfit: 'labcoat', cloth: '#55636b', accent: '#6a8f7a', bg: '#4a6a5a', age: 'old', mood: 'wary', glasses: true },
      bio: ['Has kept the pharmacy opposite the steps since 1921.', 'Sees everything from behind his counter and prefers not to have.'],
      greeting: 'I have a shop to mind. If this is about that poor fellow, I saw nothing, and I have told the sergeant so.',
      deflect: ['I couldn\'t say, I\'m sure.', 'That is not a pharmaceutical matter.', 'I really must get on.'],
      topics: [
        {
          id: 'saw', label: 'Wednesday evening',
          lines: [
            'A: Your window faces the steps, and you were open till nine.',
            'S: I was making up prescriptions. One does not stare out of the window. People went up and down; it is a beach.',
          ],
          approach: {
            works: 'soft',
            hard: [
              'H: Your window looks straight down the steps, Mr. Pike, and you were open until nine. You saw something.',
              'S: I will not be shouted at in my own shop by people who have bought nothing. Good afternoon.',
            ],
            soft: [
              'G: Nobody expects a chemist to watch the street, Mr. Pike. But you might have noticed something without meaning to.',
              'S: ...Well. Not on the steps. Earlier.',
              'S: About noon on Wednesday a thin man came in and asked where the nearest telephone box was. He had a little book in his hand. He held it the way you hold a letter you have not decided to post.',
              'S: He kept looking at the door, as if somebody might come in after him. I told him the box at the station, and he thanked me twice.',
            ],
            grants: ['ev.pikenoon'],
          },
        },
        {
          id: 'digitalis', label: 'Digitalis', requires: ['ev.autopsy'],
          lines: [
            'B: The pathologist thinks it may have been digitalis. Who buys it here?',
            'S: Sister Harkness draws tincture for her rounds every month, and signs for it. That is all. Nobody else has had digitalis from me in weeks.',
          ],
          press: {
            evidence: 'tablets',
            together: true,
            lines: [
              'B: "Tabs. Digitalis Fol. gr. 1 — Mr. E. Gray — A. Pike, Marlow Sands — 28 Nov. 1949." Fifty tablets. There are nine left.',
              'S: ...I should have had the Sydney doctor\'s script in my hand and I took his word for it. I could lose my licence. He was so very civil. He said he had left his own bottle on the train.',
              'S: Monday that was. The twenty-eighth. A gentleman in a grey homburg, staying at the Strand.',
              'A: And Wednesday evening?',
              'S: About half past seven I saw him go down the steps with another man. They sat on the wall like old friends. He passed the other fellow his flask, and I thought, that is kindly.',
              'S: A while after, he came up alone. He walked along to the Harknesses\' motor and put something in at the back window. I supposed he was returning a thing he had borrowed. That is the truth. I have not slept since Friday\'s paper.',
            ],
            grants: ['ev.pikestatement'],
          },
        },
      ],
    },
    {
      id: 'tregenza',
      name: 'Mrs. Dulcie Tregenza',
      role: 'Cloak room attendant, Marlow Road',
      age: '66',
      suspect: false,
      requires: ['pz.cipher'],
      portrait: { skin: '#c99a78', hair: '#8a8580', hairStyle: 'bun', outfit: 'apron', cloth: '#3a4a5a', accent: '#8a6a3a', bg: '#6a5a3a', age: 'old', mood: 'warm', glasses: true },
      bio: ['Thirty-one years behind the same counter.', 'Remembers luggage better than faces, and faces better than most.'],
      greeting: 'No ticket, no bag, dears. I don\'t care if you\'re the Commissioner. But I\'ll talk, if talking\'s any use.',
      deflect: ['Wouldn\'t know, love.', 'That\'s not come through my cloak room.', 'You\'ve lost me there.'],
      topics: [
        {
          id: 'wednesday', label: 'Wednesday morning',
          lines: [
            'A: A man off the 10.52 on Wednesday. Grey suit, brown case.',
            'S: I remember the case; he\'d scraped the maker\'s name off it. Thin fellow, tired. He asked me was there a district nurse in the town called Lyle, and I said there\'s a Sister Harkness that was a Lyle, and he went quite white and thanked me.',
          ],
          aside: {
            to: 0,
            cue: 'Mrs. Tregenza asks {B} to mind the counter while she shows {A} the back shelves. There is nothing on the back shelves but a kettle.',
            lines: [
              "S: One of you is a mistake, love. Two of you is a story. So, just you.",
              "S: There was a gentleman checked a valise with me on the Tuesday night. Homburg, lovely manners. He leaned on my counter and asked was I here every morning, and had I seen a thin man, forty-odd, with a brown case with the maker's name scraped off.",
              "S: On the Tuesday, {A}. The day before that poor soul ever got off the train.",
              'S: He gave me a pound note for the hospital box and asked me to keep it between ourselves. So I am telling one person, which is near enough keeping it.',
              'A: Would you say it again to a magistrate?',
              "S: To a magistrate, yes. To his face, no. Go on, your friend's letting my queue get restless.",
            ],
            grants: ['ev.tuesdayask'],
          },
        },
        {
          id: 'tuesday', label: 'The gentleman with the valise', requires: ['ev.cloakledger'],
          lines: [
            'B: The pigskin valise. E. Gray.',
            'S: Tuesday, off the evening train. Homburg, lovely manners. He took a little bag out of it and left the big one with me. Said he\'d only be a day or two and didn\'t want to carry it up to the Strand.',
            'S: He was at that end of the platform again Wednesday morning when the 10.52 came in. Reading a paper. He never got on, and nobody got off to meet him. I thought it queer and then I thought, none of my business, Dulcie.',
          ],
        },
      ],
    },
  ],

  evidence: [
    {
      id: 'ward7', name: 'Ward 7', icon: 'insight',
      summary: "The book came off the trolley of an officers' ward at an army hospital in Sydney.",
      detail: ['Printed in 1944 for the Forces and never sold. Under a later label is the stamp of Ward 7 at 116 Australian General Hospital, Randwick: officers, surgical, bones and joints.', 'Somebody took it off the ward trolley near the end of the war, and wrote in it.'],
    },
    {
      id: 'thursdaycall', name: 'Callan, in private', icon: 'testimony',
      summary: 'He would only say it to {B}. Ask {B}.',
      detail: ['Sergeant Callan sent {A} out to sign a property book with nothing in it to sign.', '{B} has his words, in their own notebook.'],
    },
    {
      id: 'sewingbox', name: 'A photograph in the sewing box', icon: 'photo',
      summary: 'Jo keeps a wartime picture of a Signals officer on a stick, hidden under the tray.',
      detail: ['Leaned on hard, Prosper Harkness admits his wife had someone before him: an officer in Signals. She keeps his photograph hidden in her sewing box. He is in uniform on a hospital verandah, leaning on a walking stick.', 'She has never said his name, and Prosper has never asked.'],
    },
    {
      id: 'pikenoon', name: 'A thin man at noon', icon: 'testimony',
      summary: 'On Wednesday the dead man asked the chemist for a telephone, holding a little book.',
      detail: ['Spoken to kindly, Aubrey Pike remembers a thin man in his shop at about noon on Wednesday, asking for the nearest telephone box. He held a small book as if he had not decided what to do with it.', 'He kept looking at the door, as though someone might come in after him.'],
    },
    {
      id: 'tuesdayask', name: 'Mrs. Tregenza, in private', icon: 'testimony',
      summary: 'She would only say it to {A}. Ask {A}.',
      detail: ['Mrs. Tregenza took {A} to see the back shelves. There is nothing on the back shelves but a kettle.', '{A} has her words, in their own notebook.'],
    },
    {
      id: 'dinghy', name: 'The loss of the Kestrel', icon: 'record',
      summary: 'A calm sea, a full moon, and Lt. Fallon last seen in a dinghy that was never found.',
      detail: ["The army told Fallon's family he was lost in heavy weather. The Labuan harbour log for the same night records light airs, a calm sea and a full moon.", "His crew last saw him in the launch's dinghy, bailing. Neither the dinghy nor the man was ever found."],
    },
    {
      id: 'posture', name: 'How he was found', icon: 'photo',
      summary: 'Sitting against the seawall, ankles crossed, a cigarette gone out on his lapel.',
      detail: ['He was seen in the same position at about 8 p.m. on Wednesday and found dead at 6.30 on Thursday morning.', 'There was no struggle. He was not moved. He sat down, smoked half a cigarette, and did not get up.'],
    },
    {
      id: 'flaskcap', name: 'A silver flask cap', icon: 'object',
      summary: 'From the tide line, four yards from the body. Engraved "Sigs — 1944".',
      detail: ['The screw-cap of a pocket flask, found in the kelp near where he sat. Engraved "Sigs — 1944": the sort of thing a Signals unit gives its officers.', 'There was no flask on the body.'],
    },
    {
      id: 'labels', name: 'The cut labels', icon: 'cloth',
      summary: 'Every label snipped out with small, neat cuts.',
      detail: ['Every maker\'s label has been removed from everything he was wearing. The cuts are small, close and slightly curved.', 'Somebody wanted this man to stay unidentified. It was done calmly, with a fine pair of blades.'],
    },
    {
      id: 'scrap', name: 'The scrap', icon: 'document',
      summary: '"Tamám Shud", torn from a book and hidden in a secret pocket.',
      detail: ['A scrap of printed paper, rolled tight and hidden in a hand-sewn pocket inside his waistband. Two words in an ornate typeface: "Tamám Shud".', 'Sergeant Callan asked the librarian. It is Persian. It means "it is finished".'],
      exhibit: 'verse.scrap',
    },
    {
      id: 'autopsy', name: "The pathologist's report", icon: 'record',
      summary: 'No cause of death found. "Not natural." Perhaps digitalis, taken in spirits.',
      detail: ['The Government pathologist found a healthy man with a sound heart, and no trace of any poison he could test for.', 'He does not believe the death was natural.'],
      doc: {
        style: 'typed', title: 'POST-MORTEM — UNKNOWN MALE', meta: 'Marlow Sands · 2 Dec 1949',
        body: [
          'Well nourished male, about 45. Heart of normal size and sound in every way.',
          'Stomach deeply congested; blood in the stomach. Spleen firm, about three times normal size.',
          'Last meal a pasty, some three hours before death. A quantity of spirits also.',
          'Analysis for the common poisons: NEGATIVE.',
          '---',
          'I am quite convinced the death could not have been natural. A cardiac glycoside, such as digitalis, taken in spirits, would produce this picture and leave nothing I am equipped to find.',
        ],
      },
    },
    {
      id: 'book', name: 'The book of poems', icon: 'book',
      summary: 'Last page torn. Inscribed "For N. — remember LXX. — J." A phone number, and pencilled capitals.',
      detail: ['A small copy of the Rubáiyát of Omar Khayyám, found on the back seat of Prosper Harkness\'s car. The last words of the last page have been torn out.', 'On the flyleaf: "For N. — remember LXX. — J." Inside the back cover, in pencil: the telephone number Marlow 239, and four lines of capital letters that spell nothing.'],
      exhibit: 'verse.flyleaf',
    },
    {
      id: 'slips', name: 'Totalisator tickets', icon: 'money',
      summary: 'Prosper Harkness was at the Wayville trots until after 10.20 p.m.',
      detail: ['Twelve tote tickets from the Wayville trotting meeting on Wednesday 30 November, each stamped with its race. The last is for the 10.20.', 'Prosper Harkness was eight miles away losing money all evening.'],
    },
    {
      id: 'decodedbook', name: 'The lines, decoded', icon: 'insight',
      summary: 'Old: "Schedules ready. Ferry steps nine. Bring the balance. — N." New: "He lives. Ask the cloakroom. T.K."',
      detail: ['The three faint lines are from 1945 and are signed N. They arrange a meeting to hand over "schedules" for money.', 'The fourth line is fresh. It is addressed to the one other person who could read the cipher: "HE LIVES. ASK THE CLOAKROOM. T.K."'],
      doc: {
        style: 'typed', title: 'DECODED — key: TAMAM SHUD',
        body: ['(old pencil)', 'SCHEDULES READY', 'FERRY STEPS NINE', 'BRING THE BALANCE', 'N', '---', '(new pencil)', 'HE LIVES ASK THE CLOAKROOM  T.K.'],
      },
    },
    {
      id: 'stub', name: 'Cloakroom stub No. 4107', icon: 'key',
      summary: 'Hidden behind the foil of his cigarette packet.',
      detail: ['A numbered luggage stub from the Marlow Road station cloak room, folded small and hidden behind the foil of his cigarette packet.', 'Whoever emptied his pockets did not think to look inside the cigarettes.'],
    },
    {
      id: 'keane', name: 'The brown suitcase', icon: 'object',
      summary: 'Three items still carry a name: "T. KEANE". Orange waxed thread; a fitter\'s tools.',
      detail: ['The dead man\'s suitcase. Most labels are cut away, but a tie, a singlet and a laundry bag are still marked "T. KEANE".', 'A card of orange waxed thread matches the stitching of the secret pocket in his trousers. The roll of fine tools is an instrument maker\'s.'],
    },
    {
      id: 'clipping', name: 'A newspaper cutting', icon: 'document',
      summary: 'A photograph of "Mr. E. Gray" of the security service, ringed in pencil: "NED?"',
      detail: ['Cut from a Sydney paper of October 1949: officers of the new Commonwealth security service leaving a hearing. One face is ringed in pencil.', 'The caption names him as Mr. E. Gray. In the margin, in the same pencil: "NED?"'],
      doc: {
        style: 'news', title: 'SECURITY MEN QUESTION EX-SIGNALLERS', meta: 'Sydney, October 1949',
        body: ['Officers of the Commonwealth\'s new security service this week interviewed former members of wartime Army signals units, in connection with the leakage of cipher material to a foreign legation in 1945.', 'Pictured leaving the hearing (centre, in homburg): Mr. E. GRAY, who is conducting the inquiry.', '', '[ringed in pencil — "NED?"]'],
      },
    },
    {
      id: 'unitphoto', name: 'A unit photograph, 1945', icon: 'photo',
      summary: 'No. 51 Wireless Section. Lt. E. Fallon, seated; Sgt. T. Keane, standing.',
      detail: ['A group photograph on card: "No. 51 Wireless Section, Sydney, March 1945". The names are pencilled on the back.', 'Seated centre: Lt. E. FALLON, clean-shaven, without spectacles. Standing right: Sgt. T. KEANE.'],
      exhibit: 'verse.unitphoto',
    },
    {
      id: 'cloakledger', name: 'The cloak room ledger', icon: 'record',
      summary: '"E. Gray — valise" was checked in on Tuesday 29 November.',
      detail: ['Mrs. Tregenza\'s ledger. The brown suitcase came in on Wednesday 30 November off the 10.52.', 'Two lines above it: a pigskin valise in the name of E. Gray, checked on Tuesday the 29th. Gray says he arrived on Saturday 3 December.'],
      doc: {
        style: 'ledger', title: 'CLOAK ROOM — MARLOW ROAD',
        body: ['Tue 29 Nov   4105   valise, pigskin     E. GRAY', 'Tue 29 Nov   4106   hat box             Mrs Orr', 'Wed 30 Nov   4107   suitcase, brown     (no name)', 'Thu  1 Dec   4108   cricket bag         Marlow C.C.', 'Sat  3 Dec   —      —                   —'],
      },
    },
    {
      id: 'tablets', name: 'A bottle of digitalis tablets', icon: 'bottle',
      summary: 'Fifty dispensed to "Mr. E. Gray" on 28 November. Nine remain.',
      detail: ['From Gray\'s valise. Digitalis leaf tablets, one grain, dispensed by A. Pike of Marlow Sands on Monday 28 November: fifty tablets, one to be taken daily.', 'A week later there are nine in the bottle. Seven would be gone by now if he took them as directed. Forty-one are.'],
      doc: { style: 'card', title: 'A. PIKE · DISPENSING CHEMIST', meta: 'Marlow Sands · 28 Nov 1949', body: ['Mr. E. GRAY', 'Tabs. Digitalis Fol. gr. 1', 'ONE daily, for the heart.', '50 tablets.', '', 'POISON'] },
    },
    {
      id: 'flask', name: 'A silver flask, capless', icon: 'bottle',
      summary: 'From Gray\'s valise. Engraved "E.F." Its cap is missing.',
      detail: ['A silver pocket flask from Gray\'s valise, rinsed clean. It is engraved with the initials "E.F." and has no cap.', 'The thread on its neck is the size of the cap from the beach.'],
    },
    {
      id: 'scissors', name: 'Curved nail scissors', icon: 'tool',
      summary: 'From Gray\'s dressing case. Grey wool fibres are caught in the hinge.',
      detail: ['A pair of small, curved nail scissors from the dressing case in Gray\'s valise.', 'Caught in the hinge are a few fibres of grey worsted, the colour of the dead man\'s suit.'],
    },
    {
      id: 'pikestatement', name: "The chemist's statement", icon: 'testimony',
      summary: 'Gray gave the dead man his flask at 7.30, came up alone, and put something in the Hillman.',
      detail: ['Aubrey Pike now states that he sold fifty digitalis tablets on Monday 28 November to a man in a grey homburg calling himself Gray.', 'On Wednesday at about 7.30 p.m. he saw the same man sit on the seawall with another, hand him a flask, come up alone, and put something through the rear window of the Harkness car.'],
    },
    {
      id: 'joident', name: "Jo Harkness's identification", icon: 'testimony',
      summary: 'The dead man is Tom Keane. "Mr. Gray" is Ned Fallon, alive.',
      detail: ['Jo Harkness identifies the dead man from the 1945 photograph as Sergeant Tom Keane, who served under Lieutenant Fallon and told her in 1945 that Fallon was dead.', 'She identifies the man in the newspaper cutting, "Mr. E. Gray", as Edmund "Ned" Fallon.'],
    },
  ],

  deductions: [
    {
      id: 'erased', a: 'labels', b: 'scrap',
      question: 'Every label was cut away, yet a scrap of paper stayed hidden. Who did each?',
      title: 'What they took, and what they missed',
      text: ['Someone else cut the labels: they wanted him nameless. But they did not know about the pocket he had sewn into his own waistband.', 'He hid that scrap himself, before he met whoever killed him. He expected to be searched.'],
    },
    {
      id: 'samebook', a: 'scrap', b: 'book',
      question: 'A scrap that says "Tamám Shud", and a book with its last words torn out.',
      title: 'The scrap fits the tear',
      text: ['The torn edge matches. The scrap came from this very copy, so the dead man had carried the book.', 'He tore out the last two words and hid them on his body, and kept the book in his pocket. Somebody later took the book and left it in a car outside a nurse\'s house.'],
    },
    {
      id: 'poison', a: 'autopsy', b: 'tablets',
      question: 'A death that looks like digitalis, and a bottle with too many tablets gone.',
      title: 'Forty-one tablets',
      text: ['The pathologist described digitalis taken in spirits. Gray bought fifty tablets two days before the death and cannot account for thirty-four of them.', 'Dissolved in a flask of brandy, that is several times a fatal dose, and it would look like a heart simply stopping.'],
    },
    {
      id: 'flask', a: 'flaskcap', b: 'flask',
      question: 'A flask cap on the beach, and a flask with no cap.',
      title: 'The cap fits',
      text: ['The cap from the tide line belongs to the flask in Gray\'s valise. That flask was on the seawall on Wednesday evening.', 'And it is engraved E.F. Those are not the initials of Edmund Gray. They are the initials of a Signals lieutenant named Edmund Fallon.'],
    },
    {
      id: 'ned', a: 'clipping', b: 'unitphoto',
      question: 'Keane ringed a face in a newspaper and wrote "NED?" Who is in the 1945 photograph?',
      title: 'The dead lieutenant',
      text: ['Tom Keane saw a newspaper photograph of the security officer investigating his old unit, and recognised the man he had once reported dead: his own lieutenant, Ned Fallon.', 'Fallon vanished in 1945 and came back as Edmund Gray, in charge of the very inquiry that was looking for the man who sold the ciphers.'],
    },
    {
      id: 'tailor', a: 'labels', b: 'scissors',
      question: 'Small, curved, tidy cuts. What made them?',
      title: 'Nail scissors',
      text: ['The labels were snipped out with a small curved blade, and Gray\'s nail scissors have grey suiting fibres caught in the hinge.', 'He cut them himself, on the beach, at dusk, from a man who was already past noticing. It made the body look like a spy\'s. It also made it nobody\'s.'],
    },
    {
      id: 'early', a: 'cloakledger', b: 'pikestatement',
      question: 'Gray says he came on Saturday. What do the ledger and the chemist say?',
      title: 'He was waiting for the train',
      text: ['Gray bought digitalis in Marlow Sands on Monday the 28th and checked his valise on the 29th. He was on the platform when Keane\'s train came in on the 30th.', 'He did not come to investigate a death. He followed a man here, and had the poison in his pocket before that man arrived.'],
    },
  ],

  puzzles: [
    {
      id: 'ward', kind: 'choice',
      title: 'Where the book came from',
      prompt: [
        "The book has been through the police laboratory. One of you has what they found inside its covers; the other has the army's list of its hospitals in New South Wales.",
        'Where did this book come from?',
      ],
      secrets: [
        {
          title: 'Inside the covers',
          doc: {
            style: 'typed', title: 'POLICE LABORATORY · EXHIBIT 7', meta: 'Book of verse, found in a Hillman sedan',
            body: [
              'Imprint: "Printed for the Australian Comforts Fund, Sydney, 1944. For the use of the Forces. Not to be sold."',
              'No bookseller\'s ticket, no price. It has never been sold.',
              'Inside the front board, under a later paper label: a violet rubber stamp, half worn away. Legible: "…16 … GEN. HOSP. … WARD 7".',
            ],
          },
        },
        {
          title: 'Army hospitals, N.S.W.',
          doc: {
            style: 'typed', title: 'AUSTRALIAN MILITARY FORCES', meta: 'General hospitals, New South Wales, 1945',
            body: [
              '108 A.G.H. — Bathurst. Medical.',
              '116 A.G.H. — Randwick, Sydney. Surgical. Ward 7: officers, bones and joints.',
              '119 A.G.H. — Goulburn. Convalescent.',
              '124 A.G.H. — Tamworth. Medical.',
              '2/9 A.G.H. — Ingleburn. Infectious diseases.',
            ],
          },
        },
      ],
      options: [
        { id: 'ward', text: "An officers' ward for broken bones, at an army hospital in Sydney" },
        { id: 'shop', text: 'A bookshop in Marlow Sands' },
        { id: 'legation', text: "A foreign legation's library" },
        { id: 'ship', text: "A troopship's lending library" },
      ],
      correct: 'ward',
      hints: [
        'One of you has a stamp with half its letters gone. The other has a list that can fill them in. Read both aloud.',
        'The stamp ends "…16 … GEN. HOSP." Only one hospital on the list has a number ending in 16.',
        'It is 116 A.G.H. at Randwick, Sydney: Ward 7, officers with broken bones. The book was never sold; it came off a hospital trolley.',
      ],
      success: [
        "A book printed for wounded servicemen, never sold, stamped for Ward 7 of an army hospital in Sydney: officers, broken bones.",
        'Whoever wrote "For N." inside it took it off a hospital trolley near the end of the war.',
      ],
      grants: ['ev.ward7'],
    },
    {
      id: 'kestrel', kind: 'choice',
      title: 'Missing, believed drowned',
      prompt: [
        "Jo Harkness was told Ned Fallon was lost off Borneo in September 1945. One of you has the army's notice to his family; the other has the harbour log from the night he was lost.",
        'How sure can anyone be that he drowned?',
      ],
      secrets: [
        {
          title: 'The casualty notice',
          doc: {
            style: 'typed', title: 'AUSTRALIAN MILITARY FORCES · CASUALTY NOTIFICATION', meta: '21 September 1945',
            body: [
              'FALLON, Edmund Charles. Lieutenant. No. 51 Wireless Section, Royal Australian Corps of Signals.',
              'Missing, believed drowned, on the night of 14/15 September 1945, when the motor launch KESTREL foundered off Labuan, North Borneo, in heavy weather.',
              'Body not recovered. Next of kin informed.',
            ],
          },
        },
        {
          title: 'The harbour log, Labuan',
          doc: {
            style: 'ledger', title: 'Harbour Master · Victoria Harbour, Labuan', meta: '14–15 September 1945',
            body: [
              '14th 2000  Wind light airs. Sea calm. Moon full.',
              '14th 2210  M.L. KESTREL cleared for Brunei Bay. 1 officer, 2 crew.',
              "15th 0340  Kestrel's 2 crew picked up by a fishing prahu, 3 m. NW of Papan Is. Launch flooded and sank. Officer last seen in the dinghy, bailing.",
              '15th 0600  Search. Wind light airs. Sea calm. Dinghy not found. No body.',
              '15th 1200  Search abandoned.',
            ],
          },
        },
      ],
      options: [
        { id: 'calm', text: 'Not sure at all: the sea was calm, and he was last seen in a dinghy that was never found' },
        { id: 'storm', text: 'Quite sure: the launch went down in a storm' },
        { id: 'body', text: 'Certain: his body was found and buried at Labuan' },
        { id: 'crew', text: 'Certain: his crew saw him go under' },
      ],
      correct: 'calm',
      hints: [
        'One of you has what the army told his family. The other has what the harbour wrote down that night. Compare the weather.',
        'The notice says heavy weather. The log says light airs, a calm sea and a full moon, all night.',
        'His crew last saw him in the dinghy, bailing. The dinghy was never found, and neither was he. On a calm sea a man can row a long way by dawn.',
      ],
      success: [
        'The notice to his family says heavy weather. The harbour log says a flat calm under a full moon, and a lieutenant last seen in a dinghy that was never found.',
        'Nobody saw Ned Fallon drown. They only stopped looking for him.',
      ],
      grants: ['ev.dinghy'],
    },
    {
      id: 'cipher', kind: 'cipher',
      title: 'Four pencilled lines',
      prompt: [
        'Three lines so old they have almost rubbed away, and a fourth written within the last week.',
        'Jo has told you how it works: a keyed alphabet. Write the key phrase, drop any letter already used, then the rest of the alphabet. All you need is the phrase.',
      ],
      keyword: 'TAMAMSHUD',
      solvedLines: ['SCHEDULES READY', 'FERRY STEPS NINE', 'BRING THE BALANCE', 'N'],
      finalLine: 'HE LIVES ASK THE CLOAKROOM TK',
      finalAnswer: 'CLOAKROOM',
      hints: [
        'Jo said the key was the last words of the book. In this copy, the last words have been torn out. Where did they go?',
        'The scrap rolled up in the dead man\'s secret pocket came from this very page.',
        'The key is TAMAM SHUD. For the final line, find each written letter in the top row of the table and read off the letter beneath it.',
      ],
      success: [
        '"Schedules ready. Ferry steps, nine. Bring the balance." Signed N. That was never a love letter.',
        'And underneath, in pencil a few days old, in the same private alphabet: "He lives. Ask the cloakroom." Signed T.K.',
        'The dead man wrote to Jo Harkness in the one way nobody else alive could read. Almost nobody.',
      ],
      grants: ['ev.decodedbook'],
    },
    {
      id: 'valise', kind: 'dial',
      title: 'A lock with three wheels',
      prompt: [
        'A three-figure brass lock on a pigskin valise. Jo has scribbled something on a prescription pad for one of you; the other should look again at the flyleaf of the book.',
        'A man who changes his name does not always change his habits.',
      ],
      alphabet: 'digits',
      solution: '070',
      secrets: [
        {
          title: "Jo's note",
          doc: {
            style: 'hand',
            body: [
              'Ned had one number for everything. His locker, his kit-bag, his pay-book.',
              'Always the number of the verse I marked for him in the book. He said it was the only thing he could be trusted to remember.',
              'If he is alive he is still using it. He never changed a habit in his life.',
            ],
            sign: 'J.H.',
          },
        },
        { title: 'The flyleaf', exhibit: 'verse.flyleaf' },
      ],
      hints: [
        'One of you knows what kind of number he used. The other can see where that number is written down.',
        'The verse on the flyleaf is numbered in Roman numerals. L is fifty. X is ten.',
        'LXX is seventy. Three wheels: 0, 7, 0.',
      ],
      success: [
        'Nought, seven, nought. The clasps spring.',
        'A dressing case. A medicine bottle with a Marlow Sands label. And, wrapped in a shirt, a silver flask with no cap.',
      ],
      grants: ['ev.tablets', 'ev.flask', 'ev.scissors'],
    },
  ],

  finale: {
    questions: [
      {
        id: 'who', prompt: 'Who is the man on the seawall?',
        options: [
          { id: 'fallon', label: 'Lieutenant Edmund "Ned" Fallon' },
          { id: 'keane', label: 'Tom Keane, once a sergeant of Signals' },
          { id: 'courier', label: 'A foreign courier whose name will never be known' },
          { id: 'creditor', label: "One of Prosper Harkness's creditors" },
        ],
        answer: 'keane',
        explain: 'Three items in his suitcase still carry the name T. Keane, and Jo Harkness knew him at once from the 1945 photograph.',
      },
      {
        id: 'how', prompt: 'How did he die?',
        options: [
          { id: 'natural', label: 'His heart simply failed' },
          { id: 'digitalis', label: 'Digitalis, dissolved in a flask he was handed' },
          { id: 'own', label: 'Poison, by his own hand' },
          { id: 'smothered', label: 'He was smothered where he sat' },
        ],
        answer: 'digitalis',
        explain: 'Forty-one tablets are missing from a bottle bought two days earlier; the flask was on the beach; the chemist watched it change hands.',
      },
      {
        id: 'killer', prompt: 'Who killed him?',
        options: [
          { id: 'jo', label: 'Jo Harkness' },
          { id: 'prosper', label: 'Prosper Harkness' },
          { id: 'pike', label: 'Aubrey Pike' },
          { id: 'gray', label: 'Edmund Gray' },
          { id: 'none', label: 'No one. He took his own life' },
        ],
        answer: 'gray',
        explain: 'Gray bought the digitalis, was waiting when Keane\'s train came in, shared his flask on the seawall, cut the labels with his own scissors, and planted the book.',
      },
      {
        id: 'why', prompt: 'Why?',
        options: [
          { id: 'jealous', label: 'Jealousy over Jo Harkness' },
          { id: 'silence', label: 'Keane could prove Gray was Ned Fallon, and what Fallon sold in 1945' },
          { id: 'debt', label: 'A gambling debt' },
          { id: 'agent', label: 'Keane really was a foreign agent' },
        ],
        answer: 'silence',
        explain: 'The book held Fallon\'s own draft, in his own cipher, of a 1945 message selling cipher schedules. Keane had recognised him in a newspaper and was bringing the book to the one person who could confirm it.',
      },
    ],
    truth: [
      'In 1945 a clever Signals lieutenant named Ned Fallon sold his section\'s cipher schedules to a contact at a foreign legation. He drafted the message arranging it in the back of a book of poems, in a private cipher he had invented to write to a nurse.',
      'Then he arranged to be lost at sea. He gave the book to his sergeant, Tom Keane, to burn with his papers, and sent Keane to tell the nurse he was dead. Keane did the second. He could never bring himself to do the first.',
      'Four years later the Commonwealth set up a security service and began looking for the man who had sold those ciphers. The officer put in charge was a Mr. Edmund Gray. He interviewed every surviving member of No. 51 Wireless Section, including an instrument maker named Keane, who looked across the table and said nothing, and went home, and cut a photograph out of the newspaper.',
      'Keane worked the old lines out. He understood what he had been carrying. He did not go to the police, who answered to Gray. He went to find Jo, who could read the cipher and swear to the hand. On the train he tore out the key and sewed it into his trousers, and wrote her one line in case he never reached her.',
      'Gray had had him watched since the interview. He was in Marlow Sands two days ahead, with a prescription. He met his old sergeant on the platform like a friend, and walked him down to the sea at dusk, and passed him a flask.',
      'Then he made the body into a spy: the labels cut, the book with its unreadable cipher left where the nurse would be the first to see it. It was a warning to her, and a gift to himself. He would arrive on Saturday and take the case away.',
      'He could not find the last two words. He assumed they were destroyed.',
    ],
    verdict: {
      prompt: [
        'Gray is right about one thing: by noon tomorrow this will be a Commonwealth matter, and you will not be asked again.',
        'So it has to be decided tonight. Separately, first. Then see whether you agree.',
      ],
      options: [
        {
          id: 'name', label: 'Name him',
          desc: 'Charge Gray with murder under his real name, in open court, and let everything come out.',
          epilogue: [
            'It is the trial of the decade and it is very ugly. The Commonwealth withdraws its protection on the third day, when the decoded lines are read aloud.',
            'Jo Harkness gives her evidence in a hat and gloves and does not look at the dock. Prosper is in the gallery every day. On the last day he is seen to take her arm on the court steps, and it is not clear which of them is holding the other up.',
            'Robin Harkness grows up knowing exactly who his father was. He becomes a district nurse\'s son, and then a doctor. He keeps a small book of Persian verses in his surgery, with the last page mended.',
          ],
        },
        {
          id: 'close', label: 'Close the file',
          desc: 'Sign what Gray wants. Natural causes, name unknown. Jo, her husband and her son are left in peace.',
          epilogue: [
            'An unknown man is buried at the edge of the West Terrace cemetery under a stone that says only that he was found at Marlow Sands. For years afterwards somebody leaves flowers on it. Nobody ever sees who.',
            'Jo Harkness delivers four hundred more babies. Prosper stops going to the trots, without ever being asked to.',
            'Mr. Edmund Gray has a long and distinguished career. He is, his obituary says, the man who did more than any other to keep the nation\'s secrets. You both read it at breakfast, thirty years on, and neither of you says a word.',
          ],
        },
        {
          id: 'long', label: 'The long game',
          desc: 'Sign nothing. Give Tom Keane his name. Send the book and the key, quietly, to someone Gray cannot reach.',
          epilogue: [
            'You refuse to sign, and are taken off the case, which is what you expected. The stone at West Terrace reads THOMAS KEANE, SERGEANT, because Sergeant Callan pays for it himself.',
            'The book, the scrap, the flask and a covering letter go by registered post to a judge in another State, with a request that they be opened if a Royal Commission on espionage is ever called. Jo Harkness\'s name is not in the letter. It takes five years.',
            'In 1954 a Mr. Gray is asked to step down from his post pending inquiries. He is found, some weeks later, sitting against a seawall in Queensland with his ankles crossed. The coroner there cannot determine a cause.',
          ],
        },
      ],
    },
    endings: {
      solved: ['You gave a nameless man his name, and took a borrowed one away from his killer. Four questions; four right answers; nothing left on the table.'],
      partial: ['You found most of him. The part that got away was the part somebody had been hiding since 1945.'],
      failed: ['He stayed unknown a little longer. Here is who he was, and why he came.'],
    },
  },

  facts: [
    {
      id: 'beach', real: true,
      claim: 'An unidentified man was found dead on an Australian beach, propped against a seawall, with every label cut from his clothes.',
      explain: 'Somerton Park beach, Adelaide, 1 December 1948. Well dressed, no identification, labels removed. He became known as the Somerton Man.',
    },
    {
      id: 'scrap', real: true,
      claim: 'A rolled scrap reading "Tamám Shud" was found months later in a tiny hidden pocket in his trousers.',
      explain: 'The words mean "it is finished". They were torn from the last page of the Rubáiyát of Omar Khayyám, a book of Persian quatrains.',
    },
    {
      id: 'car', real: true,
      claim: 'The very book the scrap was torn from turned up in a car parked near the beach, with a telephone number and pencilled lines of capital letters inside.',
      explain: 'A man handed it in after finding it in his car. The number belonged to a nurse who lived a few minutes from where the body lay.',
    },
    {
      id: 'cracked', real: false,
      claim: 'The pencilled code was a keyed-alphabet cipher, and the torn-out words were its key.',
      explain: 'We made that up so you could have the pleasure of solving it. The real letters have defeated codebreakers for more than seventy years.',
    },
    {
      id: 'lieutenant', real: true,
      claim: 'The nurse had once given a copy of the same book to an army lieutenant, who was at first thought to be the dead man.',
      explain: 'Police traced the lieutenant and found him alive in Sydney, with his copy intact and its last page untorn. The nurse said she did not know the dead man.',
    },
    {
      id: 'suitcase', real: true,
      claim: 'A suitcase left at the railway station cloakroom held orange waxed thread matching a repair in his clothes, and three items marked "T. Keane".',
      explain: 'All true, including the name. No missing T. Keane was ever found, and police concluded the labels had been left on because that was not his name.',
    },
    {
      id: 'digitalis', real: true,
      claim: 'The pathologist found no cause of death but was convinced it was not natural, and digitalis was among the poisons suspected.',
      explain: 'The coroner was told that some poisons, digitalis among them, could have decomposed beyond detection. No poison was ever proved.',
    },
    {
      id: 'dna', real: true,
      claim: 'In 2022 researchers using DNA from hairs caught in his plaster death mask announced a name for him.',
      explain: 'They identified him as Carl "Charles" Webb, an electrical engineer and instrument maker from Melbourne, born in 1905. The police have not formally confirmed it.',
    },
    {
      id: 'spy', real: false,
      claim: 'He was murdered by a security officer to protect a wartime secret.',
      explain: 'Invented. The Cold War setting is real enough, and spy theories have swirled around the case for decades, but how and why the Somerton Man died is still unknown.',
    },
  ],
}
