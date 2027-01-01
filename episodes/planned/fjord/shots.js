import {THREE,lerp,clamp,ss,eo} from './kit.js';import {helpers,V} from './base.js';import {Serpent} from './giant.js';import {SUN} from './world.js';
export function makeShots(W,TL,cam){const K=helpers(W,TL,cam,{set:'dawn',pre:t=>W.clear(t)});const{S,mv,key,key2,loc,hand,C,shake}=K;const e=W.ch.eddie;const G=new Serpent(W);W.noRef.push(...G.mane);
 const cv=a=>new THREE.CatmullRomCurve3(a.map(p=>V(...p)),false,'centripetal');
 const A=cv([[64,-17,-150],[44,-16,-112],[26,-14,-80],[14,-9,-56],[9,1,-45],[7,15,-41],[2,26,-39],[-7,28,-36],[-13,22,-31],[-12,14.5,-26]]);
 const B=cv([[30,-12,-245],[22,-9,-215],[10,8,-196],[2,-7,-170],[8,8,-145],[16,-6,-120],[15,6,-98],[14,9.5,-78],[10,5.5,-60],[4,3.6,-46],[-2,6.5,-34],[-7,11,-24]]);
 const D=cv([[60,-16,-95],[38,-14,-66],[20,-12,-44],[9,-6,-31],[5,4,-25],[4,14,-22],[2.6,18,-18.5],[1.4,16.4,-14.8],[.7,13.6,-12.4]]);
 const gradeA={lift:[-.014,-.008,.010],gamma:[.94,.96,1.0],gain:[1.07,1.0,.95],sat:1.26,expo:.80};
 const sky=()=>{loc('v','dawn');S.rays=.16;S.grade=gradeA;S.sbc=V(0,2,-6);S.sb=26};
 const optA=t=>{const p=t/3.4;return{curve:A,a:lerp(.40,1,ss(-.02,1.08,p)),b:Math.max(0,lerp(.40,1,ss(-.02,1.08,p))-.86),s:1.55,amp:.55,fan:.9,jaw:.10+.42*ss(.62,.86,p),brow:.26,glow:.55,eye:1.1,mane:.75,t0:0}};
 const optB=t=>{const p=(t-3.4)/2.9,a=lerp(.775,.985,p);return{curve:B,a,b:a-.48,s:1.45,amp:.8,fan:.15,jaw:.05,brow:.2,glow:.55,eye:1.1,mane:.7}};
 const optC=t=>{const p=(t-6.3)/3.3,u=ss(-.25,.62,p);return{curve:D,a:lerp(.90,1,u),b:.20,s:1.45,amp:.45,look:[-.6,lerp(5,3.2,u),0],turn:lerp(.5,.92,u),fan:lerp(.15,1,ss(.42,.62,p)),jaw:.05+.10*ss(.55,.9,p),brow:lerp(-.05,.26,ss(.35,.6,p)),blink:1-ss(.16,.40,p),eye:lerp(.2,1.5,ss(.24,.5,p)),slit:lerp(.32,.11,ss(.40,.58,p)),glow:.5+.7*ss(.35,.6,p),mane:.75,nod:.06*Math.sin(t*1.2)}};
 const wet=(t,o,k)=>{const ev=G.water(t,o,W,k);W.spray(t,ev)};const sv=()=>G.sunV.value.copy(SUN).transformDirection(cam.matrixWorldInverse);
 const glow=(k=1)=>{for(let i=0;i<6;i++){const p=G.P[6+i*14];W.glowU.value[i].set(p.x,p.y,p.z,k*.5)}};
 const boy=(x,z,r)=>{e.root.scale.setScalar(.66);e.at(x,W.PY,z,r)};
 const shots=[
 {t:0,mb:1,f(t,p){sky();G.play(t,optA,1);wet(t,optA,1);glow();if(t<1.2)W.foamU.value[7].set(9,-45,3.5*ss(0,1,t),.9*ss(.0,.6,t)*ss(1.2,.9,t));boy(-.35,-4.3,Math.PI);e.head.rotation.x=-.30*ss(.25,.6,p);e.idle(t);const j=ss(.28,.36,p);e.arm[0].rotation.set(-.2*j,0,-.06-.55*j);e.arm[1].rotation.set(-.2*j,0,.06+.55*j);e.torso.rotation.x=-.10*j;e.sw=-.6*j;key('#ffb060',10,W.lampP.x,W.lampP.y,W.lampP.z+.6);key2('#58d8e0',36,G.hp.x,Math.max(3,G.hp.y-4),G.hp.z+5);W.setParts('snow',t,[0,0,-6]);mv([1.5,2.7,5.2],[.9,3.0,3.6],[1.0,5.2,-20],[-.6,8.6,-20],ss(.05,1,p),60);shake(.05*ss(.25,.33,p)*ss(.7,.4,p),t);S.focus=26;S.ap=.03}},
 {t:3.4,mb:5,shutter:.40,f(t,p){sky();G.play(t,optB,2);wet(t,optB,1);glow();const q=B.getPointAt(optB(t).a),d=B.getTangentAt(optB(t).a);const k=ss(0,.35,p),c=[q.x-lerp(4.5,12.0,k)+2*p,Math.max(2.0,2.4+q.y*.40),q.z+lerp(18,13.5,k)-1.5*p];key('#ffd0a0',26,q.x-7,q.y+5,q.z+9);key2('#58d8e0',30,q.x+5,q.y+6,q.z-3);mv(c,c,[q.x+.2,q.y+1.2,q.z+2.2],[q.x+.2,q.y+1.2,q.z+2.2],0,56);cam.rotation.z+=.05*Math.sin(t*1.7);shake(.03,t);S.focus=V(...c).distanceTo(q)*.9;S.ap=.05;S.sbc=q.clone();S.sb=22}},
 {t:6.3,mb:1,f(t,p){sky();G.play(t,optC,3);wet(t,optC,.7);glow(1.3);boy(-.75,-3.9,Math.PI-.12);e.head.rotation.x=-.42;e.idle(t);const q=G.at(0,1,4);key('#ffdcb4',44,q.x-5,q.y+1.5,q.z+6.5);key2('#58e0e8',34,q.x+6,q.y+4,q.z-2);W.setParts('snow',t,[0,0,-8]);mv([.75,2.3,3.4],[.55,2.5,1.9],[.3,9.6,-14],[.3,8.6,-13],ss(0,1,p),64);S.focus=lerp(17,14,p);S.ap=.05;S.sbc=V(0,5,-12);S.sb=20}}];
 for(const s of shots){const f=s.f;s.f=(t,p,d)=>{S.after=()=>{cam.updateMatrixWorld();sv()};f(t,p,d)}}
 return K.run(shots,{cap:{hot:/^$/,voices:{x:1}},thumb(){}})}
