# JihanXD - how every video is made

Channel: JihanXD-roblox, https://www.youtube.com/channel/UCP4AuW6ZlQiFr7xxj7Rm21A
Everything is code and free: three.js picture, Kokoro voice, sound effects synthesised in `audio.py`, free licensed music (rule 6).
Never use ElevenLabs, Higgsfield or any paid service. GitHub is the only outside service, plus the owner's own Google Sheet uploader.

## The owner's rules
1. ONE story a day, 2 Shorts (owner, evening of 29 Dec 2026; this replaces three stories a day: fewer, better videos), told in 2 parts (Part 1 and Part 2), 9:16, 30 fps, each about 1 minute: 55-59.5 s, never 60 s or more (YouTube blocks longer Shorts that get a music claim). Render at 1440x2560 (`JW=1440 bash all.sh`).
2. STORY (owner, 28 Dec 2026: "more interesting better story so that people get attached to the character"). Give the hero a name, one person or thing they love, and one simple wish. Show a small kind moment first, then take something away.
   FIRST SECOND (owner, 29 Dec 2026): both parts open on their most dramatic picture, already moving, with a voice line within 0.4 s. No calm establishing shot, no slow fade, no explaining first. The small kind moment and the rule of the world come right after it.
   Part 1 gives a small win or answer before its cliffhanger, so it is satisfying too.
   ALWAYS A NEW STORY, ALWAYS A NEW ENDING (owner, night of 29 Dec 2026: "never use similar ending or stories, it must be unique"). The feeling may come back: humiliation, power, revenge, justice, being underestimated. The story may not. Before writing, read "Used stories and endings" in LOG.md, think of at least five ideas, and drop every idea that shares any of these with an earlier story: the rule of the world, how the hero is humiliated, where the power comes from, the twist, how the villain gets what he deserves, the last picture and the final hook. Changing only names, places or objects is still the same story. Test: tell both plots in one sentence without names; if they sound alike, choose another idea. Part 1's cliffhanger must be a new kind too.
   This is also safer: YouTube can refuse to monetise channels whose characters go through the same situation with the same outcome again and again.
   When finished, add the new story to "Used stories and endings" in LOG.md.
   The first line may say "In this world..." once. NEVER say "in this world" again at the end, and never end by looping back to it.
   Part 1 ENDS ON A CLIFFHANGER: a question or shock in the last 3 seconds, then cut to black. Don't explain it. Part 2 answers it, and also ends with a small new hook.
   PART 2 STARTS LIKE THIS (owner, 30 Dec 2026): the narrator says "Part 2" at once (within 0.4 s, big caption PART 2) over a dramatic moving picture, then the story continues exactly where Part 1 stopped. No recap. Same story, look, voices and music in both parts. The owner decided to keep two parts under 1 minute instead of one long Short, because YouTube blocks Shorts over 1 minute that get a copyright claim.
   POWER SYSTEMS (owner, 28 Dec 2026, for SOME videos, not all): build the world on a clear ranking everyone understands in one line. Examples: S-tier heroes, S-class to F-class ranks, power levels with numbers (a normal hero is 100, the best is 1000), or element classes such as fire, ice, shadow. Use one system per story and explain it in one line within the first 8 s, after the opening shock. Show it on screen as our own glowing rank badge, level number or class colour above the head, never a design from a game or anime. The rank drives the feeling: the hero is judged by it, and the cliffhanger can be the number changing, breaking or being hidden. The person they love matters more than the rank. Story 002 should use one; after that mix them with other kinds of worlds, and never repeat a system the same way.
