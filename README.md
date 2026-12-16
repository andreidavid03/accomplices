# Accomplices — Mysteries for Two

A cinematic mystery game for couples, played side by side on one screen. Two detectives search rooms by lamplight, question people, pin evidence to a board, and then have to agree on what the truth is for.

**Play it in the browser:** https://andreidavid03.github.io/accomplices/

![The case cabinet](docs/screenshots/01-cabinet.jpg)

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5183. Progress saves automatically in the browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the game locally |
| `npm test` | Check every case is valid and can be finished |
| `npm run build` | Type-check and build for production into `dist/` |

Every push to `main` runs the tests, builds the game and publishes it to GitHub Pages (`.github/workflows/pages.yml`).

## The three cases

Each is original fiction built on a real unsolved mystery. After the ending, a "real or invented?" debrief tells you which parts actually happened.

| Case | Setting | Built on | About |
| --- | --- | --- | --- |
| I. Eighty-One Minutes | A museum, 1994 and tonight | The 1990 Gardner Museum heist | 90 min |
| II. The Lamp That Went Dark | A Hebridean lighthouse, 1900 | The Flannan Isles keepers | 100 min |
| III. The Last Verse | A South Australian beach, 1949 | The Somerton Man | 110 min |

Each case has five chapters, four to six illustrated locations, six people to question, around twenty pieces of evidence, seven deductions, and three or four puzzles.

## How it plays

- **Search.** Rooms are dark beyond your lamp. Things worth examining catch the light as you move it.
- **Question.** Ask a topic, then challenge the answer with evidence. The right piece breaks a lie.
- **Deduce.** Tie two pieces of evidence together on the cork board to make a deduction.
- **For one pair of eyes.** Some puzzles give each partner a different half. You hold the seal to read yours, then describe it out loud.
- **Just between us.** Some witnesses will only talk to one of you. They send the other partner out of the room, and what they say goes into the confidant's own notebook. It is often the evidence that breaks somebody else's lie, so it has to be passed on.
- **Your own notebook.** At the start of chapters II and IV each of you gets a private file. Read your own from the desk, then put the two together to answer one question.
- **Good cop, bad cop.** You decide once per case which of you leans on people. Some witnesses open up under pressure and some only to kindness. Read the person and pick who takes the question. Get it wrong and the topic is shut until your next visit.
- **Point at the proof.** In each case, before the lie that breaks it, you each choose the evidence in secret. The reveal shows whether you pointed at the same thing; the final report remembers.
- **Secret ballots.** Between chapters, each of you privately names a suspect and guesses the other's answer. You score for reading each other, not for being right.
- **The verdict.** The ending is a moral choice with no correct answer. You vote separately and must agree.

## How it is built

React, TypeScript and Vite. No image or audio files: scenes and portraits are drawn in SVG, the desk backdrop is a WebGL shader, and all sound is synthesised in the browser. That includes the music: a generative felt piano and pad (`src/engine/audio.ts`), one piece each for the menus, the investigation desk and the ending, never playing the same notes twice. Music, atmosphere and effects run on separate channels, which the Settings screen mixes.

The typefaces are bundled through `@fontsource`, so the game looks the same offline. Press Esc on the desk to pause. In an interview, Space or Enter moves the conversation on, 1 to 9 ask a question, and Statement keeps everything a witness has said, across visits.

```
src/
  engine/     content model, game logic, save state, audio, cipher
  gfx/        shader backdrop, scene renderer, portrait generator, drawing kit, the title's key art
  ui/         shared components: documents, evidence, the hand-off screen, settings and pause
  screens/    title, cabinet, desk, rooms, interviews, board, puzzles, finale
  cases/      one folder per case: data.ts (the story) and scenes.tsx (the art)
tests/        validates every case and plays each one to the end
```

### Adding a case

A case is one `CaseFile` object (see `src/engine/types.ts`) plus its scene artwork. Everything the players unlock is a string flag, and anything can require flags, so the story's order lives entirely in the data. Register the case in `src/cases/index.ts` and its scenes in `src/cases/registry.ts`, then run `npm test`: the suite proves the case can be completed and that nothing in it is unreachable.

The teamwork pieces are data too. A topic can carry an `aside` (who it is told to, the cue that sends the other partner out, the private lines) or an `approach` (which of `hard` and `soft` works, and a script for each, written with `H:` and `G:` for the two detectives). A chapter can name a `dossier`: a puzzle with one secret per partner, opened from the notebook. Mark the case-breaking lie's press `together: true`. The suite checks each case has both kinds of confidence, both kinds of approach, two dossiers and one shared choice, and that every confidence is used somewhere.

Each scene also gets a light rig (`vaneRigs` and friends, next to the scenes): where its lamps are, their colour, and what colour the unlit room falls to. The scene renderer lays this over the drawing as still blend layers, so rooms are lit by their own lamps at no per-frame cost. To review the art, run `npm run dev` and open `/#gallery` for every scene and portrait, or `/#scene=lamp.kitchen` (add `&lantern` for the search lamp) for one scene at full size. Both are dev-only.
