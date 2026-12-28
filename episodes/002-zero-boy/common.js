import {THREE,lerp,clamp,ss,eo,back} from './kit.js';
/* helpers shared by both parts of story 002 */
export function kit2(W,TL,cam){
 const by={};TL.lines.forEach(l=>by[l.id]=l);const at=(id,i=0)=>by[id].words[i].t,end=id=>by[id].e;const V3=(x,y,z)=>new THREE.Vector3(x,y,z);const Ch=W.ch,{finn}=Ch;
 const talk=(id,t)=>{const l=by[id];const i=(t-l.t)*30;if(i<0||i>=l.env.length)return 0;return clamp(l.env[Math.floor(i)]*1.5)};
 const S={};const mix3=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k));
 const C=(p,q,fov=40)=>{cam.position.set(...p);cam.up.set(0,1,0);cam.lookAt(...q);cam.fov=fov};
 const mv=(a,b,qa,qb,k,f0=40,f1=f0)=>C(mix3(a,b,k),mix3(qa,qb,k),lerp(f0,f1,k));
 const shake=(a,t)=>{cam.position.x+=a*Math.sin(t*61);cam.position.y+=a*Math.sin(t*73+1);cam.rotation.z+=a*.05*Math.sin(t*47)};const roll=a=>{cam.rotation.z+=a};
 const loc=(n,mood,to,k,o)=>{W.loc(n);S.m=[mood||n,to,k||0,o||{}];const off=(mood==='past')*(1-(k||0));if(off>0)W.setLift('FLOOR 0',0,off>.5?'#4a4438':'#ffc24a',[lerp(1.6,.05,off),lerp(1,.07,off),lerp(.45,.12,off)])};
 const key=(c,i,x,y,z)=>{W.pt.color.set(c);W.pt.intensity=i;W.pt.position.set(x,y,z)},key2=(c,i,x,y,z)=>{W.pt2.color.set(c);W.pt2.intensity=i;W.pt2.position.set(x,y,z)};
 const warm=(i,x,y,z)=>key(S.m&&S.m[0]==='home'?'#ffe0c0':'#ffd2a0',i,x,y,z);
 const kid=c=>{c.root.scale.setScalar(.66);return c};
 const sit=(c,x,y,z,r=0)=>{c.at(x,y,z,r);c.hip.position.y=1.12;c.leg.forEach(l=>l.rotation.x=-1.45);return c};
 const up=(c,k,sp=.35)=>{c.arm[0].rotation.set(0,0,-lerp(.06,3.14-sp,k));c.arm[1].rotation.set(0,0,lerp(.06,3.14-sp,k))};
 const pray=(c,k=1)=>{c.arm[0].rotation.set(-1.5*k,0,.62*k);c.arm[1].rotation.set(-1.55*k,0,-.62*k)};
 const crossed=c=>{c.arm[0].rotation.set(-1.15,0,.55);c.arm[1].rotation.set(-1.32,0,-.55)};
 const laugh=(c,t,ph=0,pt=1)=>{const a=t*8+ph;c.face({eye:'tight',mouth:'laugh',open:.6+.4*Math.sin(a*1.4)});c.torso.rotation.x=-.1+.08*Math.sin(a);c.head.rotation.x=-.14+.05*Math.sin(a*1.4);c.hip.position.y+=.05*Math.abs(Math.sin(a));if(pt){c.arm[1].rotation.set(-1.5,0,-.1);c.arm[0].rotation.set(-.35,0,-.1)}else{c.arm[0].rotation.set(-.8,0,.45);c.arm[1].rotation.set(-.8,0,-.45)}};
 const over=(c,h=1.95)=>{c.root.updateMatrixWorld(true);return c.head.localToWorld(V3(0,h,0))};
 const num=(i,c,n,o={})=>{const p=over(c,o.h||1.95);p.y+=(o.dy||0)+.03*Math.sin(S.t*2.3+i);p.x+=o.dx||0;W.num(i,n,p,(o.s||.62)*c.root.scale.x,{ry:cam?o.ry||0:0,...o});return p};
 const zero=(c,o={})=>{const p=over(c,o.h||1.95);p.x+=o.dx||0;p.y+=(o.dy||0)+.04*Math.sin(S.t*2.1);p.z+=o.dz||0;W.setZero(p,{s:c.root.scale.x,...o});return p};
 const inBed=(t,o={})=>{const c=Ch.pip;kid(c).at(2.3,.86,-4.0,0);c.torso.rotation.x=-.42;c.leg.forEach(l=>l.rotation.x=-1.5);c.head.rotation.set(.22,o.ry||0,o.rz||.05);c.arm[0].rotation.set(-.75,0,.2);c.arm[1].rotation.set(-.75,0,-.2);c.idle(t,.5);return c};
 // Finn carries Pip in both arms
 const carry=(t,o={})=>{const c=Ch.pip;finn.arm[0].rotation.set(-1.15,0,.12);finn.arm[1].rotation.set(-1.15,0,-.12);finn.root.updateMatrixWorld(true);const p=finn.torso.localToWorld(V3(o.x??.95,o.y??.34,o.z??1.2));kid(c).at(p.x,p.y,p.z,0);c.root.rotation.set(-.25,finn.root.rotation.y,1.25+.02*Math.sin(t*2),'YXZ');c.hip.position.y=0;c.leg[0].rotation.x=-.5;c.leg[1].rotation.x=-.75;c.arm[0].rotation.set(-.5,0,.1);c.head.rotation.set(0,.25,-.15);c.face({eye:'closed',mouth:'flat',brow:-.4,bags:.8});return c};
 const all=Object.values(W.ch);
 const run=(shots,extra)=>{shots.forEach((s,i)=>{s.end=i+1<shots.length?shots[i+1].t:TL.T});
  const clear=t=>{Object.assign(S,{t,focus:8,ap:.5,sad:0,rays:0,flash:0,fcol:'#fff',speed:0,mood:{},cap:1500,m:['under']});for(const c of all){c.reset();c.wind=.5;c.sw=0}
   for(const n of W.nums)n.m.visible=false;W.papers.forEach(p=>p.visible=false);for(const k of['zero','dig','aura','beam','rub','shade','table'])W[k].visible=false;W.shock.forEach(m=>m.visible=false);W.setParts(null,t);W.pt.intensity=W.pt2.intensity=0;W.hallCrowd('none',t);W.underCrowd('none',t);W.mixCrowd('none',t);W.tower.rotation.set(0,0,0);W.tower.position.set(0,0,-74);W.throne.position.set(0,1.8,-13);W.setLift('FLOOR 0');W.tick(t)};
  const done=(t,s,sb)=>{S.mood={night:W.mood(...S.m)};if(S.after)S.after();S.after=null;for(const[k,c]of Object.entries(W.ch))if(c.root.visible){const v=s&&s.talk&&s.talk[1]===k?talk(s.talk[0],t):null;c.finish(t,v)}W.shadowBox(sb||V3(0,3,-2),S.sb||15);S.sb=null};
  return{shots,S,clear,done,apply(t){let i=shots.findIndex(s=>t<s.end);if(i<0)i=shots.length-1;const s=shots[i];clear(t);
   // a talking head nods a little with the voice, set before the shot so hands and halos follow it
   if(s.talk){const v=(talk(s.talk[0],t)+talk(s.talk[0],t-.04)+talk(s.talk[0],t-.08))/3;W.ch[s.talk[1]].head.rotation.x=-.05*v;W.ch[s.talk[1]].torso.rotation.x=.035*v}
   s.f(t,clamp((t-s.t)/(s.end-s.t)),s.end-s.t);done(t,s,S.sbc);S.sbc=null;return i},...extra}};
 return{by,at,end,V3,Ch,talk,S,mix3,C,mv,shake,roll,loc,key,key2,warm,kid,sit,up,pray,crossed,laugh,over,num,zero,inBed,carry,run}}
export const CAP={hot:/^(NUMBER|ZERO|EVERYTHING|SKY|DARK|PIP|SISTER|PAPER|SICK|FALLING|FADE|NEVER|TEN|TOP|BEGGED|KNELT|WEEK|ONE|EVERY|CITY|ME!|ME|MOVED|HUNDRED|HOME|HOME\?|YOURS\?|GAVE|TOWER|FELL|LAUGHED|CAUGHT|SAME|EVERYONE|HALO|LIFT|BELOW)$/,voices:{af_sky:'#ffb3d1',bm_fable:'#ff6a5a',bm_lewis:'#9fe0c8',bf_isabella:'#c9a2ff',am_puck:'#ffb04a'}};
