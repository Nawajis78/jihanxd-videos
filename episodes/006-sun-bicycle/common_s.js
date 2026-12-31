import {helpers,V} from './base.js';import {THREE,lerp,ss,eo,clamp,back} from './kit.js';import {HX,HY,HZ} from './world.js';
export function kitS(W,TL,cam){const K=helpers(W,TL,cam,{set:'day',pre:t=>W.clear(t)});const{S}=K;K.jk=.66;
 // put character c on a bicycle (H = W.sunB / W.moonB); ph = pedal angle, o.lean, o.dead = legs hang
 K.ride=(c,H,ph,o={})=>{W.spin(H,ph);const g=H.bike,ry=g.rotation.y,s=o.s||.66;c.root.scale.setScalar(s);const y=1.26-1.26*s+(o.lift||0)+.02*Math.sin(ph*2),z=-.30;c.at(H.position.x+Math.sin(ry)*z,H.position.y+y,H.position.z+Math.cos(ry)*z,ry);
  c.torso.rotation.x=.26+(o.lean||0);c.torso.rotation.z=.05*Math.sin(ph)*(o.sway??1);c.head.rotation.x=-.2-(o.lean||0)*.6;c.arm[0].rotation.set(-1.05,0,.10);c.arm[1].rotation.set(-1.05,0,-.10);
  c.leg[0].rotation.x=-.62-.42*Math.cos(ph);c.leg[1].rotation.x=-.62+.42*Math.cos(ph);return c};
 // points around a bicycle in its own direction: x to the side, y up, z forward
 K.loc3=(H,x,y,z)=>{const r=H.bike.rotation.y;return[H.position.x+x*Math.cos(r)+z*Math.sin(r),H.position.y+y,H.position.z-x*Math.sin(r)+z*Math.cos(r)]};
 K.hp=(H,x,y,z)=>[H.position.x+x,H.position.y+y,H.position.z+z];
 K.tip=(c,i)=>{c.root.updateMatrixWorld(true);return c.arm[i].localToWorld(V(0,-1.12,0))};
 const r=[...Array(60)].map((_,i)=>[(i*.618)%1,(i*.377)%1,(i*.271)%1,(i*.733)%1]);
 K.sky=(t,o={})=>W.puffs(r.slice(0,o.n||16).map(q=>[(q[0]-.5)*(o.w||95)+Math.sin(t*.1+q[2]*9)*2+t*(o.v||.25),(o.y||19)+q[1]*(o.h||20),(o.z||-52)-q[2]*22,(o.s||2.6)*(.6+q[3])]),o.c||'#ffffff',o.e??.45);
 K.holdUp=(c,m,o={})=>{const f=K.front(c,o.y??1.0,o.z??1.25,o.x||0);m.visible=true;m.position.copy(f);m.rotation.set(o.rx??-.15,c.root.rotation.y+(o.ry||0),o.rz||0);m.scale.setScalar(o.s||.5)};
 K.stand=(c,x,z,r=0,s=.66)=>{c.root.scale.setScalar(s);return c.at(x,0,z,r)};
 return K}
export const CAP={hot:/^(SUN|BICYCLE|PEDALS|PEDAL|MOON|NEVER|NOBODY|SANDWICH|NOTE|BASKET|EXCEPT|LOCKED|DARK|SLIPPED|CRASH|CATCHING|THREE|LOCK|NOON|FRIEND|SAT|DOWN|FOUR|SECONDS|TURNS|WOBBLY|PINK|US|HI|SHADE|SUNSCREEN|BUCKETS|CRAMP|MONDAY|MONA|BRONZE|SIR|KEPT|MET|TAN)$/,voices:{af_heart:'#9fc4ff',am_puck:'#8fe8b0',bm_fable:'#ff7a5a',bf_emma:'#e0b8ff',af_jessica:'#ff9ac0'}};
