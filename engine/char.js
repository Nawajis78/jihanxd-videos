import {THREE,box,mat,canvasTex,hair,drawFace,lerp,clamp,ss,rng,RoundedBoxGeometry} from './kit.js';
const tint=(c,l)=>{const k=new THREE.Color(c);const h={};k.getHSL(h);k.setHSL(h.h,h.s,clamp(h.l+l));return '#'+k.getHexString()};
/* cloth with stitched seams, folds and soft shading, drawn per colour */
const cc={};
export function cloth(c,kind='sleeve',o={}){const key=c+kind+JSON.stringify(o);if(cc[key])return cc[key];const r=rng(key.length*7+c.charCodeAt(2));
 const t=canvasTex(256,256,(g,S)=>{const G=g.createLinearGradient(0,0,0,S);G.addColorStop(0,tint(c,.05));G.addColorStop(.6,c);G.addColorStop(1,tint(c,-.06));g.fillStyle=G;g.fillRect(0,0,S,S);
  for(let i=0;i<900;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.035)':'rgba(255,255,255,.035)';g.fillRect(r()*S,r()*S,2,7)}
  const fold=(x,y,w,b)=>{g.lineCap='round';g.strokeStyle='rgba(0,0,0,.30)';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w/2,y+b,x+w,y-b*.3);g.stroke();g.strokeStyle='rgba(255,255,255,.26)';g.lineWidth=3;g.beginPath();g.moveTo(x,y+6);g.quadraticCurveTo(x+w/2,y+b+6,x+w,y-b*.3+6);g.stroke()};
  const n=kind==='pants'?4:5;for(let i=0;i<n;i++)fold(r()<.5?0:S*.35+r()*30,30+i*(200/n)+r()*18,S*(.35+r()*.3),12+r()*16);
  if(kind==='pants'){g.strokeStyle='rgba(255,255,255,.3)';g.setLineDash([9,6]);g.lineWidth=3;g.beginPath();g.moveTo(24,0);g.lineTo(24,S);g.stroke();g.setLineDash([]);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=4;g.strokeRect(150,30,80,74)}
  if(o.band){g.fillStyle=o.band;g.fillRect(0,170,S,16);g.fillRect(0,196,S,8)}
  if(o.star){g.fillStyle=o.star;g.beginPath();for(let i=0;i<10;i++){const R=i%2?17:40,A=i/10*6.283-1.57;g.lineTo(128+Math.cos(A)*R,84+Math.sin(A)*R)}g.fill()}});
 return cc[key]=new THREE.MeshStandardMaterial({map:t,roughness:o.leather?.42:.82})}
