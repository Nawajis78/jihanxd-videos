# The Sun Bicycle (one full story, 1:51)
- `world_s.js`, `common_s.js`: seaside town, two hills with bicycles (`W.sunB`, `W.moonB`), the rail in the sky, sun and moon (`W.sunAt`, `W.moonAt`: `u` on the rail 0..1 or a free point `p`; the light follows them), basket on the wire, notes, stall, duck, cast. Copy them as `world.js` and `common.js` next to the engine files and `../004-memory-shop/base.js`; all other scripts (all.sh, asr.py, stills, view.sh, mkaudio.sh, head.py, tail.py, voice.py, shoot.py) come from `../005-sky-fee`.
- `ecl(t,q)` in `shots.js` is the eclipse: q 0 = the moon still below, 1 = it covers the sun. `W.halo` has the ring of light.
- `K.ride(c,H,phase)` puts anybody on a bicycle; `loc3(H,x,y,z)` gives points in the bicycle's own space.
- `S.after` in a shot runs BEFORE the picture is drawn: reset things in `W.clear`, not there.
- Sound: `mkaudio.sh ep6 music_s.py /full/path/score.py`; two songs, `pk(...)` = Pumpkin Polka for the funny scenes, `sn(...)` = Snowfall for the feelings. The music files are never committed.
- Render: `JW=1440 bash all.sh ep6 PORT 3`, then `engine/fin_long.sh`.
