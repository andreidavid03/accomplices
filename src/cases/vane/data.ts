import type { CaseFile } from '../../engine/types'

/**
 * EIGHTY-ONE MINUTES
 * A fiction built on the bones of the 1990 Isabella Stewart Gardner Museum theft.
 * Every person, painting and place here is invented; the debrief says what was real.
 */
export const vane: CaseFile = {
  id: 'vane',
  number: 'I',
  title: 'Eighty-One Minutes',
  tagline: 'Eleven empty frames. One came back.',
  era: '1994 · reopened tonight',
  place: 'Vane House Museum, Larkhaven',
  difficulty: 3,
  minutes: 90,
  inspiredBy: 'the 1990 Isabella Stewart Gardner Museum heist',
  theme: { accent: '#e3b566', accent2: '#3fa58c', ink: '#f1e6cf', glow: '#ffd9a0', shader: 0 },
  cover: 'vane.gallery',

  intro: [
    {
      scene: 'vane.gallery',
      caption: 'Larkhaven · Sunday 20 March 1994 · 1:24 a.m.',
      text: [
        "The morning after St. Brendan's Night, two men in police uniforms ring the side-door buzzer of the Vane House Museum. There has been a disturbance in the courtyard, they say. The night guard lets them in.",
        'Eighty-one minutes later they walk out with eleven works of art. Nobody is ever charged. Nothing is ever recovered.',
      ],
    },
    {
      scene: 'vane.gallery',
      caption: 'The Dutch Gallery · thirty-two years later',
      text: [
        "Odalys Vane's will forbids anything in her house to be moved, sold or replaced. So the empty frames have hung exactly where they were, year after year: eleven rectangles of bare silk.",
        'Visitors lower their voices in front of them, the way people do at graves.',
      ],
    },
    {
      scene: 'vane.study',
      caption: "The Director's Study · tonight",
      text: [
        'Three days ago a parcel came to the museum by ordinary post. Inside was the smallest thing the thieves ever took. And one typed line.',
        'Constance Marlowe ran this house for forty years. She is seventy-nine, she is not well, and tonight she has asked for the two of you by name.',
        '"{A}. {B}. Before I go, I should like to know what actually happened in my house."',
      ],
    },
  ],

  chapters: [
    {
      id: 'return',
      title: 'What Came Back',
      brief: [
        'Start with what is in front of you: the parcel on the desk, and the wall of empty frames down the hall.',
        'A robbery leaves the shape of the people who did it. Look at how each thing was taken.',
      ],
      goals: [
        { flag: 'ev.finial', text: "Examine the parcel in the Director's Study" },
        { flag: 'ev.police', text: 'Read the 1994 police summary' },
        { flag: 'dd.twohands', text: 'On the board: work out what the empty frames are telling you' },
      ],
      outro: [
        'Ten paintings were ripped out by men in a hurry. One was lifted out by somebody with a screwdriver and all the time in the world.',
        'Two different pairs of hands. The police never separated them. You just did.',
      ],
      moment: {
        kind: 'fireside',
        prompt: 'If the two of you pulled a heist, who is the planner and who is the charmer?',
        follow: 'Each make your case. Then decide what you would steal.',
      },
    },
    {
      id: 'nightshift',
      title: 'The Night Shift',
      brief: [
        'Two guards were on duty. One opened the door; both were found taped to the basement pipes at dawn. Both are still alive, and neither has enjoyed the last thirty-two years.',
        "The old security office is still down there. In 1994 the alarm system wrote down every footstep in the building. Somebody should read it properly.",
      ],
      goals: [
        { flag: 'pz.sensors', text: 'Security Office: read the motion log against the floor plan' },
        { flag: 'pr.dez.rounds', text: 'Catch Dez Okafor in his lie about the patrols' },
        { flag: 'dd.alcove', text: 'On the board: who was last in the Alcove?' },
        { flag: 'pz.statements', text: "Compare your private files: the two guards' statements" },
      ],
      dossier: 'statements',
      outro: [
        'Nobody walked into the Alcove while the robbery was happening. The last living thing its sensor ever saw was a guard on his round at eight minutes to midnight.',
        'By the time the buzzer rang, The Lute Lesson was already gone.',
      ],
      moment: {
        kind: 'poll',
        id: 'vane-1',
        prompt: 'Gut feeling. Who in this story is hiding the most?',
        options: 'suspects',
      },
    },
    {
      id: 'leadwhite',
      title: 'Lead White',
      brief: [
        'A guard takes one painting off one wall, carefully, an hour before the thieves arrive. Why that one? And where does a man carry a framed canvas at midnight without leaving the building?',
        'The sensor on the conservation stair tripped at 23:58. The lab is in the attic, exactly as it was left.',
      ],
      goals: [
        { flag: 'ev.maas', text: 'Conservation Lab: find out what was planned for Monday 21 March' },
        { flag: 'pz.drawer', text: 'Open the locked flat-file drawer' },
        { flag: 'pr.ilse.maas', text: 'Confront Ilse Brandt with what the drawer held' },
        { flag: 'dd.fake', text: 'On the board: why did the painting have to vanish that weekend?' },
      ],
      outro: [
        'The Lute Lesson that hung in the Alcove was five years old. Ilse Brandt painted it herself, and on Monday morning a man with a microscope was coming to look at it.',
        'So the robbery had one purpose and ten decoys. The question is who needed it badly enough.',
      ],
      moment: {
        kind: 'fireside',
        prompt: 'Ilse forged a masterpiece for a cause she believed in. What would you fake, forge or fib for each other?',
        follow: 'Keep it legal. Ish.',
      },
    },
    {
      id: 'lesson',
      title: 'The Lesson, Still Taught',
      brief: [
        'If the copy went on the wall in 1989, the original went somewhere. Your client signed something, and she has been waiting three decades for someone to ask.',
        'And there is still the parcel. Somebody wrapped that finial. Paper remembers where it has been.',
      ],
      goals: [
        { flag: 'ev.billofsale', text: 'Ask Constance Marlowe where the original went' },
        { flag: 'dd.framer', text: 'On the board: trace the parcel to the shop that wrapped it' },
        { flag: 'pz.panel', text: 'Fenwick House: find what is behind the Blue Room wall' },
        { flag: 'dd.forfeit', text: 'On the board: what did everyone who knew stand to lose?' },
        { flag: 'pz.sunday', text: 'Compare your private files: Sunday morning' },
      ],
      dossier: 'sunday',
      outro: [
        'It has been hanging forty minutes up the coast the whole time, behind a bookcase, looked at by one old man.',
        'Three people knew the wall held a copy: the director who sold the original, the trustee who bought it, and the woman who painted its twin. One of them picked up a telephone.',
      ],
      moment: {
        kind: 'poll',
        id: 'vane-2',
        prompt: 'Somebody ordered this robbery. Who?',
        options: 'suspects',
      },
    },
    {
      id: 'gold',
      title: 'Framed in Gold',
      brief: [
        'DeLuca & Daughter have regilded frames for Vane House since 1978. Sal DeLuca was buried last winter. His daughter runs the shop now, and she has been cleaning out his things.',
        'Constance has unlocked the personnel cabinet in her study. "Take whatever you need," she said. "I should have looked years ago."',
      ],
      goals: [
        { flag: 'pr.rosa.finial', text: 'Get Rosa DeLuca to admit she posted the parcel' },
        { flag: 'pz.ledger', text: "Read Sal DeLuca's day book" },
        { flag: 'dd.caller', text: 'On the board: whose telephone ordered the job?' },
        { flag: 'dd.couple', text: 'On the board: who is "T." in the snapshot?' },
        { flag: 'tp.tobias.ilse', text: 'Put it all to Tobias Reyes' },
      ],
      outro: [
        'You have the whole of it now: who rang, who carried, who burned, who bought, and who has kept quiet for thirty-two years.',
        'All that is left is to say it out loud. And then to decide what the truth is for.',
      ],
    },
  ],

  locations: [
    {
      id: 'study',
      name: "The Director's Study",
      sub: 'Vane House, first floor',
      scene: 'vane.study',
      ambience: 'rain',
      weather: 'dust',
      intro: ['Green silk walls, a lamp, rain on the tall window. Constance Marlowe has laid everything out on the desk and left you to it.'],
      hotspots: [
        {
          id: 'parcel', x: 765, y: 540, label: 'The parcel',
          text: [
            'A shoebox-sized parcel, opened. Nested in tissue: a bronze eagle, wings half-spread, no taller than your hand. It once topped the staff of a regimental flag in the Short Gallery.',
            'Of everything stolen that night it was worth the least. It is the only piece that has ever come home.',
          ],
          grants: ['ev.finial'],
        },
        {
          id: 'note', x: 912, y: 630, label: 'A typed strip',
          text: ['A strip of paper, cut with scissors, typed on a manual machine with a worn letter e.', '"It was never about the paintings."'],
          grants: ['ev.note'],
        },
        {
          id: 'wrapping', x: 650, y: 656, label: 'Brown wrapping paper',
          text: [
            'Heavy kraft paper, folded with the neat corners of somebody who wraps things for a living. Flecks of real gold leaf cling to the tape. It smells faintly of hide glue.',
            'On the inside, half a rubber stamp: "D & D".',
          ],
          grants: ['ev.wrapping'],
        },
        {
          id: 'box', x: 1452, y: 596, label: 'Archive box, 1994',
          text: ["The museum's own copy of the police file. Constance has read it so often the folder has gone soft."],
          grants: ['ev.police'],
        },
        {
          id: 'will', x: 505, y: 300, label: 'A framed page',
          text: ['The page of Odalys Vane\'s will that every director of this museum has had to hang where they can see it.'],
          grants: ['ev.will'],
        },
        {
          id: 'diary', x: 1030, y: 646, label: 'Desk diary, 1994',
          text: ['Constance\'s appointment diary for the year of the robbery, left open at the week.'],
          doc: {
            style: 'hand', title: 'March 1994',
            body: ['Tue 15 — Dr. Maas confirms for Mon. (!)', 'Wed 16 — Trustees, 4 pm', 'Thu 17 — BA 212 dep. 9.05 am → LONDON', 'Fri 18 — Sotheby\'s, Old Masters view', 'Sat 19 — sale', 'Sun 20 — (telephone call, 6 am London)', 'Mon 21 — fly home'],
          },
        },
        {
          id: 'cabinet', x: 180, y: 590, label: 'Personnel cabinet', requires: ['ch.4'],
          text: ['Staff files, 1985 to 1999. Under R: a thin folder for a night guard who resigned eleven months after the robbery.'],
          grants: ['ev.stafffile'],
        },
      ],
    },
    {
      id: 'gallery',
      name: 'The Dutch Gallery',
      sub: 'Vane House, second floor',
      scene: 'vane.gallery',
      ambience: 'room',
      weather: 'dust',
      intro: ['Oxblood silk and gilt. The frames that still hold paintings look almost embarrassed to.'],
      hotspots: [
        {
          id: 'squall', x: 500, y: 360, label: 'Empty frame — "Squall off Texel"',
          text: [
            'The largest loss in the room. Look closely along the inside edge of the frame: a ragged fringe of painted canvas is still pinned under the rebate.',
            'It was slashed out with a blade, fast, by someone who did not care what he left behind.',
          ],
          grants: ['ev.slashed'],
        },
        {
          id: 'lute', x: 1190, y: 356, label: 'Empty frame — "The Lute Lesson"',
          text: [
            'The Alcove was built for one picture. Its frame hangs perfectly empty. No shreds. No canvas at all.',
            'On the back, four clean screw-holes where the mounting plates were. Somebody unscrewed the whole stretcher and lifted it out, as a conservator would.',
          ],
          grants: ['ev.cleanframe'],
        },
        {
          id: 'sensor', x: 1500, y: 106, label: 'Motion sensor',
          text: [
            'A yellowed infrared eye in the corner, long disconnected. In 1994 there was one in every room and no cameras at all.',
            'Each time one tripped, a printer in the basement wrote down the time and the sensor number.',
          ],
        },
        {
          id: 'label', x: 1345, y: 520, label: 'Wall label',
          text: ['The label was never taken down. Nothing ever is.'],
          doc: {
            style: 'card', title: 'The Lute Lesson',
            body: ['Pieter van Aelst (Delft, 1629–1675)', 'c. 1662. Oil on canvas.', '', 'A lady at her lute; a master beating time; a songbook, seen only in the looking-glass behind them.', '', 'Acquired by Odalys Vane, 1903.'],
            meta: 'VH.1903.17',
          },
        },
        {
          id: 'floor', x: 800, y: 730, label: 'The parquet',
          text: ['In 1994 the police found slivers of gilt and canvas dust on the floor under ten of the frames. Under the Alcove frame: nothing. The cleaners had been through on Friday.'],
        },
      ],
    },
    {
      id: 'security',
      name: 'The Security Office',
      sub: 'Vane House, basement',
      scene: 'vane.security',
      requires: ['ch.1'],
      ambience: 'room',
      weather: 'dust',
      intro: ['Concrete, a strip light, and the hum of machines nobody has switched off since the Clinton administration.'],
      hotspots: [
        {
          id: 'printer', x: 840, y: 520, label: 'The alarm printer',
          text: ['The thieves took the paper out of this printer on their way out. They did not know the system kept its own copy; the police reprinted the night from the hard disk.'],
          puzzle: 'sensors',
        },
        {
          id: 'clipboard', x: 1050, y: 340, label: 'Patrol sheet',
          text: [
            'The round sheet for Saturday 19 March, still on its clipboard. Guards initial each round as they finish it.',
            'The 23:30 round was rostered to D.O. The initials beside it are not his.',
          ],
          grants: ['ev.patrol'],
        },
        {
          id: 'roster', x: 1270, y: 310, label: 'Duty roster',
          text: ['The week\'s roster, with one change slip pinned over Saturday night.'],
          grants: ['ev.roster'],
        },
        {
          id: 'monitors', x: 450, y: 470, label: 'Side-door tape',
          text: [
            'One camera, pointed at the side door from outside. The police kept a still from 00:15, an hour before the robbery.',
            'The door opens. A guard in shirtsleeves lets someone in. Forty seconds later the door opens again.',
          ],
          grants: ['ev.sidedoor'],
        },
        {
          id: 'pipe', x: 1455, y: 520, label: 'The standpipe',
          text: ['Both guards were handcuffed here and wrapped in duct tape. The day shift found them at 7:10 a.m.', 'The scratches from the cuffs are still in the paint, at two different heights.'],
        },
        {
          id: 'button', x: 600, y: 652, label: 'Panic button',
          text: ['Under the desk, wired straight to Larkhaven police. It was the only alarm in the building that rang anywhere else.', 'Nobody pressed it.'],
        },
      ],
    },
    {
      id: 'lab',
      name: 'The Conservation Lab',
      sub: 'Vane House, attic',
      scene: 'vane.lab',
      requires: ['ch.2'],
      ambience: 'rain',
      weather: 'dust',
      intro: ['Under the skylight: turpentine, beeswax, and thirty years of dust lying politely on everything Ilse Brandt left behind.'],
      hotspots: [
        {
          id: 'tray', x: 560, y: 560, label: 'Correspondence tray',
          text: ['Unanswered post from the spring of 1994. On top, a letter on Dutch university paper.'],
          grants: ['ev.maas'],
        },
        {
          id: 'chart', x: 830, y: 380, label: 'Pigment chart',
          text: ['Ilse\'s own reference chart, hand-lettered. She filed everything by chemical symbol.'],
          exhibit: 'vane.pigments',
        },
        {
          id: 'flatfile', x: 1170, y: 690, label: 'Locked flat-file drawer',
          text: ['A plan chest with shallow drawers for works on paper. One drawer has a four-digit dial lock, and a strip of label tape that reads only: "Ti".'],
          puzzle: 'drawer',
        },
        {
          id: 'rack', x: 260, y: 520, label: 'Drying rack',
          text: [
            'A rack knocked together from old stretcher bars. Nobody looks twice at wood in a conservator\'s room.',
            'Look twice. Pencilled on the pine: "VH.1903.17". And along the edge, a neat row of machine staples. A canvas from 1662 is held on with hand-forged tacks.',
          ],
          grants: ['ev.stretcher'],
        },
        {
          id: 'book', x: 1345, y: 385, label: 'A book with something in it',
          text: ['"The Materials of the Artist", much thumbed. A snapshot has been used as a bookmark at the chapter on whites.'],
          grants: ['ev.snapshot'],
        },
        {
          id: 'stove', x: 1470, y: 560, label: 'Cast-iron stove',
          text: ['A wood stove, for the winters before the attic had heating. The firebox is barely two hands wide.', 'A line in the 1994 police notes: "Stove in attic workroom recently swept out. Occupant states she is tidy."'],
        },
        {
          id: 'phone', x: 700, y: 545, label: 'Bench telephone',
          text: ['A beige internal telephone. The dial card reads: "CONSERVATION — extn 417".'],
        },
        {
          id: 'invoices', x: 960, y: 548, label: 'Box of invoices',
          text: ['Suppliers\' invoices by the hundred: linen, rabbit-skin glue, dammar. And one firm, over and over, for sixteen years.'],
          grants: ['ev.invoice'],
        },
      ],
    },
    {
      id: 'blueroom',
      name: 'The Blue Room',
      sub: 'Fenwick House, Cape Sorrow',
      scene: 'vane.blueroom',
      requires: ['ev.billofsale'],
      ambience: 'room',
      weather: 'dust',
      intro: ['Forty minutes up the coast. Auguste Fenwick receives you in a room the colour of deep water, with a fire going and a nurse within call.'],
      hotspots: [
        {
          id: 'desk', x: 300, y: 585, label: 'A 1994 pocket diary',
          text: ['Fenwick keeps every diary he has ever owned. March 1994 is almost blank, in a different hand.'],
          grants: ['ev.fenwickdiary'],
        },
        {
          id: 'mantel', x: 870, y: 345, label: 'A letter on the mantel',
          text: ['Propped behind the clock, where a man keeps things he likes to be reminded of.'],
          grants: ['ev.constanceletter'],
        },
        {
          id: 'fire', x: 760, y: 540, label: 'The fire',
          text: ['"I feel the cold," Fenwick says. "At ninety one is mostly weather."'],
        },
        {
          id: 'panel', x: 1210, y: 380, label: 'The bookcase', requires: ['pr.fenwick.lute'],
          text: ['One bay of the bookcase is not books. Four small brass dials are let into the moulding, each lettered A to G.', '"Go on," says Fenwick. "I should like to see whether anyone but me can open it."'],
          puzzle: 'panel',
        },
      ],
    },
    {
      id: 'framer',
      name: 'DeLuca & Daughter',
      sub: 'Framers and gilders, the Wharf',
      scene: 'vane.framer',
      requires: ['dd.framer'],
      ambience: 'rain',
      weather: 'dust',
      intro: ['A workshop that smells of glue and gold. Frames hang from every rafter like the ribs of something.'],
      hotspots: [
        {
          id: 'motto', x: 820, y: 130, label: 'The shop motto',
          text: ['Painted over the bench in the founder\'s own lettering. Two words, ten letters, no letter used twice.'],
          grants: ['ev.pricecode'],
        },
        {
          id: 'tags', x: 1180, y: 380, label: 'Price tags',
          text: ['Every frame has a tag, and every tag is in letters: "LF.SS". "GDS.SS". "E.FS".', 'An old trade habit: the customer sees a code, the shopkeeper sees a number.'],
        },
        {
          id: 'bench', x: 760, y: 585, label: 'Gilding bench',
          text: ['A book of gold leaf, a pot of hide glue on a warmer, a roll of heavy kraft paper, and a rubber stamp: "DeLuca & Daughter".', 'The paper is the paper. The gold is the gold.'],
        },
        {
          id: 'photo', x: 1385, y: 290, label: 'A parade photograph',
          text: ['St. Brendan\'s Night, 1993. Sal DeLuca with an arm round two big, grinning men. On the back: "Me, Vinnie, Pat."', 'Rosa says both were at her christening. Both are in St. Brendan\'s churchyard now.'],
        },
        {
          id: 'ledger', x: 1220, y: 640, label: "Sal's day book", requires: ['pr.rosa.finial'],
          text: ['Rosa takes it out of the safe and puts it down in front of you without a word. Her father wrote every figure in it the way he wrote his price tags.'],
          puzzle: 'ledger',
        },
        {
          id: 'keys', x: 1505, y: 475, label: 'A key on a hook', requires: ['pz.ledger'],
          text: ['A padlock key on a paper tag. In Sal\'s code: "DG — W.C.S."', '"Wharf Cold Storage," Rosa says. "Unit forty-one. He paid the rent on it every January for thirty years. I have never had the nerve to open it."'],
          grants: ['ev.unit'],
        },
      ],
    },
  ],

  people: [
    {
      id: 'constance',
      name: 'Constance Marlowe',
      role: 'Director Emerita · your client',
      age: '79',
      suspect: true,
      portrait: { skin: '#e8c4a8', hair: '#d9d6d0', hairStyle: 'bun', outfit: 'blouse', cloth: '#2d3a4a', accent: '#c9a04e', bg: '#1f4a40', age: 'old', mood: 'calm', earrings: true },
      bio: ['Ran Vane House from 1979 to 2019. Was at an auction in London on the night of the robbery.', 'Has perhaps a few months, and knows it.'],
      greeting: 'Sit, both of you. Ask me anything. I have run out of reasons to be discreet.',
      deflect: ['I do not see what that has to do with it, my dear.', 'You will have to connect that for me. I am old, not psychic.', 'Put that away and ask me a real question.'],
      topics: [
        {
          id: 'night', label: 'The night of the robbery',
          lines: [
            'A: Where were you when it happened?',
            'S: Asleep in a hotel in Mayfair. I had flown to London on the Thursday for the Old Masters sale. The telephone rang at six on Sunday morning.',
            'S: The police checked. They were very thorough about me. I was almost flattered.',
          ],
        },
        {
          id: 'why', label: 'Why now?',
          lines: [
            'B: Thirty-two years, and you call us this week.',
            'S: A parcel arrives with a bronze bird in it and a note that says it was never about the paintings. Somebody out there knows something, {B}.',
            'S: And I find I should rather hear it from you than read it in a newspaper from a hospital bed.',
          ],
        },
        {
          id: 'will', label: "Odalys Vane's will", requires: ['ev.will'],
          lines: [
            'A: The clause on your wall. Is it enforceable?',
            'S: Utterly. Move a chair and Crowhurst College may have the lot auctioned. Two of my predecessors were dismissed over a rehung tapestry.',
            'S: Odalys did not trust the future. She was right not to.',
          ],
        },
        {
          id: 'lute', label: 'The Lute Lesson',
          lines: [
            'B: Tell us about the one in the Alcove.',
            'S: Van Aelst. The best thing in the house. I used to stand in front of it at closing time, when the light came low.',
            'S: I stopped doing that in the autumn of 1989. One gets busy.',
          ],
          aside: {
            to: 0,
            cue: 'Constance asks {B}, very politely, to go and look at the empty frames in the hall. It is not a request.',
            lines: [
              'S: I will say this once, {A}, and not in front of anyone else. Not even your partner.',
              'S: In October 1989 I had the Alcove closed for a fortnight. Re-wiring, the notice said. No electrician was ever paid. Look in the books, if you like.',
              'S: When it opened again, I stopped standing in front of that picture. I could not bear to.',
              'A: Why?',
              'S: If you find out, do not make me say it. Now call your partner back, and tell them whatever you think is fair.',
            ],
            grants: ['ev.alcoveclosed'],
          },
        },
        {
          id: 'keys', label: 'Who could move about at night?',
          lines: [
            'A: Who had the run of the building after hours?',
            'S: The guards, naturally. And conservation: Ilse Brandt kept her own hours and her own keys. Paint dries when it dries.',
          ],
        },
        {
          id: 'sale', label: 'The original', requires: ['ev.ilseconf'],
          lines: [
            'A: Ilse Brandt told us what she painted for you in 1989.',
            'S: ...Did she. Good. I have wanted somebody to say it to me for a very long time.',
            'S: We were eleven weeks from closing. The roof, the boiler, the wages. I sold the van Aelst to Auguste Fenwick, a trustee, for one million eight hundred thousand dollars. The books call it an anonymous gift.',
            'S: Ilse made the twin. It was extraordinary. I hung it myself.',
            'B: And when you came home from London and saw which frame was empty?',
            'S: I knew it was no ordinary robbery. And I have never once asked who. That, {B}, is the thing I am paying you to do for me.',
            'N: She unlocks a desk drawer and hands you a folded sheet.',
          ],
          grants: ['ev.billofsale'],
        },
        {
          id: 'order', label: 'Did you order it?', requires: ['ev.billofsale'],
          lines: [
            'B: The copy disappearing saved you. Did you arrange it?',
            'S: I was over the Atlantic when somebody picked up the telephone, and I had not the imagination. I would have cancelled Dr. Maas with a letter and been found out by Easter.',
            'S: Someone cleverer than I am, and braver, did this. I have been grateful to them and afraid of them for thirty-two years.',
          ],
        },
      ],
    },
    {
      id: 'dez',
      name: 'Desmond "Dez" Okafor',
      role: 'Night guard, 1994 · now a music teacher',
      age: '55',
      suspect: true,
      requires: ['ch.1'],
      portrait: { skin: '#7a4b2e', hair: '#3a3432', hairStyle: 'crop', outfit: 'sweater', cloth: '#5a2f2a', accent: '#d9a14e', bg: '#2a2f55', age: 'mid', mood: 'wary', beard: 'stubble' },
      bio: ['Twenty-three, in a band, working nights when he opened the door to two policemen who were not.', 'Named in every book about the case. Never charged with anything.'],
      greeting: "You're the new ones. Go ahead. I've got the answers memorised, I've been giving them since I was twenty-three.",
      deflect: ["That's not anything. Ask me something real.", 'I\'ve been shown a lot of exhibits. That one does nothing for me.', "Nope. Try again."],
      topics: [
        {
          id: 'door', label: 'Why did you open the door?',
          lines: [
            'A: Protocol said never open the door. You opened the door.',
            "S: Two cops on the intercom. St. Brendan's Night, drunks all over the waterfront, they say there's a disturbance in the courtyard. I was a kid. Cops say open up, you open up.",
            "S: One of them looks at me and says, 'Don't I know you? I think there's a warrant out on you.' Gets me away from the desk. Away from the button.",
          ],
          approach: {
            works: 'soft',
            hard: [
              'H: Protocol said never open the door. Not for police, not for anybody. You knew that.',
              'S: Yeah. I knew it at twenty-three and I know it at fifty-five, and I have had thirty-two years of people leaning on me about it. Get in line.',
            ],
            soft: [
              'G: You were a kid on a night shift with two policemen at the door. Anyone would have opened it.',
              'N: For a moment he does not say anything at all.',
              "S: ...Nobody's said that. Not the FBI, not my mother. Nobody.",
              "S: Okay. Here's one I never gave anybody, because it sounds like I'm pointing fingers. When that buzzer went, twenty-five past one in the morning, cops on the intercom, Reyes didn't even look up from his paperback. He turned a page.",
              "S: Like he'd been waiting for it.",
            ],
            grants: ['ev.paperback'],
          },
        },
        {
          id: 'rounds', label: 'Your patrols that night',
          lines: [
            'B: Walk us through your rounds.',
            'S: Same as every night. Every hour on the half-hour, every room, top to bottom. I did all of them. Every one.',
          ],
          press: {
            evidence: 'patrol',
            lines: [
              'B: The 23:30 round. These are not your initials.',
              "S: ...Man. Thirty-two years and nobody ever put that sheet in front of me.",
              "S: Okay. Reyes took that one. Said he felt like stretching his legs, said I should stay and play, I had my guitar under the desk. I thought he was being nice.",
              "S: I never said, because how does it sound? The guy who opened the door also skipped his patrol. They'd have hung me.",
            ],
            grants: ['ev.dezstatement'],
          },
        },
        {
          id: 'sidedoor', label: 'The side door at 00:15', requires: ['ev.sidedoor'],
          lines: [
            'A: An hour before the robbery you opened the side door for forty seconds.',
            "S: My bass player, Curtis. He had my amp in his car. Forty seconds. He's a dentist in Rhode Island now, you can call him.",
            'S: The FBI built a whole theory out of those forty seconds. I lost ten years to a guy returning an amplifier.',
          ],
        },
        {
          id: 'thieves', label: 'What were the thieves like?',
          lines: [
            'B: Tell us about the two men.',
            "S: Calm. One said, 'Gentlemen, this is a robbery,' like he was reading it off a card.",
            "S: They wrapped my head so tight I had tape marks for a week. Reyes? They sat him down on a crate and asked if the cuffs were pinching. I remember thinking, why does he get the nice one.",
          ],
        },
        {
          id: 'reyes', label: 'Tobias Reyes',
          lines: [
            'A: What was Reyes like to work with?',
            "S: Quiet. Read paperbacks. Older than me, did everything by the book. He wasn't even supposed to be on that night. Swapped in a couple of days before.",
          ],
        },
      ],
    },
    {
      id: 'tobias',
      name: 'Tobias Reyes',
      short: 'Reyes',
      role: 'Night guard, 1994 · now a locksmith',
      age: '61',
      suspect: true,
      requires: ['ch.1'],
      portrait: { skin: '#b98660', hair: '#6a6866', hairStyle: 'receding', outfit: 'coat', cloth: '#2b3038', accent: '#6b7f94', bg: '#23323d', age: 'mid', mood: 'calm', beard: 'moustache', jaw: 'square' },
      bio: ['The second guard. Resigned in February 1995 and moved two states away.', 'Runs a one-man locksmith business. Never married.'],
      greeting: 'I gave my statement in 1994. I do not have a different one. But ask.',
      deflect: ['I do not know what you want me to say about that.', 'That is not mine to explain.', 'No.'],
      topics: [
        {
          id: 'night', label: 'That night',
          lines: [
            'A: Where were you before the buzzer rang?',
            'S: At the desk, or in the basement kitchen. I did not go upstairs after eleven. Okafor had the rounds.',
          ],
          press: {
            evidence: 'dezstatement',
            lines: [
              'A: Okafor says you took the 23:30 round. Your initials say so too.',
              'S: ...He was playing something. He was good, you know. I told him to stay with it.',
              'S: Yes. I walked the round. Every room was as it should be. The Lute Lesson was on its wall at eight minutes to midnight. I looked right at it.',
            ],
          },
        },
        {
          id: 'swap', label: 'The shift swap', requires: ['ev.roster'],
          lines: [
            'B: You were not rostered that night. You asked to be.',
            'S: Whitcombe wanted the parade night off. I wanted the overtime. People swap shifts.',
            'B: Two days after Dr. Maas confirmed his visit.',
            'S: I do not know who that is.',
          ],
        },
        {
          id: 'alcove', label: 'The Alcove at 23:52', requires: ['dd.alcove'],
          lines: [
            'A: The sensors say nobody entered the Alcove during the robbery. The last person in there was you.',
            'S: That system was older than I was. It missed things.',
          ],
          press: {
            evidence: 'stretcher',
            lines: [
              'A: These are the stretcher bars of VH.1903.17. They never left the building.',
              'N: For the first time he looks at something for longer than he means to.',
              'S: ...Where did you find those.',
              'S: I think I would like you to go now.',
            ],
          },
        },
        {
          id: 'ilse', label: 'Ilse', requires: ['dd.couple', 'dd.caller'],
          lines: [
            'B: Truro, August 1993. Extension 417. Your emergency contact.',
            'N: He is quiet for a long time. When he speaks it is not to either of you.',
            'S: She came down to the desk one night that week, white as paper. She said a man was coming on Monday with a microscope, and by Tuesday the house would be sold for parts and Mrs. Marlowe would be in a cell. She said she had painted it, so it was hers to undo.',
            'S: I swapped onto the Saturday. At ten to twelve I took it off the wall with a ratchet screwdriver she gave me and carried it up the back stair. Then I went down and sat at the desk and waited for the buzzer.',
            'S: I let the boy answer it. That is the part. He has carried it for thirty-two years, and it was mine.',
            'A: And the painting?',
            'S: She cut it off the bars at dawn and fed it into the stove a strip at a time. The bars would not fit. She said nobody looks twice at wood in a conservator\'s room.',
            'S: We lasted eleven months. You cannot share a thing like that and still share a breakfast table.',
          ],
          grants: ['ev.tobiasconf'],
        },
      ],
    },
    {
      id: 'ilse',
      name: 'Ilse Brandt',
      role: 'Paintings conservator, 1981–1996',
      age: '68',
      suspect: true,
      requires: ['ch.2'],
      portrait: { skin: '#ecc9b0', hair: '#b8b2a8', hairStyle: 'bob', outfit: 'labcoat', cloth: '#3d4a45', accent: '#7fb0a0', bg: '#3a3324', age: 'old', mood: 'stern', glasses: true, jaw: 'narrow' },
      bio: ['Trained in Vienna and Amsterdam. Left Vane House in 1996; teaches technical art history two days a week.', 'Says she was at home, asleep, alone, on the night of the robbery.'],
      greeting: 'You have been in my lab. I can smell the turpentine on you. Well. Ask.',
      deflect: ['That is not evidence of anything. That is a thing you are holding.', 'You are guessing. I taught students for thirty years; I know what guessing looks like.', 'No. Look again.'],
      topics: [
        {
          id: 'lute', label: 'The Lute Lesson',
          lines: [
            'A: You looked after it for years. What was it like?',
            'S: Van Aelst laid his whites on thick. Pure lead white: warm, ropy, a little translucent. It catches light the way skin does.',
            'S: Nothing modern looks like it. Nothing.',
          ],
          press: {
            evidence: 'alcoveclosed',
            lines: [
              'A: In October 1989 the Alcove was shut for a fortnight. For re-wiring, the notice said. Nobody was ever paid to re-wire it.',
              'N: She takes off her glasses and folds them.',
              'S: Constance told you that. She has never told anyone anything in her life.',
              'S: Very well. I was in the Alcove every night of that fortnight, and the picture you say nothing modern looks like came down off its wall while I was there. What went back up is a longer conversation.',
            ],
          },
        },
        {
          id: 'alibi', label: 'Where were you that night?',
          lines: [
            'B: The night of the nineteenth.',
            'S: At home, asleep, by myself. It is a poor alibi. Innocent people usually have poor ones.',
          ],
          press: {
            evidence: 'fenwickword',
            lines: [
              'B: In April 1994 you wrote to Auguste Fenwick. Four words on museum paper. "It is done. Forgive me."',
              'S: ...He kept it?',
              'B: He burned it. He remembers it.',
              'S: Old men remember what suits them. I will give you this, and you will write it down exactly: I asked his forgiveness for a painting, not for a robbery.',
              'S: And no. I was not at home asleep. Not all night.',
            ],
          },
        },
        {
          id: 'maas', label: "Dr. Maas's visit", requires: ['ev.maas'],
          lines: [
            'A: Dr. Maas was due on the Monday, to sample the paint.',
            'S: A routine technical study for his catalogue. I had the microscope set up for him. I was looking forward to it.',
          ],
          press: {
            evidence: 'samplecard',
            together: true,
            lines: [
              'A: Your own cross-section, from 1989. Titanium dioxide in the ground. In a painting from 1662.',
              'N: She takes the card from you and holds it at the distance one holds a photograph of oneself.',
              'S: "It will pass the eye. It will never pass the microscope." I wrote that the night I finished it.',
              'S: Yes. I painted it. Constance came to me in the autumn of 1989 and said the house would close by Christmas unless the van Aelst was quietly sold, and the will meant nobody could ever know. She asked me if it could be done. It was the best work I ever did, and I could never sign it.',
              'B: And five years later, when Maas wrote?',
              'S: You have what I painted. You do not have what I did that weekend. Those are different sentences, and you will have to earn the second one.',
            ],
            grants: ['ev.ilseconf'],
          },
        },
        {
          id: 'bars', label: 'The stretcher bars', requires: ['ev.stretcher'],
          lines: [
            'B: Your drying rack is made from the stretcher of the Lute Lesson.',
            'S: Conservators reuse old bars. Every one of us. You will find half the nineteenth century holding up my shelves.',
            'B: With machine staples.',
            'S: ...Then somebody re-stretched it badly before my time.',
          ],
          approach: {
            works: 'hard',
            hard: [
              'H: Before your time? You came in 1981. Nobody touched that stretcher but you.',
              'S: ...No. Nobody did.',
              'S: The staples are mine. 1989. A modern stretcher for a modern painting: I was not going to waste an old master\'s bars on my own work. I stamped his number on them so nobody would look twice.',
              'S: Which means his own bars went wherever he went. Find them, and you have found him. There. You pushed, so you get a little.',
            ],
            soft: [
              'G: It must be hard, being asked about work you once cared about.',
              'S: Do not handle me. I taught for thirty years. I know when I am being handled, and I know what it is for.',
            ],
            grants: ['ev.staples'],
          },
        },
        {
          id: 'tobias', label: 'Tobias Reyes', requires: ['ev.snapshot'],
          lines: [
            'A: Did you know the guards?',
            'S: To say good morning to. One was a boy with a guitar. The other was... the other one.',
          ],
          press: {
            evidence: 'stafffile',
            lines: [
              'A: You were his emergency contact. "I. Brandt, friend, extension 417."',
              'S: ...He put that on a form. Of course he did. He could not lie on a form to save his life.',
              'S: Eleven months before and eleven months after. I will not tell you which were better.',
            ],
          },
        },
      ],
    },
    {
      id: 'fenwick',
      name: 'Auguste Fenwick',
      short: 'Fenwick',
      role: 'Trustee of Vane House, 1971–2001',
      age: '90',
      suspect: true,
      requires: ['ev.billofsale'],
      portrait: { skin: '#e3bfa4', hair: '#e6e3de', hairStyle: 'bald', outfit: 'suit', cloth: '#1d2b4a', accent: '#8c1f2b', bg: '#16305a', age: 'old', mood: 'sly' },
      bio: ['Shipping money, three generations deep. Gave Vane House its new roof in 1990, anonymously.', 'Receives visitors in one room.'],
      greeting: 'Two of you. How nice. People generally send one and he generally wants money.',
      deflect: ['Charming. And irrelevant.', 'You will have to do better than that, my dears.', 'I am ninety. Do not waste my afternoon.'],
      topics: [
        {
          id: 'lute', label: 'The Lute Lesson',
          lines: [
            'A: You were a trustee when the van Aelst was stolen.',
            'S: A lovely picture. I miss seeing it at Vane House. One of the great losses.',
          ],
          press: {
            evidence: 'billofsale',
            lines: [
              'A: You bought it in October 1989. Here is your signature.',
              'S: Ah. Constance kept her copy. She always was sentimental about paper.',
              'S: I saved that museum, you understand. One million eight hundred thousand dollars for a picture I may never show a living soul. It is the most expensive secret in Massachusetts.',
              'S: It is in this room. If you are clever enough to find the door, I shall not stop you.',
            ],
          },
        },
        {
          id: 'who', label: 'Who else knew?',
          lines: [
            'B: Who knew the wall held a copy?',
            'S: Constance. The woman who painted the twin. Myself.',
            'S: And whoever the painter loved enough to tell. There is always one of those. It is how every secret I ever kept got out.',
          ],
          aside: {
            to: 1,
            cue: 'Fenwick asks {A} to fetch his pills from the hall table. There are no pills on the hall table.',
            lines: [
              'S: There. Now, {B}. Something I never told a policeman, because none of them asked nicely.',
              'S: In April 1994, a month after, a letter came. Museum paper, no name. Four words: "It is done. Forgive me."',
              'B: Who wrote it?',
              'S: A conservator\'s hand. Tiny and upright: the hand of someone who labels bottles. I burned it, naturally. But I have wondered for thirty years why anyone would beg pardon of a man who had asked for nothing.',
              'S: Here comes your partner, empty-handed. Tell them, or do not. I find I enjoy not knowing which.',
            ],
            grants: ['ev.fenwickword'],
          },
        },
        {
          id: 'order', label: 'Did you arrange the robbery?', requires: ['ev.original'],
          lines: [
            'B: If Maas had exposed the copy, you would have lost this. You had every reason.',
            'S: I had every reason and no capacity. In March of 1994 a surgeon had my heart in his two hands. I learned of the robbery from a nurse reading me the newspaper.',
            'S: I laughed so much they sedated me.',
          ],
        },
      ],
    },
    {
      id: 'rosa',
      name: 'Rosa DeLuca',
      role: 'Framer and gilder',
      age: '55',
      suspect: false,
      requires: ['dd.framer'],
      portrait: { skin: '#d2a17c', hair: '#3b2a22', hairStyle: 'curly', outfit: 'apron', cloth: '#4a3a2e', accent: '#c9a04e', bg: '#4a321c', age: 'mid', mood: 'wary', earrings: true },
      bio: ["Sal DeLuca's daughter and the 'Daughter' on the sign since she was nine.", 'Buried her father in January.'],
      greeting: "We're closed. ...You're not here about a frame, are you.",
      deflect: ["I don't know what that is.", "That's nothing to do with this shop.", 'Is that supposed to mean something to me?'],
      topics: [
        {
          id: 'finial', label: 'The eagle finial',
          lines: [
            'A: Somebody posted a bronze eagle to Vane House last week.',
            "S: Good for them. Never seen it. We do frames.",
          ],
          press: {
            evidence: 'wrapping',
            lines: [
              'A: Your paper. Your gold. Half your stamp.',
              "S: ...I folded those corners in my sleep. Stupid.",
              "S: It was in a cigar box at the back of his safe with the day book. He used to say it when he'd had a drink: 'Rosie, that job was never about the paintings. It was about one painting that wasn't.'",
              "S: I thought if I sent the bird back somebody would finally come and ask. And here you are. Wait here.",
            ],
          },
        },
        {
          id: 'sal', label: 'Your father',
          lines: [
            'B: Tell us about Sal.',
            "S: Best gilder on the coast. And a man who knew people who could move things. Both true. He did Vane House's frames for forty years and never took a nickel he hadn't earned from them. He was proud of that. I know how it sounds.",
          ],
        },
        {
          id: 'men', label: 'The two men',
          lines: [
            'A: The men in the uniforms.',
            "S: Vinnie Carrow and Pat Lonergan. Uncles, as good as. Vinnie went in 2003, Pat in 2011. You can't hurt them and they can't help you.",
          ],
        },
        {
          id: 'who', label: 'Who hired him?', requires: ['pz.ledger'],
          lines: [
            'B: The day book has no name for the client.',
            "S: He never said one. Only: 'A lady with solvent on her hands, and a fella who'd do anything for her.' He said it like it was the saddest thing he ever heard.",
          ],
        },
      ],
    },
  ],

  evidence: [
    {
      id: 'statements', name: 'Two statements, 1994', icon: 'record',
      summary: 'Okafor says the thieves were gentle with Reyes. Reyes says they were rough with both.',
      detail: ["The guards' 1994 statements agree on the door, the time and the two men. They part on one thing. Okafor remembers the thieves sitting Reyes on a crate and asking whether his cuffs pinched; Reyes told the police they were rough with them both.", 'Somebody played the kindness down.'],
    },
    {
      id: 'alcoveclosed', name: 'Constance, in private', icon: 'testimony',
      summary: 'She would only say it to {A}. Ask {A}.',
      detail: ['Constance Marlowe sent {B} out of the room before she said it.', '{A} has her words, in their own notebook.'],
    },
    {
      id: 'paperback', name: 'Reyes turned a page', icon: 'testimony',
      summary: 'When the buzzer rang at 1:24, Reyes did not even look up.',
      detail: ['Given a kind word for once, Dez Okafor remembers this: when two "policemen" buzzed at the side door in the middle of the night, Tobias Reyes kept reading his paperback and turned a page.', 'As if he had been waiting for it.'],
    },
    {
      id: 'smoke', name: 'Smoke at dawn', icon: 'insight',
      summary: 'The lab stove was lit at six on Sunday morning. Only Ilse had the key.',
      detail: ["A baker on Quay Street saw smoke from the museum's attic chimney at about six on Sunday 20 March. The museum was shut and the heating off.", 'The only key to the Conservation Lab was signed out to Ilse Brandt from Saturday evening to Monday morning. The spare was locked in the safe of a director who was in London.'],
    },
    {
      id: 'staples', name: "Ilse's staples", icon: 'tool',
      summary: 'She stretched the copy herself in 1989, on new bars stamped with the old number.',
      detail: ['Pushed hard, Ilse Brandt admits the stapled stretcher is her own work from 1989: new bars for a new painting, stamped VH.1903.17 so nobody would look twice.', "The van Aelst's own bars, she says, went wherever the original went."],
    },
    {
      id: 'fenwickword', name: 'Fenwick, in private', icon: 'testimony',
      summary: 'He would only say it to {B}. Ask {B}.',
      detail: ['Auguste Fenwick sent {A} to the hall for pills that were never there.', '{B} has his words, in their own notebook.'],
    },
    {
      id: 'finial', name: 'The eagle finial', icon: 'object',
      summary: 'The least valuable thing stolen in 1994, returned by post.',
      detail: ['A bronze eagle from the top of a regimental flagstaff, about ten inches high. Stolen from the Short Gallery in 1994. Posted back to the museum three days ago.', 'It is the only one of the eleven stolen works ever recovered.'],
    },
    {
      id: 'note', name: 'The typed note', icon: 'letter',
      summary: '"It was never about the paintings."',
      detail: ['Enclosed with the finial. Typed on an old manual machine.'],
      doc: { style: 'typed', body: ['It was never about the paintings.'] },
    },
    {
      id: 'wrapping', name: 'The wrapping paper', icon: 'cloth',
      summary: 'Kraft paper, gold leaf, hide glue, and half a stamp: "D & D".',
      detail: ['The paper the finial came in. Professionally folded. Flecks of real gold leaf on the tape, a smell of hide glue, and half a rubber stamp reading "D & D".', 'Whoever wrapped this works with gold for a living.'],
    },
    {
      id: 'police', name: 'Police summary, 1994', icon: 'record',
      summary: 'Timeline of the robbery and the list of what was taken, room by room.',
      detail: ['The official summary of the robbery. Note the timings, and the list of what was taken from where.'],
      doc: {
        style: 'typed', title: 'LARKHAVEN POLICE — INCIDENT SUMMARY', meta: 'Vane House Museum · 20 March 1994',
        body: [
          '01:24  Two males in police uniform admitted at side entrance by night guard OKAFOR.',
          '01:35  Guards OKAFOR and REYES handcuffed, taped, secured to standpipe in basement.',
          '02:45  Suspects leave by side entrance. Elapsed: 81 minutes.',
          '07:10  Guards found by day shift.',
          '---',
          'TAKEN (11 works):',
          'Dutch Gallery — "Squall off Texel"; double portrait; bronze beaker. Canvases cut from frames.',
          'Short Gallery — five sketches by L. Marais; bronze eagle finial.',
          'Blue Gallery — "Café Séverin".',
          'The Alcove — "The Lute Lesson" (P. van Aelst).',
          '---',
          'Museum carried no theft insurance. Director MARLOWE abroad (London); verified.',
          'Higher-value works in the same rooms were left untouched. No explanation.',
        ],
        stamp: 'UNSOLVED',
      },
    },
    {
      id: 'will', name: "Odalys Vane's will", icon: 'document',
      summary: 'Nothing may be moved, sold or replaced, or the collection is forfeit.',
      detail: ['The clause that has governed the museum since 1911. It is why the empty frames still hang, and why nobody at Vane House could ever admit to selling a picture.'],
      doc: {
        style: 'letter', title: 'Last Will & Testament of Odalys Mercy Vane', meta: 'Article the Ninth',
        body: [
          'That my House and all it holds shall remain as I have arranged it, for the education and enjoyment of the public forever.',
          'And should any Trustee or Director sell, remove, exchange or replace any work therein, or hang any work not placed there by me, then the whole of my Collection shall be sold at public auction and the proceeds given to Crowhurst College.',
        ],
        sign: 'O. M. Vane',
      },
    },
    {
      id: 'stafffile', name: 'Personnel file — T. Reyes', icon: 'record',
      summary: 'Emergency contact: "I. Brandt (friend), extn 417".',
      detail: ["Tobias Reyes's staff file. Hired 1991; resigned February 1995.", 'One line matters: the person he asked the museum to telephone if anything happened to him.'],
      doc: {
        style: 'card', title: 'VANE HOUSE — STAFF RECORD', meta: 'Security',
        body: ['Name:  REYES, Tobias J.', 'Engaged:  3 June 1991', 'Post:  Night guard', '', 'In emergency notify:', 'I. BRANDT (friend)', 'Conservation — extn 417', '', 'Resigned:  10 Feb 1995'],
      },
    },
    {
      id: 'slashed', name: 'Slashed canvas edges', icon: 'photo',
      summary: 'Ten works were cut from their frames in a hurry, leaving shreds.',
      detail: ['In ten of the eleven frames, strips of painted canvas are still trapped under the rebate. The thieves cut the pictures out with a blade and did not care what they damaged.', 'These were men in a hurry who did not handle art for a living.'],
    },
    {
      id: 'cleanframe', name: 'The clean frame', icon: 'photo',
      summary: 'The Lute Lesson was unscrewed and lifted out whole, stretcher and all.',
      detail: ['The Alcove frame is completely empty: no shreds, no dust. Four neat screw-holes on the back show the mounting plates were removed with a screwdriver.', 'Whoever took this one took their time, had the right tool, and removed every last trace of the object.'],
    },
    {
      id: 'sensorlog', name: 'Motion sensor log', icon: 'record',
      summary: 'No sensor tripped in the Alcove during the robbery. Last trip: 23:52.',
      detail: ['The alarm system\'s own record of the night, reprinted from its hard disk.', 'During the 81 minutes of the robbery, sensor S09 (the Alcove) never trips. Its last trip is at 23:52, during the guards\' 23:30 round. Six minutes later something trips S11 on the conservation stair.'],
      doc: {
        style: 'print', title: 'VANE HSE  GALLERY LOG   19–20 MAR 94',
        body: [
          '23:31:07  S03  TRIP', '23:38:40  S04  TRIP', '23:44:12  S07  TRIP', '23:52:26  S09  TRIP', '23:58:03  S11  TRIP', '00:04:51  S03  TRIP',
          '00:15:20  S01  DOOR  (40 s)',
          '01:24:02  S01  DOOR', '01:35:44  S12  TRIP', '01:48:12  S03  TRIP', '01:51:30  S07  TRIP', '01:53:09  S08  TRIP', '02:04:47  S07  TRIP',
          '02:11:18  S05  TRIP', '02:19:52  S05  TRIP', '02:27:33  S06  TRIP', '02:33:10  S04  TRIP', '02:40:26  S12  TRIP', '02:45:00  S01  DOOR',
          '** 02:45  PRINTER PAPER OUT **',
        ],
      },
    },
    {
      id: 'patrol', name: 'Patrol sheet, 19 March', icon: 'record',
      summary: 'The 23:30 round is initialled "T.R.", not Okafor.',
      detail: ['The guards\' round sheet. Each round is initialled by the guard who walked it.', 'Okafor was rostered for every round that night. The 23:30 round carries the initials T.R.'],
      doc: {
        style: 'ledger', title: 'ROUNDS — SAT 19 MAR 1994',
        body: ['19:30    all rooms    D.O.', '20:30    all rooms    D.O.', '21:30    all rooms    D.O.', '22:30    all rooms    D.O.', '23:30    all rooms    T.R.', '00:30    all rooms    D.O.', '01:30    —'],
      },
    },
    {
      id: 'roster', name: 'Duty roster and change slip', icon: 'record',
      summary: 'Reyes swapped himself onto the night of the robbery on Thursday 17th.',
      detail: ['Reyes was not due to work the night of the robbery. A change slip dated Thursday 17 March puts him on, at his own request.', 'That is two days after Dr. Maas confirmed he was coming.'],
      doc: {
        style: 'card', title: 'ROSTER CHANGE', meta: 'Thu 17 Mar 1994',
        body: ['Sat 19 nights:', 'WHITCOMBE  →  REYES', '', 'Requested by:  T. Reyes', 'Reason:  "W. wants the parade night. I will take it."'],
      },
    },
    {
      id: 'sidedoor', name: 'Side-door still, 00:15', icon: 'photo',
      summary: 'Okafor opened the side door for forty seconds, an hour before the robbery.',
      detail: ['A frame from the only camera in the building. At 00:15 a guard opens the side door, admits one person, and lets them out again forty seconds later.', 'For thirty years this has been the main reason people suspect Dez Okafor.'],
    },
    {
      id: 'dezstatement', name: "Okafor's admission", icon: 'testimony',
      summary: 'Reyes offered to walk the 23:30 round in his place.',
      detail: ['Dez Okafor now admits he did not walk the 23:30 round. Tobias Reyes offered to take it and told him to stay at the desk.', 'He kept quiet for thirty-two years because it made him look worse.'],
    },
    {
      id: 'maas', name: "Dr. Maas's letter", icon: 'letter',
      summary: 'A scientist was coming on Monday 21 March to sample the paint.',
      detail: ['A Dutch scholar was compiling the complete catalogue of van Aelst. He was due at Vane House the Monday after the robbery to take paint samples and X-rays of The Lute Lesson.', 'His letter is dated Tuesday 15 March.'],
      doc: {
        style: 'letter', title: 'Rijksuniversiteit Leiden — Kunsthistorisch Instituut', meta: '15 March 1994',
        body: [
          'Dear Ms. Brandt,',
          'I am pleased to confirm my visit to Vane House on Monday 21 March. With your Director\'s kind permission I shall take four cross-section samples from the ground and the whites of The Lute Lesson, and X-radiographs of the whole.',
          'It is the last van Aelst not yet examined under the microscope. I look forward very much to seeing his lead white at first hand.',
        ],
        sign: 'H. Maas',
      },
    },
    {
      id: 'samplecard', name: 'Cross-section card, 1989', icon: 'document',
      summary: 'Ilse\'s own analysis: titanium white in a "1662" painting.',
      detail: ['A microscope sample card from the locked drawer, in Ilse Brandt\'s hand, dated November 1989. The sample is from the canvas that hung in the Alcove.', 'It records titanium dioxide in the ground layer. Titanium white did not exist as a paint before the 1920s.'],
      doc: {
        style: 'card', title: 'CROSS-SECTION', meta: 'VH.1903.17 · Nov 1989',
        body: ['Site:  lower left, ground + white', 'Ground:  chalk, glue', 'White:  Pb carbonate — and TiO₂ (!)', '', '"It will pass the eye.', 'It will never pass the microscope."', '— I.B.'],
      },
    },
    {
      id: 'stretcher', name: 'The stretcher bars', icon: 'tool',
      summary: 'Marked VH.1903.17, with machine staples. They never left the building.',
      detail: ['The pine stretcher of the "stolen" Lute Lesson, reused as a drying rack in the lab, still pencilled with its accession number.', 'It carries machine staples. A seventeenth-century canvas would be held with hand-forged tacks. And if the stretcher is still here, that painting did not leave with the thieves.'],
    },
    {
      id: 'snapshot', name: 'A beach snapshot', icon: 'photo',
      summary: 'Ilse laughing beside a man. On the back: "T. — Truro, Aug \'93".',
      detail: ['A colour snapshot used as a bookmark. Ilse Brandt on a beach, laughing, next to a man whose face is turned away from the camera.', 'On the back, in her hand: "T. — Truro, Aug \'93".'],
    },
    {
      id: 'invoice', name: 'Framer\'s invoices', icon: 'money',
      summary: 'DeLuca & Daughter regilded frames for the museum for decades.',
      detail: ['Sixteen years of invoices to the Conservation Department from "DeLuca & Daughter, Framers & Gilders, the Wharf".', 'Ilse Brandt signed for every one. She knew the shop, and the shop knew her.'],
      doc: {
        style: 'typed', title: 'DeLUCA & DAUGHTER', meta: 'Framers & Gilders · The Wharf, Larkhaven',
        body: ['To: Vane House — Conservation (Ms. Brandt)', 'Regilding two frames, Short Gallery', 'Water gilt, 23 ct, burnished', '', 'Collected and returned in our crate.'],
        stamp: 'D & D',
      },
    },
    {
      id: 'ilseconf', name: "Ilse Brandt's admission", icon: 'testimony',
      summary: 'She painted the copy in 1989, on Constance Marlowe\'s instruction.',
      detail: ['Ilse Brandt admits she painted the Lute Lesson that hung in the Alcove from 1989.', 'The original was sold in secret to keep the museum open. She will not say what she did on the weekend of the robbery.'],
    },
    {
      id: 'billofsale', name: 'Bill of sale, 1989', icon: 'document',
      summary: 'Constance sold the real Lute Lesson to trustee Auguste Fenwick.',
      detail: ['A private bill of sale. In October 1989 Constance Marlowe sold the original Lute Lesson to Auguste Fenwick for $1,800,000.', 'Under Vane\'s will, this one sheet of paper would cost the museum everything.'],
      doc: {
        style: 'typed', title: 'PRIVATE AGREEMENT', meta: '14 October 1989',
        body: [
          'C. Marlowe, Director, conveys to A. Fenwick the painting known as "The Lute Lesson" by Pieter van Aelst, for the sum of $1,800,000, received.',
          'The Buyer undertakes to keep the work from public sight in perpetuity and to make no claim of ownership in his lifetime.',
          'One copy each. No other record to exist.',
        ],
        sign: 'C. Marlowe      A. Fenwick',
      },
    },
    {
      id: 'fenwickdiary', name: "Fenwick's diary, March 1994", icon: 'book',
      summary: 'He was in cardiac surgery and intensive care from 9 to 26 March.',
      detail: ["Auguste Fenwick's pocket diary. The entries for March 1994 are in his secretary's hand.", 'He was admitted for bypass surgery on the 9th and not discharged until the 26th. No visitors. No telephone.'],
      doc: {
        style: 'hand', title: 'March 1994',
        body: ['Wed 9 — St. Bartholomew\'s. Admitted.', 'Fri 11 — Surgery (bypass ×3)', '11–22 — Intensive care. NO visitors, NO telephone — Dr. Halloran', 'Sat 26 — Home.'],
      },
    },
    {
      id: 'original', name: 'The real Lute Lesson', icon: 'photo',
      summary: 'The original van Aelst, behind a bookcase in Fenwick\'s Blue Room.',
      detail: ['The original. It has hung behind a false bookcase at Fenwick House since 1989.', 'The whites are warm and thick and slightly translucent, exactly as Ilse described them. Nothing modern looks like it.'],
    },
    {
      id: 'constanceletter', name: 'A note from Constance, 1994', icon: 'letter',
      summary: '"The twin is gone. Do not write to me again."',
      detail: ['A note Constance Marlowe sent Fenwick two days after the robbery. It shows she understood at once what the robbery had done for her, and that she had not seen it coming.'],
      doc: {
        style: 'hand', meta: '22 March 1994',
        body: ['Auguste —', 'You will have seen the newspapers by the time you can read this. The twin is gone, with ten others. I do not know how and I find I do not want to.', 'We are, I think, safe. Do not write to me again.'],
        sign: 'C.',
      },
    },
    {
      id: 'pricecode', name: 'The shop motto', icon: 'key',
      summary: '"GILD FRAMES" — ten letters, none repeated.',
      detail: ['The motto painted over the bench at DeLuca & Daughter: GILD FRAMES.', 'Ten letters, no letter twice. The shop writes all its prices in letters.'],
      doc: { style: 'card', title: 'GILD FRAMES', body: ['G  I  L  D  F  R  A  M  E  S', '1  2  3  4  5  6  7  8  9  0'] },
    },
    {
      id: 'ledger', name: "Sal DeLuca's day book", icon: 'book',
      summary: 'Thu 17 March 1994: the job was ordered by telephone from extension 417.',
      detail: ['The framer\'s day book for March 1994, with the figures decoded.', 'On the evening of Thursday 17 March someone rang from Vane House extension 417 and ordered "two uniforms" for Saturday night. Ten works were the men\'s pay. One painting, the caller said, would not be on the wall.'],
      doc: {
        style: 'ledger', title: 'DAY BOOK — MARCH 1994',
        body: [
          'Tu 15   Vane Hse, regild 2 frames ........ 35.00',
          'We 16   Harbor Club, mirror ............. 140.00',
          'Th 17   7.40 pm. Telephone, Vane Hse extn 417.',
          '        "Two uniforms. Saturday, after the parade."',
          '        "Ten for your trouble, your pick. The little',
          '         lute picture will not be on the wall."',
          '        Down: 15,000, in the regilding crate.',
          'Fr 18   V. & P. fitted. Say nothing to R.',
        ],
      },
    },
    {
      id: 'unit', name: 'Key to Unit 41', icon: 'key',
      summary: 'Wharf Cold Storage. Sal paid the rent for thirty years.',
      detail: ['A padlock key, tagged in Sal\'s code: Unit 41, Wharf Cold Storage.', 'Rosa has never opened it. If ten stolen works are anywhere, they are there.'],
    },
    {
      id: 'tobiasconf', name: "Tobias Reyes's confession", icon: 'testimony',
      summary: 'He took the copy down at 23:52. Ilse burned it at dawn.',
      detail: ['Tobias Reyes admits that he removed the Lute Lesson from the Alcove at 23:52 on Ilse Brandt\'s instruction, carried it to the lab, and let Dez Okafor answer the door to the men she had hired.', 'Ilse cut the canvas from its stretcher and burned it in the lab stove before the police arrived.'],
    },
  ],

  deductions: [
    {
      id: 'stove', a: 'smoke', b: 'stretcher',
      question: "Something was burned in the lab at dawn, and the painting's stretcher never left the lab. What happened to the canvas?",
      title: 'What the stove could take',
      text: ['The bars would not fit through a stove door. A canvas cut into strips would.', 'Whatever left the Alcove at midnight never left the building. It went up the back stair, came off its stretcher, and was burned before the police arrived. Which painting it was is another question.'],
    },
    {
      id: 'twohands', a: 'slashed', b: 'cleanframe',
      question: 'Ten frames were emptied one way, and one another way. What does that mean?',
      title: 'Two pairs of hands',
      text: ['Ten works were hacked out in minutes by men who did not care. The eleventh was unscrewed and lifted out whole by someone patient, equipped, and careful to leave nothing behind.', 'The Lute Lesson was not taken by the same people, or for the same reason.'],
    },
    {
      id: 'alcove', a: 'sensorlog', b: 'patrol',
      question: 'The Alcove sensor last tripped at 23:52. Who was walking the rounds then?',
      title: 'Eight minutes to midnight',
      text: ['Nobody entered the Alcove during the robbery. The last person in that room was whoever walked the 23:30 round, and the sheet says T.R.', 'Six minutes later the conservation stair tripped. The Lute Lesson went up to the attic an hour and a half before the thieves arrived.'],
    },
    {
      id: 'fake', a: 'samplecard', b: 'maas',
      question: 'A 1989 sample card, and a scientist due on Monday. How do they fit?',
      title: 'It would never pass the microscope',
      text: ['The painting on the wall contained titanium white, a pigment invented two and a half centuries after van Aelst died. It was a modern copy.', 'On Monday 21 March Dr. Maas would have put it under a microscope and known within the hour. Someone had exactly one weekend to make it disappear.'],
    },
    {
      id: 'framer', a: 'wrapping', b: 'invoice',
      question: 'Gold leaf, hide glue and a stamp reading "D & D". Who wraps like that?',
      title: 'The gilder\'s corners',
      text: ['The finial was wrapped at DeLuca & Daughter, the framers who have regilded for Vane House since 1978.', 'Somebody in that shop has had a stolen bronze eagle for thirty-two years.'],
      grants: ['loc.framer'],
    },
    {
      id: 'forfeit', a: 'billofsale', b: 'will',
      question: 'What would happen to the museum if the 1989 sale ever came out?',
      title: 'The price of being found out',
      text: ['Under Article Nine, selling a single work forfeits the entire collection. If Dr. Maas had exposed the copy, Vane House would have been auctioned to the walls.', 'Everyone who knew about the sale had a reason to want the copy gone. Only some of them were in a position to do it.'],
    },
    {
      id: 'couple', a: 'snapshot', b: 'stafffile',
      question: 'Who is "T." on the beach at Truro?',
      title: 'Someone to telephone',
      text: ['Tobias Reyes named Ilse Brandt as the person to call if anything happened to him. "T." is Tobias.', 'The conservator who painted the copy and the guard who was last in the Alcove were together.'],
    },
    {
      id: 'caller', a: 'ledger', b: 'stafffile',
      question: 'The robbery was ordered from extension 417. Whose telephone is that?',
      title: 'The call from the attic',
      text: ['Extension 417 is the Conservation Lab. The call was made at 7:40 on the evening of Thursday 17 March.', 'Constance Marlowe had flown to London that morning. Auguste Fenwick was in intensive care. That leaves the person whose bench that telephone sat on.'],
    },
  ],

  puzzles: [
    {
      id: 'statements', kind: 'choice',
      title: 'Two statements, one night',
      prompt: [
        "The 1994 file holds a statement from each guard. One of you has Okafor's, the other has Reyes's. Read them to each other.",
        'They agree on almost everything. Where do their stories part?',
      ],
      secrets: [
        {
          title: "Okafor's statement, 1994",
          doc: {
            style: 'typed', title: 'LARKHAVEN POLICE · STATEMENT OF WITNESS', meta: 'D. Okafor, 23, security officer · 20 March 1994, 09:40',
            body: [
              'I was on duty from 11 p.m. with Mr. Reyes. I walked all the rounds that night, every hour on the half-hour. Nothing was out of place.',
              'At about 1.25 a.m. two police officers buzzed at the side door and said there was a disturbance in the courtyard. I let them in.',
              'One said he thought there was a warrant out for me and told me to step away from the desk. They handcuffed me and wrapped tape round my head and eyes, very tight. I could hardly breathe.',
              'They did Mr. Reyes after. I heard one of them ask him if the cuffs were pinching. They sat him on a crate. They put me on the floor.',
              'Two men. Both in uniform. Both very calm.',
            ],
          },
        },
        {
          title: "Reyes's statement, 1994",
          doc: {
            style: 'typed', title: 'LARKHAVEN POLICE · STATEMENT OF WITNESS', meta: 'T. Reyes, 29, security officer · 20 March 1994, 10:15',
            body: [
              'I came on at 11 p.m. Okafor had the rounds. I stayed at the desk and in the basement kitchen and did not go upstairs after eleven.',
              'At approximately 1.25 a.m. two men in police uniform were admitted at the side door by Okafor.',
              'Both of us were handcuffed and taped about the head and taken to the basement. They were rough with the both of us.',
              'Two men. I would not know them again.',
            ],
          },
        },
      ],
      options: [
        { id: 'door', text: 'Who let the two men in' },
        { id: 'rounds', text: 'Who walked the rounds' },
        { id: 'treated', text: 'How the thieves treated Reyes' },
        { id: 'count', text: 'How many men came in' },
      ],
      correct: 'treated',
      hints: [
        'Read them aloud, line by line. They agree on far more than you would expect.',
        'Both say Okafor opened the door, both say Okafor had the rounds, both say two men. Look at what happened afterwards, in the basement.',
        'Okafor says they sat Reyes on a crate and asked if his cuffs pinched. Reyes says they were rough with both of them.',
      ],
      success: [
        'Okafor remembers the thieves being gentle with Reyes: a crate to sit on, a question about his cuffs. Reyes told the police they were rough with them both.',
        'Why would a man play down being treated kindly? Unless the kindness was the thing to hide.',
      ],
      grants: ['ev.statements'],
    },
    {
      id: 'sunday', kind: 'choice',
      title: 'Sunday morning',
      prompt: [
        'Ilse Brandt says she was at home, asleep, alone, all that night. One of you has the police house-to-house for Quay Street; the other has the key register for her lab.',
        'Put them together. What happened in the attic the morning after the robbery?',
      ],
      secrets: [
        {
          title: 'House-to-house, Quay Street',
          doc: {
            style: 'typed', title: 'LARKHAVEN POLICE · HOUSE-TO-HOUSE', meta: 'Quay Street, opposite Vane House · 20–21 March 1994',
            body: [
              'No. 9, Mrs. A. Pell: heard nothing. Asleep.',
              'No. 12, Mr. and Mrs. Royle: away for the weekend.',
              'No. 14, J. Pell, baker: up at five for the ovens as usual. Noticed smoke from the museum\'s attic chimney about 6 a.m. Sunday. "Thought nothing of it. The lady up there has her stove going most mornings."',
              'No. 16: no reply.',
              'Further action: none.',
            ],
          },
        },
        {
          title: 'Key register, Conservation Lab',
          doc: {
            style: 'ledger', title: 'Keys · Conservation (attic)',
            body: [
              'Sat 19 Mar · out 17:50 · I. Brandt',
              'Mon 21 Mar · in 08:05 · I. Brandt',
              "Spare: Director's safe (Director in London, Thu to Mon)",
              "Museum closed Sunday. Heating off over St. Brendan's weekend.",
            ],
          },
        },
      ],
      options: [
        { id: 'stove', text: "Someone with Ilse's key was in the lab at dawn, with the stove lit" },
        { id: 'thieves', text: 'The thieves hid in the attic until morning' },
        { id: 'routine', text: 'Nothing: the lab stove was lit every morning anyway' },
        { id: 'police', text: 'The police searched the attic at dawn' },
      ],
      correct: 'stove',
      hints: [
        'One file says what somebody saw; the other says who could have been there. Read both aloud.',
        'The baker saw smoke from the attic chimney at six on Sunday. Who could open the attic that morning?',
        "Only Ilse had the lab key from Saturday evening to Monday morning; the spare was in a safe whose owner was in London, and the building was shut and cold. Someone was in her lab at dawn, burning something.",
      ],
      success: [
        "At six o'clock on Sunday morning, with the museum shut and the police not yet called, smoke was rising from the attic chimney. The only key to that attic was in Ilse Brandt's pocket.",
        'Whatever burned in her stove that morning, she was the one who lit it.',
      ],
      grants: ['ev.smoke'],
    },
    {
      id: 'sensors', kind: 'choice',
      title: 'Every footstep in the building',
      prompt: [
        'The alarm system logged each motion sensor as it tripped. One of you gets the log; the other gets the floor plan that says which sensor is which room. Neither is much use alone.',
        'The police list says works were taken from four rooms. Between 01:24 and 02:45, which of those rooms did nobody set foot in?',
      ],
      secrets: [
        {
          title: 'The sensor log',
          doc: {
            style: 'print', title: 'VANE HSE  GALLERY LOG   19–20 MAR 94',
            body: [
              '23:31:07  S03  TRIP', '23:38:40  S04  TRIP', '23:44:12  S07  TRIP', '23:52:26  S09  TRIP', '23:58:03  S11  TRIP', '00:04:51  S03  TRIP',
              '00:15:20  S01  DOOR  (40 s)',
              '01:24:02  S01  DOOR', '01:35:44  S12  TRIP', '01:48:12  S03  TRIP', '01:51:30  S07  TRIP', '01:53:09  S08  TRIP', '02:04:47  S07  TRIP',
              '02:11:18  S05  TRIP', '02:19:52  S05  TRIP', '02:27:33  S06  TRIP', '02:33:10  S04  TRIP', '02:40:26  S12  TRIP', '02:45:00  S01  DOOR',
              '** 02:45  PRINTER PAPER OUT **',
            ],
          },
        },
        { title: 'The floor plan', exhibit: 'vane.floorplan' },
      ],
      options: [
        { id: 'dutch', text: 'The Dutch Gallery' },
        { id: 'short', text: 'The Short Gallery' },
        { id: 'blue', text: 'The Blue Gallery' },
        { id: 'alcove', text: 'The Alcove' },
      ],
      correct: 'alcove',
      hints: [
        'One of you has numbers and times; the other knows which number is which room. Read the numbers aloud.',
        'Make a list of every sensor that trips between 01:24 and 02:45. Then find the room on the plan that is not on the list.',
        'Sensor S09 never trips during the robbery. On the plan, S09 is the Alcove. Its last trip was at 23:52.',
      ],
      success: [
        'S09. The Alcove. The room The Lute Lesson was stolen from, and not one footstep in it for the whole eighty-one minutes.',
        'Its last visitor came at 23:52. And at 23:58 something tripped S11: the stair up to the conservation lab.',
      ],
      grants: ['ev.sensorlog'],
    },
    {
      id: 'drawer', kind: 'dial',
      title: 'The drawer marked "Ti"',
      prompt: ['A four-digit dial lock, and a label that says only "Ti". Ilse Brandt was not a woman who chose her numbers at random.'],
      alphabet: 'digits',
      solution: '1921',
      hints: [
        'Ilse filed everything by chemical symbol. "Ti" is one of them.',
        'There is a pigment chart on the lab wall. Each pigment has a symbol and a year.',
        'Ti is titanium white, first sold as a paint in 1921.',
      ],
      success: ['The drawer slides out on thirty years of dust. One microscope card lies in it, face down.'],
      grants: ['ev.samplecard'],
    },
    {
      id: 'panel', kind: 'dial',
      title: 'The lesson is the lock',
      prompt: [
        'Four brass dials, lettered A to G. Fenwick has left each of you something to look at, and is enjoying himself enormously.',
        'Tell each other what you have. Then set the dials.',
      ],
      alphabet: 'notes',
      solution: 'CAGE',
      secrets: [
        {
          title: "Fenwick's note",
          doc: {
            style: 'hand',
            body: [
              'The lock is the lesson.',
              'Four notes, exactly as they stand in the lady\'s songbook.',
              'But remember where van Aelst put the songbook: you only ever see it in the looking-glass. A mirror tells the truth backwards.',
              'So read what your partner reads, from the last note to the first.',
            ],
            sign: 'A.F.',
          },
        },
        { title: 'A detail of the painting', exhibit: 'vane.songbook' },
      ],
      hints: [
        'One of you knows how the lock should be read. The other can see what is written. Describe everything, even what seems obvious.',
        'On this staff the five lines, from the bottom up, are E G B D F. The four spaces, from the bottom up, are F A C E.',
        'In the mirror the notes run E, G, A, C. Read them from last to first.',
      ],
      success: [
        'C. A. G. E. Something heavy unlatches behind the books, and a whole bay of the wall swings toward you.',
        'There she is at her lute, in a light that has not reached anyone else in thirty-seven years.',
      ],
      grants: ['ev.original'],
    },
    {
      id: 'ledger', kind: 'code',
      title: "Sal's day book",
      prompt: [
        'Sal DeLuca kept his books the way he kept his price tags: every figure written as letters.',
        'One line matters. From which telephone was the job ordered? Enter the extension number.',
      ],
      doc: {
        style: 'ledger', title: 'DAY BOOK — MARCH 1994',
        body: [
          'Tu 15   Vane Hse, regild 2 frames ........ LF.SS',
          'We 16   Harbor Club, mirror ............. GDS.SS',
          'Th 17   A.DS pm. Telephone, Vane Hse extn  D G A.',
          '        "Two uniforms. Saturday, after the parade."',
          '        "Ten for your trouble, your pick. The little',
          '         lute picture will not be on the wall."',
          '        Down: GF,SSS, in the regilding crate.',
          'Fr 18   V. & P. fitted. Say nothing to R.',
        ],
      },
      answers: ['417', 'extension 417', 'ext 417', 'extn 417'],
      placeholder: 'Extension…',
      hints: [
        'Shopkeepers used to hide prices with a ten-letter word: first letter is 1, second is 2, and so on, with the tenth standing for 0.',
        'The shop motto over the bench has exactly ten letters, none repeated: G-I-L-D-F-R-A-M-E-S.',
        'D is the 4th letter, G the 1st, A the 7th.',
      ],
      success: [
        'Four. One. Seven.',
        'At 7:40 on the Thursday evening somebody rang this shop from a Vane House extension and bought a robbery for fifteen thousand dollars down.',
      ],
      grants: ['ev.ledger'],
    },
  ],

  finale: {
    questions: [
      {
        id: 'planner', prompt: 'Who planned the robbery?',
        options: [
          { id: 'dez', label: 'Dez Okafor, the guard who opened the door' },
          { id: 'tobias', label: 'Tobias Reyes, the second guard' },
          { id: 'ilse', label: 'Ilse Brandt, the conservator' },
          { id: 'constance', label: 'Constance Marlowe, the director' },
          { id: 'fenwick', label: 'Auguste Fenwick, the trustee' },
        ],
        answer: 'ilse',
        explain: 'The job was ordered from extension 417, the Conservation Lab, on the evening of Thursday 17 March, when Constance was in the air and Fenwick was in intensive care.',
      },
      {
        id: 'inside', prompt: 'Who was the inside hand that night?',
        options: [
          { id: 'dez', label: 'Dez Okafor' },
          { id: 'tobias', label: 'Tobias Reyes' },
          { id: 'both', label: 'Both guards together' },
          { id: 'none', label: 'Nobody. The thieves needed no help' },
        ],
        answer: 'tobias',
        explain: 'Reyes swapped onto the shift, took the 23:30 round from Okafor, and was the last person the Alcove sensor ever saw. Okafor only opened a door.',
      },
      {
        id: 'why', prompt: 'What was the robbery really for?',
        options: [
          { id: 'market', label: 'To sell eleven masterpieces on the black market' },
          { id: 'forgery', label: 'To make a forged painting vanish before it could be tested' },
          { id: 'insurance', label: "To collect on the museum's insurance" },
          { id: 'collector', label: "To fill a private collector's wish list" },
        ],
        answer: 'forgery',
        explain: 'The Lute Lesson on the wall was a 1989 copy containing titanium white. Dr. Maas was due with his microscope on the Monday. The other ten works were the thieves\' wages. The museum had no insurance at all.',
      },
      {
        id: 'where', prompt: 'Where is the real Lute Lesson tonight?',
        options: [
          { id: 'stove', label: 'Ash. It was burned in the lab stove' },
          { id: 'fenwick', label: "Behind a bookcase in Auguste Fenwick's Blue Room" },
          { id: 'unit', label: 'Wharf Cold Storage, Unit 41' },
          { id: 'london', label: 'Sold on in London in 1994' },
        ],
        answer: 'fenwick',
        explain: 'What burned was the copy. The original was sold to Fenwick in 1989 and has never left his house.',
      },
    ],
    truth: [
      'In the autumn of 1989 Vane House was eleven weeks from closing. Constance Marlowe sold its finest painting to a trustee for $1.8 million and hung in its place a copy by her own conservator, because Odalys Vane\'s will would have broken up the collection had anyone known.',
      'For five years it worked. Then a Dutch scholar wrote to say he was coming with a microscope.',
      'Ilse Brandt had one weekend. She rang the one man she knew who knew men: the gilder who had fetched and carried the museum\'s frames for sixteen years. Ten works of their choosing, in return for a robbery loud enough that nobody would ask why one small painting was missing with the rest.',
      'Tobias Reyes loved her, and swapped his shift. At eight minutes to midnight he unscrewed the copy from its frame and carried it up the back stair. At 1:24 he let a twenty-three-year-old open the door.',
      'At dawn Ilse cut her best work from its stretcher and burned it a strip at a time. The bars would not fit in the stove. They have been holding up drying canvases ever since.',
      'Sal DeLuca\'s men are dead. So is Sal. His daughter found a bronze eagle in a cigar box, and posted it home.',
    ],
    verdict: {
      prompt: [
        'The statute of limitations ran out in 1999. Nobody in this story can be charged with the robbery. What happens next is not a matter for the law. It is a matter for the two of you.',
        'Decide separately. Then see whether you agree.',
      ],
      options: [
        {
          id: 'light', label: 'Bring it all into the light',
          desc: 'Give everything to the press and the trustees: the sale, the copy, the call from extension 417.',
          epilogue: [
            'The story runs for a week. Dez Okafor is photographed on his own front step, laughing, for the first time in any newspaper.',
            'Crowhurst College invokes Article Nine in the spring. The house is emptied room by room and sold. Constance Marlowe does not live to see the auction; she dictates a full statement first, and signs it.',
            'The Lute Lesson fetches more than the rest together. Its new owner lends it, permanently, to a public gallery, where on quiet afternoons a retired locksmith sometimes sits in front of it for an hour.',
          ],
        },
        {
          id: 'quiet', label: 'The quiet return',
          desc: 'Tell no one. Fenwick sends the original back unseen; Unit 41 is "found" on an anonymous tip.',
          epilogue: [
            'In March, thirty-two years to the week, a van from a cold-storage firm delivers ten crates to Vane House. The newspapers call it a miracle and ask very few questions.',
            'A month later a van Aelst is found leaning against the side door in a blanket, with no note. Ilse Brandt is asked, as a courtesy, to authenticate it. She looks for a long time and says: lead white.',
            'The frames are full. Dez Okafor still gets letters. The house keeps its secret, and now so do you.',
          ],
        },
        {
          id: 'hers', label: 'Let Constance decide',
          desc: 'Put the whole file in your client\'s hands. It was her house, and her lie.',
          epilogue: [
            'She reads it twice, and then asks you to telephone four people.',
            'They come on a Sunday: a conservator, a locksmith, a gilder\'s daughter and a music teacher, and sit in the Dutch Gallery among the empty frames while an old woman tells them, in order, what each of them did for her and what it cost them.',
            'What she does afterwards is in her will. You are both named in it, as witnesses. It is to be opened in the Alcove.',
          ],
        },
      ],
    },
    endings: {
      solved: ['You named the planner, the inside hand, the reason and the hiding place. Thirty-two years of professionals never got one of the four.'],
      partial: ['You had hold of the right thread, and some of the rest slipped. The truth was stranger than the file ever allowed.'],
      failed: ['The house kept its secret from you a little longer. Here is what really happened in those eighty-one minutes.'],
    },
  },

  facts: [
    {
      id: 'police', real: true,
      claim: 'Two thieves dressed as police officers talked their way into a museum at 1:24 a.m. and left 81 minutes later.',
      explain: 'Boston, 18 March 1990: the Isabella Stewart Gardner Museum. Thirteen works, valued at around half a billion dollars. It is still the largest unsolved art theft in history.',
    },
    {
      id: 'frames', real: true,
      claim: 'The empty frames still hang on the walls, because the founder\'s will demanded nothing be rearranged.',
      explain: 'Isabella Gardner\'s will required her collection to stay as she arranged it. The Gardner\'s empty frames hang today, as placeholders for the missing works.',
    },
    {
      id: 'finial', real: true,
      claim: 'The thieves took a small bronze eagle from a flagpole, and left far more valuable masterpieces on the walls.',
      explain: 'They took a ten-inch Napoleonic eagle finial and passed over works worth vastly more. The museum offers a separate $100,000 reward for the eagle alone.',
    },
    {
      id: 'sensors', real: true,
      claim: 'Motion detectors recorded the thieves\' path through the building, room by room.',
      explain: 'The Gardner had no gallery cameras, but its motion detectors logged the movements, and investigators used the record to reconstruct the night.',
    },
    {
      id: 'lute', real: false,
      claim: '"The Lute Lesson" by Pieter van Aelst is a real lost Dutch masterpiece.',
      explain: 'Invented, painter and all. The real heartbreak is Vermeer\'s "The Concert": only about three dozen Vermeers exist, and that one has not been seen since 1990.',
    },
    {
      id: 'titanium', real: true,
      claim: 'A master forger was caught because his painting contained titanium white.',
      explain: 'Wolfgang Beltracchi sold a fake "1914" Campendonk in 2006 for €2.8 million. A lab found titanium white, which was not in use then. He was convicted in 2011.',
    },
    {
      id: 'code', real: true,
      claim: 'Shopkeepers really did hide prices using a ten-letter word with no repeated letters.',
      explain: 'Cost codes were common in shops for well over a century: a ten-letter key word let staff read the true cost off a tag while customers saw only letters.',
    },
    {
      id: 'solved', real: false,
      claim: 'One of the stolen objects was eventually posted back to the museum.',
      explain: 'Nothing has ever come back. The Gardner still offers $10 million for information leading to the recovery of all thirteen works.',
    },
  ],
}
