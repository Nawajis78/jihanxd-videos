import {helpers,V} from './base.js';import {THREE,lerp,ss,eo,clamp} from './kit.js';
export {V};
export function kitL(W,TL,cam){const K=helpers(W,TL,cam,{set:'night',pre:t=>W.clear(t)});const{S}=K;const H=W.H,HS=W.houses;
 // points in front of a door: [side,y,distance]; side + is to the right when you look at the door
 K.P=(i,a)=>W.door(i,a[2],a[1],a[0]);K.dc=(i,a,b,qa,qb,k,f0,f1)=>K.mv(K.P(i,a),K.P(i,b),K.P(i,qa),K.P(i,qb),k,f0,f1);
 K.G=(x,y,z)=>[x,H(x,z)+y,z];K.ry=i=>HS[i][2];
 K.fl=(i,d,s=0)=>{if(d<.95)return .53;if(d<1.42)return .32;const p=W.door(i,d,0,s);return H(p[0],p[2])-p[1]+.02};
 // stand at a door; r = turn away from looking outwards
 K.dr=(c,i,d,s=0,r=0,sc=.66)=>{const p=W.door(i,d,K.fl(i,d,s),s);c.root.scale.setScalar(sc);return c.at(...p,HS[i][2]+r)};
 K.st=(c,x,z,r=0,sc=.66)=>{c.root.scale.setScalar(sc);return c.at(x,H(x,z)+.02,z,r)};
 K.lk=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]);
 K.Lk=(i,s,y,d,q,c='#ffc48a')=>K.key(c,q,...W.door(i,d,y,s));K.Lc=(i,s,y,d,q,c='#8fb8ff')=>K.key2(c,q,...W.door(i,d,y,s));
 K.mit=(g,i,d,s,sc,r=0)=>{g.visible=true;g.position.set(...W.door(i,d,K.fl(i,d,s)+.0,s));g.rotation.set(0,HS[i][2]+r,0);g.scale.setScalar(sc);return g};
 K.walk=(c,t,sp,o={})=>{const A=o.a??1,f=t*sp,a=Math.sin(f),b=Math.cos(f);c.leg[0].rotation.x=a*.62*A-.04;c.leg[1].rotation.x=-a*.62*A-.04;c.hip.position.y=1.26-(.075*Math.abs(a)-.03*Math.abs(b))*A;c.hip.position.x=.05*b;c.hip.rotation.z=b*.045;c.hip.rotation.y=a*.10*A;c.torso.rotation.y=-a*.17*A;c.torso.rotation.z=-b*.035;c.torso.rotation.x=.07+(o.hunch||0);c.arm[0].rotation.set(-Math.sin(f-.35)*.55*A,0,-.10);c.arm[1].rotation.set(o.hold?-1.15+.05*Math.sin(f*2-.5):Math.sin(f-.35)*.55*A,0,.10);c.head.rotation.y=a*.07+(o.look||0);c.head.rotation.x=.03*Math.sin(f*2-.8)-(o.hunch||0)*.6;c.head.rotation.z=.03*Math.sin(f-.9)};
 K.hop=(c,t,sp)=>{const f=t*sp,j=Math.abs(Math.sin(f));c.leg[1].rotation.x=.95;c.leg[0].rotation.x=-.12+.25*Math.cos(f);c.hip.position.y=1.26+.42*j;c.torso.rotation.x=.12;c.torso.rotation.z=.10*Math.sin(f*.5);c.arm[0].rotation.set(-1.0,0,-.75-.35*j);c.arm[1].rotation.set(-1.25,0,.55+.35*j);c.head.rotation.z=.08*Math.sin(f)};
 K.lant=(c,t,sp=3,i=1)=>{const h=K.hand(c,i,-1.2,.05);W.lant.visible=true;W.lant.position.copy(h);W.lant.rotation.set(.18*Math.sin(t*sp-1.1),c.root.rotation.y,.10*Math.sin(t*sp*.5-.6));W.lant.scale.setScalar(.8);return h};
 // something held in front of the chest with both hands
 K.held=(c,m,o={})=>{const f=K.front(c,o.y??.95,o.z??1.15,o.x||0);m.visible=true;m.position.copy(f);m.rotation.set(o.rx||0,c.root.rotation.y+(o.ry||0),o.rz||0);m.scale.setScalar(o.s||.5);return f};
 K.palms=(c,k=1,w=.42)=>{c.arm[0].rotation.set(-1.30*k,0,w*k);c.arm[1].rotation.set(-1.30*k,0,-w*k)};
 K.crouch=(c,k=1)=>{c.hip.position.y=lerp(1.26,.62,k);c.leg[0].rotation.x=-1.35*k;c.leg[1].rotation.x=1.15*k;c.torso.rotation.x=.35*k};
 K.cane=(c,t,sp)=>{const h=K.hand(c,1,-1.1,.1),y=H(h.x,h.z);W.cane.visible=true;W.cane.position.set(h.x+Math.sin(c.root.rotation.y)*.12,y,h.z+Math.cos(c.root.rotation.y)*.12);W.cane.scale.setScalar(Math.max(.4,(h.y-y)/1.52));W.cane.rotation.set(0,c.root.rotation.y,0)};
 K.night=(o={})=>{K.loc('v','night',o.to,o.k,o.o)};K.dawn=()=>K.loc('v','dawn');
 K.bed=(o={})=>{K.loc('v','night');W.enter()};K.R=(x,y,z)=>[x,y,W.RZ+z];
 K.fin=()=>{if(W.smk.visible)W.smk.tick(S.t,cam);W.moon.quaternion.copy(cam.quaternion)};
 return K}
export const CAP={hot:/^(KNOCKED|HAND|HANDS|LOST|HOME|MISSES|BUS|TEAPOTS|MAD|SHOES|SHOE|HATS|CLOSET|MITTEN|DOOR|FELL|BLANKET|THUMB|LEFT|RIGHT|TIRED|YARN|NOTHING|LANTERN|THREAD|RED|LONG|ROSA|FERN|TWO|NEVER|PAIR|HALFWAY|SISTERS|FORTY|ONE|FIGHT|SNOW|WORD|STEPS|NOBODY|HER|YOU|OPEN|ALREADY|CAP|MONTH|WALKED|BETTER)$/,voices:{bf_emma:'#ff9ab0',bf_isabella:'#8fe8c0',af_jessica:'#ffb0c0',af_heart:'#a8f0d0',am_puck:'#ffb04a'}};
