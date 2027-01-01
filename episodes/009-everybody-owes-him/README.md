# 009 Everybody owes this monster. Except me. (extra, 1 January 2027)
Kind: BOTH (aura: the boy says "Double." / emotional: grandma's scarf).
- `world.js` the town of 008 in summer colours, `world_x.js` gate, water shop, wings, chains, souls, cast. `collector.js` the monster (built with `detail.js`). `shots.js` 62 shots, `common.js` captions and camera helpers.
- Voice: `voice/` (act.py = script with expression, gap and level; mk.py mixes it, monster lines pitched down with a low octave and a little echo). Keep the monster's pitch shift at -2.2 or less, otherwise nobody understands it.
- Sound: `mkaudio.sh ep10 music_c.py ../ep10/score.py` with Origami, Moonlight and Aphelion (`engine/music.sh`).
- Everything else comes from `engine/`. Rendered at 1080 in about 2.5 hours (3 workers), enlarged to 1440 when encoding.
