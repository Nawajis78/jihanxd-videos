# JihanXD - how every video is made

Channel: JihanXD-roblox, https://www.youtube.com/channel/UCP4AuW6ZlQiFr7xxj7Rm21A
Everything is code and free: three.js picture, Kokoro voice, music and sounds synthesised in `audio.py`.
Never use ElevenLabs, Higgsfield or any paid service. GitHub is the only outside service, plus the owner's own Google Sheet uploader.

## The owner's rules
1. One story a day, told in 2 parts (Part 1 and Part 2), 9:16, 1080x1920, 30 fps, 35-60 s each.
2. Story shape: humiliation, then power gained, then satisfying revenge. Opens with "In this world..." and one simple rule.
   Part 1 ends on a real cliffhanger just before the payoff and says "Part 2 is next". Part 2 opens with a 2 s recap, pays off, and ends so that it loops.
3. Look: block characters with detailed clothes, cinematic lighting, real sets. Match episode 001. New characters, sets and creatures for each story where possible.
4. Voice: Kokoro `am_adam`, pitch 1.15 (narrator). Other people get other Kokoro voices.
5. EMOTION: in emotional lines always use an emotion preset (7th value of a line in `voice.py`): sad, soft, cry, scared, angry, epic, happy. Give those lines longer gaps, slower camera, piano, and a matching face.
6. Music: original "aura" score with a drop at the power moment. Never copy, sample or re-play a famous track: YouTube blocks Shorts over one minute that have a copyright claim.
   From 28 Dec 2026 (owner sent a reel whose music they want) use `aura(t0,t1,mode)` in `engine/audio.py` as the main bed, from Rock Boy Part 2 on:
   `quiet` under the humiliation and sad lines, `build` for the last 3-5 s before the reveal (it ends in a tiny silence), `drop` exactly on the power moment and until the end.
   It is 96 BPM, F# minor. The faster `groove()` (132 BPM) is only for mockery or chase scenes. Never let both play at once. Vary `LEAD` for each story so episodes don't sound the same.
7. THUMBNAIL for every Short: made in `studio.html` (see `thumb1`), 1080x1920 JPG under 2 MB, 2-4 huge words, one shocked or powerful face, one glowing object, and a red badge that says PART 1 or PART 2. The title says the part too.
8. TITLES: short and in the style that is popular now, e.g. "In This World, Every Kid Hatches a Beast. Mine Was a ROCK 😳 (Part 1)". Max 100 characters, 1-2 emojis.
   Hashtags at the end of the description: #inthisworld #inthistown #robloxstory #robloxanimation #roblox #animation #aura #shorts #viral (at most 10, only true ones).
9. The picture is Roblox-STYLE. Never use the Roblox logo, official avatars or items, and put this line in every description: "Fan-style animation. Not affiliated with or endorsed by Roblox Corporation."

## Style reference from the owner (28 Dec 2026)
Reel instagram.com/reel/DhdoBuHEUCm. Learn from its craft, never copy its story, characters or designs:
- Each world has a strong two-colour look, for example a deep purple night with orange firelight, and embers or snow in the air.
- Huge scale: a tiny hero in front of towering walls, giants or machines, seen from low and from far away. Big villains get an extreme close-up with glowing eyes.
- Real feeling under the action: a parent, a sacrifice, a secret kept for years. The quiet scene comes first, so the power moment hits harder.
- Captions of 1-3 words with one word coloured. Each speaker has their own colour: narrator yellow, each other voice one fixed colour (for example ice blue, red, violet).
- Music stays low for about the first third, builds, then lands hard on the reveal.

## Content limits
Teens and general viewers. No gore, weapons used on people, self-harm, romance, real people, brands or copyrighted characters. Revenge is always funny or clever, never cruel. Never copy another creator's story, title, characters or script. Read `episodes/LOG.md` and never repeat a rule, twist, setting or villain.

## Making a part
1. `bash engine/setup.sh`, then work in /home/claude/film2.
2. `voice.py`: write the lines, run it -> `audio/voice.wav` + `timing.json` (time of every word). Voice first, picture after.
3. `shots.js`: one shot per phrase, a cut every 1-3 s, timed with `at('line', word)`. Helpers: titan, egg, fire, beasts, held, kneel, bow. New sets go in `sets.js`, characters and beasts in `char.js` / `world.js`.
4. `python3 shoot.py 0.5 3.2 ...` draws stills into `still/`, `bash sheet.sh a.jpg 6 still/*.jpg` makes a contact sheet. LOOK at a still of every shot and fix it: no face covered by a caption (S.cap), nothing clipped or blown out, brow + is angry and brow - is sad.
5. `audio.py`: score and effects tied to `at(...)`. Then: `ffmpeg -i audio/mix.wav -af "loudnorm=I=-14:TP=-1.2:LRA=9,aresample=48000" audio/final.wav`.
6. `seg/` must be empty for a new part (use a fresh folder copy per part). `bash all.sh` renders in about 25 minutes per 36 s; it resumes if stopped. Run it in the background and wait with commands under 10 minutes. The run must not end before ALLDONE is in log0.txt.
7. Join `seg/*.mp4` with the concat demuxer (`-c copy`), add `audio/final.wav`, then encode once: crf 20, maxrate 19M, yuv420p, +faststart. Check stills from the finished file.

## Publishing
- Put the two videos and two thumbnails on a new branch `videos-YYYY-MM-DD` of this repo (files under 100 MB, no spaces in names). Links: https://raw.githubusercontent.com/Nawajis78/jihanxd-videos/videos-YYYY-MM-DD/NAME. Check that a range request answers 206.
- Uploader sheet: "JihanXD Uploader", spreadsheetId 1vyoh4mk90PcGmI22EhpcPqfqj5X4iBK9K24y0StIXoc, tab Sheet1. Columns A-K: Status, Title, Description, Publish at, Video link, Thumbnail link, Video ID, Message, Session, Tries, Tags.
- Add rows below the last one. Publish at is text like 2026-12-30T17:30:00+05:30, at least 45 minutes ahead. Write column A = WAITING last. Leave G-J empty. TEST in Publish at makes a private test.
- Never change old rows, and never set a row with a Video ID back to WAITING. Never touch the CuHan or FactChecks sheets.
- Save the episode's `voice.py`, `shots.js`, `audio.py` and engine changes on `main`, and add a line to `episodes/LOG.md`.
