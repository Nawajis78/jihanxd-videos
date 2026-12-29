import {clamp} from './kit.js';
/* Face and body for every emotion in emote.py. In a shot: feel(c,emAt(t),t)  (emAt = emotion of the word spoken now).
   Set root position first and special arm poses after it. It changes in the middle of a line when the emotion changes. */
const F={
 '':[{eye:'open',mouth:'flat'}],
 happy:[{eye:'happy',mouth:'smile',blush:1,brow:-.2},{bob:.05}],excited:[{eye:'wide',mouth:'laugh',brow:-.2,browY:7,blush:1},{bob:.16,arms:'up'}],
 love:[{eye:'half',mouth:'smile',brow:-.35,browY:2,blush:1,water:.5},{tilt:.12}],proud:[{eye:'closed',mouth:'smile',brow:.1},{back:-.12,arms:'hips'}],
 smug:[{eye:'half',mouth:'smirk',brow:.45,look:.4},{tilt:.12,back:-.08,arms:'cross'}],cold:[{eye:'half',mouth:'flat',brow:.6},{back:.05}],
 angry:[{eye:'open',mouth:'shout',brow:.6,stress:.6},{lean:.14,arms:'fists',shake:.01}],furious:[{eye:'tiny',mouth:'shout',brow:.85,stress:1,sweat:.4},{lean:.24,arms:'point',shake:.03}],
 shout:[{eye:'open',mouth:'shout',brow:.5,stress:.7},{lean:.16,arms:'fists',shake:.015}],shock:[{eye:'tiny',mouth:'shout',brow:-.55,browY:9,sweat:.6,stress:.5},{back:-.16,arms:'wide',shake:.012}],
 scared:[{eye:'wide',mouth:'quiver',brow:-.75,browY:5,sweat:.7,water:.4},{back:-.1,arms:'chest',shake:.012}],panic:[{eye:'tiny',mouth:'shout',brow:-.85,browY:8,sweat:1,stress:.9,water:.7},{lean:.1,arms:'up',shake:.03}],
 sad:[{eye:'half',mouth:'frown',brow:-.65,water:.9,lookY:.6,bags:.6},{lean:.1,nod:.2}],cry:[{eye:'open',mouth:'sob',brow:-.8,browY:4,water:1,stream:1.1,blush:1,bags:.7},{lean:.1,arms:'chest',shake:.018}],
 despair:[{eye:'tight',mouth:'shout',brow:-.9,browY:4,water:1,stream:1.3,stress:.9},{lean:.2,arms:'wide',shake:.035}],whisper:[{eye:'half',mouth:'flat',brow:-.3,look:.4},{lean:.14,tilt:.08}],
 awe:[{eye:'wide',mouth:'o',brow:-.3,browY:8,lookY:-.8,water:.6},{nod:-.2}],confused:[{eye:'open',mouth:'flat',brow:-.3,browY:5,look:.4},{tilt:.22}],
 relieved:[{eye:'closed',mouth:'smile',brow:-.55,water:.8,stream:.7,blush:1},{nod:.12}],determined:[{eye:'open',mouth:'flat',brow:.5,stress:.2},{lean:.06,arms:'fists'}],epic:[{eye:'open',mouth:'flat',brow:.4},{back:-.06}]};
F.soft=F.love;export const EMOTIONS=Object.keys(F);
export const makeEmAt=TL=>{const w=TL.lines.flatMap(l=>l.words);return t=>{let e='';for(const x of w){if(x.t>t+.06)break;e=x.em||''}return e}};
export function feel(c,em,t){const[f,b={}]=F[em]||F[''];c.face(f);const z=b.shake||0;c.torso.rotation.x+=(b.lean||0)+(b.back||0);c.head.rotation.z+=b.tilt||0;c.head.rotation.x+=b.nod||0;c.torso.rotation.z+=z*Math.sin(t*41);c.head.rotation.y+=z*1.4*Math.sin(t*53);if(b.bob)c.hip.position.y+=b.bob*Math.abs(Math.sin(t*9));
 const A=(l,r)=>{c.arm[0].rotation.set(...l);c.arm[1].rotation.set(...r)},s=z*3*Math.sin(t*47);
 if(b.arms==='up')A([0,0,-2.6-s],[0,0,2.6+s]);if(b.arms==='wide')A([-.7,0,-.95-s],[-.7,0,.95+s]);if(b.arms==='chest')A([-1.4,0,.6+s],[-1.45,0,-.6+s]);if(b.arms==='cross')A([-1.15,0,.55],[-1.32,0,-.55]);if(b.arms==='hips')A([.1,0,-.75],[.1,0,.75]);if(b.arms==='fists')A([-.35+s,0,-.3],[-.35-s,0,.3]);if(b.arms==='point')A([.35,0,-.45],[-1.5+s,0,-.1]);return c}
