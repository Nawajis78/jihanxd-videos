# JihanXD - how every video is made

Channel: JihanXD-roblox, https://www.youtube.com/channel/UCP4AuW6ZlQiFr7xxj7Rm21A
Everything is code and free: three.js picture, Chatterbox voice (`engine/voice2`, since 1 Jan 2027), sound effects synthesised in `audio.py`, free licensed music (rule 6).
Never use ElevenLabs, Higgsfield or any paid service. GitHub is the only outside service, plus the owner's own Google Sheet uploader.

## The owner's rules
1. TWO FULL STORIES a day, at 18:00 and 19:30 IST (owner, 31 Dec 2026: "2 full stories per day one at 6 one at 7:30"; two runs, 4:42 and 11:42, one story each), each in ONE LONGER SHORT (owner, 30 Dec 2026, midday: "can you make a single long short from now onwards? make sure theres no copyright issues"; this is the newest decision and replaces two parts). 9:16, 30 fps, about 1:45 to 2:30 long, never over 2:50 (YouTube's limit is 3:00). Only as long as the story stays exciting: cut every slow second; if it is good at 1:30, stop there. No "Part 1/2" in the voice, title, thumbnail or description. Render at 1440x2560 (`JW=1440 bash all.sh`).
   MUSIC CLAIMS (checked 30 Dec 2026): YouTube blocks a Short OVER 1 MINUTE worldwide if it has any active copyright claim (support.google.com/youtube/answer/15424877). So use ONLY Scott Buckley's songs from rule 6, no NCS. His system reads the description and claims videos without the credit, so the exact credit line must be there from the first upload; adding it later does not remove a claim. A wrong claim by someone else (his page names "Sentric Music Publishing") stays possible: then the owner uses the form at scottbuckley.com.au/library/copyright-claims-release.
   Where this guide or an old episode says "part", "Part 1" or "Part 2", it now means the one full video.
2. STORY (owner, 28 Dec 2026: "more interesting better story so that people get attached to the character"). Give the hero a name, one person or thing they love, and one simple wish. Show a small kind moment first, then take something away.
   FIRST SECOND (owner, 29 Dec 2026): open on the most dramatic picture, already moving, with a voice line within 0.4 s. No calm establishing shot, no slow fade, no explaining first. The small kind moment and the rule of the world come right after it.
   KEEP PEOPLE WATCHING: something new every 15-20 s (a turn, a secret, a new place, a joke, a danger). Open a question in the first 5 s and answer it only near the end.
   ALWAYS A NEW STORY, ALWAYS A NEW ENDING (owner, night of 29 Dec 2026: "never use similar ending or stories, it must be unique"). The feeling may come back: humiliation, power, revenge, justice, being underestimated. The story may not. Before writing, read "Used stories and endings" in LOG.md, think of at least five ideas, and drop every idea that shares any of these with an earlier story: the rule of the world, how the hero is humiliated, where the power comes from, the twist, how the villain gets what he deserves, the last picture and the final hook. Changing only names, places or objects is still the same story. Test: tell both plots in one sentence without names; if they sound alike, choose another idea. The big turn in the middle must be a new kind too.
   This is also safer: YouTube can refuse to monetise channels whose characters go through the same situation with the same outcome again and again.
   When finished, add the new story to "Used stories and endings" in LOG.md.
   The first line may say "In this world..." once. NEVER say "in this world" again at the end, and never end by looping back to it.
   BIG TURN IN THE MIDDLE (at about 50-60 %): the shock that used to end Part 1. Hold it for a second of silence, then go straight on. The end answers everything important and feels complete; a tiny last surprise is allowed, "to be continued" is not.
   No recap anywhere.
   POWER SYSTEMS (owner, 28 Dec 2026, for SOME videos, not all): build the world on a clear ranking everyone understands in one line. Examples: S-tier heroes, S-class to F-class ranks, power levels with numbers (a normal hero is 100, the best is 1000), or element classes such as fire, ice, shadow. Use one system per story and explain it in one line within the first 8 s, after the opening shock. Show it on screen as our own glowing rank badge, level number or class colour above the head, never a design from a game or anime. The rank drives the feeling: the hero is judged by it, and the cliffhanger can be the number changing, breaking or being hidden. The person they love matters more than the rank. Story 002 should use one; after that mix them with other kinds of worlds, and never repeat a system the same way.
3. Look: match episode 001 in its remade form (episodes/001-rock-boy/). Block characters with detailed clothes, real sets, cinematic lighting. New characters, sets and creatures for each story where possible.
   LIGHT (owner's reference: instagram.com/reel/DhIPnUJTQlO): faces are always lit by a warm key light (`warm()`), so skin looks like skin even in purple or blue scenes. Warm lamp or fire inside, cool blue night outside. Cold light without warmth only for loss.
   FACES: change the expression inside a shot, and push it: `water` (wet eyes), `stream` (running tears), `bags`, `stress` (wrinkles), `sweat`, eye `tiny` (shock), mouth `quiver`, `sob`, `shout`. Go to an extreme close-up for each strong feeling and hold it 0.5-1 s after the line.
4. VOICES, NEWEST RULE (owner, 1 Jan 2027, after a sample: "Perfect voice always use the new one from now onwards"): all voices are made with Chatterbox, the free human-sounding voice with real emotion. How: `engine/voice2/README.md`. It replaces Kokoro and the presets of rules 4 and 5 for every new video; the old Kokoro voices only serve as samples for the pitch of our characters, and as emergency way if Chatterbox cannot be installed (then tell the owner). Where this guide says Kokoro, it now means this voice. Still true: every character has their own voice, at least 4 per story, characters speak their own lines.
   OLD RULE: every character has their own voice and keeps it. Narrator/hero `am_adam` pitch 1.30 with speeds about 0.98-1.05 (owner chose this "Voice 1" on 31 Dec 2026 after two samples; it was 1.15 before; he did not choose the livelier version made with engine/lively.py, so do not use that). Rock Boy cast: grandma `bf_emma` .95, Drake `am_fenrir` 1.02, Luna `af_heart` 1.05, kids `am_puck` 1.10 and `af_jessica` 1.06, giant `bm_george` .78. At least 4 different voices per story, and characters speak their own lines instead of the narrator telling them. Each voice has its own caption colour (map in index.html).
5. EMOTION: in emotional lines always use an emotion preset (7th value of a line in `voice.py`): sad, soft, whisper, cry, scared, angry, shout, epic, happy. At least half of all lines need one. Give those lines longer gaps, slower camera, piano, and a matching face.
   The owner tried a stronger acting style on 29 Dec 2026 (pitch-shaped shouting, big shaking captions) and rejected it: keep these voices, presets and captions as they are.
6. MUSIC (owner, 28-30 Dec 2026). Never our own synthesised beats, never a random song. Longer Shorts: only these songs by Scott Buckley (CC BY 4.0, free also for monetised videos with credit). `bash engine/music.sh NAME` downloads one. Decide first what the story is:
   - EMOTIONAL (loss, family, tears): `moonlight` = "Moonlight" (4:14, starts at 1.8 s, full 24-150 s, calm from 156 s, lonely from 224 s), `ghosts` = "I Walk With Ghosts" (8:04, grows slowly, fullest 360-460 s), `snowfall` = "Snowfall" (4:08, quiet piano, fullest 174-230 s).
   - AURA (power, ranks, revenge): `aphelion` = "Aphelion" (7:02, very quiet until about 60 s, builds, big from 108 s, fullest 300-340 s; synths and orchestra) or `forge` = "Song Of The Forge" (3:25, war march with choir and anvils, full from about 75 s). Put the start of the full part exactly on the power moment. The phonk songs (Royalty Funk, Favela) are NCS: not in Shorts over 1 minute.
   - FUNNY / NORMAL: `origami` = "Origami" (3:09, off-beat electro jazz, full from the start) or `pumpkin` = "Pumpkin Polka" (2:32, cheeky and slightly spooky orchestra).
   - The owner is listening to these songs (30 Dec 2026); a song he rejects gets crossed out here.
   - NEVER again: "Sky High" by Elektronomia (the owner called it "the worst possible song") or anything bright, happy and melodic like it.
   - NOT allowed: "True Aura (Super Slowed)" by Idle Merchant RNG (youtu.be/_9SwTOYiVBg). The owner likes it, but it is another creator's own track without permission to reuse. Don't download it or copy its melody unless this line says the creator has said yes.
   - Change the kind from day to day where you can.
   - Pattern (see `track()` in episodes/001-rock-boy/part2/audio.py): drop under the hook, quiet part under the humiliation and sad lines, build, silence or a boom, then the drop exactly on the power moment and to the end. Our own code still makes the sound effects.
   - Leave real silence before the biggest line. Voices must stay clearly above the music.
   - Only cut a track to fit, no other changes. Never commit music files to this repo. "No copyright" in a video title is not proof: read the licence on the source's own page (ncs.io/usage-policy, scottbuckley.com.au/library/using-this-music).
   - CREDIT IS REQUIRED in every description, otherwise the video gets a copyright claim.
     Exactly: "'Moonlight' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au" with the real song title, and "(cut to fit)" behind it. No #ncs.
   - If a download fails, wait 5 minutes and try again, at most 3 times; then take another song of this list that fits. If none can be downloaded, schedule nothing and tell the owner.
7. THUMBNAIL for every Short: made with `thumb` in `engine/index.html`, 1080x1920 JPG under 2 MB, 2-4 huge words, one shocked or powerful face, one glowing object. No part badge any more (leave it out, or use a badge that says FULL STORY). SAFE AREA (seen on the channel page, 29 Dec 2026): YouTube cuts about 150 px off the top and the bottom there. Keep all words, the badge and the face between y 180 and y 1740. `thumb` in engine/index.html now places words (first line at y 280, second at 470) and badge (y 1625) inside it, so frame the face between about y 620 and 1450. Use that function, not the older `studio.html` ones, and never a `ya` below 280.
8. TITLES, DESCRIPTIONS, HASHTAGS (owner, night of 29 Dec 2026, with a 1.2M-view "In This Town" Short as the example; learn the method, never copy its rule, words, names or story).
   TITLE: one strange rule or law that anyone understands at once, with the most important part left open, so people must watch to find out. Short, plain words, best under 60 characters, no part number, at most one emoji, no hashtags in the title. Our own examples of the pattern: "In This World, Nobody Is Allowed to Open the... 😳", "In This Town, Every Mirror Shows You One Thing...". Not every title needs the dots: change the form. The video must really answer what the title hides. Max 100 characters.
   DESCRIPTION: first 2-3 very short sentences in a playful voice, like a friend telling it: (1) the rule, teased and not finished, (2) what happens if you break it, (3) the hero by NAME and what they go to find out. Never give away the twist. Few or no emojis. Then an empty line and one short line: a question for the comments. Then an empty line with the music credit (rule 6) and the fan-style line (rule 9). Hashtags last. Never write "made in Roblox Studio": our videos are not.
   HASHTAGS: AT MOST 4 in total (owner). Always #roblox #robloxstory and #inthisworld or #inthistown (the one that matches the story). The 4th is one true mood word (#sad, #funny, #mystery) or none. Never #shorts, #fyp, #viral, #trending, or names of games, brands or other creators.
   Tags in column K: 5-8 true ones. YouTube says they play a minimal role.
9. The picture is Roblox-STYLE. Never use the Roblox logo, official avatars or items, and put this line in every description: "Fan-style animation. Not affiliated with or endorsed by Roblox Corporation."

## Maps: highly detailed and beautiful (owner, 31 Dec 2026, with instagram.com/reel/DhirD7AF2f5 as the example)
The whole reel was studied on 31 Dec 2026: see "What that reel does" below. Learn the craft, never copy its dragons, statues, arena, islands, clan story, characters or voices.
- Every story gets its own real place, built with `engine/maps.js`: `Bucket` (hundreds of small parts, one mesh per material), `terrain` + `fbm`/`ridge` (hills and mountains with colour by slope), `firs`, `aurora`, `mist`, `pools` (warm light on the ground), `smoke`. Example and quality to match: `episodes/planned/snow-village/world.js`.
- Checklist: three depths (detail near the camera, the place itself, far mountains or sea), one landmark that shows where we are, a winding path that leads the eye, ground that is never flat or one colour, 3-4 materials per house (stone, wood, plaster, roof), small signs of life (smoke, lamps, fence, wood pile), something moving in the background, a sky with its own idea, two light colours (cold air, warm windows).
- Show it: start or end at least four shots per story wide, with a moving camera (crane, slow push, low walk behind the hero).
- ANIMATION: `walk` in `shots-demo.js` (weight shift, counter-turning shoulders, delayed head and hands, props that swing after the step) replaces the old stiff walk. Every moving thing starts slowly, goes a little too far and settles; hands and head come later than the body.
- These maps render about twice as slowly (plan 3.5 to 4.5 hours for 1:45 at 1440 on 2 cores). In close-ups hide what the camera cannot see.
- Kokoro voices can be made higher with the pitch value: divide the speed by the same factor, so that they do not get faster. Never copy the voice of another creator.

### What that reel does (full study, 31 Dec 2026)
Watched frame by frame in the owner's Chrome: 90 s, 720x1280. Cuts and sound were measured by code; nobody listened to it, so nothing here judges how the voices sound. Where this and the owner's rules above differ, the rules win (complete ending, voices, captions, music).
MAPS
- ONE BIG PLACE carries the film: about half of the shots are in the same arena. It is shown from straight above, from the back row, at eye level and in close-ups, so it feels huge and we always know where we are. Build one such hero set per story very well; the 5-7 other places are small (one room, one courtyard, one sky view) and seen from one or two sides.
- SCALE: something enormous stands behind tiny people, and the first wide shots keep rows of heads at the bottom edge. Always put people in front of the big thing.
- SMALL THINGS IN ROWS make it rich: candles along every edge, hanging lanterns, banners, braziers, a crowd in 4-5 clothing colours, a pattern on the floor that leads to the middle.
- EVERY PLACE HAS ITS OWN LIGHT, so a cut to a new place is clear at once: warm low sun on stone with a blue sky; purple dusk with orange lanterns; brown wooden room with a cold blue window; white-gold clouds under a deep blue sky. The same place may change its light when the story turns.
- Close-ups keep the map: soft, blurred lanterns, banners and crowd stay visible behind the face, never an empty wall.
CAMERA
- About 75 shots in 90 s: 1.2 s on average (ours: 1.4-1.65). Action and explaining 0.5-1.3 s, a feeling or an important line 1.5-2.2 s. Try 1.2-1.4 in fast parts and keep the sad ones long.
- The camera almost never stands still, but does ONE simple move per shot: slow push to a face, sideways track along a row of people with someone passing close to the lens, crane down behind the crowd, pull back from two people to the whole place, rising with something that climbs.
- Order that repeats: huge wide shot -> middle shot of the people -> object or face very close -> wide again. The size changes clearly at almost every cut.
- First second: seen from above, the big event is already exploding in several colours and the voice starts at about 0.1 s; at 1.2 s a cut to a bright, calm wide shot. The jump from dark to bright is a hook by itself.
- Before the big result there is a chain: hand to the object -> light bursts -> the big thing -> its eye fills the frame -> the face of the judge -> the face of the hero. Give each its own shot of 0.4-1.3 s.
- Come back to an earlier wide angle instead of building a new one: it saves work and helps people find their way.
ANIMATION
- FACES do the acting: 2-3 expressions inside a shot of 1.3 s (smile, open laugh, smirk). Brows, pupil size and mouth change together and the head tilts at the same moment. Fear: the pupils get small, then the teeth show.
- HOLD, THEN POP: a figure stays nearly still for about 0.7 s, then both hands jump up in about 0.1 s exactly on the key word. One clear gesture per line; no constant waving.
- The body leans into a step before it moves; hair, ribbons and sleeves follow later.
- CUT ON THE MOVE: somebody starts to step out, and the next shot shows them already arriving. This hides hard animation such as long walks or sitting down.
- Magic is made of simple parts: thin light threads that run to the body, a small glowing spiral, a ring on the ground, a dome, then cracks in the floor. Light from the effect falls on face and clothes.
- Only the front people act; the far crowd hardly moves. Spend the work on the leading faces.
VOICE AND SOUND
- Speech is about 200 words a minute in the opening (counted from the captions of the first 10 s) with hardly a gap; ours is 160-199. Use about 195-205 only for hook, rule and jokes, and slow down for feelings.
- The narrator's pitch moves a lot, over almost an octave (about 120-235 Hz, middle about 165 Hz; music in the mix makes this rough). For us: vary with the presets of rule 5 and with the words we stress, not with new voices or shouting.
- The narrator ("I") tells the facts in short sentences, characters break in with one short line each, often a question and its answer. Narrator and dialogue change places the whole time.
- The level of the voice hardly changes between loud and quiet scenes. In the quiet scenes the music underneath drops by several dB, not the voice.
- At the biggest moment (light, giant, eye) nobody speaks for about 1.5 s; then comes the short result.
- Captions there are one white word at a time and move up or down from shot to shot so that they stay off the eyes. We keep our own caption style; take over only the placing (S.cap for every shot).
CHECK before rendering: one hero set seen from at least 4 angles? people in front of something huge? own light for every place? one camera move in every shot? size change at every cut? 2 expressions in every close-up? a silent moment before the result?

## Creatures and graphics (owner, 1 Jan 2027, with instagram.com/reel/DhnusJNNe48 as the example: "inspiration for graphics and creatures so beautiful")
The reel (2:56, about 52 shots) was described shot by shot by vidIQ on 1 Jan 2027; nobody here saw its moving picture. Learn the craft only. NEVER copy its story (everybody gets a beast at fifteen, the boy without one turns out to be a god), its ranks, its names or its beasts: sky whale, frost bird, fire tiger, red dragon, temple elephant, thunder bear, shadow panther, golden lion, thunder stag, eyes in the sky. Our own 001 already used a boy whose beast never hatches.
What makes its creatures beautiful, and how we do it:
- COOL, GIANT, MAJESTIC, HIGHLY DETAILED, EVERY JOINT MOVES (owner, 1 Jan 2027: "No need for small blocks it just has to be cool giant majestic", "highly detailed every joint animated and good texture effects and animations"). No fur made of little blocks and no plush animals. Smooth strong shapes, clean silhouette, real scale or skin textures with depth, horns, fins, a mane of light, slow heavy movement. It fills the sky.
- ONE THING GLOWS: wing glass, paws, belly, antler tips or eyes, and its light falls on the snow, the houses and the faces. The rest of the body stays matt.
- ONE OWN IDEA PER CREATURE: an animal mixed with a place or an object (a moth with church-window wings). Two main colours and one glow colour.
- SIZE: show a tiny person and a house in the same picture, from low down; for the first sight start wide, then a very close face.
- A FACE THAT FEELS: calm glowing eyes under a strong brow, one slow blink, a deep breath. The body moves first, ears, antennae, tail and fur follow later.
- EVERY PLACE HAS ITS OWN LIGHT and the sky changes when the story turns (clear day, warm room, storm violet, star water).
- HEAVY STEPS: one white frame, a short camera shake, dust cubes and a deep sound on every step of a giant.
- `engine/giant.js`: `Serpent`, the sky serpent, is the quality to match (spine, jaw, tongue, lids, pupils, brows, fins, whiskers, legs and toes all move). Build a NEW giant per story with the same tools (`Skin`, `loft`, `cone`, `fan`, `scaleMaps`). `engine/creatures.js` (moth) was the first try and is NOT the wanted style.
- Use a creature when the story wants one, about every second or third story. It must matter in the story, not only decorate it.
- Give beautiful things time: 2 to 3 seconds without words when the creature is first seen.

### Realistic look (owner, 1 Jan 2027, with reel DhlcltOhPVz: "smooth animations and movement and effects are so realistic ... dont guess follow the best pattern")
`episodes/planned/fjord` has all of it working, with the sources (README there). Never invent a formula: read the source page or the source code of a known library first.
- What makes that reel look real, in this order: light of every effect falls on ground and faces; wet and reflecting ground; clear contact shadows; breaking things fall with weight; haze by distance; glow; motion blur on fast things only; smooth ribbons behind moving things; depth of field in close-ups; camera shake on impact; relief on stone.
- Use what the story needs, not every effect at once. Triplanar rock, sky scattering, fog and grading cost little. Reflection, parallax and motion blur cost much.
- TIME: this look needs about 3.5 s per picture at 720x1280 on 2 cores, so a 2 minute story is only possible at 1080x1920 (`JW=1080`) and in the morning run. At 1440 use the lighter maps (snow village, seaside town).
- Detail by distance is a must: full terrain and rich trees only near the camera, light ones far away, sky baked once.

### Hooks nobody can scroll past (owner, 1 Jan 2027, reels DhohPzDpe7z and DhnwfOFvM2E: "look so cinematic ... unique and irresistible story that gets u hooked")
- Start in the middle: the impossible thing is already in the picture and somebody is already talking about it as if it was normal.
- Two people who joke with each other carry the story better than one teller. At least every third line is spoken by a character.
- A promise in the first 30 seconds that is kept at the end. Every answer brings the next problem.
- The last line turns an early joke or sentence round.
- Method only. Never their story (a lost alien child and a government base). DhnwfOFvM2E still has to be studied (`vidiq_watch_shortform_content`, 10 credits).

### Highly detailed characters (owner, 1 Jan 2027 evening: "make characters and monsters like this highly detailed to lowest parts and every single part animated")
From now on the main character and the monster or villain of every story are built with `engine/detail.js` (README and finished example, the Collector: `episodes/planned/collector/`, or the episode's folder later). Engraved metal, embroidered cloth, stitched leather, fingers with joints, hair strands, belts, chains. Everything that hangs follows the body late. Our own designs only, never the figure from the owner's picture or another artist's. Plan the render time: measure 5 pictures first.

### Two power reels (owner, 1 Jan 2027 evening: "look at this interesting video"; files sent by him, watched as stills of every shot, text by machine, cuts by code)
A = the old swordsman who wakes up as a beggar boy (162 s, 105 shots, 1.5 s each). B = the water mage raised by a headless lake knight (110 s, 97 shots, 1.1 s each). METHOD ONLY. Never use: rebirth in a child's body a hundred years later, the broom fighter, a fallen sword school, falling blossoms, the demon that opens his eyes, weak water magic, a headless knight as teacher, the coat that scares the demon, steam that freezes, a teacher who drowned the world.
WHY THEY HOLD PEOPLE
- The hero does not know or does not say how strong he is. The viewer knows it before everybody else and WAITS for the moment when the others find out. That waiting carries the whole middle. Everyone laughs at the small thing (a broom, water), and exactly that small thing wins.
- He stays calm. No bragging, one tiny sentence ("Was it bad?" / "The youngest student."). The others show the shock with their faces.
- Kindness before power: half a bowl of rice, a coat on the shoulders. That object comes back in the last third and means something bigger.
- The power moment is ONE move, with a wind-up: one second of stillness, one word, a flash or a black picture, then silence and the result. The talking stops there.
- The enemy explains why the hero must lose, and the hero uses exactly this reason to win.
- The last sentence opens a bigger secret about somebody we trusted or thought beaten. OUR rule stays: the story itself must be complete first.
HOW THEY LOOK
- One colour world per chapter: red war, grey mud, gold past, white snow; or blue night, green morning, orange fire, then everything turns ice blue. The colour changes together with the power.
- Every spell has its parts: a turning circle with signs on the ground, a second one behind the hero, lines that run to the hand, a white star flash, frozen or broken pieces that fly, light on face and floor.
- Strong body language: hero from behind, small, in front of something huge; then his eyes fill the picture.
- Time passes in one second: the same place in sun, rain, snow; or lines cut into a tree.
- Small comedy between big scenes (a squirrel listens, a face turns grey) keeps it light.
- Captions: A one or two words high above the face, B small and low in the middle. Both stay off the eyes.
FOR US: the last stories (006, 007, 008) had no power at all. About every second story should be this kind again (the owner likes humiliation, power and payback), with its own rule, power and twist. Our limits stay: no weapons used on people, no killing, no gore; power works on monsters, storms, walls and things.

## Aura videos (owner, 2 January 2027: "Also sometimes make auraful video like he starts with no power or has secret powers and gets looked down by others than solves or any other plot")
SOMETIMES, not every time: about every second or third story is AURA. Write the kind in LOG.md and take turns with EMOTIONAL, FUNNY and BOTH.
- The heart: the hero starts with no power, or hides a power, and everybody looks down on him. Then comes a problem that nobody else can solve, and he solves it. Other plots with aura are welcome too.
- Shapes to choose from, a different one each time: (a) he really has no power and wins with his head, his patience or his work; (b) he hides his power for a good reason, and showing it costs him something; (c) his power looks useless until exactly this problem comes; (d) he does not know it himself, only the viewer sees the signs.
- Show HOW they look down on him in one concrete scene (his place, his job, a word they call him). Plant two small signs early that there is more in him. The viewer should know it before the others.
- The aura moment: everyone else has tried and failed, he walks in slowly, one short calm sentence, one second of silence, ONE move, then the biggest music. Low camera, cloth in the wind, light from the move on ground and faces. He does not brag afterwards; the faces of the others tell it.
- He solves the problem and protects people, also those who laughed. Payback is clever or funny, never cruel. No weapons used on people.
- This theme may come back, the STORY may not: new world, new power or rule, new humiliation, new problem, new ending each time. Check the table "Used stories and endings" (001, 002, 003 and 009 are of this family). The note there that "the useless thing was secretly the strongest" is used up means: not the same twist again. It does not forbid this theme.
- Music: Aphelion or Song Of The Forge, the full part exactly on the move.

## Commas (owner, 1 Jan 2027: "just sometimes use commas, only when necessary, rarely")
Write voice lines, titles and descriptions in short sentences with hardly any commas. Split a sentence in two instead. Keep a comma only where the meaning or a needed breath would be lost.

## Style reference from the owner (28 Dec 2026)
Reel instagram.com/reel/DhdoBuHEUCm. Learn from its craft, never copy its story, characters or designs:
- Each world has a strong two-colour look, for example a deep purple night with orange firelight, and embers or snow in the air.
- Huge scale: a tiny hero in front of towering walls, giants or machines, seen from low and from far away. Big villains get an extreme close-up with glowing eyes.
- Real feeling under the action: a parent, a sacrifice, a secret kept for years. The quiet scene comes first, so the power moment hits harder.
- Captions of 1-3 words with one word coloured. Each speaker has their own colour: narrator yellow, each other voice one fixed colour (for example ice blue, red, violet).
- Music stays low for about the first third, builds, then lands hard on the reveal.

## Story writing: always use hooked-story-writer (owner, 31 Dec 2026: "Use this from now onwards always")
Every story is written with the skill `hooked-story-writer` (load it with the Skill tool, full name `anthropic-skills:hooked-story-writer`) BEFORE any voice line or shot. If the skill is not in the run, follow this short version:
1. ENGINE first, all seven: who (one trait shown by an action), want, wound, wall (with its own reason), stakes with a deadline, turn, cost. Say the story in one sentence; if that is dull, choose another.
2. THREE HOOKS of different types (impossible fact, unfair moment, countdown, wrong object, confession, rule and break), keep one. Clear within 3 s, works without sound, raises one question that the story answers.
3. Beats are linked by BUT or THEREFORE, never "and then". Something changes every 2-4 s. The hero acts and chooses; he does not only watch.
4. TWIST: two clues early that look like ordinary details; it changes what an earlier scene meant; it comes from a choice, not luck.
5. LINES: concrete details, people do not say exactly what they feel, silence before the biggest line, no moral spoken aloud. Cut "little did he know", "everything changed" and lines that repeat the picture.
6. END on a picture or line that means more on a second watch.
7. SCORE 1-5: hook, care, rising trouble, surprise, payoff, freshness. Rewrite anything under 4. Write engine, unused hooks and scores into the episode's README.
Where the skill and this guide differ (opening, length, voices, music, titles, hashtags, content limits, never the same story twice), the owner's rules in this guide win.
PLANNED STORIES: if `episodes/planned/` holds a script, make the oldest one next instead of a new idea. Move its file into the episode's folder when the row is SCHEDULED.

## Learn and improve in every run (owner, 30 Dec 2026: "always keep improving, check always")
Before choosing a story, read "Performance" in episodes/LOG.md and do this in a few minutes:
1. NUMBERS: if a YouTube statistics connector (vidIQ, for example) is in the run, read views, likes and comments of every video and add them to the table with the date. YouTube refuses automatic reading of its pages: never work around that. No connector: use the numbers the owner sent last, and ask for a new Studio screenshot in the closing message at most once a week. Never invent or guess a number.
2. PROMOTED VIDEOS: the owner pays to promote some. Mark them "promoted" and never compare them with the others. In Studio, bought views have the traffic source "YouTube advertising". Promoted so far: 002 Part 1 and 004 Part 1 (see LOG.md). Ask before trusting an unusually high new one.
3. COMPARE FAIRLY: same age (views after 24 h or 48 h), full stories with full stories, the old parts only with old parts. Under about 100 views nothing is proven about the video itself: YouTube has hardly shown it. Best numbers when the owner shares them: "stayed to watch" (viewed vs swiped away) for the first second, average percentage viewed for the story.
   Low "stayed" = weak opening. Good "stayed" but low percentage = the middle is slow or confusing. Both good but few views = only little reach so far, so change nothing big.
4. OTHER CREATORS: one search for what works now in "In this town / In this world" stories. Learn the method, never the story, title or characters.
5. CHANGE ONE THING per story, write it in the table as "tested", and look at the result later. Keep what works, drop what does not.

What we know now (30 Dec 2026, from vidIQ: our own views and 80 breakout Shorts of this format):
- None of the 80 breakout Shorts we listed was titled "(Part 1)" or "(Part 2)". Winners tell one complete story in one Short, about 40 s to 2 min 45 s. The owner decided for one complete story on 30 Dec 2026. Our own numbers don't prove yet that it is better (two of our first parts were promoted, see LOG.md): compare the first full Shorts with the old unpromoted videos.
- Tiny channels can win: 169 subscribers -> 78,000 views (a name disappears if nobody says it), 357 -> 26,000 in 22 hours (only ten words a day), 1,300 -> 92,000 (everyone has a guardian except me).
- How those are written: the rule is the FIRST sentence. "I" tells the story, a normal kid with a normal family (brother, grandpa, school, lunchbox, dog). A small joke about the rule every one or two sentences for the first third. Then one problem, one kind or brave act, one warm last line. Everyday words, very short sentences, hardly any made-up names, no villain needed.
- Titles: the rule itself, short, from everyday life. Examples of the pattern: "In This Town, Your Name Disappears", "you can only say TEN words a day". Never copy their rules or stories.
- Speed is NOT our problem: winners speak about 140-210 words a minute, we speak 160-190. Clear and simple matters more. (An earlier note here said to slow down to 160-175; that was a guess and is withdrawn.)
- Before choosing a rule, search vidIQ outliers for it, so that we do not repeat a story another channel already tells.
- vidIQ is linked to the owner's horror channel only (its free plan takes one channel, 30 Dec 2026). For JihanXD it gives public views, likes and comments, not traffic sources or retention. Never use the horror channel's numbers or change anything there.
- vidIQ gives 150 free credits a month and most calls cost 5. Per run use at most one call for our own Shorts (vidiq_channel_videos) and, once a week, two or three calls to study others. If vidIQ is not in the run, use the last numbers in LOG.md. Never use its paid generators, and never post, edit titles or thumbnails or reply to comments with it.

Study of 30 Shorts of this format, 31 Dec 2026 (all did well for their channel; one full transcript, the rest from title, description, numbers and cover):
- LENGTH: the 14 with over 100,000 views were either 56-71 s (5) or 118-180 s (9). Both work; do not stretch a small idea.
- TITLES: those 14 had a median of 37 characters, ours have 56-72. Only 6 of them said "in this town" in the title. Aim for under 45: the rule or the odd event, everyday words ("Our House Sneaks Out Every Night").
- HASHTAGS: median 4-5. Most used: #roblox, #inthistown, #shorts, #robloxstory. Our 4 are fine; hashtags do not separate the big ones from the small ones.
- COMMENTS: we get almost none. "I unplugged the sun" got 3,099 on 356,000 views because the question had a reward (comment your colour, your name may be in the next episode) and it was part of the plot. Ask ONE question that anyone can answer in one word. Promise names in a video only if the owner agrees.
- HOW THAT ONE IS WRITTEN (169 s, about 215 words a minute): rule in the first sentence, 5 small jokes about living with it in 15 s, the disaster is announced at 0:22, one person to love at 0:31, a sentence that comes back at the end, disaster at 1:22, the hero's weakness helps him, a quiet twist at 2:28, a last joke. Every object shown early is used later.
- COVERS: 17 of 18 looked like a plain frame of the video: one big face in the middle, daylight, a simple place. Bright and simple beats dark and full.
- Before choosing a rule, also search the FEELING and the ending, not only the rule.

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

- From story 006: `episodes/006-sun-bicycle` is a good start for a bright day world with moving light (README there). Two songs in one video work well: `pumpkin` for the jokes and `snowfall` for the feelings; then BOTH credit lines go into the description. Look at a contact sheet at 432 px first; put crowds behind the leading characters (z below -2). Small black dots in the sky came from `post.js` and are fixed in the engine.
- From story 007: `episodes/007-lost-mitten` is the start for the detailed snow village (README there). Lessons: look at rows of frames from finished segments DURING the render (`ffmpeg select, tile`), two stills per shot miss things that go through each other; never blend two moods across k = 0.5 inside one shot (the background light jumps there); to redo a part, move its `seg/` files to `old/` and start all.sh again at the end. 1:46 took 3 hours 50 minutes with 3 workers at 1440.
- From story 008: `episodes/008-growing-house` has an autumn town whose houses grow, a kitchen, and `prev.py` (whole film as small pictures in 3 minutes). Useful close-up helper `K.cu`. Two things cost a second render: surfaces at exactly the same height flicker (keep .1 apart), and big clouds seen from close below look cracked.
- From story 010: `episodes/010-sea-bus` is the start for sea, fog and a giant that carries people (README there). Method that saved hours: voice first, then ALL shots at once, `prev.py .6` (whole film as small pictures in 2 minutes), fix, one still per shot at 432 px, `prev.py .3`, then render. Hide rows, arches and horns that stand between camera and face. Chatterbox swallows one-word shouts: use two words or more. Measure the render time with 2 workers before choosing the size: 1:48 at 1440 took 3 hours.
- From story 011: `episodes/011-stair-sister` is the start for a green valley, a mountain with stairs, an avalanche, a stone wall and people in several ages (README there). Method: start the voice, write the world and ALL shots at once against a dummy timing.json, `one.py` for framing, `prev.py .6`, then render at 1440 (2:08 took 3 h 40 min with the repairs). While it renders look at the finished segments with `strip.sh`, change `shots.js` at once (later segments already use it), move the bad segments to `old/` and run all.sh again at the end. Never let bright and dark full pictures change more than three times a second. Counters and captions must not cover eyes.
- vidIQ: `vidiq_daily_credits_claim` is free, once per UTC day, and adds 20 credits.

## Publishing
- A row with Status REVIEW or CANCELLED belongs to the owner's decision: never change it or schedule it.
- Two Shorts a day at 18:00 and 19:30 IST: take the first of these times that is at least 45 minutes away and has no WAITING or SCHEDULED row. Never two at the same time, never more than two on one date.
- FILE SIZE: GitHub refuses files over 100 MB, and a full story is longer. Use `bash fin_long.sh dir name` (engine). It encodes in two passes (libx264, preset slow) with the video bitrate worked out from the length so that the whole file is 85-95 MB (about 4.5 Mbit/s for 2:40). Look at dark and fast scenes in the result. Rendering takes about 38 minutes per minute of film, so plan 2 to 2.5 hours for a story of 2:00-2:30 on 2 cores.
- THUMBNAILS: the sheet's script sets them by itself, but only after YouTube has finished processing the Short (YouTube drops a thumbnail that arrives earlier and shows a random frame). YouTube also limits how many can be set in a short time; then column H says "thumbnail waits" and the script tries again every hour. So upload early. Column F must hold the working JPG link.
- LINKS: raw.githubusercontent.com keeps an old copy for some minutes when a file is replaced. Push only finished files, download the link once and compare it (`cmp`) with the local file; if a file was replaced, use the link with the commit number instead of the branch name.
- UPLOAD LIMIT: on 29 Dec 2026 YouTube refused the 11th upload in about 24 hours (uploadLimitExceeded). So no extra or test uploads. Column H then says "upload waits", the row stays WAITING and the script tries again after 2 hours. If the publish time would come too close, move both parts to the next free pair.
- Put the two videos and two thumbnails on a new branch `videos-YYYY-MM-DD-NNN` (NNN = story number) of this repo (files under 100 MB, no spaces in names). Links: https://raw.githubusercontent.com/Nawajis78/jihanxd-videos/videos-YYYY-MM-DD-NNN/NAME. Check that a range request answers 206.
- Uploader sheet: "JihanXD Uploader", spreadsheetId 1vyoh4mk90PcGmI22EhpcPqfqj5X4iBK9K24y0StIXoc, tab Sheet1. Columns A-K: Status, Title, Description, Publish at, Video link, Thumbnail link, Video ID, Message, Session, Tries, Tags.
- Add rows below the last one. Publish at is text like 2026-12-30T17:30:00+05:30, at least 45 minutes ahead. Write column A = WAITING last. Leave G-J empty. TEST in Publish at makes a private test.
- Never change old rows, and never set a row with a Video ID back to WAITING. Never touch the CuHan or FactChecks sheets.
- Save the episode's `voice.py`, `shots.js`, `audio.py` and engine changes on `main`, and add a line to `episodes/LOG.md`.

## The first four seconds, and full watches (owner, 1 January 2027: overrides older hook advice)
The owner said: the mitten story only got interesting in the middle. The first 3 to 4 seconds decide. YouTube sends a Short on only when the first thousand people watch it to the end. And: some videos should have aura, some should be emotional, some should have both.
- Frame 0 is the strongest picture of the WHOLE story (monster, disaster, impossible thing), already moving, with a sound hit in the first half second. Never open on an explanation or a quiet street.
- The first sentence is under 9 words, names the danger and leaves ONE question open that is answered only in the last third. 009: "Everybody I know owes this monster. Except me."
- Second 3: hard cut in picture AND music (big to funny). Then the rule is shown with its result within 3 seconds, and three quick examples of which the last is a joke.
- Something new at least every 4 seconds: a power, a joke, a turn, a place. If a strip of `prev.py .9` shows four frames in a row that look the same, cut or change the shot.
- The last shot gives a reason to smile (a face, not a back) and repeats an earlier line with a new meaning, so the loop feels good.
- Kinds of video, take turns and write the kind in LOG.md: AURA (the quiet hero does one unbelievable calm thing in front of something huge; low camera, cloth in the wind, a second of silence before the word, then the biggest music of the video), EMOTIONAL, BOTH (like 009: "Double." is the aura moment, the scarf the emotional one).

## Study: Wick, "In This Kingdom, The Harder You Punch, The Longer It Takes" (5.7 million views, 25 Dec 2026)
Method only, never its story or characters. 175 s, 679 words, 233 words a minute, 136 shots (1.29 s on average).
- Hook: the rule is the very first sentence AND is acted out with its result inside 3 seconds. No greeting, no name, no place.
- Then three escalating examples with jokes, and by 0:15 a danger with a date. So at 15 seconds the viewer knows the rule, has laughed and waits for a day.
- The hero is laughed at, has one loyal funny friend and a running joke. An early action looks like a failure and turns out to be the solution at the midpoint (the viewer can count along).
- Ending: the running joke pays off in the last second.
- Picture: bright saturated day, a detailed town with floating rocks and mountains, wide lens, the camera swings inside every shot, sky colour follows the story. Captions are small and sit in the middle with coloured key words.
- Title is the rule itself plus one emoji. The cover seen in the screenshot is a plain bright picture from the video without large text (no separate cover file was available, so this is a guess from the screenshot).

## Study: the knight with the kind eyes (sent by the owner 1 January 2027 as the model for EMOTIONAL videos)
Method only, never its story, characters or looks. 148 s, little talking (about 45 short lines, many under six words), two worlds cut against each other.
- **Hook = contradiction between then and now.** Line 1 is soft ("She used to say I had kind eyes"), the picture is a warm bright village. For one blink the later picture flashes in as a broken image (0.8 s). At 5 s the colour dies, at 7 s the same person stands there as something frightening and says the second half. The viewer must know what happened in between. Use this: one warm sentence, one flash of the terrible later, then the second half that turns it round.
- **The order:** now (7 to 16 s), back to the first meeting as children, little moments of joy of 2 to 4 seconds each with one joke, a sentence that returns three times ("See you tomorrow"), the missed second, the loss, the decision, now again. The last scene is the opening scene, now understood. So the video loops.
- **Small things carry the feeling:** one repeated sentence, one object (the red scarf) that is there in every age, one thing he did not say in time.
- **Two colour worlds:** memories are warm, full of flowers and light. Now is nearly black and white with ONE colour (red). The change of colour is the cut. Hard whip pans and short flashes between them.
- **Spoken by the characters,** only a few sentences by the narrator. Silence and rain between the lines.
- Captions: whole short phrases that light up word by word.
- For our channel: the love is family, a best friend, a pet or a robot, never romance. No weapons, no blood, no killing. The story is finished in one video; "Part 2" only if the owner asks.

## Study: the giant that holds the planet (sent by the owner 1 January 2027, "great views")
Method only, never its giant, its world or its turns. 125 s, about 340 words (163 a minute), 93 cuts (1.35 s on average).
- **Scale is the hook.** Frame 0 is one impossible picture nobody has to think about: the biggest thing imaginable with our small world in it, centred, glowing, moving. The first sentence only names what you see. At 3.8 s the danger: "This morning, for the first time ever, it lifted one finger." So: impossible normal state (0 to 4 s), then TODAY something changed (4 to 7 s).
- **A counter runs through the story.** Fingers left: nine, seven, three, one. Everybody can count, so nobody leaves before zero. Build a countdown into every story where it fits.
- **Everyone believes the wrong reason** ("It's going to drop us"). Every clue (it looks over its shoulder, something swims past at night) fits the wrong reason first and the true one later. At 45 % the turn: it was never dropping us, it was hiding us.
- **The people's own fix becomes the problem** (the chain), and only the child who was laughed at for a small kind habit (waving) can solve it, by trusting.
- **The small habit comes back in the last ten seconds** (it waves back), and the last sentence explains everything in everyday words.
- Short sentences, mostly 4 to 8 words, one picture each. Jokes only in the first 35 s. One glowing detailed giant, simple town: all the detail goes where the eye looks.
- It shares its bones with our 009 (a feared giant, a laughed-at child, one kind act): this type works, but do not use it twice in a row.