3. Look: match episode 001 in its remade form (episodes/001-rock-boy/). Block characters with detailed clothes, real sets, cinematic lighting. New characters, sets and creatures for each story where possible.
   LIGHT (owner's reference: instagram.com/reel/DhIPnUJTQlO): faces are always lit by a warm key light (`warm()`), so skin looks like skin even in purple or blue scenes. Warm lamp or fire inside, cool blue night outside. Cold light without warmth only for loss.
   FACES: change the expression inside a shot, and push it: `water` (wet eyes), `stream` (running tears), `bags`, `stress` (wrinkles), `sweat`, eye `tiny` (shock), mouth `quiver`, `sob`, `shout`. Go to an extreme close-up for each strong feeling and hold it 0.5-1 s after the line.
4. VOICES: every character has their own voice and keeps it. Narrator/hero `am_adam` pitch 1.15. Rock Boy cast: grandma `bf_emma` .95, Drake `am_fenrir` 1.02, Luna `af_heart` 1.05, kids `am_puck` 1.10 and `af_jessica` 1.06, giant `bm_george` .78. At least 4 different voices per story, and characters speak their own lines instead of the narrator telling them. Each voice has its own caption colour (map in index.html).
5. EMOTION: in emotional lines always use an emotion preset (7th value of a line in `voice.py`): sad, soft, whisper, cry, scared, angry, shout, epic, happy. At least half of all lines need one. Give those lines longer gaps, slower camera, piano, and a matching face.
   The owner tried a stronger acting style on 29 Dec 2026 (pitch-shaped shouting, big shaking captions) and rejected it: keep these voices, presets and captions as they are.
6. MUSIC (owner, 28-29 Dec 2026). Never our own synthesised beats, never a different random song each time. Decide first what the story is, then use that group's song:
   - AURA stories (power, ranks, revenge): "Royalty Funk" (SUPER SLOWED) by LXNGVX, Maestro Chives: `bash engine/music.sh royaltyfunk super-slowed`. Dark quiet beat from 0 s, a little fuller from 16 s and 32 s, THE DROP at 59.90 s (+11 dB) until 92 s, quiet again, second drop at 158.22 s until 188 s. Put 59.90 or 158.22 exactly on the power moment. Spares if the owner wants a change: Montagem Favela (slowed), FAVELA (slowed, full drop at 124.0 s).
   - EMOTIONAL stories (loss, family, tears): "Moonlight" by Scott Buckley, slow piano and strings: `bash engine/music.sh moonlight`. Starts at 1.84 s, full from 24 s, calm from 156 s, thin and lonely from 224 s. Spares: `ghosts` = "I Walk With Ghosts" (sad strings, grows slowly, fullest 360-460 s) and `snowfall` = "Snowfall" (quiet piano, fullest from 176 s). No phonk in these stories, not even at the reveal: let the strings grow instead.
   - NORMAL stories (funny, cosy, adventure): "harinezumi" by waera (ncs.io/harinezumi).
   - NEVER again: "Sky High" by Elektronomia (the owner called it "the worst possible song") or anything bright, happy and melodic like it.
   - NOT allowed: "True Aura (Super Slowed)" by Idle Merchant RNG (youtu.be/_9SwTOYiVBg). The owner likes it, but it is another creator's own track without permission to reuse. Don't download it or copy its melody unless this line says the creator has said yes.
   - Change the kind from day to day where you can.
   - Pattern (see `track()` in episodes/001-rock-boy/part2/audio.py): drop under the hook, quiet part under the humiliation and sad lines, build, silence or a boom, then the drop exactly on the power moment and to the end. Our own code still makes the sound effects.
   - Leave real silence before the biggest line. Voices must stay clearly above the music.
   - Only cut a track to fit, no other changes. Never commit music files to this repo. "No copyright" in a video title is not proof: read the licence on the source's own page (ncs.io/usage-policy, scottbuckley.com.au/library/using-this-music).
   - CREDIT IS REQUIRED in every description, otherwise the video gets a copyright claim.
     NCS: "Song: LXNGVX, Maestro Chives - Royalty Funk" (or the song used), "Music provided by NoCopyrightSounds @nocopyrightsounds", "Free Download/Stream: https://ncs.io/royaltyfunk", and #ncs.
     Scott Buckley: "'Moonlight' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au" (no #ncs then).
   - ncs.io sometimes refuses downloads (403 or 429) after a few requests. Download only the one song you need. If it is refused, wait 5 minutes and try once more, at most 3 tries. If it still fails, make an EMOTIONAL story with Moonlight instead.
7. THUMBNAIL for every Short: made with `thumb` in `engine/index.html`, 1080x1920 JPG under 2 MB, 2-4 huge words, one shocked or powerful face, one glowing object, and a red badge that says PART 1 or PART 2. The title says the part too. SAFE AREA (seen on the channel page, 29 Dec 2026): YouTube cuts about 150 px off the top and the bottom there. Keep all words, the badge and the face between y 180 and y 1740. `thumb` in engine/index.html now places words (first line at y 280, second at 470) and badge (y 1625) inside it, so frame the face between about y 620 and 1450. Use that function, not the older `studio.html` ones, and never a `ya` below 280.
8. TITLES, DESCRIPTIONS, HASHTAGS (owner, night of 29 Dec 2026, with a 1.2M-view "In This Town" Short as the example; learn the method, never copy its rule, words, names or story).
   TITLE: one strange rule or law that anyone understands at once, with the most important part left open, so people must watch to find out. Short, plain words, best under 60 characters before "(Part 1)", at most one emoji, no hashtags in the title. Our own examples of the pattern: "In This World, Nobody Is Allowed to Open the... 😳 (Part 1)", "In This Town, Every Mirror Shows You One Thing... (Part 1)". Not every title needs the dots: change the form. The video must really answer what the title hides. Part 2 gets its own open question, not the answer. Max 100 characters.
   DESCRIPTION: first 2-3 very short sentences in a playful voice, like a friend telling it: (1) the rule, teased and not finished, (2) what happens if you break it, (3) the hero by NAME and what they go to find out. Never give away the twist. Few or no emojis. Then an empty line and one short line: a question for the comments, or "Part 2 is next" / "Part 1 is on the channel". Then an empty line with the music credit (rule 6) and the fan-style line (rule 9). Hashtags last. Never write "made in Roblox Studio": our videos are not.
   HASHTAGS: AT MOST 4 in total (owner). Always #roblox #robloxstory and #inthisworld or #inthistown (the one that matches the story). The 4th is #ncs when an NCS song is used, otherwise one true mood word (#sad, #funny, #mystery) or none. Never #shorts, #fyp, #viral, #trending, or names of games, brands or other creators.
   Tags in column K: 5-8 true ones. YouTube says they play a minimal role.
9. The picture is Roblox-STYLE. Never use the Roblox logo, official avatars or items, and put this line in every description: "Fan-style animation. Not affiliated with or endorsed by Roblox Corporation."

## Style reference from the owner (28 Dec 2026)
Reel instagram.com/reel/DhdoBuHEUCm. Learn from its craft, never copy its story, characters or designs:
- Each world has a strong two-colour look, for example a deep purple night with orange firelight, and embers or snow in the air.
- Huge scale: a tiny hero in front of towering walls, giants or machines, seen from low and from far away. Big villains get an extreme close-up with glowing eyes.
- Real feeling under the action: a parent, a sacrifice, a secret kept for years. The quiet scene comes first, so the power moment hits harder.
- Captions of 1-3 words with one word coloured. Each speaker has their own colour: narrator yellow, each other voice one fixed colour (for example ice blue, red, violet).
- Music stays low for about the first third, builds, then lands hard on the reveal.

## Learn and improve in every run (owner, 30 Dec 2026: "always keep improving, check always")
Before choosing a story, read "Performance" in episodes/LOG.md and do this in a few minutes:
1. NUMBERS: if a YouTube statistics connector (vidIQ, for example) is in the run, read views, likes and comments of every video and add them to the table with the date. YouTube refuses automatic reading of its pages: never work around that. No connector: use the numbers the owner sent last, and ask for a new Studio screenshot in the closing message at most once a week. Never invent or guess a number.
2. PROMOTED VIDEOS: the owner pays to promote some. Mark them "promoted" and never compare them with the others. In Studio, bought views have the traffic source "YouTube advertising". If it is not known which ones are promoted, say so and draw no conclusion from an unusually high one.
3. COMPARE FAIRLY: same age (views after 24 h or 48 h), Part 1 with Part 1, Part 2 with Part 2. Under about 100 views nothing is proven about the video itself: YouTube has hardly shown it. Best numbers when the owner shares them: "stayed to watch" (viewed vs swiped away) for the first second, average percentage viewed for the story.
   Low "stayed" = weak opening. Good "stayed" but low percentage = the middle is slow or confusing. Both good but few views = only little reach so far, so change nothing big.
4. OTHER CREATORS: one search for what works now in "In this town / In this world" stories. Learn the method, never the story, title or characters.
5. CHANGE ONE THING per story, write it in the table as "tested", and look at the result later. Keep what works, drop what does not.

What we know now (30 Dec 2026, from vidIQ: our own views and 80 breakout Shorts of this format):
- None of the 80 breakout Shorts we listed was titled "(Part 1)" or "(Part 2)". Winners tell one complete story in one Short, about 40 s to 2 min 45 s. Our second parts mostly get far fewer views than the first. The owner has been asked whether to change to one complete story; until he answers, keep two parts.
- Tiny channels can win: 169 subscribers -> 78,000 views (a name disappears if nobody says it), 357 -> 26,000 in 22 hours (only ten words a day), 1,300 -> 92,000 (everyone has a guardian except me).
- How those are written: the rule is the FIRST sentence. "I" tells the story, a normal kid with a normal family (brother, grandpa, school, lunchbox, dog). A small joke about the rule every one or two sentences for the first third. Then one problem, one kind or brave act, one warm last line. Everyday words, very short sentences, hardly any made-up names, no villain needed.
- Titles: the rule itself, short, from everyday life. Examples of the pattern: "In This Town, Your Name Disappears", "you can only say TEN words a day". Never copy their rules or stories.
- PART 2 MUST WORK ALONE. After "Part 2" the first two lines must show, inside the action, who the hero is, what they want and the strange rule. The title of Part 2 starts from the rule as well.
- Speed is NOT our problem: winners speak about 140-210 words a minute, we speak 160-190. Clear and simple matters more. (An earlier note here said to slow down to 160-175; that was a guess and is withdrawn.)
- One story a day at most. Before choosing a rule, search vidIQ outliers for it, so that we do not repeat a story another channel already tells.
- vidIQ gives 150 free credits a month and most calls cost 5. Per run use at most one call for our own Shorts (vidiq_channel_videos) and, once a week, two or three calls to study others. Never use its paid generators, and never post, edit titles or thumbnails or reply to comments with it.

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
- Check the voice by machine: `pip install faster-whisper`, model base.en, pass the wav as a 16 kHz array. Do it on the voice and again on the final mix.
- Music "Fearless" by Lost Sky (ncs.io/fearless, 194M Spotify plays, no singing, D# minor): soft beat at 17.42 s, second beat at 34.93 s, drops at 52.33 s and 139.6 s, calm part at 89 s. Piano from code must be moved to the key of the track.

- Time on 2 cores: about 38 minutes of rendering per part at 1440. Join and encode in the background (3-8 minutes); a command killed at 10 minutes leaves a broken mp4, so always check the length with ffprobe. To change one shot, delete only its `seg/` files and render those again.
- The uploader takes one row per check, so the second part becomes SCHEDULED about 10 minutes after the first.

## Publishing
- A row with Status REVIEW or CANCELLED belongs to the owner's decision: never change it or schedule it.
- Never more than 2 Shorts (one story) a day in total: count every row that is WAITING or SCHEDULED for that date, and use the next date if it already has one. The parts go out right after each other (owner, 30 Dec 2026): Part 1 at 19:30 IST, Part 2 at 19:45 IST; if Part 1 would be less than 45 minutes away, use the next free date.
- THUMBNAILS: the sheet's script sets them by itself, but only after YouTube has finished processing the Short (YouTube drops a thumbnail that arrives earlier and shows a random frame). YouTube also limits how many can be set in a short time; then column H says "thumbnail waits" and the script tries again every hour. So upload early. Column F must hold the working JPG link.
- UPLOAD LIMIT: on 29 Dec 2026 YouTube refused the 11th upload in about 24 hours (uploadLimitExceeded). So no extra or test uploads. Column H then says "upload waits", the row stays WAITING and the script tries again after 2 hours. If the publish time would come too close, move both parts to the next free pair.
- Put the two videos and two thumbnails on a new branch `videos-YYYY-MM-DD-NNN` (NNN = story number) of this repo (files under 100 MB, no spaces in names). Links: https://raw.githubusercontent.com/Nawajis78/jihanxd-videos/videos-YYYY-MM-DD-NNN/NAME. Check that a range request answers 206.
- Uploader sheet: "JihanXD Uploader", spreadsheetId 1vyoh4mk90PcGmI22EhpcPqfqj5X4iBK9K24y0StIXoc, tab Sheet1. Columns A-K: Status, Title, Description, Publish at, Video link, Thumbnail link, Video ID, Message, Session, Tries, Tags.
- Add rows below the last one. Publish at is text like 2026-12-30T17:30:00+05:30, at least 45 minutes ahead. Write column A = WAITING last. Leave G-J empty. TEST in Publish at makes a private test.
- Never change old rows, and never set a row with a Video ID back to WAITING. Never touch the CuHan or FactChecks sheets.
- Save the episode's `voice.py`, `shots.js`, `audio.py` and engine changes on `main`, and add a line to `episodes/LOG.md`.
