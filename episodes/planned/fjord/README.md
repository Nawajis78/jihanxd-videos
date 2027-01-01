# Fjord at dawn, with the sky serpent (1 January 2027)
Test clip of 9.6 s in the realistic style the owner asked for. All sources were read before coding:
- Rain erosion of the mountains and marching cubes arches: `node bake.mjs` (once per folder, writes land.bin, rocks.bin, rocks.json). Method: cs418.cs.illinois.edu/website/text/erosion.html; tables from three.js.
- Fog with sun colour and height: iquilezles.org/articles/fog. Sky: single scattering (Rayleigh + Mie), baked once with the clouds.
- Triplanar rock and snow with Whiteout normals: bgolus.medium.com. Parallax occlusion on the scales, 8-20 layers, with a small self shadow: learnopengl.com/Advanced-Lighting/Parallax-Mapping.
- Spring bones for the whiskers: same order as @pixiv/three-vrm-springbone. `G.play(t,opt,id)`, `opt` is a function of time; it always starts 1.2 s earlier, so segments can be rendered in any order.
- Gerstner waves, planar reflection (`W.pre`), foam and spray where the body meets the water (`G.water`), mist that is eaten away by noise. Poisson disk forest. L-system birches.
- Motion blur: `mb` in a shot = number of moments that are averaged inside the open shutter. Only for really fast shots (4-5). Everywhere else 1. Each moment costs a full picture.
- Colour grading per shot: `S.grade={lift,gamma,gain,sat,expo}`.
Needs its own index.html, post.js and base.js (in this folder), plus char.js, kit.js, maps.js, giant.js and the rest of the engine.
TIME, measured on 2 cores: about 3.5 s per picture at 720x1280. Plan stories in this style at 1080x1920, not 1440, and start early.
