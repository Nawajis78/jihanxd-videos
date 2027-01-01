# The human voice (owner, 1 January 2027: "Perfect voice always use the new one from now onwards")
Chatterbox is an open-source voice model that acts: it rises, falls, hesitates and laughs. It copies the sound of a short sample. Our samples in `refs/` were made with our own old voices, so the characters keep their pitch and nobody real is copied. NEVER use a recording of a real person, a film, a game or another creator as a sample.
1. `bash setup_voice.sh` (once per machine), copy this folder to a work folder.
2. Write `act.py` (see `act_example.py`): one row per line = id, sample, text, exaggeration, cfg, gap after in seconds, loudness.
   - Samples: `toby` hero lively, `tobys` hero soft and sad, `gp`/`gps` old man, `lulu` little girl, `mayor` loud man, `dent`, `plum` older woman, `man`. New characters: add a row to `refs.py` (8-12 s, four short sentences with different feelings).
   - Exaggeration / cfg: calm .55-.65 / .45, joke .65-.75 / .4, sad .75-.95 / .4-.5, angry or happy .9-1.05 / .35, shout 1.1-1.2 / .3.
   - Human sounds (from the skill characteristic-voice of noizai/skills, the owner's wish): a few small ones at natural pauses, "Oh...", "Ah...", "Heh.", "Ha!", "Um...". At most one in a line and about one line in six. "..." = a hesitation, CAPITALS = stress.
3. `/home/claude/cb/bin/python gen.py 7` makes one take of every line (57 lines: 12 minutes). `python3 pick.py` listens to each take (1.00 = every word understood) and shows its pitch. Make new takes of weak lines only: `gen.py 21 id id`, and put the best seed in `pick.json` ({"id":21}).
4. `EP=/home/claude/epN python3 mk.py` writes `audio/voice.wav` and `timing.json` with the real time of every word. Do this BEFORE the shots: the length differs from the old voice (about 200 words a minute).
5. Never run it at the same time as a render: both get very slow.
