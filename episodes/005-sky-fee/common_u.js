import {helpers,V} from './base.js';import {THREE,lerp,ss,eo,clamp,back} from './kit.js';
export function kitU(W,TL,cam){const K=helpers(W,TL,cam,{set:'town',pre:t=>W.clear(t)});const{S}=K;
 K.jk=.66;K.bk=.56;
 // tip of a hand in the world
 K.tip=(c,i)=>{c.root.updateMatrixWorld(true);return c.arm[i].localToWorld(V(0,-1.12,0))};
 // move the whole character so that hand i sits on point p
 K.attach=(c,i,p)=>{const h=K.tip(c,i);c.root.position.add(p.clone().sub(h));c.root.updateMatrixWorld(true)};
 // the two friends in the street, one boot each, hand in hand
 K.pair=(t,x=0,z=0,o={})=>{const{june,bo}=W.ch;K.kid(june,K.jk).at(x-.62,0,z,o.r||0);K.kid(bo,K.bk).at(x+.62,0,z,o.r||0);W.boot(june,0,2,t);W.boot(bo,o.off?1:2,0,t);
  june.leg[0].rotation.set(-.55+.12*Math.sin(t*2.6),0,-.12);bo.leg[1].rotation.set(-.6+.14*Math.sin(t*2.9+1),0,.12);june.arm[1].rotation.set(0,0,.20);bo.arm[0].rotation.set(0,0,-.16);june.idle(t,.5);bo.idle(t,.7,1);K.attach(bo,0,K.tip(june,1));bo.root.position.y=0;const d=x-(june.root.position.x+bo.root.position.x)/2;june.root.position.x+=d;bo.root.position.x+=d};
 // Bo is pulled into the sky, June holds him by one hand. g = grip 1..0 (0 = just let go), a = body angle
 K.hang=(t,o={})=>{const{june,bo}=W.ch;const sw=Math.sin(t*2.3)*.10;K.kid(june,K.jk).at(o.x||0,0,o.z||0,o.r||0);const st=(o.st||1.25)+.15;june.arm[1].scale.y=st;june.arm[1].rotation.set(-.15,0,2.55+sw*.4);june.arm[0].rotation.set(-.1,0,-.55-.1*Math.sin(t*3));june.torso.rotation.z=-.07+sw*.2;W.boot(june,0,2,t);june.leg[0].rotation.set(-.5+.2*Math.sin(t*5),0,-.2);june.hip.position.y=1.26+(o.lift||0);
  bo.root.scale.setScalar(K.bk);bo.at(0,0,0,0);bo.root.rotation.set(0,o.br||0,(o.a??2.6)+sw);bo.arm[0].scale.y=st;bo.arm[0].rotation.set(0,0,-2.75);bo.arm[1].rotation.set(-.3,0,.7+.25*Math.sin(t*4));bo.leg[0].rotation.set(.25*Math.sin(t*5),0,-.15);bo.leg[1].rotation.set(-.3+.25*Math.sin(t*5+1.6),0,.2);W.boot(bo,1,0,t);const p=K.tip(june,1);p.y+=o.gap||0;K.attach(bo,0,p);return p};
 // free fall pose
 K.fly=(c,t,k=1)=>{c.arm[0].rotation.set(-.3+.3*Math.sin(t*5),0,-lerp(.6,2.0,k)-.2*Math.sin(t*6));c.arm[1].rotation.set(-.3+.3*Math.cos(t*5),0,lerp(.6,2.0,k)+.2*Math.sin(t*6.5));c.leg[0].rotation.set(.4*Math.sin(t*4),0,-.2);c.leg[1].rotation.set(-.4*Math.sin(t*4),0,.2)};
 // clouds rushing past: v = speed (minus = downwards)
 K.rush=(t,v,o={})=>{const H=o.h||60,R=o.R||9;W.puffs(W.pS.slice(0,o.n||60).map((q,i)=>{const y=((q[0]*H+t*v)%H+H)%H-H/2+(o.y||0),a=q[1]*6.28,d=R+q[2]*(o.w||18);return[Math.sin(a)*d+(o.x||0),y,Math.cos(a)*d+(o.z||0),(o.s||1.3)*(.6+q[3]*1.2)]}),o.c||'#ffffff',o.e??.25)};
 // cloud ceiling
 K.ceil=(t,y,o={})=>W.puffs(W.pS.slice(0,o.n||30).map((q,i)=>{const a=i*2.4+t*.05,d=(.22+.78*Math.sqrt((i+.5)/(o.n||30)))*(o.w||90)*.5;return[Math.sin(a)*d,y+q[1]*(o.d||10),Math.cos(a)*d*.9+(o.z||-14),(o.s||3.2)*(.6+q[3]*.8)]}),o.c||'#ffffff',o.e??.42);
 return K}
export const CAP={hot:/^(GRAVITY|MONEY|COIN|BOOTS|UP|SKY|NOBODY|BACK|ONE|EACH|GROWLED|THUNDER|CLICK|DARK|OPENED|HAND|TEARS|SAFE|FOREVER|JUMPED|CLOUDS|END|TOWN|UPSIDE|DOWN|ROCK|FLYING|MAGNETS|KNEW|JUNE|BALLOONS|QUIET|HUNDREDS|HOME|GOLD|NEVER|HIMSELF|BOOT|HOUSE|PART|2)$/,voices:{af_heart:'#ffd0a0',am_puck:'#8fe8b0',bm_lewis:'#ff6a5a',bf_isabella:'#a8c8ff',am_eric:'#d8b8ff'}};
