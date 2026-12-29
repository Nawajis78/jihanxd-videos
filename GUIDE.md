# JihanXD - how every video is made

Channel: JihanXD-roblox, https://www.youtube.com/channel/UCP4AuW6ZlQiFr7xxj7Rm21A
Everything is code and free: three.js picture, Kokoro voice, sound effects synthesised in `audio.py`, music from ncs.io (rule 6).
Never use ElevenLabs, Higgsfield or any paid service. GitHub is the only outside service, plus the owner's own Google Sheet uploader.

## The owner's rules
1. THREE stories a day, 6 Shorts (owner, 29 Dec 2026), each told in 2 parts (Part 1 and Part 2), 9:16, 30 fps, each about 1 minute: 55-59.5 s, never 60 s or more (YouTube blocks longer Shorts that get a music claim). Render at 1440x2560 (`JW=1440 bash all.sh`).
2. STORY (owner, 28 Dec 2026: "more interesting better story so that people get attached to the character"). Give the hero a name, one person or thing they love, and one simple wish. Show a small kind moment first, then take something away. Humiliation, then power, then satisfying revenge that is funny or kind.
   The first line may say "In this world..." once. NEVER say "in this world" again at the end, and never end by looping back to it.
   Part 1 ENDS ON A CLIFFHANGER: a question or shock in the last 3 seconds, then cut to black. Don't explain it. Part 2 answers it, and also ends with a small new hook.
   Part 2 opens with a 2 s recap.
   POWER SYSTEMS (owner, 28 Dec 2026, for SOME videos, not all): build the world on a clear ranking everyone understands in one line. Examples: S-tier heroes, S-class to F-class ranks, power levels with numbers (a normal hero is 100, the best is 1000), or element classes such as fire, ice, shadow. Use one system per story and explain it in the first 5 s. Show it on screen as our own glowing rank badge, level number or class colour above the head, never a design from a game or anime. The rank drives the feeling: the hero is judged by it, and the cliffhanger can be the number changing, breaking or being hidden. The person they love matters more than the rank. Story 002 should use one; after that mix them with other kinds of worlds, and never repeat a system the same way.
