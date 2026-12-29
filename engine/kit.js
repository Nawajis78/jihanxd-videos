import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {THREE,mergeGeometries,RoundedBoxGeometry};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const lerp=(a,b,t)=>a+(b-a)*t;
export const eo=x=>1-Math.pow(1-clamp(x),3);
export const back=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mc={};
export function mat(c,r=.72,o={}){const k=c+'|'+r+JSON.stringify(o);return mc[k]||(mc[k]=new THREE.MeshStandardMaterial({color:c,roughness:r,...o}))}
export function box(w,h,d,c,r=.08,seg=3,ro){const g=new RoundedBoxGeometry(w,h,d,seg,Math.min(r,w/2.01,h/2.01,d/2.01));const m=new THREE.Mesh(g,typeof c==='object'?c:mat(c,ro));m.castShadow=m.receiveShadow=true;return m}
export function canvasTex(w,h,f,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}

/* ---------- faces ---------- */
export function drawFace(g,S,f){
  g.clearRect(0,0,S,S);g.save();g.scale(S/256,S/256);g.lineCap='round';g.lineJoin='round';
  const ink='#1d1420',ex=58,ey=112;
  for(const s of[-1,1]){const x=128+s*ex;g.save();g.translate(x,ey);
    if(f.glow){g.fillStyle='#fff';g.beginPath();g.moveTo(-26*1,s>0?8:-12);g.lineTo(26,s>0?-12:8);g.lineTo(20,16);g.lineTo(-20,16);g.closePath();g.fill()}
    else if(f.eye==='happy'){g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.arc(0,12,20,Math.PI*1.1,Math.PI*1.9);g.stroke()}
    else if(f.eye==='tight'){g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.moveTo(-s*-18,-12);g.lineTo(-s*16,2);g.lineTo(s*18,16);g.stroke()}
    else if(f.eye==='closed'||f.blink){g.strokeStyle=ink;g.lineWidth=9;g.beginPath();g.moveTo(-19,4);g.quadraticCurveTo(0,13,19,4);g.stroke()}
    else{const w=f.eye==='wide'?25:f.eye==='tiny'?28:21,h=f.eye==='wide'?33:f.eye==='tiny'?34:f.eye==='half'?17:28,lx=(f.look||0)*6,ly=(f.lookY||0)*6;
      g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,w+4,h+4,0,0,7);g.fill();
      g.save();g.clip();g.fillStyle=f.iris||'#4b3423';const ir=f.eye==='tiny'?7:f.eye==='wide'?13:18;g.beginPath();g.ellipse(lx,ly+2,ir,ir*1.25,0,0,7);g.fill();
      if(ir>8){g.fillStyle='rgba(255,255,255,.34)';g.beginPath();g.ellipse(lx,ly+2+ir*.62,ir*.72,ir*.5,0,0,7);g.fill()}g.fillStyle=ink;g.beginPath();g.ellipse(lx,ly+2,ir*.6,ir*.85,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(lx+6,ly-7,5.5,0,7);g.fill();g.beginPath();g.arc(lx-6,ly+9,2.8,0,7);g.fill();if(f.water){g.fillStyle='rgba(120,205,255,'+.62*f.water+')';g.beginPath();g.ellipse(0,h+6,w+8,h*.72,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(lx-7,ly+12,6,4.5,0,0,7);g.fill();g.beginPath();g.arc(lx+9,ly+8,3.4,0,7);g.fill()}g.restore();
      g.strokeStyle=ink;g.lineWidth=8;g.beginPath();g.ellipse(0,0,w+4,h+4,0,Math.PI*1.08,Math.PI*1.92);g.stroke();
      if(f.eye==='half'){g.lineWidth=9;g.beginPath();g.moveTo(-w-4,-9);g.lineTo(w+4,-9);g.stroke()}}
    if(f.tear){g.fillStyle='#8fdcff';g.beginPath();g.ellipse(s*4,36+f.tear*34,7,11,0,0,7);g.fill()}
    if(f.stream){g.save();if(f.upTears)g.scale(1,-1);const L=78*Math.min(1,f.stream);g.fillStyle='rgba(150,218,255,.86)';g.strokeStyle='rgba(60,140,205,.75)';g.lineWidth=2.5;g.beginPath();g.moveTo(s*2-7,26);g.bezierCurveTo(s*2-9,26+L*.5,s*9-9,26+L*.6,s*9-9,26+L);g.arc(s*9,26+L,9,Math.PI,0,true);g.bezierCurveTo(s*9+9,26+L*.6,s*2+9,26+L*.5,s*2+7,26);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(s*9-3,24+L,2.5,4,0,0,7);g.fill();g.restore()}
    if(f.bags){g.strokeStyle='rgba(70,30,45,'+.55*f.bags+')';g.lineWidth=4.5;for(const q of[0,1]){g.beginPath();g.moveTo(-20+q*4,36+q*9);g.quadraticCurveTo(0,47+q*9,20-q*4,36+q*9);g.stroke()}}
    if(f.stress){g.strokeStyle='rgba(60,25,35,'+.6*f.stress+')';g.lineWidth=4;for(const q of[0,1,2]){g.beginPath();g.moveTo(s*(31+q*3),-6+q*13);g.lineTo(s*(41+q*4),-11+q*15);g.stroke()}}
    // brow
    g.strokeStyle=f.browC||ink;g.lineWidth=12;g.translate(0,-44-(f.browY||0));g.rotate(-s*(f.brow||0));g.beginPath();g.moveTo(-23,2);g.quadraticCurveTo(0,(f.brow||0)<-.3?-13:-7,23,2);g.stroke();g.restore()}
  if(f.stress){g.strokeStyle='rgba(60,25,35,'+.55*f.stress+')';g.lineWidth=4.5;for(const q of[0,1]){g.beginPath();g.moveTo(96+q*8,38-q*13);g.quadraticCurveTo(128,30-q*13,160-q*8,38-q*13);g.stroke()}for(const q of[-1,1]){g.beginPath();g.moveTo(128+q*8,80);g.lineTo(128+q*6,98);g.stroke()}}
  if(f.sweat){g.fillStyle='#8fdcff';g.strokeStyle='#3b8fc4';g.lineWidth=3;const x=222,y=70+f.sweat*46;g.beginPath();g.moveTo(x,y-20);g.quadraticCurveTo(x+16,y+6,x,y+13);g.quadraticCurveTo(x-16,y+6,x,y-20);g.fill();g.stroke()}
  if(f.blush){g.fillStyle='rgba(255,90,90,.38)';for(const s of[-1,1]){g.beginPath();g.ellipse(128+s*84,156,20,12,0,0,7);g.fill()}}
  const my=184,o=f.open||0;g.strokeStyle=ink;g.lineWidth=9;g.fillStyle='#5b1522';
  const m=f.mouth||'flat';
  if(m==='beard'){g.beginPath();g.ellipse(128,my+4,24,3+o*22,0,0,7);g.fill()}
  else if(m==='sob'||(o>.12&&(m==='frown'||m==='quiver'||m==='shout'))){const k=m==='sob'?Math.max(.55,o):o,W=m==='shout'?46:36,H=12+k*(m==='shout'?46:30);const p=new Path2D();p.moveTo(128-W,my+H*.5);p.quadraticCurveTo(128-W*.8,my-H*.55,128,my-H*.55);p.quadraticCurveTo(128+W*.8,my-H*.55,128+W,my+H*.5);p.quadraticCurveTo(128,my+H*.28,128-W,my+H*.5);p.closePath();g.fill(p);g.save();g.clip(p);g.fillStyle='#fff';g.fillRect(80,my-H*.6,96,9);g.fillStyle='#ff7d86';g.beginPath();g.ellipse(128,my+H*.45,20,9,0,0,7);g.fill();g.restore();g.stroke(p)}
  else if(m==='quiver'){g.beginPath();g.moveTo(98,my+8);g.bezierCurveTo(108,my-10,116,my+6,128,my-4);g.bezierCurveTo(140,my-12,148,my+6,158,my+8);g.stroke()}
  else if(m==='shout'){g.beginPath();g.moveTo(100,my+10);g.quadraticCurveTo(128,my-16,156,my+10);g.stroke()}
  else if(o>.12&&m!=='laugh'&&m!=='o'){g.beginPath();g.ellipse(128,my,26,6+o*24,0,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(110,my-6-o*20,36,7)}
  else if(m==='flat'){g.beginPath();g.moveTo(108,my);g.lineTo(148,my);g.stroke()}
  else if(m==='frown'){g.beginPath();g.moveTo(100,my+10);g.quadraticCurveTo(128,my-16,156,my+10);g.stroke()}
  else if(m==='smile'){g.beginPath();g.moveTo(98,my-6);g.quadraticCurveTo(128,my+20,158,my-6);g.stroke()}
  else if(m==='smirk'){g.beginPath();g.moveTo(104,my+4);g.quadraticCurveTo(140,my+14,162,my-12);g.stroke()}
  else if(m==='o'){g.beginPath();g.ellipse(128,my+4,17,22,0,0,7);g.fill();g.stroke()}
  else if(m==='teeth'){g.fillStyle='#fff';g.beginPath();g.roundRect(92,my-13,72,28,10);g.fill();g.stroke();g.lineWidth=4;g.beginPath();for(let i=1;i<5;i++){g.moveTo(92+i*14.4,my-13);g.lineTo(92+i*14.4,my+15)}g.moveTo(92,my+1);g.lineTo(164,my+1);g.stroke()}
  else if(m==='laugh'){const k=.75+.25*o,mp=new Path2D();mp.moveTo(82,my-16);mp.lineTo(174,my-16);mp.quadraticCurveTo(170,my+42*k,128,my+44*k);mp.quadraticCurveTo(86,my+42*k,82,my-16);mp.closePath();g.fill(mp);g.save();g.clip(mp);g.fillStyle='#fff';g.fillRect(80,my-18,100,15);g.fillStyle='#ff7d86';g.beginPath();g.ellipse(128,my+44*k,30,18,0,0,7);g.fill();g.restore();g.stroke(mp)}
  g.restore()}

/* ---------- hair ---------- */
function spike(len,w,c){const g=new THREE.ConeGeometry(w,len,5,1);g.translate(0,len/2,0);g.scale(1,1,.72);return g}
function hairGeo(list){const gs=[];for(const[x,y,z,rx,ry,rz,len,w]of list){const g=spike(len,w);g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(1,1,1)));gs.push(g)}return mergeGeometries(gs)}
export function hair(style,c,seed=1){const G=new THREE.Group(),r=rng(seed);const M=new THREE.MeshStandardMaterial({color:c,roughness:.6,flatShading:true});
  const add=(g)=>{const m=new THREE.Mesh(g,M);m.castShadow=m.receiveShadow=true;G.add(m);return m};
  const cap=(h=.34,y=.98,s=1.0)=>add(new RoundedBoxGeometry(1.24*s,h,1.16*s,3,.15)).position.set(0,y,0);
  const back=(h=.8)=>add(new RoundedBoxGeometry(1.2,h,.26,2,.1)).position.set(0,1-h/2,-.5);
  const l=[];
  if(style==='messy'){cap();back(.72);
    for(let i=0;i<9;i++){const x=-.52+i*.13;l.push([x,1.02,.5,2.75+r()*.25,0,(x)*.5+(r()-.5)*.3,.33+r()*.13,.17])}
    for(let j=0;j<3;j++)for(let i=0;i<7;i++)l.push([-.5+i*.167,1.0-j*.24,-.6,-2.85+r()*.1,0,(r()-.5)*.35,.5+r()*.12,.19]);
    for(let i=0;i<16;i++){const a=r()*6.28,q=.15+r()*.4;l.push([Math.sin(a)*q,1.06,Math.cos(a)*q,Math.cos(a)*1.0,0,-Math.sin(a)*1.0,.42+r()*.2,.2])}
    for(const s of[-1,1])for(let i=0;i<4;i++)l.push([s*.58,1,.36-i*.25,2.9,0,s*.18,.5+r()*.15,.16]);}
  if(style==='spiky'){cap(.3);back(.6);for(let j=0;j<3;j++)for(let i=0;i<7;i++)l.push([-.5+i*.167,1.0-j*.2,-.6,-2.8,0,(r()-.5)*.3,.45,.19]);
    for(let i=0;i<7;i++){const x=-.48+i*.16;l.push([x,1.0,.42,.35,0,-x*.9,.75+r()*.2-Math.abs(x)*.4,.2])}
    for(let j=0;j<3;j++)for(let i=0;i<6;i++){const x=-.45+i*.18;l.push([x,1.02,.15-j*.27,-.15-j*.35,0,-x*1.1,.62+r()*.2-Math.abs(x)*.3,.2])}
    for(const s of[-1,1])for(let i=0;i<3;i++)l.push([s*.6,1.0,.25-i*.27,3.0,0,s*.1,.38,.14])}
  if(style==='buns'){cap(.36);back(.75);for(const s of[-1,1]){const b=add(new THREE.IcosahedronGeometry(.34,1));b.position.set(s*.52,1.28,-.1)}
    for(let i=0;i<7;i++){const x=-.48+i*.16;l.push([x,1.02,.52,3.0,0,x*.25,.34+Math.abs(x)*.35,.15])}for(const s of[-1,1])l.push([s*.6,.95,.35,3.05,0,0,.7,.15])}
  if(style==='long'){cap(.36);back(1.5);for(let i=0;i<8;i++){const x=-.5+i*.143;l.push([x,1.02,.52,2.95,0,x*.5+.18,.34+r()*.12,.16])}
    for(const s of[-1,1])for(let i=0;i<3;i++)l.push([s*.62,1.0,.34-i*.28,3.1,0,0,1.25,.18]);
    for(let i=0;i<8;i++){const a=r()*6.28;l.push([Math.sin(a)*.3,1.08,Math.cos(a)*.3,Math.cos(a)*1.3,0,-Math.sin(a)*1.3,.4,.2])}}
  if(style==='curly'){for(let i=0;i<34;i++){const a=r()*6.28,e=r()*1.35;const b=add(new THREE.IcosahedronGeometry(.2+r()*.09,0));b.position.set(Math.sin(a)*Math.cos(e)*.62,.86+Math.sin(e)*.36,Math.cos(a)*Math.cos(e)*.55-.06);if(b.position.z>.38&&b.position.y<.98)b.position.y=1.04}cap(.3,.97,.96)}
  if(style==='granny'){cap(.34);back(.62);const b=add(new THREE.IcosahedronGeometry(.4,1));b.position.set(0,1.42,-.18);const k=add(new THREE.TorusGeometry(.3,.07,6,16));k.rotation.x=Math.PI/2;k.position.set(0,1.16,-.18);for(const s of[-1,1])for(let i=0;i<3;i++){const c=add(new THREE.IcosahedronGeometry(.17,1));c.position.set(s*.57,.86-i*.2,.2)}}
  if(style==='elder'){back(.8);cap(.22,.98,.99);
    for(let i=0;i<9;i++){const x=-.48+i*.12;l.push([x,.32,.54,2.95,0,x*.35,1.15-Math.abs(x)*1.0+r()*.15,.17])}
    for(let i=0;i<7;i++){const x=-.36+i*.12;l.push([x,.3,.63,2.9,0,x*.4,.75-Math.abs(x)*.8,.15])}
    for(const s of[-1,1]){l.push([s*.1,.42,.62,2.0,0,s*1.25,.4,.1]);for(let i=0;i<3;i++)l.push([s*.6,.95,.35-i*.28,3.1,0,0,.85,.16])}}
  if(style==='swoop'){cap(.34);back(.68);for(let i=0;i<8;i++){const x=-.56+i*.15;l.push([x,1.06,.5,2.5+r()*.1,0,.75+(r()-.5)*.2,.5-i*.022+r()*.07,.19])}
    for(let j=0;j<4;j++)for(let i=0;i<6;i++){const x=-.45+i*.18;l.push([x,1.08,.3-j*.25,-.35-j*.3,0,-.55-(r()*.3),.46+r()*.14,.2])}
    for(let j=0;j<2;j++)for(let i=0;i<7;i++)l.push([-.5+i*.167,.96-j*.24,-.6,-2.85,0,(r()-.5)*.35,.46+r()*.1,.19]);for(const s of[-1,1])for(let i=0;i<3;i++)l.push([s*.58,1,.32-i*.27,2.95,0,s*.14,.42+r()*.12,.16])}
  if(style==='slick'){cap(.3);back(.8);for(let j=0;j<5;j++)for(let i=0;i<6;i++){const x=-.5+i*.2;l.push([x,1.1-(j>3?.06:0),.5-j*.22,-1.25-j*.08,0,-.18-x*.2,.58+r()*.08,.21])}
    for(let i=0;i<9;i++){const x=.56-i*.14;l.push([x,1.12,.5,2.35+r()*.08,0,-.95+(r()-.5)*.12,.36+i*.022,.17])}for(let j=0;j<2;j++)for(let i=0;i<7;i++)l.push([-.5+i*.167,.94-j*.24,-.6,-2.85,0,(r()-.5)*.2,.46,.19]);for(const s of[-1,1])for(let i=0;i<3;i++)l.push([s*.59,.98,.26-i*.24,2.7,0,s*.08,.4,.14])}
  if(style==='pigtails'){cap(.36);back(.6);for(let i=0;i<8;i++){const x=-.5+i*.143;l.push([x,1.04,.52,2.98,0,x*.35,.32+Math.abs(x)*.3+r()*.06,.15])}
    for(const s of[-1,1]){const k=add(new THREE.IcosahedronGeometry(.13,1));k.position.set(s*.68,.98,-.12);for(let i=0;i<7;i++){const a=i/7*6.28;l.push([s*(.8+.1*Math.cos(a)),1.02+.08*Math.sin(a),-.12+.12*Math.sin(a),2.7+.25*Math.sin(a),0,s*(.55+.28*Math.cos(a)),.85+r()*.15,.17])}l.push([s*.58,.98,.34,3.05,0,0,.5,.13])}}
  if(style==='pigtailsUp'){cap(.36);back(.6);for(let i=0;i<8;i++){const x=-.5+i*.143;l.push([x,1.04,.52,2.98,0,x*.35,.32+Math.abs(x)*.3+r()*.06,.15])}
    for(const s of[-1,1]){const k=add(new THREE.IcosahedronGeometry(.13,1));k.position.set(s*.62,1.0,-.12);for(let i=0;i<7;i++){const a=i/7*6.28;l.push([s*(.66+.1*Math.cos(a)),1.0+.08*Math.sin(a),-.12+.12*Math.sin(a),.22*Math.sin(a),0,-s*(.38+.24*Math.cos(a)),.95+r()*.15,.17])}l.push([s*.58,.98,.34,3.05,0,0,.5,.13])}}
  if(l.length)add(hairGeo(l));return G}

