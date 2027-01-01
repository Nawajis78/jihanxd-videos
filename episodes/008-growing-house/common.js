import {helpers,V} from './base.js';import {THREE,lerp,ss,eo,clamp,back} from './kit.js';import {FH} from './world.js';
export {V};
export function kitH(W,TL,cam){const K=helpers(W,TL,cam,{set:'town',pre:t=>{W.clear(t);K.du=[]}});const{S}=K;K.du=[];const mv0=K.mv;K.mv=(a,b,qa,qb,k,f0,f1)=>mv0(a,b||a,qa,qb||qa,k,f0,f1);
 const HS=W.houses;
 // a floor comes out (or goes away, down=1) at each of the times; the house wobbles after it
 K.grow=(i,n,ts,t,o={})=>{const h=HS[i],d=o.d||.26;h.n=n;h.f=0;let w=0;for(const a of ts){const q=t-a;if(q<=0)continue;if(o.down){if(q<d){h.n-=1;h.f=1-ss(0,1,q/d)}else h.n-=1}else if(q<d){h.f=Math.max(.03,back(q/d))}else h.n+=1;w+=Math.exp(-q*3.6)*Math.sin(q*17)}
  h.lean=(o.lean||0)+(o.w??.5)*w;h.lz=(o.lz||0);for(const a of ts){const q=t-a;if(q>0&&q<.9){const p=W.loc3(i,0,(h.n+h.f-(o.down?0:1))*FH,0);for(let k=0;k<9;k++){const an=k/9*6.28+i;const r=(h.k===5?5.2:3.2)+q*3.6;K.du.push([p.x+Math.cos(an)*r,p.y+.2+q*.9,p.z+Math.sin(an)*r,.42*Math.min(1,q*9)*(1-q/.9)*(o.ds||1)*(h.k===5?1.6:1),1.1])}}}return h};
 K.dust=(x,y,z,q,r=1,n=9)=>{if(q>0&&q<.9)for(let k=0;k<n;k++){const an=k/n*6.28;K.du.push([x+Math.cos(an)*(r+q*3*r),y+.2+q*.7,z+Math.sin(an)*(r+q*3*r),.34*r*Math.min(1,q*9)*(1-q/.9),1.1])}};
 // put a character on a house: local x,z and height y above the floor n (roof edge when n is missing)
 K.on=(c,i,x,y,z,r=0,s=.66,n)=>{const h=HS[i],yy=(n==null?W.H(h):n*FH)+y,p=W.loc3(i,x,yy,z);c.root.scale.setScalar(s);return c.at(p.x,p.y,p.z,h.ry+r)};
 K.L=(i,x,y,z,n)=>{const h=HS[i],p=W.loc3(i,x,(n==null?W.H(h):n*FH)+y,z);return[p.x,p.y,p.z]};
 K.st=(c,x,z,r=0,s=.66,y=.05)=>{c.root.scale.setScalar(s);return c.at(x,y,z,r)};
 K.R=(x,y,z)=>[W.KX+x,y,z];K.rm=(c,x,z,r=0,s=.66)=>{c.root.scale.setScalar(s);return c.at(W.KX+x,0,z,r)};
 // sitting at the table on a stool
 K.seat=(c,i,x,z,r=0,s=.66)=>{W.stool[i].position.set(W.KX+x,0,z);c.root.scale.setScalar(s);c.at(W.KX+x,.93-.62*s,z,r);c.hip.position.y=1.12;c.leg.forEach(l=>l.rotation.x=-1.45);return c};
 K.bowl=(i,x,z,o={})=>{const b=W.bowls[i];b.visible=true;b.position.set(W.KX+x,o.y??1.56,z);b.soup.visible=!!o.soup;b.dirt.visible=!!o.dirt;b.sp.visible=!!o.sp;b.scale.setScalar(o.s||1);b.rotation.y=o.ry||0;return b};
 const r=[...Array(90)].map((_,i)=>[(i*.618)%1,(i*.377)%1,(i*.271)%1,(i*.733)%1]);
 // clouds: a sky full (K.sky) or a sea of them below (K.sea)
 K.sky=(t,o={})=>W.puffs(r.slice(0,o.n||15).map(q=>[(q[0]-.5)*(o.w||130)+t*(o.v||.3),(o.y||26)+q[1]*(o.h||24),(o.z||-60)-q[2]*40,(o.s||3)*(.6+q[3])]),o.c||'#ffffff',o.e??.42);
 K.sea=(t,y,o={})=>W.puffs(r.map(q=>[(o.x||0)+(q[0]-.5)*(o.w||110)+t*.5,y-q[1]*(o.h||5),(o.z||-20)+(q[2]-.5)*(o.d||100),(o.s||4.2)*(.7+q[3]),1.5]),o.c||'#ffffff',o.e??.42);
 K.town=(m='gold',o={})=>{K.loc('town',m,o.to,o.k);if(o.l!==0)W.leaves(S.t,o.l||[0,0,2],9,9)};
 K.room=(m='room',o={})=>{K.loc('room',m,o.to,o.k);S.sbc=V(W.KX,2,0);S.sb=9;if(o.sw){W.lamp.rotation.z=o.sw;W.lamp.rotation.x=o.sw*.4}const d=m==='dark';W.view(o.night??d)};
 K.mega=(c,k=1)=>{W.mega.visible=true;c.arm[1].rotation.set(-1.75,0,-.52);const h=c.head;c.root.updateMatrixWorld(true);const p=h.localToWorld(V(0,.24,.66));W.mega.position.copy(p);W.mega.rotation.set(h.rotation.x+c.torso.rotation.x,c.root.rotation.y+h.rotation.y+c.torso.rotation.y,0);W.mega.scale.setScalar(c.root.scale.x*k)};
 K.balc=(y,z)=>{W.balc.visible=true;W.balc.position.set(0,y,z??(-36+4.05))};
 K.walk=(c,t,sp,o={})=>{const A=o.a??1,f=t*sp,a=Math.sin(f),b=Math.cos(f);c.leg[0].rotation.x=a*.62*A-.04;c.leg[1].rotation.x=-a*.62*A-.04;c.hip.position.y=1.26-(.075*Math.abs(a)-.03*Math.abs(b))*A;c.hip.position.x=.05*b;c.hip.rotation.z=b*.045;c.hip.rotation.y=a*.10*A;c.torso.rotation.y=-a*.17*A;c.torso.rotation.z=-b*.035;c.torso.rotation.x=.07+(o.hunch||0);c.arm[0].rotation.set(-Math.sin(f-.35)*.55*A,0,-.10);c.arm[1].rotation.set(Math.sin(f-.35)*.55*A,0,.10);c.head.rotation.y=a*.07+(o.look||0);c.head.rotation.x=.03*Math.sin(f*2-.8)-(o.hunch||0)*.6;c.head.rotation.z=.03*Math.sin(f-.9)};
 K.palms=(c,k=1,w=.42)=>{c.arm[0].rotation.set(-1.30*k,0,w*k);c.arm[1].rotation.set(-1.30*k,0,-w*k)};
 // close-up: camera in front of a face, with its own warm key light. d distance, a angle around the face, y height, q look offset
 K.cu=(c,p,o={})=>{c.root.updateMatrixWorld(true);const h=c.head.localToWorld(V(0,.5,0)),r=c.root.rotation.y+(o.a??.2),d=lerp(o.d?.[0]??2.9,o.d?.[1]??2.4,eo(p)),y=o.y??.12,q=o.q??-.22,x=o.x||0;const px=Math.cos(r)*x,pz=-Math.sin(r)*x;K.mv0([h.x+Math.sin(r)*d+px,h.y+y,h.z+Math.cos(r)*d+pz],[h.x+px,h.y+q,h.z+pz],o.f||42);const e=r-(o.ks??.55);K.key(o.kc||'#ffe0bc',o.ki??9,h.x+Math.sin(e)*2.6,h.y+1.1,h.z+Math.cos(e)*2.6);const g=r+2.3;if(o.k2!==0)K.key2(o.k2c||'#ffb878',o.k2??9,h.x+Math.sin(g)*2.6,h.y+1.6,h.z+Math.cos(g)*2.6);S.focus=d-.35*c.root.scale.x;S.ap=o.ap??.28;S.cap=o.cap??1600;return h};K.mv0=(p,q,f)=>K.C(p,q,f);
 // everything in the room jumps when a floor comes out
 K.jolt=(t,ts)=>{let y=0,s=0,w=0;for(const a of ts){const q=t-a;if(q<=0)continue;y+=q<.34?Math.sin(q/.34*Math.PI)*.30:0;s+=Math.exp(-q*6);w+=Math.exp(-q*1.5)*Math.sin(q*6.5)*.34}if(s>.02){K.S.sk=.10*s}return{y,s,w}};
 K.fin=()=>{if(S.sk){K.shake(S.sk,S.t);S.sk=0}W.build();W.dust(K.du.slice(0,90),'#d8c4a8',.18)};
 return K}
export const CAP={hot:/^(LYING!?|GROWS|FLOOR|FLOORS|LIE|LIES|FORTY|FORTY-ONE|NINETY-NINE|HUNDRED|TRUTH|STAIRS|ONE|SMALLEST|NO|NOBODY|STAYED|ANOTHER|THREE|GOLDFISH|LEAN|LIAR|TWO|DIRTY|DRY|NOTHING|FRIDAY|STREET|HUNGRY!?|TALKING|BREAD|BRAVEST|ANY|BUN|FULL|KEPT)$/,voices:{bm_george:'#9fd8ff',af_jessica:'#ffb0d8',bm_lewis:'#ff7a5a',am_michael:'#8fecd0',bf_isabella:'#d8b0ff',am_puck:'#ffb04a'}};