3. Look: match episode 001 in its remade form (episodes/001-rock-boy/). Block characters with detailed clothes, real sets, cinematic lighting. New characters, sets and creatures for each story where possible.
   LIGHT (owner's reference: instagram.com/reel/DhIPnUJTQlO): faces are always lit by a warm key light (`warm()`), so skin looks like skin even in purple or blue scenes. Warm lamp or fire inside, cool blue night outside. Cold light without warmth only for loss.
   FACES: change the expression inside a shot, and push it: `water` (wet eyes), `stream` (running tears), `bags`, `stress` (wrinkles), `sweat`, eye `tiny` (shock), mouth `quiver`, `sob`, `shout`. Go to an extreme close-up for each strong feeling and hold it 0.5-1 s after the line.
4. VOICES: every character has their own voice and keeps it. Narrator/hero `am_adam` pitch 1.15. Rock Boy cast: grandma `bf_emma` .95, Drake `am_fenrir` 1.02, Luna `af_heart` 1.05, kids `am_puck` 1.10 and `af_jessica` 1.06, giant `bm_george` .78. At least 4 different voices per story, and characters speak their own lines instead of the narrator telling them. Each voice has its own caption colour (map in index.html).
5. EMOTION (owner, 29 Dec 2026: "different lines should have different emotions... WHAT ARE YOU DOING?! YOU ARE MY DRAGON!!"). Every line is ACTED, never just read. This is a rule for every video:
   - Write like an actor's script, with the emotion inside the text and CAPS on the stressed words: `"{shock}WHAT are you DOING?! {furious}You are MY DRAGON!!"`. Never "What are you doing? You're my dragon!".
   - 21 emotions in `engine/emote.py`: happy excited love proud smug cold angry furious shout shock scared panic sad cry despair whisper awe confused relieved determined epic. Use at least 8 different ones per part. At most 3 lines in 10 without one, and never the same one three lines in a row (`voice.py` warns).
   - The emotion CHANGES: inside big lines (scared -> panic, cry -> despair) and from line to line. Loud needs quiet next to it: a whisper or 0.5 s of silence before a scream makes the scream hit.
   - Each character shows feelings their own way: the villain smug, then cold, then panicking; the hero quiet, then determined; a child excited and scared. The narrator feels the story too and is never neutral at sad or big moments.
   - Words: short, broken, spoken. People who feel something say "No. No no no. NO!!", repeat names, stop in the middle ("I thought you were...") and do not explain. Use "?!", "!!" and "...".
   - The picture acts with the voice: `feel(c, emAt(t), t)` from `engine/feel.js` gives face, body and trembling for the emotion of the word being spoken. Move the camera in fast and shake it on loud words, slow and still on quiet ones. Captions do it alone: loud words are big, red-edged and shaking, whispers small.
   - Music and effects leave room: duck or stop the track for the loudest and the quietest line.
   - Check each line with Whisper afterwards; if a word is lost, change the line or the emotion. Give emotional lines longer gaps.
6. Music: the owner rejected our own synthesised beats (28 Dec 2026). Use POPULAR tracks that are free to use, from ncs.io (NoCopyrightSounds). Their policy (ncs.io/usage-policy) lets small creators monetise YouTube videos with them.
   - Aura stories: popular phonk, first choice "FAVELA" (slowed) by MXZI, Deno: `bash engine/music.sh favela slowed`. In that version the full drop is at 124.0 s, the build before it starts at about 98 s and the first beat section at 5.45 s. Vary the track between stories; choose ones with high play counts on their ncs.io page.
   - Stories that are not aura (funny, sad, cosy): never the aura phonk. The owner sent instagram.com/reel/DhK7zOrBmt_ as the example of that sound. Instagram calls it only "Original audio", so the song is unknown and not usable. First choice instead: "harinezumi" by waera (nu-jazz, ncs.io/harinezumi, 7.2M Spotify plays). Listen for energy with a loudness plot before cutting it.
   - Sad and warm scenes: soft piano and strings from code (`pno()` in episodes/001-rock-boy/audio.py), then the licensed track for danger, power and the reveal. Leave real silence before the biggest line.
   - Pattern (see `track()` in episodes/001-rock-boy/part2/audio.py): drop under the hook, quiet part under the humiliation and sad lines, build, silence or a boom, then the drop exactly on the power moment and to the end. Our own code still makes the sound effects.
   - Only cut a track to fit. Never commit the music file to this repo. "No copyright" in a video title is not proof: read the licence on the source's own page.
   - REQUIRED in every description, with the line from the track's own page: "Song: ARTIST - TITLE", "Music provided by NoCopyrightSounds @nocopyrightsounds", "Free Download/Stream: https://ncs.io/..." and #ncs.
   - Never use a famous track without such a licence. 
7. THUMBNAIL for every Short: made in `studio.html` (see `thumb1`), 1080x1920 JPG under 2 MB, 2-4 huge words, one shocked or powerful face, one glowing object, and a red badge that says PART 1 or PART 2. The title says the part too.
8. TITLES: short and in the style that is popular now, e.g. "In This World, Every Kid Hatches a Beast. Mine Was a ROCK 😳 (Part 1)". Max 100 characters, 1-2 emojis.
   Hashtags at the end of the description: #inthisworld #inthistown #robloxstory #robloxanimation #roblox #animation #aura #ncs #shorts (at most 10, only true ones).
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
7. Join `seg/*.mp4` with the concat demuxer (`-c copy`), add `audio/final.wav`, then encode once: crf 19, maxrate 11M (GitHub refuses files over 100 MB), yuv420p, +faststart. Check stills from the finished file.

### Newer helpers (story 002, use them)
- An episode can bring its own `world.js` (sets, cast, moods) and `common.js` (camera, posing, numbers, crying, carrying). episodes/002-zero-boy is the cleanest start for a new world: `MOODS` holds sky, light and fog in one line each, `W.mood(a,b,k)` blends them.
- `serve.py` and `shoot.py` read `JD` (folder) and `JP` (port), so each part gets its own folder: `JP=8131 JD=/home/claude/ep2p1 python3 serve.py`.
- `stills.py` draws two stills of every shot in one browser (about 1 minute). `shoot.py thumb 1 out.jpg` with `JW=1080` draws the thumbnail from `X.thumb` in shots.js.
- Caption colours and hot words come from `cap` in the object that `makeShots` returns.
- `emote.py` needs `pyworld` and `faster-whisper` (setup.sh installs them); it shapes pitch, range, speed, breath, crying tremble and strain after Kokoro, because Kokoro itself only reacts to punctuation. New episodes start from `engine/voice.py`, not from an old episode's copy.
- Check the voice by machine: `pip install faster-whisper`, model base.en, pass the wav as a 16 kHz array. Do it on the voice and again on the final mix.
- Music "Fearless" by Lost Sky (ncs.io/fearless, 194M Spotify plays, no singing, D# minor): soft beat at 17.42 s, second beat at 34.93 s, drops at 52.33 s and 139.6 s, calm part at 89 s. Piano from code must be moved to the key of the track.

- Time on 2 cores: about 38 minutes of rendering per part at 1440. Join and encode in the background (3-8 minutes); a command killed at 10 minutes leaves a broken mp4, so always check the length with ffprobe. To change one shot, delete only its `seg/` files and render those again.
- The uploader takes one row per check, so the second part becomes SCHEDULED about 10 minutes after the first.

## Publishing
- A row with Status REVIEW or CANCELLED belongs to the owner's decision: never change it or schedule it.
- Never more than 6 Shorts a day in total: count every row that is WAITING or SCHEDULED for that date. Times in IST, one pair per story: 11:30 and 13:30, 15:30 and 17:30, 19:30 and 21:30. Take the first pair that is free, today or later.
- THUMBNAILS: the sheet's script sets them by itself, but only after YouTube has finished processing the Short (YouTube drops a thumbnail that arrives earlier and shows a random frame). YouTube also limits how many can be set in a short time; then column H says "thumbnail waits" and the script tries again every hour. So upload early. Column F must hold the working JPG link.
- UPLOAD LIMIT: on 29 Dec 2026 YouTube refused the 11th upload in about 24 hours (uploadLimitExceeded). So no extra or test uploads. Column H then says "upload waits", the row stays WAITING and the script tries again after 2 hours. If the publish time would come too close, move both parts to the next free pair.
- Put the two videos and two thumbnails on a new branch `videos-YYYY-MM-DD-NNN` (NNN = story number) of this repo (files under 100 MB, no spaces in names). Links: https://raw.githubusercontent.com/Nawajis78/jihanxd-videos/videos-YYYY-MM-DD-NNN/NAME. Check that a range request answers 206.
- Uploader sheet: "JihanXD Uploader", spreadsheetId 1vyoh4mk90PcGmI22EhpcPqfqj5X4iBK9K24y0StIXoc, tab Sheet1. Columns A-K: Status, Title, Description, Publish at, Video link, Thumbnail link, Video ID, Message, Session, Tries, Tags.
- Add rows below the last one. Publish at is text like 2026-12-30T17:30:00+05:30, at least 45 minutes ahead. Write column A = WAITING last. Leave G-J empty. TEST in Publish at makes a private test.
- Never change old rows, and never set a row with a Video ID back to WAITING. Never touch the CuHan or FactChecks sheets.
- Save the episode's `voice.py`, `shots.js`, `audio.py` and engine changes on `main`, and add a line to `episodes/LOG.md`.