/* ---------- characters ---------- */
export class Char{
  constructor(o){this.o=o;const R=this.root=new THREE.Group(),sk=o.skin;
    this.hip=new THREE.Group();this.hip.position.y=1.08;R.add(this.hip);
    const T=this.torso=new THREE.Group();this.hip.add(T);
    const b=box(1.12,1.16,.64,o.top,.12);b.position.y=.6;T.add(b);
    const hem=box(1.2,.2,.72,o.trim,.07);hem.position.y=.06;T.add(hem);
    if(o.belt){const bl=box(1.17,.14,.69,o.belt,.05);bl.position.y=.24;T.add(bl);const bk=box(.24,.22,.1,'#f2b632',.04,2,.35);bk.position.set(0,.24,.35);T.add(bk)}
    if(o.stripe){const s=box(.2,.95,.04,o.stripe,.015);s.position.set(0,.68,.325);T.add(s)}
    if(o.badge){const s=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.06,8),mat('#f7c23c',.3,{metalness:.5}));s.rotation.x=Math.PI/2;s.position.set(.32,.86,.34);T.add(s)}
    if(o.scarf){const s=box(.92,.24,.82,o.scarf,.11);s.position.y=1.2;T.add(s);const t=this.scarfT=box(.28,.72,.1,o.scarf,.04);t.geometry.translate(0,-.34,0);t.position.set(.26,1.16,.4);T.add(t)}
    if(o.collar){for(const s of[-1,1]){const c=box(.42,.16,.7,o.collar,.05);c.position.set(s*.3,1.18,.03);c.rotation.z=s*-.25;T.add(c)}}
    if(o.patch){const s=box(.24,.24,.03,o.patch,.01,1);s.position.set(-.28,.5,.325);s.rotation.z=.2;T.add(s);const q=box(.2,.2,.03,o.patch2||o.patch,.01,1);q.position.set(.3,.8,.325);q.rotation.z=-.15;T.add(q)}
    if(o.cape){const g=new THREE.PlaneGeometry(1.35,2.0,6,10);g.translate(0,-1.0,0);this.cape=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:o.cape,roughness:.8,side:2}));this.cape.castShadow=true;this.cape.position.set(0,1.18,-.36);T.add(this.cape);this.capeP=g.attributes.position.array.slice()}
    if(o.robe){const g=new THREE.CylinderGeometry(.62,.86,1.15,8);const s=new THREE.Mesh(g,mat(o.top));s.scale.z=.72;s.castShadow=s.receiveShadow=true;s.position.y=-.46;T.add(s);const h=new THREE.Mesh(new THREE.CylinderGeometry(.85,.9,.16,8),mat(o.trim,.5));h.scale.z=.72;h.position.y=-1.0;T.add(h)}
    this.head=new THREE.Group();this.head.position.y=1.26;T.add(this.head);
    const hd=box(1.14,1.02,1.04,sk,.24,5);hd.position.y=.52;this.head.add(hd);
    this.fc=document.createElement('canvas');this.fc.width=this.fc.height=o.face||512;this.ft=new THREE.CanvasTexture(this.fc);this.ft.colorSpace=THREE.SRGBColorSpace;this.ft.generateMipmaps=true;this.ft.minFilter=THREE.LinearMipmapLinearFilter;this.ft.anisotropy=4;
    this.fm=new THREE.MeshStandardMaterial({map:this.ft,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2});
    this.fp=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.0),this.fm);this.fp.position.set(0,.5,.526);this.fp.receiveShadow=true;this.head.add(this.fp);
    for(const s of[-1,1]){const e=box(.12,.24,.22,sk,.05,2);e.position.set(s*.6,.46,0);this.head.add(e)}
    this.head.add(this.hair=hair(o.hair,o.hairC,o.seed||3));
    if(o.crown){const c=new THREE.Group(),m=mat('#ffc83a',.25,{metalness:.7});const rg=new THREE.Mesh(new THREE.CylinderGeometry(.5,.46,.2,10,1,true),new THREE.MeshStandardMaterial({color:'#ffc83a',metalness:.7,roughness:.25,side:2}));c.add(rg);for(let i=0;i<5;i++){const a=i/5*6.28+.63,k=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,4),m);k.position.set(Math.sin(a)*.47,.2,Math.cos(a)*.47);c.add(k)}c.position.y=1.32;this.crown=c;this.head.add(c);c.visible=false}
    this.arm=[];this.leg=[];
    for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*.8,1.02,0);T.add(a);
      const u=box(.44,.72,.5,o.sleeve||o.top,.11);u.position.y=-.24;a.add(u);const cf=box(.48,.12,.54,o.trim,.04,2);cf.position.y=-.58;a.add(cf);
      const h=box(.38,.44,.42,sk,.13);h.position.y=-.82;a.add(h);const grip=new THREE.Group();grip.position.y=-.92;a.add(grip);a.grip=grip;this.arm.push(a);
      const l=new THREE.Group();l.position.set(s*.29,0,0);this.hip.add(l);const p=box(.5,.86,.56,o.pants,.1);p.position.y=-.4;l.add(p);const sh=box(.54,.3,.76,o.shoe||'#4a3226',.11);sh.position.set(0,-.93,.08);l.add(sh);const so=box(.56,.09,.79,'#f4ead8',.03,1);so.position.set(0,-1.04,.08);l.add(so);if(o.robe)p.visible=false;this.leg.push(l)}
    this.reset()}
  reset(){this.root.visible=false;this.root.position.set(0,0,0);this.root.rotation.set(0,0,0);this.root.scale.setScalar(1);this.hip.position.y=1.08;this.hip.rotation.set(0,0,0);this.torso.rotation.set(0,0,0);this.torso.scale.set(1,1,1);this.head.rotation.set(0,0,0);this.head.position.y=1.26;
    this.arm.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.1));this.leg.forEach(l=>l.rotation.set(0,0,0));this.f={eye:'open',mouth:'flat',iris:this.o.iris,browC:this.o.browC||'#2a1d1a'};this.noShadow=false;if(this.crown)this.crown.visible=false}
  at(x,y,z,ry=0){this.root.visible=true;this.root.position.set(x,y,z);this.root.rotation.y=ry;return this}
  face(o){Object.assign(this.f,o);return this}
  idle(t,k=1,ph=0){const s=Math.sin(t*2.6+ph);this.torso.scale.y=1+.012*s*k;this.head.position.y=1.26+.012*s*k;this.head.rotation.z+=.02*Math.sin(t*1.7+ph)*k;this.arm[0].rotation.z-=.03*(1+s)*k;this.arm[1].rotation.z+=.03*(1+s)*k;return this}
  walk(d,amp=.75){const a=Math.sin(d);this.leg[0].rotation.x=a*amp;this.leg[1].rotation.x=-a*amp;this.arm[0].rotation.x=-a*amp*.8;this.arm[1].rotation.x=a*amp*.8;this.hip.position.y=1.08-.1*Math.abs(a)*amp;this.torso.rotation.y=a*.08;this.hip.rotation.z=Math.cos(d)*.025;return this}
  kneel(k){this.hip.position.y=lerp(1.08,.34,k);this.leg[0].rotation.x=lerp(0,1.5,k);this.leg[1].rotation.x=lerp(0,1.5,k);return this}
  finish(t,talk){const f=this.f;f.blink=!f.noBlink&&((t*.9+(this.o.seed||1)*.37)%2.7)<.12&&f.eye==='open';if(talk!=null)f.open=talk;
    const k=JSON.stringify(f);if(k!==this.k){this.k=k;drawFace(this.fc.getContext('2d'),this.fc.width,f);this.ft.needsUpdate=true}
    this.fm.emissive.set(f.glow?'#b46bff':'#000');this.fm.emissiveMap=f.glow?this.ft:null;this.fm.emissiveIntensity=f.glow?7*f.glow:0;if(!!f.glow!==this.g){this.g=!!f.glow;this.fm.needsUpdate=true}
    if(this.cape){const p=this.cape.geometry.attributes.position,q=this.capeP,w=this.wind||.5;for(let i=0;i<p.count;i++){const y=-q[i*3+1]/2;p.setZ(i,-(y*.25+Math.sin(t*5-y*4+q[i*3]*1.5)*.13*y*w*2+y*y*.5*w));p.setX(i,q[i*3]*(1+y*.25))}p.needsUpdate=true;this.cape.geometry.computeVertexNormals()}
    if(this.scarfT)this.scarfT.rotation.set(-.1-.08*Math.sin(t*3.2)-(this.sw||0)*.5,0,.1+.07*Math.sin(t*2.7));
    const cs=!this.noShadow;if(cs!==this.cs){this.cs=cs;this.root.traverse(m=>{if(m.isMesh&&m!==this.fp)m.castShadow=cs})}}
}
