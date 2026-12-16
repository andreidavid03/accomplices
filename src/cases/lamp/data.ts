import type { CaseFile } from '../../engine/types'

/**
 * THE LAMP THAT WENT DARK
 * A fiction built on the 1900 disappearance of three keepers from the Flannan Isles light.
 * The island, the people and the crime are invented; the debrief says what was real.
 */
export const lamp: CaseFile = {
  id: 'lamp',
  number: 'II',
  title: 'The Lamp That Went Dark',
  tagline: 'Three keepers. One set of oilskins still on its peg.',
  era: 'December 1900',
  place: 'Eilean Dorcha Light, Outer Hebrides',
  difficulty: 4,
  minutes: 100,
  inspiredBy: 'the vanishing of the Flannan Isles lighthouse keepers in 1900',
  theme: { accent: '#f0b45e', accent2: '#3f7fa8', ink: '#eef2f5', glow: '#ffe0a0', shader: 1 },
  cover: 'lamp.lightroom',

  intro: [
    {
      scene: 'lamp.landing',
      caption: 'Eilean Dorcha · twenty miles west of anywhere',
      text: [
        'A rock, a tower, and three men to keep one lamp burning. The light was a year old. Ships had already begun to trust it.',
        'On the night of 15 December 1900 a steamer bound for the Clyde passed the island close in, looking for the flash. There was none.',
      ],
    },
    {
      scene: 'lamp.lightroom',
      caption: 'Boxing Day, 1900',
      text: [
        'Weather kept the relief tender away for eleven days. When the Hesper finally stood in, nobody came down to the landing. No flag. No answer to the whistle, nor to a rocket.',
        'The relief keeper went up alone. The gate was shut. The door was shut. The beds were unmade and the clock had stopped. Of Alasdair Dunbar, Tam Maclean and Donald Ross there was no trace at all.',
      ],
    },
    {
      scene: 'lamp.kitchen',
      caption: '29 December · the keepers\' kitchen',
      text: [
        'The Northern Lights Commission wants a finding by Hogmanay, and its Superintendent already knows which one he wants: an act of God.',
        'He has brought two examiners out to the rock to sign it. "{A}. {B}. Look at whatever you like," he says. "The sea took them. It is as simple as that."',
        'It is never as simple as that.',
      ],
    },
  ],

  chapters: [
    {
      id: 'door',
      title: 'The Door Was Shut',
      brief: [
        'Begin where they lived. Three men shared this kitchen for six weeks at a time, and a kitchen cannot help telling you about the last hour anyone spent in it.',
        'The newspapers are already printing a story about an abandoned meal and an overturned chair. See for yourselves.',
      ],
      goals: [
        { flag: 'ev.slate', text: 'Kitchen: read the last thing anyone wrote' },
        { flag: 'ev.oilskins', text: 'Kitchen: look at what is still hanging by the door' },
        { flag: 'dd.hurry', text: 'On the board: did the three men leave together?' },
      ],
      outro: [
        'No meal abandoned. No chair overturned. Dinner was eaten and the dishes were washed.',
        'And then two men dressed for foul weather and went out, and a third went after them in his shirtsleeves, without stopping for his coat.',
      ],
      moment: {
        kind: 'fireside',
        prompt: 'The two of you, alone on a rock for six weeks. Who goes strange first, and what is the first sign?',
        follow: 'Be honest. Then say what you would miss most.',
      },
    },
    {
      id: 'landing',
      title: 'The West Landing',
      brief: [
        'Two sets of oilskins went somewhere. The keepers\' standing orders say that after a gale the gear at the landings is to be checked and made fast.',
        'The east landing is untouched. The west one faces the open Atlantic.',
      ],
      goals: [
        { flag: 'ev.damage', text: 'West Landing: see what the sea did' },
        { flag: 'pz.afternoon', text: 'West Landing: put the afternoon of the 15th in order' },
        { flag: 'dd.warning', text: 'On the board: why did the third man run?' },
        { flag: 'pz.sightline', text: 'Compare your private files: who could see the west landing?' },
      ],
      dossier: 'sightline',
      outro: [
        'Dunbar and Maclean went down to save the ropes. Ross saw the sea coming from the tower and ran to shout them back. One wave took all three.',
        'That is the Superintendent\'s finding, and so far everything you have found agrees with it.',
        'Except that Joseph Muir, who is a careful man, keeps saying one thing about the lamp.',
      ],
      moment: {
        kind: 'poll',
        id: 'lamp-1',
        prompt: 'Gut feeling, before you climb the tower. Was it only the sea?',
        options: [
          { id: 'sea', label: 'Only the sea' },
          { id: 'help', label: 'The sea had help' },
          { id: 'among', label: 'Something between the three of them' },
        ],
      },
    },
    {
      id: 'machine',
      title: 'The Machine',
      brief: [
        '"I lit her that first night," Muir told you, "and the lens would not turn. The machine ran free and bit on nothing. I thought it was the storm."',
        'Storms do not climb a hundred and fifty feet of stair. Go up and look at the clockwork.',
      ],
      goals: [
        { flag: 'ev.drawnpin', text: 'Light-Room: examine the machine that turns the lens' },
        { flag: 'ev.pinion', text: 'Find the missing part' },
        { flag: 'pz.chest', text: "Kitchen: open Donald Ross's sea chest" },
        { flag: 'dd.sabotage', text: 'On the board: how did the light come to be dark?' },
      ],
      outro: [
        'The light did not fail. It was put out of action from inside, quietly, with a punch and a hammer, by a man who then hid the part in his own coat.',
        'And somebody in Glasgow had sent him a telegram in words that are not words.',
      ],
      moment: {
        kind: 'fireside',
        prompt: 'Ross told himself there was "no harm in it to any soul." What is the small lie you each tell yourselves most often?',
        follow: 'Guess your partner\'s before they say it.',
      },
    },
    {
      id: 'port',
      title: 'Port Caillte',
      brief: [
        'The Hesper has put you ashore. Port Caillte is one street, one inn and a telegraph office in the back of the post office.',
        'Somebody here handed Ross that telegram. Somebody here was paid to watch the light every night through a telescope. And there is a gentleman from Glasgow staying at the inn who arrived, they say, before there was any news to bring him.',
      ],
      goals: [
        { flag: 'pz.telegram', text: 'Telegraph office: decode the telegram' },
        { flag: 'pr.macaulay.watch', text: 'Break the lookout\'s story about the haze' },
        { flag: 'pr.peigi.money', text: 'Find out what came to Peigi Ross by post' },
        { flag: 'dd.paymaster', text: 'On the board: who paid Donald Ross?' },
        { flag: 'dd.coffinship', text: 'On the board: why would anyone want a dark night?' },
        { flag: 'pz.nightorders', text: "Compare your private files: the Corvina's middle watch" },
      ],
      dossier: 'nightorders',
      outro: [
        'An old iron steamer insured for five times her worth. An owner\'s man on her bridge. A lighthouse with its eye put out. A watcher paid to see nothing.',
        'The Corvina was meant to die on the Seven Sisters with nineteen hands, and the Commission was meant to take the blame.',
      ],
      moment: {
        kind: 'poll',
        id: 'lamp-2',
        prompt: 'Who carries the most guilt for what happened on that rock?',
        options: 'suspects',
      },
    },
    {
      id: 'godoverall',
      title: 'God Is Over All',
      brief: [
        'You can prove it now. Which is exactly the difficulty.',
        'There are two men left to speak to: the one who paid for it, and the one who would rather nobody ever knew.',
      ],
      goals: [
        { flag: 'dd.blind', text: 'On the board: why did nobody on shore raise the alarm?' },
        { flag: 'dd.lastact', text: 'On the board: what was Ross doing in his last ten minutes?' },
        { flag: 'tp.crane.reckoning', text: 'Put it to Silas Crane' },
        { flag: 'tp.wemyss.pension', text: 'Hear the Superintendent out' },
      ],
      outro: [
        'Three men are dead. One of them was bought. The man who bought him is drinking tea at the inn.',
        'Whatever is written in the report will be the truth from now on. The Superintendent has left the page blank, and gone out to look at the sea.',
      ],
    },
  ],

  locations: [
    {
      id: 'kitchen',
      name: "The Keepers' Kitchen",
      sub: 'Eilean Dorcha Light, living quarters',
      scene: 'lamp.kitchen',
      ambience: 'wind',
      weather: 'dust',
      intro: ['Cold. A table, a range, three chairs standing square. Whoever left this room was not interrupted in it.'],
      hotspots: [
        {
          id: 'table', x: 760, y: 610, label: 'The table',
          text: [
            'Scrubbed deal, three chairs pushed in. On the rack by the basin: three plates, three mugs, a pot, all washed and long dry.',
            'Whatever the newspapers say, nobody left a meal on this table. Dinner was over and cleared away.',
          ],
          grants: ['ev.kitchen'],
        },
        {
          id: 'pegs', x: 1290, y: 380, label: 'Pegs by the door',
          text: [
            'Three brass pegs, each with a tape label. Two are empty. On the third hang a full set of oilskins and, beneath them, a pair of sea-boots.',
            'The label reads "D. ROSS".',
          ],
          grants: ['ev.oilskins'],
        },
        {
          id: 'slate', x: 470, y: 330, label: 'The slate',
          text: ['The keepers chalked each morning\'s readings here and copied them into the log at night. The last entry is in a steady, upright hand.'],
          grants: ['ev.slate'],
        },
        {
          id: 'clock', x: 250, y: 250, label: 'The wall clock',
          text: ['An eight-day clock, stopped. Nobody shook it or struck it; it simply ran down, as a clock does when the men who wind it on Saturdays do not come back.'],
        },
        {
          id: 'log', x: 600, y: 590, label: 'The log book',
          text: ['The station log, written up to the 13th. People ashore are already saying it speaks of weeping and prayer.'],
          doc: {
            style: 'ledger', title: 'EILEAN DORCHA — LOG — DECEMBER 1900',
            body: ['11th   Wind SW, strong. Lamp lit 3.40, out 8.50.', '12th   Gale from W. Seas over west landing.', '13th   Gale W, moderating by dark. All well.', '       (no later entry)'],
          },
        },
        {
          id: 'board', x: 1010, y: 240, label: 'A plank above the far bunk',
          text: ['Through the bunk-room door: a length of painted boat\'s planking nailed up over one bed like a text. Flaking white letters on blue.', '"MORAG — Port Caillte".'],
        },
        {
          id: 'chest', x: 1090, y: 660, label: "Ross's sea chest", requires: ['ch.2'],
          text: ['A seaman\'s chest with a five-letter word lock. Scratched into the lid with the point of a knife: "What the sea took, I keep."'],
          puzzle: 'chest',
        },
        {
          id: 'pocket', x: 1330, y: 470, label: 'The oilskin pocket', requires: ['ev.drawnpin'],
          text: [
            'You go through the coat that stayed behind. In the right-hand pocket, wrapped in a clean handkerchief: a small brass toothed wheel, bright with oil.',
            'It is the drive pinion from the lens machine.',
          ],
          grants: ['ev.pinion'],
        },
      ],
    },
    {
      id: 'landing',
      name: 'The West Landing',
      sub: 'Eilean Dorcha, facing the Atlantic',
      scene: 'lamp.landing',
      requires: ['ch.1'],
      ambience: 'sea',
      weather: 'spray',
      dark: 0.5,
      intro: ['Black rock, a concrete stair cut into it, and a swell that is still coming in days after the wind dropped. It does not look survivable. It was not.'],
      hotspots: [
        {
          id: 'rails', x: 520, y: 560, label: 'Railings and a boulder',
          text: [
            'The iron railings beside the stair are bent flat, some torn out of their sockets. Across the path lies a block of stone that was not there a month ago. Captain Jarvie puts it at more than a ton.',
            'Two hundred feet above your heads the turf has been ripped off the cliff.',
          ],
          grants: ['ev.damage'],
        },
        {
          id: 'box', x: 1010, y: 300, label: 'The rope box',
          text: [
            'A stout box for the mooring ropes and crane tackle, bolted into a cleft a hundred and ten feet above the sea. It has been smashed open. Rope is strewn down the rock and wound round the crane.',
            'Standing orders: after a gale, the tackle is to be secured. A keeper who loses it is fined.',
          ],
          grants: ['ev.ropebox'],
        },
        {
          id: 'trumpet', x: 1340, y: 250, label: 'Something in the turf',
          text: [
            'At the head of the path, far above anything the sea reached: a brass speaking trumpet lying in the grass, its bell trodden flat.',
            'It belongs on a hook at the foot of the tower stair. Somebody carried it here at a run and dropped it.',
          ],
          grants: ['ev.trumpet'],
        },
        {
          id: 'tides', x: 250, y: 420, label: 'The landing store',
          text: ['A stone hut for oil and tackle. Nailed inside the door, the tide table for the quarter.'],
          grants: ['ev.tides'],
        },
        {
          id: 'crane', x: 800, y: 380, label: 'The crane platform',
          text: ['From up here you can see the stair, the store, the cleft where the box was, and far above, the tower. The whole afternoon happened inside this one view.'],
          puzzle: 'afternoon',
        },
        {
          id: 'buoy', x: 660, y: 700, label: 'A lifebuoy stanchion',
          text: ['An iron post with nothing on it. The canvas lashings are still knotted round it, burst outward.', 'Nobody threw that lifebuoy. The sea simply took it off the post.'],
        },
      ],
    },
    {
      id: 'lightroom',
      name: 'The Light-Room',
      sub: 'Eilean Dorcha Light, top of the tower',
      scene: 'lamp.lightroom',
      requires: ['ch.2'],
      ambience: 'wind',
      weather: 'dust',
      intro: ['A room made of glass, a hundred and fifty feet up, with a lens in it the size of a carriage. Tonight Joseph Muir is turning it by hand.'],
      hotspots: [
        {
          id: 'lamp', x: 800, y: 420, label: 'The lamp',
          text: [
            'Muir found the burner trimmed, the reservoir full, the chimney polished. Everything a keeper does in the afternoon to make the lamp ready for dusk had been done.',
            'They meant to light it on the 15th. They expected to be here.',
          ],
          grants: ['ev.lampready'],
        },
        {
          id: 'machine', x: 800, y: 720, label: 'The machine',
          text: [
            'The clockwork that turns the lens: a falling weight, a train of brass wheels. The weight is wound to the top. But the shaft that should carry the drive pinion is bare.',
            'Nothing is broken. The retaining pin has been driven out with a punch and set down, neatly, on top of the case.',
          ],
          grants: ['ev.drawnpin'],
        },
        {
          id: 'tools', x: 1120, y: 760, label: 'A tool roll',
          text: ['The keepers\' tool roll, open on the floor. A pin punch and a small hammer lie outside it, where a man kneeling at the machine would have put them down.'],
        },
        {
          id: 'gallery', x: 1400, y: 470, label: 'The gallery door',
          text: ['Outside, an iron walkway runs round the lantern. From its western side you look straight down on the landing, and past it at the whole ocean.', 'A man standing here at three in the afternoon would have seen that sea a full minute before it arrived.'],
        },
        {
          id: 'signal', x: 260, y: 560, label: 'The signal locker',
          text: ['There is no telegraph on the rock. If the keepers needed help they hoisted a black disc on the east wall, and a man on shore, paid to look each day through a telescope, sent for the tender.', 'The disc is in its locker. Nobody ever asked for help.'],
        },
      ],
    },
    {
      id: 'port',
      name: 'Port Caillte',
      sub: 'The inn and the telegraph office',
      scene: 'lamp.port',
      requires: ['ch.3'],
      ambience: 'shore',
      weather: 'dust',
      intro: ['One room serves the village as inn parlour, post office and telegraph. There is a peat fire, a brass sounder on the counter, and a window onto the harbour.'],
      hotspots: [
        {
          id: 'wires', x: 560, y: 560, label: "The postmaster's wire book",
          text: ['Every telegram in or out, entered by the postmaster in a careful hand.'],
          grants: ['ev.wirebook'],
        },
        {
          id: 'codebook', x: 330, y: 330, label: 'A fat red book', requires: ['ev.telegram'],
          text: ['On the shelf behind the counter: the A.B.C. Universal Commercial Telegraphic Code. Merchants use it to say a sentence with a single word and pay for one.', 'The telegram in Ross\'s chest is written in it.'],
          puzzle: 'telegram',
        },
        {
          id: 'register', x: 1000, y: 590, label: 'The inn register',
          text: ['The visitors\' book. In December it has had exactly one visitor.'],
          grants: ['ev.register'],
        },
        {
          id: 'letter', x: 760, y: 440, label: 'A letter held for the Superintendent',
          text: ['Addressed to the Commission, forwarded from Oban, and waiting in the pigeon-holes. The postmaster hands it over to you instead. The writer is the master of the steamer that reported the dark light.'],
          grants: ['ev.finchletter'],
        },
        {
          id: 'bag', x: 1320, y: 650, label: "Mr. Crane's Gladstone bag", requires: ['ev.decoded'],
          text: ['With the decoded telegram in his hand the constable stops arguing and fetches the bag down from the gentleman\'s room.', 'Shirts, a railway guide, a flask. And a leather wallet of papers.'],
          grants: ['ev.policy', 'ev.counterfoil'],
        },
        {
          id: 'window', x: 1250, y: 300, label: 'The harbour window',
          text: ['On a clear night you can see the Dorcha light from this window, a flash every thirty seconds, low on the western horizon.', 'For eleven nights nobody in this room looked.'],
        },
      ],
    },
  ],

  people: [
    {
      id: 'muir',
      name: 'Joseph Muir',
      short: 'Muir',
      role: 'Relief keeper · first ashore',
      age: '34',
      suspect: false,
      portrait: { skin: '#e2b999', hair: '#5a3a26', hairStyle: 'short', outfit: 'uniform', cloth: '#1d2a44', accent: '#c9a04e', bg: '#274a66', age: 'mid', mood: 'wary', beard: 'full', hat: 'cap' },
      bio: ['Went up to the station alone on Boxing Day and has kept the light single-handed since.', 'Has not slept much.'],
      greeting: 'I will tell you what I saw. I will not tell you what I think, for I do not know what I think.',
      deflect: ['I can make nothing of that.', 'That was not here when I came. Or I did not see it.', 'I am a lightkeeper. Ask me about the light.'],
      topics: [
        {
          id: 'found', label: 'What you found',
          lines: [
            'A: Tell us about Boxing Day.',
            'S: The gate was shut and the door was shut. The kitchen door inside stood open. No fire, and none for days: the ash was cold as stone.',
            'S: The beds as they had risen from them. The clock stopped. I went through every room calling their names like a fool.',
          ],
        },
        {
          id: 'men', label: 'The three men',
          lines: [
            'B: What were they like?',
            'S: Dunbar was the Principal. Twenty years in the service, steady as the tower. Maclean was young and newly promised to a girl in Stornoway.',
            'S: Ross was not a regular keeper. He is a Port Caillte man, a fisherman, taken on as Occasional while a keeper was sick. A fine seaman with the worst luck: lost his boat, the Morag, on the bar in April, and owed money to half the village for her.',
          ],
        },
        {
          id: 'lamp', label: 'The lamp', requires: ['ch.1'],
          lines: [
            'A: You relit the lamp that night.',
            'S: I did. It was ready, mind: trimmed and filled, as if they had only stepped out. But when I let go the brake the lens would not turn. The machine ran free and bit on nothing.',
            'S: I have turned her by hand every night since. I took it for storm damage. I have had time to think since, and storms do not climb stairs.',
          ],
        },
        {
          id: 'story', label: 'The stories ashore', requires: ['ev.kitchen'],
          lines: [
            'B: The papers say you found a meal half eaten and a chair thrown over.',
            'S: Then the papers were in a different kitchen. The dishes were washed. Every chair was at the table.',
            'S: People want a ghost. What I found was three tidy men who were not there.',
          ],
        },
      ],
    },
    {
      id: 'jarvie',
      name: 'Captain Hector Jarvie',
      role: 'Master of the tender Hesper',
      age: '58',
      suspect: false,
      portrait: { skin: '#d9a98a', hair: '#bfc2c4', hairStyle: 'short', outfit: 'coat', cloth: '#1a2230', accent: '#3f7fa8', bg: '#1f3a52', age: 'old', mood: 'stern', beard: 'full', hat: 'cap', jaw: 'square' },
      bio: ['Thirty years supplying the rock stations of the west coast.', 'Blames himself for the eleven days.'],
      greeting: 'Ask away. I have gone over it every night since and it comes out the same.',
      deflect: ['That is not a sea matter. I cannot help you.', 'I do not know what that signifies.', 'Show that to the Superintendent, not to me.'],
      topics: [
        {
          id: 'relief', label: 'The relief',
          lines: [
            'A: You were due on the 20th.',
            'S: And the sea would not have it. I could not have put a boat on that rock before the 26th and brought her off again. So they were six days past help before I knew they needed it, and eleven before I came.',
          ],
        },
        {
          id: 'weather', label: 'The weather on the 15th',
          lines: [
            'B: Was there a storm on the 15th?',
            'S: No. The gale blew itself out on the 13th. The 15th was a fair day, clear, wind fresh from the west.',
            'S: But a gale leaves its swell behind it. Long rollers, days after, out of a quiet sea. On a spring tide one of them will stand up against a cliff a hundred feet and more. I have seen it. You do not hear it coming.',
          ],
        },
        {
          id: 'opinion', label: 'Your own opinion',
          lines: [
            'A: What do you think happened?',
            'S: Two men at the west landing, and a third going down to them. One sea. That is all it needs.',
            'S: What I cannot make fit is the light. Three men gone at three in the afternoon does not un-ship a machine at the top of a tower.',
          ],
          aside: {
            to: 1,
            cue: 'Jarvie asks {A} to go down and see that his boat is made fast at the east landing. It is made fast. He made it fast himself.',
            lines: [
              'S: One thing, {B}, and not where the Superintendent can hear it. He is a decent man and this would shame him.',
              'S: In October he asked the Board for a telegraph cable to this rock. A hundred pounds a year. They refused him. He asked twice more, and they refused him twice more.',
              'S: With a cable, the shore would have known that night. Eleven minutes, not eleven days.',
              'B: Why keep it quiet?',
              'S: Because the refusal is in his dispatch box, and he is the Board\'s man to his boots. Here is your partner coming back up the steps. You will know what to do with it.',
            ],
            grants: ['ev.cable'],
          },
        },
      ],
    },
    {
      id: 'wemyss',
      name: 'Archibald Wemyss',
      short: 'Wemyss',
      role: 'Superintendent, Northern Lights Commission',
      age: '55',
      suspect: true,
      portrait: { skin: '#e6c0a2', hair: '#8a8580', hairStyle: 'side', outfit: 'suit', cloth: '#22262e', accent: '#3a4a66', bg: '#33404a', age: 'old', mood: 'stern', beard: 'moustache', glasses: true },
      bio: ['Engaged all three of the missing men himself.', 'Wants the inquiry closed, and is not ashamed to say so.'],
      greeting: 'You have my finding already. I should be glad to be told that it is wrong, and I do not expect to be.',
      deflect: ['I see no bearing in that.', 'That is conjecture. I deal in what can be written down.', 'Put it in your notes if you must. It changes nothing.'],
      topics: [
        {
          id: 'finding', label: 'Your finding',
          lines: [
            'A: An act of God.',
            'S: An extraordinary sea, striking men who were at their duty. I engaged all three myself. I knew Dunbar\'s children by name.',
            'S: I should like their widows to have their pensions by the spring, and I should like the newspapers to find something else to write about.',
          ],
          approach: {
            works: 'hard',
            hard: [
              'H: "Act of God" is a very convenient finding for the man who engaged all three of them.',
              'N: He looks at you over his spectacles for a long moment.',
              'S: Convenient. Yes. I will not pretend otherwise; you would only think less of me.',
              'S: The Board wrote to me on the 20th, before I had set foot on the rock. Read it. I have read it a good many times.',
              'N: He takes a letter from his dispatch box and lays it in front of you.',
            ],
            soft: [
              'G: It must have been a terrible thing, losing three men you chose yourself.',
              'S: Spare me. I have had condolences from the Board, the Minister and two newspapers. I have no need of yours.',
            ],
            grants: ['ev.boardletter'],
          },
        },
        {
          id: 'lookout', label: 'The shore lookout',
          lines: [
            'B: Somebody was supposed to be watching.',
            'S: MacAulay, a gamekeeper at Port Caillte. Paid eight pounds a year to put a glass on the island daily and to send word if the light failed or the disc went up.',
            'S: He says there was haze. On that coast in December, it is not a thing I can disprove.',
          ],
          press: {
            evidence: 'cable',
            lines: [
              'B: You asked the Board for a cable to the rock in October. Three times. They refused you three times.',
              'N: For the first time he takes his spectacles off.',
              'S: ...Jarvie. Of course. He was on the Hesper when I wrote the third letter.',
              'S: Yes. A hundred pounds a year, and they said a man with a telescope would serve. So I hired one, at eight pounds, and he served. Eleven days.',
              'S: Put that in your report if you like. It is the only part of this I should be glad to see printed.',
            ],
          },
        },
        {
          id: 'crane', label: 'Mr. Crane of Glasgow', requires: ['ch.3'],
          lines: [
            'A: There is a marine assessor at the inn.',
            'S: I have met him. He was kind enough to tell me that the Corvina\'s owners will be pressing the Commission for the dark light: negligence, he called it.',
            'S: He seemed remarkably well prepared, for a man who can only just have heard.',
          ],
        },
        {
          id: 'pension', label: 'What goes in the report', requires: ['dd.sabotage', 'ch.4'],
          lines: [
            'B: You know what we found in the oilskin.',
            'S: I know. I have known since you came down the stair with your faces like that.',
            'S: Hear me. Dunbar and Maclean died doing their duty. I can write that tonight and it is true. Write the rest, and Ross is a felon. The Commission pays no pension to the widow of a man lost in the commission of a crime. Peigi Ross has five children and a debt on a boat that is at the bottom of the bar.',
            'S: And Mr. Crane will have counsel, and you will have a dead man\'s letter and a gamekeeper\'s word.',
            'S: I am not telling you what to write. I am telling you what it will cost, and who will pay it. I am going out to look at the sea.',
          ],
        },
      ],
    },
    {
      id: 'macaulay',
      name: 'Ruairidh MacAulay',
      short: 'MacAulay',
      role: 'Gamekeeper · the shore lookout',
      age: '47',
      suspect: true,
      requires: ['ch.3'],
      portrait: { skin: '#d6a585', hair: '#7a4a2a', hairStyle: 'waves', outfit: 'gansey', cloth: '#3d4a36', accent: '#8a6a3a', bg: '#3a4a36', age: 'mid', mood: 'wary', beard: 'stubble' },
      bio: ['Paid by the Commission to watch the light from the headland every day.', 'Reported nothing for eleven nights.'],
      greeting: 'I have said my piece to the Superintendent. There was haze. A man cannot see through haze.',
      deflect: ['That is nothing to me.', 'I do not read well. What is it?', 'You are wasting your breath and my evening.'],
      topics: [
        {
          id: 'duty', label: 'Your duty',
          lines: [
            'A: What exactly were you paid to do?',
            'S: Go up to the headland with the glass. See that the light shows by night and that there is no signal by day. If the light is out or the disc is up, come down and wire for the tender.',
          ],
        },
        {
          id: 'watch', label: 'The nights of the 15th to the 25th',
          lines: [
            'B: Eleven nights with no light. You saw nothing wrong?',
            'S: Haze. Thick weather the whole of that time. I could not see the rock at all, never mind the light. You cannot report what you cannot see.',
          ],
          press: {
            evidence: 'finchletter',
            together: true,
            lines: [
              'B: Captain Finch passed the island at midnight on the 15th. He saw the breakers on the Seven Sisters at two miles, by starlight. It was a clear night.',
              'S: ...A sea captain. Aye. Well.',
              'S: A gentleman at the inn stood me a dram on the 14th. He said he had a wager with a friend in Glasgow that the Commission\'s watchers were not worth their eight pounds. Five pounds to me if I would rest my eyes for the week and wire nobody.',
              'S: Five pounds! I thought, where is the harm, the keepers keep the light, not me. I did go up, mind. I am not so far gone I could stay away. I wrote down what I saw each night and I showed it to no one.',
              'N: He takes a pocket-book from inside his jersey and puts it on the table as if it were hot.',
            ],
            grants: ['ev.lookoutbook'],
          },
        },
        {
          id: 'ross', label: 'Donald Ross',
          lines: [
            'A: You knew Ross.',
            'S: All my life. A better seaman than any of them out there in uniform. When the Morag went he could not look his own wife in the eye.',
            'S: He stopped owing me money in December. I did not ask how.',
          ],
          approach: {
            works: 'soft',
            hard: [
              'H: He owed you for months and then he did not. Where does a man with no boat find money in December?',
              'S: Ask the sea. I am done talking about the dead to strangers.',
            ],
            soft: [
              'G: You knew him all your life. It cannot be easy, sitting here talking about him as if he were a case.',
              'N: He rubs his face with both hands.',
              'S: ...No. It is not.',
              'S: The last night he was ashore, in November, he came up the headland while I had the glass out. Asked me which nights I went up, and at what hour, and how long I stayed. Said it was so he would know when to wave.',
              'S: I took it for a joke between us. I have had a long time since to think it was not.',
            ],
            grants: ['ev.headland'],
          },
        },
      ],
    },
    {
      id: 'peigi',
      name: 'Peigi Ross',
      role: "Donald Ross's wife",
      age: '36',
      suspect: false,
      requires: ['ch.3'],
      portrait: { skin: '#e4b99c', hair: '#4a2a1c', hairStyle: 'long', outfit: 'shawl', cloth: '#2a2a33', accent: '#6a3f4a', bg: '#3a2f3a', age: 'mid', mood: 'wary', hat: 'scarf' },
      bio: ['Five children, a croft, and a husband she has not been allowed to bury.', 'Has not asked the Commission for anything.'],
      greeting: 'You are the ones from the Commission. Have you found him? No. You would have said it first.',
      deflect: ['I do not know what that is.', 'That is none of mine.', 'Why do you show me that?'],
      topics: [
        {
          id: 'donnie', label: 'Your husband',
          lines: [
            'A: Tell us about Donald.',
            'S: He was a fisherman who had no boat, which is a hard thing for a man to be. The lighthouse was wages. He hated the uniform and he was grateful for it.',
            'S: He never in his life left a man in the water. Put that in your book.',
          ],
        },
        {
          id: 'money', label: 'Money',
          lines: [
            'B: Did anything come to the house in December? Money?',
            'S: We have none. Anyone in Port Caillte will tell you that, and what we owe them.',
          ],
          press: {
            evidence: 'rossletter',
            lines: [
              'B: This was in his sea chest. It is to you. He never sent it.',
              'N: She reads it standing, twice, with her lips moving.',
              'S: ...It came on the 12th. A registered packet, twenty pounds in notes so new they stuck together. I thought it was a mistake, and then I knew it was not, for Donnie had told me before he went out to the rock that there would be something.',
              'S: He said a gentleman had sworn to him nobody would be hurt. It is in the meal chest. I have not spent a shilling. Take it, I do not want it in the house.',
              'S: Tell me one thing. Is my man a murderer?',
              'A: No. We do not think he is that.',
            ],
            grants: ['ev.notes'],
          },
        },
        {
          id: 'boat', label: 'The Morag',
          lines: [
            'A: The boat he lost.',
            'S: Named for his mother. He built half of her himself. He kept a piece of her that washed in, and took it out to the rock with him to nail over his bed. I said it was unlucky. He said it was all the luck he had left.',
          ],
          aside: {
            to: 0,
            cue: 'Peigi sends {B} out to the byre with her eldest to see to the cow. She waits until the door has shut.',
            lines: [
              'S: You will not write this in a Commission book, {A}. I am telling it so that somebody knows.',
              'S: His last night ashore, in November, a gentleman came to the door after dark. A Glasgow voice, a good coat, and a little gold ship pinned in his tie with a red funnel on it. Donnie went out to him in the rain and stood a long while.',
              'S: When he came in he would not look at me. He said, "Peigi, if I could get her back, the Morag, would you want to know how?" And I said no. God help me, I said I did not want to know.',
              'A: Would you know the man again?',
              'S: I would know that little ship anywhere. Now call your friend in, before the cow has them.',
            ],
            grants: ['ev.tiepin'],
          },
        },
      ],
    },
    {
      id: 'crane',
      name: 'Silas Crane',
      short: 'Crane',
      role: '"Marine assessor", of Glasgow',
      age: '50',
      suspect: true,
      requires: ['ch.3'],
      portrait: { skin: '#e8c8ac', hair: '#2a2220', hairStyle: 'slick', outfit: 'suit', cloth: '#2a2a30', accent: '#7a1f2b', bg: '#4a3324', age: 'mid', mood: 'sly', beard: 'moustache', jaw: 'narrow' },
      bio: ['Says he assesses losses for marine underwriters.', 'Has the best room at the inn and is in no hurry to leave it.'],
      greeting: 'The Commission\'s examiners. Do sit. A dreadful business, and I am sure nobody\'s fault but the weather\'s.',
      deflect: ['I really could not say.', 'How very interesting. And how very little to do with me.', 'You are fishing, and it is not the season.'],
      topics: [
        {
          id: 'business', label: 'Your business here',
          lines: [
            'A: What brings a Glasgow man to Port Caillte in December?',
            'S: A lighthouse is reported dark; a vessel nearly lost. One hears, and one comes. Somebody must count the cost of these things.',
          ],
          press: {
            evidence: 'register',
            lines: [
              'A: You signed the inn register on the 14th. The light did not fail until the 15th. Nobody reported it until the 18th.',
              'S: Did I. Then I was travelling in the islands on other business and was fortunately placed. Coincidence is not yet a crime, I think.',
              'N: He smiles. It takes him a moment longer than it should.',
            ],
          },
        },
        {
          id: 'corvina', label: 'The Corvina', requires: ['ev.finchletter'],
          lines: [
            'B: The steamer that passed the island that night. You know her?',
            'S: By repute. A sound old vessel. Her master is, I am told, an anxious sort of man, forever hauling off and sounding. It costs his owners a great deal of coal.',
          ],
          press: {
            evidence: 'tiepin',
            lines: [
              'A: In November a man with a little gold ship in his tie came to Donald Ross\'s door after dark. A red funnel on it.',
              'N: His hand goes to his tie before he can stop it. The pin is a small gold steamer with a red enamel funnel.',
              'S: The house flag of the Clyde & Minch. Every clerk in the company was given one at Christmas.',
              'S: Very well. I know the Corvina rather better than by repute: I am her managing owner. It is in the shipping register for anyone who can read. I have never stood at that door in my life.',
            ],
          },
        },
        {
          id: 'telegram', label: 'A telegram signed SILCRANE', requires: ['ev.decoded'],
          lines: [
            'A: "Show no light. One half of the sum agreed is sent herewith."',
            'S: Any clerk in Glasgow may sign a wire with any name he pleases, and "Silcrane" is the telegraphic address of a firm, not of a man. I should be most surprised if you could show whose hand wrote the form.',
          ],
        },
        {
          id: 'reckoning', label: 'All of it', requires: ['dd.paymaster', 'dd.coffinship'],
          lines: [
            'B: Your bank. Your notes. Your ship, insured for five times her value. Your mate at her wheel. Your five pounds in the lookout\'s pocket.',
            'N: He hears it out without moving. Then he pours himself more tea.',
            'S: Very thorough. Now let me tell you what you have. A drowned crofter\'s unsent letter. A drunkard\'s pocket-book. A telegram any clerk might have sent, and a counterfoil for twenty pounds, which is not a sum the law thinks remarkable.',
            'S: And you have three widows. Two of them will have pensions from the Commission. The third will have nothing at all, the moment you write down what her husband did for me. That is the rule, not mine.',
            'S: I did not drown those men. The sea did that, a full nine hours before my ship came by. Think very carefully about what you are selling, and to whom, and who it is that pays.',
          ],
        },
      ],
    },
  ],

  evidence: [
    {
      id: 'gallery', name: 'The view from the gallery', icon: 'insight',
      summary: 'Only the lantern gallery looks down on the west landing. Ross had the light that afternoon.',
      detail: ["The west landing lies under the cliff, hidden from every window on the station. The one place on the rock that looks straight down on it is the lantern gallery, a hundred and fifty feet up.", "Dunbar's duty list put Ross alone in the light-room all afternoon. He was the only man who could have seen the sea coming."],
    },
    {
      id: 'cable', name: 'Jarvie, in private', icon: 'testimony',
      summary: 'He would only say it to {B}. Ask {B}.',
      detail: ['Captain Jarvie sent {A} down to check a boat that did not need checking.', '{B} has his words, in their own notebook.'],
    },
    {
      id: 'boardletter', name: "The Board's letter", icon: 'letter',
      summary: 'The Commissioners would prefer a finding that brings no discredit on the Service.',
      detail: ['Leaned on hard, Superintendent Wemyss handed this over. It was written in Edinburgh on 20 December, before anyone had set foot on the rock.'],
      doc: {
        style: 'letter', title: 'Northern Lights Commission · Edinburgh', meta: '20th December 1900',
        body: [
          'Sir, the Commissioners have learned with deep regret that the Eilean Dorcha light was not exhibited on the night of the 15th inst.',
          'They are confident that your inquiry will be conducted with every despatch, and would view with favour a finding which reflects no discredit upon the Service or its officers.',
          'The newspapers are, as you will appreciate, very attentive.',
        ],
        sign: 'By order, J. Whitelaw, Secretary',
      },
    },
    {
      id: 'headland', name: 'Ross asked about the watch', icon: 'testimony',
      summary: 'In November Ross asked the lookout which nights he went up, and at what hour.',
      detail: ['Spoken to gently, Ruairidh MacAulay remembers this: on his last night ashore, Donald Ross climbed the headland and asked exactly when the lookout kept his watch on the light.', 'He said it was so he would know when to wave.'],
    },
    {
      id: 'tiepin', name: 'Peigi, in private', icon: 'testimony',
      summary: 'She would only say it to {A}. Ask {A}.',
      detail: ['Peigi Ross sent {B} out to the byre before she would say it.', '{A} has her words, in their own notebook.'],
    },
    {
      id: 'gaultlog', name: "The Corvina's middle watch", icon: 'record',
      summary: 'At 11 p.m. the mate saw no light, held on full ahead for the rocks, and called nobody.',
      detail: ["The master's night orders said: if the light is not raised by eleven, haul off and call me. The mate's own log says that at eleven no light was seen, and the ship held her course at full speed.", 'He never called the master. Captain Finch came up at a quarter to midnight because he could not sleep, and saw the breakers.'],
    },
    {
      id: 'kitchen', name: 'A tidy kitchen', icon: 'photo',
      summary: 'Dinner was eaten and washed up. Every chair is at the table.',
      detail: ['Three plates, three mugs and the pot are washed and racked. The three chairs are pushed in. Nothing in the kitchen was interrupted.', 'The men left after the midday meal had been finished and cleared away.'],
    },
    {
      id: 'oilskins', name: "Ross's oilskins", icon: 'cloth',
      summary: 'One set of oilskins and sea-boots still on its peg. Two sets gone.',
      detail: ['Of three sets of oilskins, two are missing. The set left hanging is labelled D. ROSS.', 'Dunbar and Maclean went out dressed for the weather. Ross went out in whatever he was standing in.'],
    },
    {
      id: 'slate', name: 'The slate, 15 December', icon: 'record',
      summary: 'A normal morning. "Machine wound and in good order."',
      detail: ['The last thing written at the station: the morning readings for Saturday 15 December, in Principal Keeper Dunbar\'s hand.', 'A normal morning. Note the last line.'],
      doc: {
        style: 'hand', title: 'Sat. 15 Dec.',
        body: ['9 a.m.  Baro 29.72, rising.', 'Wind W, fresh. Clear.', 'Heavy swell from gale of 12th–13th.', 'Lamp out 8.40.', 'Machine wound & in good order.'],
        sign: 'A.D.',
      },
    },
    {
      id: 'damage', name: 'Damage at the west landing', icon: 'photo',
      summary: 'Railings flattened, a one-ton boulder moved, turf torn off 200 ft up.',
      detail: ['Iron railings bent flat or torn out. A block of stone of more than a ton carried across the path. Turf stripped from the clifftop two hundred feet above the sea.', 'Whatever struck this landing was enormous, and it was water.'],
    },
    {
      id: 'ropebox', name: 'The smashed rope box', icon: 'object',
      summary: 'The tackle the keepers were bound to secure after a gale.',
      detail: ['The box of mooring ropes and crane tackle, 110 feet above the sea, broken open and its contents strewn down the rock.', 'Keepers were required to secure it after bad weather, and were fined if gear was lost. It is the reason two men in oilskins went down to the landing.'],
    },
    {
      id: 'trumpet', name: 'The speaking trumpet', icon: 'object',
      summary: 'Dropped at the cliff head, far above the sea\'s reach. Its bell is crushed.',
      detail: ['A brass speaking trumpet, kept at the foot of the tower for hailing boats. Found in the turf at the top of the landing path, trodden flat.', 'Someone ran here from the tower carrying it. You do not bring a speaking trumpet unless you mean to shout to someone.'],
    },
    {
      id: 'tides', name: 'Tide table', icon: 'record',
      summary: '15 December: high water 3.07 p.m., spring tide.',
      detail: ['The tide table from the landing store. On Saturday 15 December high water was at 3.07 in the afternoon, on one of the highest spring tides of the month.'],
      doc: {
        style: 'print', title: 'TIDES — EILEAN DORCHA — DEC 1900',
        body: ['Thu 13   H.W.  1.38 pm   springs', 'Fri 14   H.W.  2.22 pm   springs', 'Sat 15   H.W.  3.07 pm   SPRINGS (highest)', 'Sun 16   H.W.  3.55 pm   springs', '', 'Sunset Sat 15:  3.36 pm'],
      },
    },
    {
      id: 'timeline', name: 'The afternoon of the 15th', icon: 'insight',
      summary: 'Dinner; two men to the landing; the third runs after; high water.',
      detail: ['Your reconstruction. After dinner Dunbar and Maclean went down to secure the ropes. Ross, in the tower, saw the sea rising and ran to warn them with the speaking trumpet. At high water, 3.07 p.m., one great sea took the landing.', 'By dusk there was nobody left to light the lamp.'],
    },
    {
      id: 'lampready', name: 'A lamp made ready', icon: 'object',
      summary: 'Trimmed, filled and polished for dusk on the 15th.',
      detail: ['The burner was trimmed, the reservoir full and the glass polished: all the work of an ordinary afternoon.', 'The keepers intended to light the lamp that evening.'],
    },
    {
      id: 'drawnpin', name: 'The drawn pin', icon: 'tool',
      summary: 'The lens machine\'s drive pinion is gone. Its pin was punched out, not broken.',
      detail: ['The clockwork that turns the lens is missing its drive pinion. The retaining pin was driven out with a punch and laid on top of the case. A pin punch and hammer lie beside the machine.', 'This is not damage. Someone took the machine apart on purpose. Without that wheel the light cannot flash; it cannot be told from a ship\'s lantern.'],
    },
    {
      id: 'pinion', name: 'The brass pinion', icon: 'object',
      summary: 'The missing wheel, wrapped in a handkerchief in Ross\'s oilskin pocket.',
      detail: ['The drive pinion from the lens machine, found in the pocket of the oilskin coat that stayed on its peg.', 'The coat is Donald Ross\'s. He hid the part where he could put it back in a minute, and then went out without the coat.'],
    },
    {
      id: 'telegram', name: 'A telegram in code', icon: 'letter',
      summary: 'To D. Ross, from "SILCRANE", Glasgow, 8 December.',
      detail: ['From Ross\'s sea chest: a telegram handed in at Glasgow on 8 December and collected at Port Caillte. It is written in commercial code words.'],
      doc: {
        style: 'telegram', title: 'POST OFFICE TELEGRAPHS', meta: 'Handed in at GLASGOW · 8 DEC 1900',
        body: ['D ROSS  CARE POSTMASTER  PORT CAILLTE', 'GALVANIC HYACINTH', 'ORCHARD', 'PELICAN TWENTY POUNDS', 'QUARRY', 'TABOR', 'SILCRANE'],
      },
    },
    {
      id: 'rossletter', name: "Ross's unsent letter", icon: 'letter',
      summary: '"No harm in it to any soul, only one dark night."',
      detail: ['A letter to his wife, begun on the rock and never finished. It was in the sea chest with the telegram.'],
      doc: {
        style: 'hand', meta: 'Eilean Dorcha, 14th Decr.',
        body: [
          'Peigi —',
          'If it goes as the man says there is no harm in it to any soul, only one dark night, and a rich man\'s old ship that is insured and no one aboard her the worse.',
          'It is the boat back, and the bairns shod, and me able to walk through Port Caillte with my head up.',
          'I do not like it. I have said I will do it and I do not like it. If Dunbar knew he would',
        ],
      },
    },
    {
      id: 'wirebook', name: "The postmaster's wire book", icon: 'record',
      summary: 'Crane wired Ross on the 8th, and Glasgow on the morning of the 16th.',
      detail: ['The record of telegrams through Port Caillte. On 8 December a coded wire came for D. Ross. On the morning of the 16th, hours after the Corvina passed safely, Mr. Crane of the inn sent a coded wire to Glasgow.'],
      doc: {
        style: 'ledger', title: 'TELEGRAMS — PORT CAILLTE',
        body: ['8 Dec   IN    Glasgow → D. Ross.       code, 9 words', '14 Dec  —     (Mr Crane arrives by mail gig)', '16 Dec  OUT   S. Crane → Silcrane Glasgow', '              7.10 am. code, 4 words', '18 Dec  IN    Oban → Commission. "Dorcha light', '              not showing night of 15th."'],
      },
    },
    {
      id: 'decoded', name: 'The telegram, decoded', icon: 'document',
      summary: '"Show no light" on the night of the 15th. £20 down, £20 "when underwriters have paid".',
      detail: ['The telegram to Ross, read through the code book.', 'It orders a dark light on the night of the 15th, encloses half of an agreed forty pounds, and promises the rest "when underwriters have paid": that is, after an insured loss.'],
      doc: {
        style: 'typed', title: 'DECODED', meta: 'by the A.B.C. Code',
        body: ['Vessel will pass your station on the night of the 15th instant.', 'Show no light.', 'One half of the sum agreed is sent herewith: twenty pounds.', 'Remainder to follow when underwriters have paid.', 'Destroy this message.', '— SILCRANE'],
      },
    },
    {
      id: 'register', name: 'The inn register', icon: 'record',
      summary: 'S. Crane of Glasgow arrived on 14 December, a day before the light failed.',
      detail: ['The only December entry in the visitors\' book: "S. Crane, Glasgow", dated the 14th.', 'The light went dark on the 15th. Nobody on shore knew until the 18th. Mr. Crane was already here.'],
      doc: { style: 'hand', title: 'Visitors', body: ['Decr. 14th — S. Crane, Glasgow. — Best room. — "A week, perhaps."'] },
    },
    {
      id: 'policy', name: 'Insurance policy on the Corvina', icon: 'document',
      summary: 'A 29-year-old steamer worth £2,800, insured for £14,000.',
      detail: ['From Crane\'s wallet: a copy of the hull policy on the steamer Corvina, managing owner S. Crane for the Clyde & Minch Steam Navigation Co.', 'Built 1871. Last valued for sale at £2,800. Insured against total loss for £14,000.'],
      doc: {
        style: 'typed', title: 'POLICY OF MARINE INSURANCE', meta: 'S.S. CORVINA · iron screw steamer · built 1871',
        body: ['Assured:  Clyde & Minch Steam Navigation Co.', 'Managing owner:  S. CRANE', 'Value declared for sale, 1899:  £2,800', 'Sum insured, total loss:  £14,000', 'Voyage:  Liverpool to Glasgow, north about, December 1900'],
      },
    },
    {
      id: 'counterfoil', name: 'A bank counterfoil', icon: 'money',
      summary: 'Crane drew £20 in new notes, serials 40711–40730, on 7 December.',
      detail: ['A cheque-book counterfoil from the same wallet. On 7 December Silas Crane drew twenty pounds in new one-pound notes of the Clydesdale Linen Bank.', 'He noted the serial numbers, as a careful man does: 40711 to 40730.'],
      doc: { style: 'card', title: 'CLYDESDALE LINEN BANK', meta: '7 Dec 1900', body: ['Self — cash', '£20 in new £1 notes', 'Nos. 40711 – 40730', '', 'S. Crane'] },
    },
    {
      id: 'finchletter', name: "Captain Finch's letter", icon: 'letter',
      summary: 'A clear night; no light; and the owner\'s man steering close to the rocks.',
      detail: ['A letter to the Commission from the master of the steamer Corvina, which passed Eilean Dorcha at midnight on the 15th.', 'He reports a clear night, no light, and something he says he ought not to say.'],
      doc: {
        style: 'letter', title: 'S.S. Corvina, at Oban', meta: '18 December 1900',
        body: [
          'Gentlemen — I have to report that on passing Eilean Dorcha at midnight on the 15th inst. no light was shown. The night was clear, with stars; I made out the breakers on the Seven Sisters at two miles, and hauled off.',
          'My mate, Mr. Gault, who had the watch, had laid her a good deal closer in than my night orders gave. He says, to save coal.',
          'I will add what I should not. This ship is insured for more than she would fetch afloat, and Mr. Gault was put aboard her at Liverpool by our managing owner\'s agent, a Mr. Crane.',
        ],
        sign: 'Aldous Finch, Master',
      },
    },
    {
      id: 'lookoutbook', name: "The lookout's pocket-book", icon: 'book',
      summary: 'He saw the light was out every night, and was paid £5 by "Mr. C." to say nothing.',
      detail: ['Ruairidh MacAulay\'s private notes. He did go up to the headland each night. He saw perfectly well that the light was out, and told no one.'],
      doc: {
        style: 'hand',
        body: ['14th — light seen. Recd. £5 of Mr. C. at the inn, "to rest my eyes."', '15th — clear. Light NOT seen.', '16th — clear. NOT seen.', '17th — NOT seen. No disc.', '18th to 25th — NOT seen.', 'God forgive me I thought it was a wager.'],
      },
    },
    {
      id: 'notes', name: 'Twenty new banknotes', icon: 'money',
      summary: 'Clydesdale Linen Bank £1 notes, serials 40711–40730, posted to Peigi Ross.',
      detail: ['Twenty one-pound notes of the Clydesdale Linen Bank, unspent, from the Ross family\'s meal chest. They arrived by registered post on 12 December.', 'They are new and in sequence: 40711 to 40730.'],
    },
  ],

  deductions: [
    {
      id: 'hurry', a: 'kitchen', b: 'oilskins',
      question: 'A tidy kitchen, and one coat left on its peg. Did the three men leave together?',
      title: 'Two went out. One went after.',
      text: ['Nothing was abandoned in a panic: the meal was over and cleared. Two men dressed properly for the weather and left.', 'The third, Donald Ross, went out later without his oilskins or his boots. Whatever sent him out, it gave him no time to dress.'],
    },
    {
      id: 'warning', a: 'trumpet', b: 'oilskins',
      question: 'A speaking trumpet at the cliff head, and a man who ran out without his coat. Why?',
      title: 'He ran to shout them back',
      text: ['Ross ran from the tower to the head of the landing path carrying the one thing that would make his voice carry over the sea.', 'He had seen something from above that the men below could not. He was trying to warn them.'],
    },
    {
      id: 'sabotage', a: 'drawnpin', b: 'pinion',
      question: 'A pin punched out of the machine, and a brass wheel in a coat pocket. Whose coat?',
      title: 'The light was put out from inside',
      text: ['The lens machine was disabled deliberately, and the missing part was hidden in Donald Ross\'s oilskin.', 'On the afternoon of the 15th, while the other two were down at the landing, Ross went up the tower and made sure the light could not show that night.'],
    },
    {
      id: 'paymaster', a: 'notes', b: 'counterfoil',
      question: 'Twenty new banknotes in a meal chest. Where did they come from?',
      title: 'The same twenty notes',
      text: ['Serial numbers 40711 to 40730: the notes Silas Crane drew in Glasgow on 7 December are the notes that reached Peigi Ross on the 12th.', 'Crane paid Ross. The telegram was his.'],
    },
    {
      id: 'coffinship', a: 'policy', b: 'finchletter',
      question: 'A worn-out steamer insured for five times her value. What was the dark night for?',
      title: 'Worth more at the bottom',
      text: ['The Corvina was worth £2,800 afloat and £14,000 wrecked. Crane put his own man on her bridge and had him steer close under the Seven Sisters on the one night the light would be dark.', 'She was meant to be lost with all hands, and the Commission was meant to be blamed. Only an anxious captain saved her.'],
    },
    {
      id: 'blind', a: 'register', b: 'lookoutbook',
      question: 'Crane arrived on the 14th. What did he need in Port Caillte before the light failed?',
      title: 'A watcher paid not to watch',
      text: ['Crane was in place a day early for one purpose: to make sure the man with the telescope reported nothing.', 'That is why nobody came for eleven days. If MacAulay had wired on the 16th, the tender would have found the machine un-shipped while the pinion was still warm in Ross\'s pocket.'],
    },
    {
      id: 'lastact', a: 'timeline', b: 'pinion',
      question: 'Ross had the pinion in his coat. Then he ran out without the coat. What does the order tell you?',
      title: 'The last ten minutes of Donald Ross',
      text: ['He did the thing he was paid for. Then, from the gallery, he saw the sea standing up over the landing where Dunbar and Maclean were working.', 'He left the coat, the pinion and the forty pounds behind him and ran straight at it with a speaking trumpet. Whatever else he was, he died trying to save the two men he had just betrayed.'],
    },
  ],

  puzzles: [
    {
      id: 'sightline', kind: 'choice',
      title: 'Who could see the landing?',
      prompt: [
        "One of you has the Principal's duty list for the 15th, pinned up in the kitchen. The other has Muir's note on what can be seen from where on the rock.",
        'At three o\'clock a sea stood up over the west landing. Who could have seen it coming?',
      ],
      secrets: [
        {
          title: "Dunbar's duty list",
          doc: {
            style: 'hand', title: 'Duties · Saturday 15th',
            body: [
              'Wind W., fresh. Heavy swell from the W. after the gale.',
              'A.D. & T.M.: to the West landing after dinner. Secure the ropes, the box and the crane.',
              'D.R.: to remain at the Light. Clean the lens and the gallery glass. Trim, fill, polish. Have all ready by 3.',
              'Kettle at four.',
            ],
            sign: 'A.D.',
          },
        },
        {
          title: "Muir's note",
          doc: {
            style: 'hand', title: 'For the examiners',
            body: [
              'From the kitchen and from the bedrooms you see the east landing and the sea to the south. Nothing else.',
              'The west landing lies under the cliff. It is hid from every window on this station, and from the path until you are at the head of it.',
              'One place on the rock looks straight down upon it: the lantern gallery, a hundred and fifty feet up.',
            ],
            sign: 'J. Muir',
          },
        },
      ],
      options: [
        { id: 'gallery', text: 'Ross, from the lantern gallery' },
        { id: 'kitchen', text: 'Anyone in the kitchen, from the window' },
        { id: 'landing', text: 'Dunbar and Maclean, from the landing itself' },
        { id: 'nobody', text: 'Nobody. It came without warning' },
      ],
      correct: 'gallery',
      hints: [
        'One of you knows where each man was. The other knows what can be seen from where. Say both out loud.',
        'The kitchen windows face the east landing and the south. The west landing is under the cliff.',
        'The duty list kept Ross at the Light all afternoon, cleaning the gallery glass. The gallery is the only place that looks down on the west landing.',
      ],
      success: [
        'Ross. Alone at the top of the tower all afternoon, cleaning the glass of the one place on the rock that looks down on the west landing.',
        'If anybody saw the sea coming, it was him.',
      ],
      grants: ['ev.gallery'],
    },
    {
      id: 'nightorders', kind: 'choice',
      title: "The Corvina's middle watch",
      prompt: [
        "The Commission has sent copies from Oban. One of you has Captain Finch's night orders for the 15th; the other has the page of the deck log kept by his mate, Mr. Gault, who had the watch.",
        'At eleven o\'clock the light had not shown. What did the mate do?',
      ],
      secrets: [
        {
          title: "The master's night orders",
          doc: {
            style: 'hand', title: 'S.S. Corvina · Night Orders', meta: '15th Decr. 1900',
            body: [
              'Pass Eilean Dorcha not less than five miles off. Seven Sisters foul ground: give it a wide berth.',
              'Should the light not be raised by 11 p.m., haul off to the westward at once and call me.',
              'Call me in any case of doubt. I would rather be woke for nothing.',
            ],
            sign: 'A.F.',
          },
        },
        {
          title: "The mate's deck log",
          doc: {
            style: 'ledger', title: 'Deck log · S.S. Corvina', meta: 'Middle watch · W. Gault',
            body: [
              '10.00 pm  Co. N by E. Full ahead. Wx clear, stars.',
              '11.00 pm  No light seen on Eilean Dorcha. Co. N by E. Full ahead.',
              '11.30 pm  Co. N by E. Full ahead.',
              '11.45 pm  Master on bridge. Breakers on stbd bow, est. 2 miles.',
              '11.47 pm  Hauled off to the W\'ward by Master\'s order.',
            ],
          },
        },
      ],
      options: [
        { id: 'called', text: 'Called the master at once, as ordered' },
        { id: 'held', text: 'Held his course for the rocks and called nobody' },
        { id: 'hauled', text: 'Hauled off to the westward on his own account' },
        { id: 'stopped', text: 'Stopped engines and waited for the light' },
      ],
      correct: 'held',
      hints: [
        'One of you knows what the mate was told to do. The other knows what he wrote down. Read them against each other.',
        'The orders name one hour and two things to do at it. Find that hour in the log.',
        'At 11.00 he wrote "No light seen", and kept the same course at full ahead. Nobody called the master; he came up by himself at 11.45.',
      ],
      success: [
        'At eleven he wrote down that there was no light, and kept her going full ahead for the Seven Sisters. He did not haul off. He did not call the master.',
        'Captain Finch came up at a quarter to midnight because he could not sleep. That is the only reason nineteen men are alive.',
      ],
      grants: ['ev.gaultlog'],
    },
    {
      id: 'afternoon', kind: 'order',
      title: 'The afternoon of the 15th',
      prompt: ['You have the slate, the kitchen, the pegs, the tide table and the thing in the turf. Put the day in order, earliest first.'],
      items: [
        { id: 'a', text: '8.40 a.m. The lamp is put out. Dunbar chalks the morning readings on the slate.' },
        { id: 'b', text: 'Dinner is cooked, eaten and washed up. The chairs are pushed in.' },
        { id: 'c', text: 'Dunbar and Maclean pull on oilskins and sea-boots and go down to secure the ropes.' },
        { id: 'd', text: 'Ross, alone in the tower, snatches the speaking trumpet and runs out in his shirtsleeves.' },
        { id: 'e', text: '3.07 p.m. High water on a spring tide. One great sea breaks over the west landing.' },
        { id: 'f', text: '3.36 p.m. Sunset. The lamp stands ready, with nobody to light it.' },
      ],
      order: ['a', 'b', 'c', 'd', 'e', 'f'],
      hints: [
        'The slate gives you the morning. The washed dishes tell you dinner was finished before anyone left.',
        'Two men dressed for the weather and one did not. The one who did not was following the others.',
        'The tide table gives the minute the sea was highest, and the minute the sun set. The wave came before dusk.',
      ],
      success: [
        'It fits together without a gap. An ordinary Saturday, and then about ten minutes in which everything happened.',
        'The Superintendent nods. "As I said. The sea."',
      ],
      grants: ['ev.timeline'],
    },
    {
      id: 'chest', kind: 'dial',
      title: 'What the sea took',
      prompt: ['Five letter-wheels. And the words on the lid: "What the sea took, I keep."', 'Donald Ross was not a man with many things to lose.'],
      alphabet: 'letters',
      solution: 'MORAG',
      hints: [
        'What did the sea take from Donald Ross? People who knew him will tell you.',
        'He was a fisherman. He lost his boat on the bar last April.',
        'Look above his bunk: he kept a piece of her. She was called the Morag.',
      ],
      success: [
        'The hasp drops. Shore clothes, a Gaelic bible, a tobacco tin.',
        'Under them, a telegram that makes no sense at all, and a letter that stops in the middle of a sentence.',
      ],
      grants: ['ev.telegram', 'ev.rossletter'],
    },
    {
      id: 'telegram', kind: 'code',
      title: 'Words that are not words',
      prompt: [
        'One of you takes the telegram. The other takes the page of the code book. Read it through together.',
        'Then answer in four figures: the day of the month the telegram names, followed by the whole sum agreed, in pounds.',
      ],
      secrets: [
        {
          title: 'The telegram',
          doc: {
            style: 'telegram', title: 'POST OFFICE TELEGRAPHS', meta: 'Handed in at GLASGOW · 8 DEC 1900',
            body: ['D ROSS  CARE POSTMASTER  PORT CAILLTE', 'GALVANIC HYACINTH', 'ORCHARD', 'PELICAN TWENTY POUNDS', 'QUARRY', 'TABOR', 'SILCRANE'],
          },
        },
        {
          title: 'The code book, page 212',
          doc: {
            style: 'typed', title: 'A.B.C. UNIVERSAL COMMERCIAL TELEGRAPHIC CODE', meta: 'p. 212',
            body: [
              'GALVANIC — Vessel will pass your station on the night of the —',
              'GARNET — Vessel has sailed; expect her on the —',
              'HYACINTH — 15th instant',
              'HYSSOP — 16th instant',
              'IBIS — 14th instant',
              'ORACLE — Show the usual light',
              'ORCHARD — Show no light',
              'PELICAN — One half of the sum agreed is sent herewith',
              'PELISSE — The whole of the sum agreed is sent herewith',
              'QUARRY — Remainder to follow when underwriters have paid',
              'QUILL — No further sum will be paid',
              'TABOR — Destroy this message',
              'TALLOW — Confirm by wire',
            ],
          },
        },
      ],
      answers: ['1540', '15 40'],
      placeholder: 'Day, then pounds…',
      hints: [
        'One of you has the code words, the other has what each word means. Say the words aloud, one at a time.',
        'HYACINTH is a date. PELICAN tells you what fraction of the money was sent.',
        'The 15th. Twenty pounds was one half. So the whole sum was forty: 1540.',
      ],
      success: [
        'The fifteenth. Forty pounds, twenty of it down.',
        '"Show no light." And the rest to follow "when underwriters have paid."',
        'Somebody was expecting an insurance claim before the ship had even sailed.',
      ],
      grants: ['ev.decoded'],
    },
  ],

  finale: {
    questions: [
      {
        id: 'who', prompt: 'Who put the light out of action?',
        options: [
          { id: 'dunbar', label: 'Alasdair Dunbar, the Principal Keeper' },
          { id: 'maclean', label: 'Tam Maclean, the Assistant' },
          { id: 'ross', label: 'Donald Ross, the Occasional Keeper' },
          { id: 'storm', label: 'Nobody. The storm damaged the machine' },
        ],
        answer: 'ross',
        explain: 'The retaining pin was punched out by hand, and the drive pinion was found wrapped in a handkerchief in the pocket of Ross\'s oilskin.',
      },
      {
        id: 'paid', prompt: 'Who paid for a dark night?',
        options: [
          { id: 'wemyss', label: 'Superintendent Wemyss' },
          { id: 'macaulay', label: 'Ruairidh MacAulay, the lookout' },
          { id: 'crane', label: 'Silas Crane, of Glasgow' },
          { id: 'finch', label: 'Captain Finch of the Corvina' },
        ],
        answer: 'crane',
        explain: 'The banknotes posted to Peigi Ross carry the same serial numbers as the notes Crane drew in Glasgow, and the telegram is signed with his firm\'s address.',
      },
      {
        id: 'why', prompt: 'What was it for?',
        options: [
          { id: 'smuggle', label: 'To land a smuggled cargo unseen' },
          { id: 'wreck', label: 'To wreck an over-insured ship and collect on her' },
          { id: 'discredit', label: 'To disgrace the Commission and its Superintendent' },
          { id: 'revenge', label: 'Revenge on Principal Keeper Dunbar' },
        ],
        answer: 'wreck',
        explain: 'The Corvina was worth £2,800 and insured for £14,000. Crane\'s man had her wheel, close under the Seven Sisters, on the one night the light was dark.',
      },
      {
        id: 'how', prompt: 'How did the three keepers die?',
        options: [
          { id: 'murder', label: 'Ross killed the other two, and then himself' },
          { id: 'wave', label: 'One great sea took all three: two at their work, one running to warn them' },
          { id: 'taken', label: 'They were taken off the island by Crane\'s people' },
          { id: 'fled', label: 'They deserted the station by boat' },
        ],
        answer: 'wave',
        explain: 'High water was 3.07 p.m. on a spring tide with a gale\'s swell behind it. Dunbar and Maclean were securing the ropes. Ross ran out in his shirtsleeves with the speaking trumpet. Nobody killed anybody; Crane\'s crime and the sea\'s simply arrived on the same afternoon.',
      },
    ],
    truth: [
      'Silas Crane owned an iron steamer nobody would buy, insured for five times what she was worth. All he needed was a rock and a dark night, and a reason for the underwriters to blame someone else.',
      'He found Donald Ross, a fisherman who had lost his boat and owed the whole of Port Caillte, serving as a stop-gap keeper on Eilean Dorcha. Forty pounds: twenty down. One night with no light. "No harm in it to any soul."',
      'On the afternoon of the 15th, while Dunbar and Maclean were down at the west landing saving the ropes, Ross climbed the tower, punched the pin out of the lens machine, and put the brass pinion in his oilskin pocket.',
      'Then he looked out from the gallery, and saw the sea.',
      'He left the coat on its peg. He took the speaking trumpet from its hook and ran. The roller that came in at high water was higher than the crane. It took the railings, the rope box, a stone of more than a ton, and three men.',
      'Nine hours later the Corvina came past the island with Crane\'s mate at the wheel and no light to steer by. Her captain did not like the look of the night, came on deck, and hauled her off. She docked safely. The lookout, with five pounds in his pocket, said nothing for eleven days.',
    ],
    verdict: {
      prompt: [
        'The Superintendent has left the report on the table. Three lines are already written, in his hand: an extraordinary sea; three men lost at their duty; God is over all.',
        'He has left the rest of the page for you. Decide separately. Then see whether you agree.',
      ],
      options: [
        {
          id: 'all', label: 'Write all of it',
          desc: 'The pinion, the telegram, the money, Ross\'s name. Let the law have Crane, whatever it costs.',
          epilogue: [
            'Crane stands trial in Edinburgh in the spring. His counsel is very good. He is convicted, in the end, on a gamekeeper\'s pocket-book and twenty serial numbers, and serves seven years.',
            'The Commission strikes Donald Ross from its rolls. No pension is paid. Peigi Ross takes the children to her sister in Glasgow, and the plank with the boat\'s name on it goes with them.',
            'The Corvina is condemned as unseaworthy and broken up. Nineteen men who would have sailed in her never learn what they were spared. The following year Parliament tightens the law on over-insurance, and your report is quoted in the debate.',
          ],
        },
        {
          id: 'god', label: 'An act of God',
          desc: 'Sign the Superintendent\'s three lines. Three widows, three pensions, and no scandal.',
          epilogue: [
            'The finding is published at Hogmanay. Three names are cut into a stone at Port Caillte, in the order of their rank. Peigi Ross is paid her pension every quarter until 1941.',
            'People prefer a mystery. Within a few years the story has grown an abandoned meal, an overturned chair, a logbook full of prayers. A poem is written. You stop correcting it.',
            'Silas Crane goes home to Glasgow. The Corvina sails again the following winter with a new master, one less given to worrying. She is posted missing off the Skerries in February, with all hands. The underwriters pay in full.',
          ],
        },
        {
          id: 'third', label: 'A third way',
          desc: 'Report the wave. Leave Ross out. Take the policy, the letter and the notes to the underwriters instead.',
          epilogue: [
            'The Commission\'s finding says what the Superintendent wished it to say, and three pensions are paid.',
            'A fortnight later the committee of Lloyd\'s receives, from two people who decline to give their names, a policy, a captain\'s letter, a cheque counterfoil and twenty banknotes. No insurer in Britain will ever write a line for Silas Crane again. The Corvina is surveyed, condemned and sold for scrap. He is bankrupt within the year. He is never charged with anything.',
            'It is not justice. Peigi Ross keeps a pension her husband did not earn, and you both know it. But in the autumn a parcel reaches you from Port Caillte with no letter in it: a length of blue-painted planking, with a name in flaking white.',
          ],
        },
      ],
    },
    endings: {
      solved: ['You found a crime inside an accident, and then found the accident again inside the crime. Not one of the four answers was the easy one.'],
      partial: ['You had the shape of it. The last pieces were the ones nobody wanted found.'],
      failed: ['The sea keeps things. This time it nearly kept the truth as well. Here is what happened on Eilean Dorcha.'],
    },
  },

  facts: [
    {
      id: 'three', real: true,
      claim: 'In December 1900 three keepers vanished without trace from a lighthouse on a remote Hebridean rock.',
      explain: 'The Flannan Isles light, on Eilean Mòr. James Ducat, Thomas Marshall and Donald McArthur were never found. The lighthouse was barely a year old.',
    },
    {
      id: 'steamer', real: true,
      claim: 'A passing steamer noticed the light was dark, eleven days before anyone landed to find out why.',
      explain: 'The steamer Archtor passed on the night of 15 December and saw no light. Bad weather kept the relief tender Hesperus away until the 26th.',
    },
    {
      id: 'meal', real: false,
      claim: 'The relief keeper found a half-eaten meal on the table and a chair overturned.',
      explain: 'That image comes from a 1912 poem, "Flannan Isle". The men who actually went ashore described an orderly station. We gave you the tidy kitchen on purpose.',
    },
    {
      id: 'oilskins', real: true,
      claim: 'Two keepers had gone out in oilskins and sea-boots, while the third man\'s were still inside.',
      explain: 'So the lighthouse board\'s investigator reported: one man appeared to have left in his shirtsleeves. It is the detail the whole real mystery turns on.',
    },
    {
      id: 'log', real: false,
      claim: 'The station log\'s last entries described a terrible storm, a keeper weeping, and the words "God is over all."',
      explain: 'No such entries exist in the official record. Researchers trace them to a sensational magazine piece written decades later. The real log simply stops.',
    },
    {
      id: 'boulder', real: true,
      claim: 'The sea bent iron railings flat, shifted a block of stone weighing over a ton, and tore turf from the cliff two hundred feet up.',
      explain: 'All of it is in Superintendent Robert Muirhead\'s report of the damage at the west landing. He concluded that an unexpectedly large sea swept the men away.',
    },
    {
      id: 'coffin', real: true,
      claim: 'Shipowners really did over-insure rotten vessels and profit when they sank with their crews.',
      explain: 'They were called coffin ships. Samuel Plimsoll\'s campaign against them in the 1870s gave every ship the load line that still bears his name.',
    },
    {
      id: 'code', real: true,
      claim: 'Businesses sent telegrams in published codes where one dictionary word stood for a whole sentence.',
      explain: 'Commercial code books, such as the ABC Telegraphic Code of 1873, were everywhere. Telegrams were priced by the word, so a sentence for the price of one was worth having.',
    },
    {
      id: 'sabotage', real: false,
      claim: 'The lighthouse was deliberately sabotaged as part of an insurance fraud.',
      explain: 'Entirely our invention. The official finding was the sea, and it remains the likeliest answer. No bodies were ever recovered, which is why people are still arguing.',
    },
  ],
}