/* detailed jacket / hoodie / uniform front */
function front(o){return canvasTex(512,512,(g,S)=>{const c=o.top;g.fillStyle=c;g.fillRect(0,0,S,S);const G=g.createLinearGradient(0,0,0,S);G.addColorStop(0,'rgba(255,255,255,.10)');G.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=G;g.fillRect(0,0,S,S);
  const st=(p,w,col,dash)=>{g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])};
  const poly=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()};
  if(o.style==='jacket'||o.style==='uniform'){poly([[160,0],[352,0],[290,330],[222,330]],o.shirt||'#f4efe4');
   if(o.tie){poly([[236,0],[276,0],[268,44],[244,44]],tint(o.tie,-.08));poly([[244,44],[268,44],[284,250],[256,300],[228,250]],o.tie);for(let i=0;i<4;i++)st([[232,100+i*46],[282,80+i*46]],7,'rgba(255,255,255,.35)')}
   else{st([[256,10],[256,330]],4,'rgba(0,0,0,.3)')}
   for(const s of[0,1]){const m=p=>p.map(([x,y])=>[s?S-x:x,y]);poly(m([[96,0],[168,0],[226,330],[150,190],[176,150],[104,120]]),o.lapel||tint(c,-.09));st(m([[168,0],[226,330]]),6,'rgba(0,0,0,.45)');st(m([[96,0],[104,120],[176,150],[150,190],[222,330]]),4,'rgba(255,255,255,.35)')}
   st([[256,330],[256,512]],6,'rgba(0,0,0,.5)');for(const y of[360,430]){g.fillStyle=o.trim;g.beginPath();g.arc(278,y,11,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(275,y-3,4,0,7);g.fill()}
   for(const s of[0,1]){const x=s?340:62;g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=5;g.strokeRect(x,376,110,84);g.fillStyle=tint(c,-.06);g.fillRect(x,376,110,26);st([[x+6,408],[x+104,408]],3,'rgba(255,255,255,.4)',[8,6])}
   if(o.crest){g.fillStyle=o.trim;g.beginPath();g.moveTo(360,190);g.lineTo(424,190);g.lineTo(424,232);g.quadraticCurveTo(420,262,392,274);g.quadraticCurveTo(364,262,360,232);g.fill();g.fillStyle=o.crest;g.beginPath();for(let i=0;i<10;i++){const R=i%2?9:22,A=i/10*6.283-1.57;g.lineTo(392+Math.cos(A)*R,228+Math.sin(A)*R)}g.fill()}}
  if(o.style==='hoodie'){poly([[176,0],[336,0],[300,70],[212,70]],tint(c,-.13));st([[176,0],[212,70],[300,70],[336,0]],6,'rgba(0,0,0,.35)');for(const x of[226,286]){st([[x,66],[x+(x<256?-6:6),176]],8,'#e9e2d2');g.fillStyle='#cfc6b2';g.fillRect(x-(x<256?12:0),170,12,22)}
   poly([[120,300],[392,300],[432,420],[432,470],[80,470],[80,420]],tint(c,-.05));st([[120,300],[392,300],[432,420],[432,470],[80,470],[80,420],[120,300]],5,'rgba(0,0,0,.35)');st([[128,310],[384,310]],3,'rgba(255,255,255,.35)',[9,6]);
   const p=(x,y,w,f,a)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=f;g.fillRect(-w/2,-w/2,w,w);g.strokeStyle='rgba(255,244,214,.85)';g.setLineDash([8,6]);g.lineWidth=4;g.strokeRect(-w/2+5,-w/2+5,w-10,w-10);g.restore()};p(136,230,74,o.patch||'#b9783f',.16);p(372,150,58,o.patch2||'#7d9150',-.2)}
  for(let i=0;i<5;i++){const y=60+i*92,s=i%2;st([[s?S:0,y],[s?S-90:90,y+24]],5,'rgba(0,0,0,.22)');st([[s?S:0,y+7],[s?S-90:90,y+31]],3,'rgba(255,255,255,.2)')}
  st([[0,500],[S,500]],16,o.trim)})}
