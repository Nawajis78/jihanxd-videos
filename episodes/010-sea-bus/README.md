# 010 Our School Bus Is a Sea Monster (2 January 2027, 1:48)
Kind: FUNNY first, EMOTIONAL from the thirteenth call. Script and engine of the story: bottom of this file (was planned/sea-bus.md).
- `world.js` the fjord of `planned/fjord` with a higher sun, fog moods (`fog`, `mist`, `grey`: `fk` = how white, how bright) that also cover sky and sea; `world_s.js` harbour town, ferry, school island, rocky bay, seats and straps, cast. `shots.js` 84 shots. `giant.js` only adds `crest` (so that somebody can sit on the head). Also needed from `planned/fjord`: base.js, post.js, bake.mjs (run `node bake.mjs` once) and the engine.
- Useful helpers in `shots.js`: `bus(t,opt,id)` = serpent with collar and seats, `board(t)` = 14 passengers on the moving back, `headSeat(c)` = rider between the horns, `ferry()`/`onF()` = deck that tilts with people on it, `num()` = big counter on screen (drawn in index.html), `front(r)` hides the rows in front of the camera.
- Voice: `voice/` (new samples bram, fer, mum made with our own Kokoro voices). Words that Chatterbox swallowed: one-word shouts ("BRAM!") and "We're sinking!". Two or more words work.
- Sound: `music_b.py`, `score_b.py` (horn of the monster, whistle) with `mkaudio.sh` of 009 and head.py/tail.py of 005.
- Rendered at 1440x2560 with 2 workers; at 1080x1920 it was 2.1 s a picture.

## Story: Our School Bus Is a Sea Monster (1 January 2027, written with hooked-story-writer)
FOR A MORNING RUN ONLY (4:42): render at JW=1080, plan 4 to 6 hours for it. If it is not finished in time, do not schedule it.
The owner sent two reels as examples of a hook that nobody can scroll past ("so cinematic", "unique and irresistible story that gets u hooked"): DhohPzDpe7z (spoken text was read) and DhnwfOFvM2E (not seen yet: no vidIQ credits left that day, study it first with `vidiq_watch_shortform_content`, 10 credits).
Learned from the first one, method only: it starts in the middle of a talk, two characters joke with each other all the time, somebody makes a promise early and keeps it, each answer brings a new problem, and the last line turns an early sentence into a joke. NEVER use its story (a lost alien child, a government base, a human who helps her home).

**Engine:** Kip (12, notices small things but says nothing) wants his old bus back; wound: he did not wave when the sea monster waited for nobody; wall: Mr. Ferris, who means it well (a warm ferry, no teeth); stakes: one child is missing in the fog and the tide is turning; turn: the fourteen horn calls every morning were never impatience, he was COUNTING the children; cost: Kip must say in front of everybody that they were wrong, and ride out alone.
**In one sentence:** A town swaps its sea monster school bus for a ferry, and when the ferry sinks and everybody cheers, the monster calls thirteen times and will not stop looking, because he was always counting them.
**Clues:** fourteen calls in the first 20 seconds (explained wrongly); he never takes the short way; Bram always has the ferry whistle round his neck.
**Unused hooks:** "Our bus eats fish. And once a bicycle." / "Thirteen children came home. The bus knew it first."
**Scores (own):** hook 5, care 4, trouble 5, surprise 5, payoff 5, freshness 5.

| Time | Picture | Line |
|---|---|---|
| 0:00 | calm boy with a lunchbox on the pier; behind him a giant serpent bursts out of the sea | Kip: That's our school bus. |
| 0:03 | its head comes down next to him like a bus that stops, an eye as big as the boy | Kip: He is ninety meters long. And he is never late. |
| 0:07 | fourteen kids sit in a row on its neck, flying low over the water | In this town the school is across the water. So we ride. |
| 0:12 | a girl points at the sky all around her | Every seat is a window seat. |
| 0:15 | a sandwich falls, a tongue gets it | Don't drop your sandwich. |
| 0:18 | steam from the nose, one deep horn call after the other | Before he leaves he calls fourteen times. We thought he was impatient. |
| 0:25 | fog, he swims a long bow round an empty bay | And he always takes the long way. We thought he was slow. |
| 0:30 | Mr. Ferris on a shiny ferry | Ferris: A monster? For children? My ferry has heating. |
| 0:35 | the town signs | So the town said yes. |
| 0:38 | Monday, the serpent waits at the empty pier, fourteen calls | On Monday he came anyway. He called fourteen times. Nobody got on. |
| 0:46 | Bram waves from the warm window, Kip looks at his shoes | Bram waved. I didn't. |
| 0:51 | white fog, the ferry turns into the empty bay | On Friday the ferry took the short way. |
| 0:55 | rocks under the water, CRASH, the floor tilts | (no words) |
| 0:59 | something huge rises UNDER the ferry and lifts it | Bram's friend: It's the bus! |
| 1:04 | everyone on the pier, hugs, cheering | Ferris: Everyone is safe! Everyone is safe! |
| 1:08 | the serpent does not cheer. He calls. One. Two. Three | (the cheering slowly stops) |
| 1:16 | faces, his eye goes from child to child | Eleven. Twelve. Thirteen. |
| 1:20 | SILENCE, he looks at the fog | (1.5 seconds nothing) |
| 1:22 | Kip understands | Kip (whisper): He was never impatient. He was counting us. |
| 1:28 | mother's face | Who is missing? / Bram! |
| 1:31 | Kip climbs on his head | Kip: I'm sorry I didn't wave. (he blows Kip's hat off) |
| 1:37 | alone in the white, thirteen calls into the fog | thirteen calls. Silence. |
| 1:45 | far away one small high whistle | (the fourteenth) |
| 1:48 | Bram on the last rock, water at his shoes; a shadow as big as a house comes up under him | Bram (cry): You came back for me? |
| 1:53 | Kip reaches out his hand | Kip: He can count. |
| 1:58 | Monday, sun, everyone on his back, fourteen calls | On Monday he called fourteen times. |
| 2:04 | one more call. Everybody turns round | And then once more. |
| 2:07 | last row: Mr. Ferris with a lunchbox on his knees | Ferris (small): ...Is this a window seat? |

Title: Our School Bus Is a Sea Monster (31 characters). Thumbnail: bored boy with lunchbox, giant eye and teeth right behind him, "OUR SCHOOL BUS". Question: Would you sit in the front?
Hashtags: #roblox #robloxstory #inthistown #funny. Music: `origami` for the jokes, `moonlight` from the thirteenth call. Real silence around the thirteenth call.
Voices: Kip = Voice 1. Ferris `bm_fable`, Bram `am_puck`, mother `bf_emma`, girl `af_jessica`. The serpent never speaks: a deep horn made in code, the whistle a high one.
Nobody gets hurt and nobody is under water for long: Bram stands on a rock all the time.
Keep away from 006 (thankless worker) and 007 (knocking): say nothing about thanks, and use horn and whistle, never knocks.
Map and giant: `fjord/` in this folder, the serpent in `engine/giant.js`.
