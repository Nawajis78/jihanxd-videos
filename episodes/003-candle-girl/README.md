# Candle Girl
- `base.js`: shared world base (sky, lights, moods, particles, crowd, light streams, camera and shot helpers). Reuse it for new stories; a story only adds its own world file.
- `world_c.js`, `common_c.js`: this story's sets, props, cast and helpers. Copy them as `world.js` and `common.js` next to the engine files in one work folder per part.
- `part1`, `part2`: shots, voice lines, timing and sound score. `mkaudio.sh` joins `head.py` + `music_c.py` + score + `tail.py`.
- `still.sh`: contact sheet of every shot (about 45 s). `all.sh`: full render at 1440 wide with 4 workers (about 20 min per part on 4 cores), resumes if stopped. `fin.sh`: joins, adds sound, encodes.
- `asr.py`: hears the finished mix back with speech recognition, to check that every line can be understood.
- Music: Elektronomia - Sky High [NCS Release], ncs.io/skyhigh. The track file is never committed.