export class Char{
 constructor(o){this.o=o;const R=this.root=new THREE.Group(),sk=o.skin;this.hip=new THREE.Group();this.hip.position.y=1.26;R.add(this.hip);const T=this.torso=new THREE.Group();this.hip.add(T);
  const TH=1.32;const b=box(1.3,TH,.68,cloth(o.top,'sleeve',{leather:o.leather}),.055,3);b.position.y=TH/2;T.add(b);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.24),new THREE.MeshStandardMaterial({map:front(o),roughness:o.leather?.42:.8}));f.position.set(0,TH/2,.3415);f.receiveShadow=true;T.add(f);
  if(o.coat){const M=cloth(o.top,'pants',{leather:o.leather});for(const s of[-1,1]){const p=box(.6,.75,.12,M,.03,2);p.geometry.translate(0,-.36,0);p.position.set(s*.34,.06,-.32);p.rotation.x=.12;T.add(p);const q=box(.14,.72,.62,M,.03,2);q.geometry.translate(0,-.35,0);q.position.set(s*.62,.06,0);q.rotation.z=s*.1;T.add(q)}}
  if(o.collar){for(const s of[-1,1]){const c=box(.5,.34,.13,o.collar,.03,2);c.position.set(s*.36,TH+.08,.26);c.rotation.set(-.35,s*-.5,s*.2);T.add(c)}const c=box(1.05,.42,.14,o.collar,.04,2);c.position.set(0,TH+.12,-.3);c.rotation.x=.14;T.add(c)}
  if(o.hood){const c=box(1.12,.52,.4,cloth(o.top),.16,3);c.position.set(0,TH-.02,-.42);T.add(c)}
  if(o.scarf){const M=cloth(o.scarf,'sleeve',{band:tint(o.scarf,.16)});const s=box(1.0,.3,.92,M,.12);s.position.y=TH+.04;T.add(s);const t=this.scarfT=box(.32,.86,.1,M,.04);t.geometry.translate(0,-.4,0);t.position.set(.3,TH,.43);T.add(t)}
  if(o.cape){const g=new THREE.PlaneGeometry(1.45,2.3,6,10);g.translate(0,-1.15,0);this.cape=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:o.cape,roughness:.7,side:2}));this.cape.castShadow=true;this.cape.position.set(0,TH,-.4);T.add(this.cape);this.capeP=g.attributes.position.array.slice()}
  if(o.chain){const m=mat('#ffcb45',.25,{metalness:.8});for(let i=0;i<9;i++){const a=(i/8-.5)*2.2;const k=new THREE.Mesh(new THREE.TorusGeometry(.055,.02,6,10),m);k.position.set(Math.sin(a)*.32,TH-.12-Math.cos(a)*.22,.37);k.rotation.z=a;T.add(k)}}
  this.head=new THREE.Group();this.head.position.y=TH;T.add(this.head);const hd=box(1.08,1.0,1.02,mat(sk,.5),.27,6);hd.position.y=.53;this.head.add(hd);
  this.fc=document.createElement('canvas');this.fc.width=this.fc.height=512;this.ft=new THREE.CanvasTexture(this.fc);this.ft.colorSpace=THREE.SRGBColorSpace;this.ft.minFilter=THREE.LinearMipmapLinearFilter;this.ft.anisotropy=4;
  this.fm=new THREE.MeshStandardMaterial({map:this.ft,transparent:true,roughness:.45,polygonOffset:true,polygonOffsetFactor:-2});this.fp=new THREE.Mesh(new THREE.PlaneGeometry(.94,.94),this.fm);this.fp.position.set(0,.5,.516);this.fp.receiveShadow=true;this.head.add(this.fp);
  const H=this.hair=hair(o.hair,o.hairC,o.seed||3);H.scale.set(.97,1,1);H.position.y=.0;this.head.add(H);
  if(o.glasses){const m=mat(o.glasses,.3);for(const s of[-1,1]){const g=new THREE.Mesh(new THREE.TorusGeometry(.17,.028,8,20),m);g.position.set(s*.215,.6,.545);this.head.add(g)}const k=box(.12,.03,.03,o.glasses,.01,1);k.position.set(0,.62,.55);this.head.add(k)}
  this.arm=[];this.leg=[];const SM=cloth(o.sleeve||o.top,'sleeve',{leather:o.leather,band:o.band}),PM=cloth(o.pants,'pants');
  for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*.965,TH-.2,0);T.add(a);const u=box(.6,1.02,.64,SM,.055);u.position.y=-.31;a.add(u);const cf=box(.63,.1,.67,o.trim,.03,2);cf.position.y=-.8;a.add(cf);const h=box(.56,.34,.6,mat(sk,.5),.07);h.position.y=-.98;a.add(h);const g=new THREE.Group();g.position.y=-1.08;a.add(g);a.grip=g;this.arm.push(a);
   const l=new THREE.Group();l.position.set(s*.325,0,0);this.hip.add(l);const p=box(.62,.98,.64,PM,.05);p.position.y=-.48;l.add(p);const sh=box(.65,.26,.78,mat(o.shoe||'#3b2b28',.45),.07);sh.position.set(0,-1.07,.06);l.add(sh);const so=box(.67,.09,.81,'#c9bfb0',.025,1);so.position.set(0,-1.215,.06);l.add(so);const la=box(.3,.05,.2,'#f4ead8',.02,1);la.position.set(0,-.93,.36);l.add(la);this.leg.push(l)}
  this.reset()}
 reset(){this.root.visible=false;this.root.position.set(0,0,0);this.root.rotation.set(0,0,0);this.root.scale.setScalar(1);this.hip.position.y=1.26;this.hip.rotation.set(0,0,0);this.torso.rotation.set(0,0,0);this.torso.scale.set(1,1,1);this.head.rotation.set(0,0,0);this.head.position.y=1.32;this.arm.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.06));this.leg.forEach(l=>l.rotation.set(0,0,0));this.f={eye:'open',mouth:'flat',iris:this.o.iris,browC:this.o.browC||'#2a1d1a'}}
 at(x,y,z,ry=0){this.root.visible=true;this.root.position.set(x,y,z);this.root.rotation.y=ry;return this}
 face(o){Object.assign(this.f,o);return this}
 idle(t,k=1,ph=0){const s=Math.sin(t*2.6+ph);this.torso.scale.y=1+.01*s*k;this.head.rotation.z+=.02*Math.sin(t*1.7+ph)*k;this.arm[0].rotation.z-=.025*(1+s)*k;this.arm[1].rotation.z+=.025*(1+s)*k;return this}
 walk(d,amp=.7){const a=Math.sin(d);this.leg[0].rotation.x=a*amp;this.leg[1].rotation.x=-a*amp;this.arm[0].rotation.x=-a*amp*.8;this.arm[1].rotation.x=a*amp*.8;this.hip.position.y=1.26-.1*Math.abs(a)*amp;this.torso.rotation.y=a*.07;this.hip.rotation.z=Math.cos(d)*.025;return this}
 kneel(k){this.hip.position.y=lerp(1.26,.4,k);this.leg[0].rotation.x=this.leg[1].rotation.x=lerp(0,1.5,k);return this}
 hold(k=1,h=0){this.arm[0].rotation.set(-1.28*k-h,0,.16*k);this.arm[1].rotation.set(-1.28*k-h,0,-.16*k);return this}
 finish(t,talk){const f=this.f;f.blink=((t*.9+(this.o.seed||1)*.37)%2.7)<.12&&f.eye==='open';if(talk!=null)f.open=talk;const k=JSON.stringify(f);if(k!==this.k){this.k=k;drawFace(this.fc.getContext('2d'),512,f);this.ft.needsUpdate=true}
  this.fm.emissive.set(f.glow?'#b46bff':'#000');this.fm.emissiveMap=f.glow?this.ft:null;this.fm.emissiveIntensity=f.glow?7*f.glow:0;if(!!f.glow!==this.g){this.g=!!f.glow;this.fm.needsUpdate=true}
  if(this.cape){const p=this.cape.geometry.attributes.position,q=this.capeP,w=this.wind||.5;for(let i=0;i<p.count;i++){const y=-q[i*3+1]/2.3;p.setZ(i,-(y*.25+Math.sin(t*5-y*4+q[i*3]*1.5)*.13*y*w*2+y*y*.5*w));p.setX(i,q[i*3]*(1+y*.25))}p.needsUpdate=true;this.cape.geometry.computeVertexNormals()}
  if(this.scarfT)this.scarfT.position.set(this.scarfUp?.5:.3,1.32,this.scarfUp?-.62:.43);if(this.scarfT)this.scarfUp?this.scarfT.rotation.set(3.0+.16*Math.sin(t*3.2),0,.42+.2*Math.sin(t*2.7)):this.scarfT.rotation.set(-.1-.08*Math.sin(t*3.2)-(this.sw||0)*.5,0,.1+.07*Math.sin(t*2.7))}
}
/* ---------- beasts ---------- */
export class Beast{
 constructor(o){this.o=o;const R=this.root=new THREE.Group();const B=mat(o.body,.55),D=mat(o.dark,.6),U=mat(o.belly,.7),E=new THREE.MeshBasicMaterial({color:new THREE.Color(o.eye).multiplyScalar(4)}),W=mat('#fff6e2',.35);this.E=E;
  const M=(p,w,h,d,m,x,y,z,r=.12,rx=0,ry=0,rz=0)=>{const b=box(w,h,d,m,r,2);b.position.set(x,y,z);b.rotation.set(rx,ry,rz);p.add(b);return b};
  const cone=(p,r,h,m,x,y,z,rx=0,rz=0,n=4)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,n),m);c.position.set(x,y,z);c.rotation.set(rx,0,rz);c.castShadow=true;p.add(c);return c};
  const body=this.body=new THREE.Group();body.position.y=2.0;R.add(body);const dr=o.kind==='dragon';
  M(body,1.35,1.25,2.7,B,0,0,-.3);M(body,1.65,1.6,1.3,B,0,.12,.85,.18);M(body,1.1,.3,2.9,U,0,-.62,0,.1);M(body,1.5,1.35,.9,B,0,.02,-1.35,.16);
  for(let i=0;i<(dr?7:5);i++)cone(body,.16,.5-(Math.abs(i-2)*.03),D,0,.86-(i>1?.14:0),.95-i*.45,-.35);
  const n=this.neck=new THREE.Group();n.position.set(0,.55,1.25);body.add(n);let hp=n;
  if(dr){M(n,1.0,1.2,.95,B,0,.4,.1,.15,.3);const n2=this.neck2=new THREE.Group();n2.position.set(0,.95,.3);n.add(n2);M(n2,.85,1.1,.8,B,0,.4,0,.15,.05);cone(n2,.13,.45,D,0,.6,-.5,-1.2);hp=n2}else M(n,1.15,1.0,1.0,B,0,.25,.05,.2,.35);
  const h=this.head=new THREE.Group();h.position.set(0,dr?1.05:.75,dr?.1:.45);hp.add(h);M(h,1.25,1.05,1.15,B,0,.1,.1,.2);M(h,.86,.52,.95,B,0,-.06,.95,.12);M(h,.4,.16,.2,D,0,.2,1.4,.05);
  const j=this.jaw=new THREE.Group();j.position.set(0,-.34,.4);h.add(j);M(j,.8,.2,1.0,B,0,-.06,.48,.07);M(j,.6,.06,.8,mat('#b8324a',.4),0,.06,.45,.02);
  for(const s of[-1,1]){for(let i=0;i<4;i++){cone(h,.055,i===3?.3:.2,W,s*.34,-.38,.62+i*.24,Math.PI,0);cone(j,.05,.18,W,s*.32,.1,.35+i*.2)}
   const e=M(h,.34,.17,.06,E,s*.36,.3,.68,.03,0,s*.25,s*.32);M(h,.46,.14,.2,D,s*.38,.47,.64,.04,0,s*.2,s*.36);
   if(dr){let x=s*.42,y=.6,z=-.2,a=.5;for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.13-i*.03,.17-i*.03,.5,6),W);c.position.set(x,y,z);c.rotation.set(-a,0,-s*.25);c.castShadow=true;h.add(c);y+=.38*Math.cos(a);z-=.42*Math.sin(a);x+=s*.09;a+=.12}cone(h,.12,.4,D,s*.72,0,-.1,-1.2,-s*.9)}
   else{const e=cone(h,o.kind==='lion'?.22:.24,o.kind==='lion'?.36:.75,B,s*.42,o.kind==='lion'?.72:.88,-.1,-.1,-s*.2);cone(h,.13,o.kind==='lion'?.2:.5,U,s*.42,o.kind==='lion'?.7:.84,.02,-.1,-s*.2)}}
  if(o.kind==='lion'){const r=rng(5);for(let k=0;k<3;k++)for(let i=0;i<15;i++){const a=i/15*6.283+k*.2,q=.62+k*.14;const c=cone(h,.24,.95+r()*.25,k%2?D:mat(o.mane,.7),Math.cos(a)*q,.08+Math.sin(a)*q,.1-k*.32,-.5-k*.25,0,5);c.rotation.set(0,0,a-Math.PI/2);c.rotateX(-.5-k*.2)}}
  if(o.kind==='wolf'){const r=rng(8);for(let i=0;i<22;i++){const s=i%2?1:-1;const c=cone(n,.2,.6+r()*.2,i%3?B:D,s*(.35+r()*.35),.2+r()*.55,-.25+r()*.5,-1.9-r()*.4,s*.4,5)}for(const s of[-1,1])for(let i=0;i<3;i++)cone(h,.16,.45,U,s*.62,-.05-i*.14,-.1-i*.06,-.4,-s*(1.9+i*.15),5)}
  this.leg=[];for(const[sx,z]of[[-1,.95],[1,.95],[-1,-1.35],[1,-1.35]]){const l=new THREE.Group();l.position.set(sx*.62,-.2,z);body.add(l);M(l,.6,.95,.72,B,0,-.35,0,.14);const k=new THREE.Group();k.position.y=-.75;l.add(k);M(k,.44,.95,.48,B,0,-.4,0,.1);M(k,.58,.28,.8,D,0,-.9,.14,.09);for(let i=-1;i<2;i++)cone(k,.06,.24,W,i*.18,-.95,.6,1.4);l.k=k;this.leg.push(l)}
  this.tail=[];let tp=body,ty=.25,tz=-1.75;for(let i=0;i<6;i++){const g=new THREE.Group();g.position.set(0,ty,tz);tp.add(g);const w=(dr?.62:.42)-i*(dr?.09:.03);M(g,w,w,.75,i===5&&!dr?D:B,0,0,-.33,.1);if(dr)cone(g,.1,.32,D,0,w*.7,-.3,-.3);this.tail.push(g);tp=g;ty=0;tz=-.62}
  if(dr)cone(this.tail[5],.34,.8,D,0,0,-1.0,-1.57,0,4);
  this.wing=[];if(dr){const mm=new THREE.MeshStandardMaterial({color:o.wing,roughness:.6,side:2});for(const s of[-1,1]){const g=new THREE.Group();g.position.set(s*.6,.75,.5);body.add(g);const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(1.6,2.1);sh.lineTo(4.6,1.5);sh.quadraticCurveTo(3.7,.9,3.9,-.4);sh.quadraticCurveTo(3.0,-.0,2.6,-1.3);sh.quadraticCurveTo(1.9,-.5,1.2,-1.5);sh.quadraticCurveTo(.8,-.7,0,-1.1);const ge=new THREE.ShapeGeometry(sh,8);if(s<0)ge.scale(-1,1,1);const w=new THREE.Mesh(ge,mm);w.castShadow=w.receiveShadow=true;g.add(w);
    const bone=(x0,y0,x1,y1,r)=>{const L=Math.hypot(x1-x0,y1-y0),c=new THREE.Mesh(new THREE.CylinderGeometry(r*.6,r,L,6),B);c.position.set(s*(x0+x1)/2,(y0+y1)/2,0);c.rotation.z=-s*Math.atan2(x1-x0,y1-y0);c.castShadow=true;g.add(c)};bone(0,0,1.6,2.1,.16);bone(1.6,2.1,4.6,1.5,.12);bone(1.6,2.1,3.9,-.4,.07);bone(1.6,2.1,2.6,-1.3,.07);bone(1.6,2.1,1.2,-1.5,.07);cone(g,.1,.45,W,s*1.6,2.35,0);this.wing.push(g)}}
  this.reset()}
 reset(){this.root.visible=false;this.root.rotation.set(0,0,0);this.root.scale.setScalar(1);this.body.position.y=2.0;this.body.rotation.set(0,0,0);this.neck.rotation.set(0,0,0);if(this.neck2)this.neck2.rotation.set(0,0,0);this.head.rotation.set(0,0,0);this.jaw.rotation.x=.08;this.leg.forEach(l=>{l.rotation.set(0,0,0);l.k.rotation.set(0,0,0)});this.tail.forEach((g,i)=>g.rotation.set(i?0:-.25,0,0));this.wing.forEach((g,i)=>g.rotation.set(0,(i?1:-1)*.35,(i?1:-1)*0))}
 at(x,y,z,ry=0,s=1){this.root.visible=true;this.root.position.set(x,y,z);this.root.rotation.y=ry;this.root.scale.setScalar(s);return this}
 idle(t,ph=0){this.body.position.y+=.04*Math.sin(t*2.2+ph);this.neck.rotation.x+=.05*Math.sin(t*1.8+ph);this.head.rotation.z+=.04*Math.sin(t*1.3+ph);this.tail.forEach((g,i)=>{g.rotation.y+=.22*Math.sin(t*2.6-i*.6+ph)});this.wing.forEach((g,i)=>{g.rotation.z+=(i?1:-1)*.1*Math.sin(t*2.4+ph)});return this}
 roar(k,t=0){this.jaw.rotation.x=.08+.8*k;this.head.rotation.x-=.1*k;this.neck.rotation.x-=.05*k;this.head.rotation.z+=.03*Math.sin(t*50)*k;return this}
 rear(k){this.body.rotation.x=-.6*k;this.body.position.y+=1.0*k;this.leg[0].rotation.x=-.8*k;this.leg[1].rotation.x=-.5*k;this.leg[0].k.rotation.x=1.0*k;this.leg[1].k.rotation.x=.9*k;this.leg[2].rotation.x=.6*k;this.leg[3].rotation.x=.6*k;this.neck.rotation.x+=.55*k;this.head.rotation.x+=.3*k;return this}
 flap(k,t,f=6){this.wing.forEach((g,i)=>{g.rotation.z=(i?1:-1)*(.15+.6*Math.sin(t*f))*k;g.rotation.y=(i?1:-1)*.35*(1-k*.6)});return this}
 bow(k){this.body.rotation.x=.32*k;this.body.position.y-=.75*k;this.leg[0].rotation.x=-1.1*k;this.leg[1].rotation.x=-1.1*k;this.leg[0].k.rotation.x=.5*k;this.leg[1].k.rotation.x=.5*k;this.neck.rotation.x+=1.0*k;if(this.neck2)this.neck2.rotation.x+=.7*k;this.head.rotation.x-=.7*k;return this}
}
