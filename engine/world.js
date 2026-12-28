import {THREE,mergeGeometries,RoundedBoxGeometry,box,mat,canvasTex,rng,hair,drawFace,lerp,clamp,ss} from './kit.js';
import {Char,Beast} from './char.js';import {buildSchool,buildStreet,buildRoom} from './sets.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;
export function buildWorld(scene){
 const W={};const U=W.U={time:{value:0},night:{value:0},ecl:{value:0},dusk:{value:0},sunDir:{value:V(-.42,.62,.66).normalize()}};
 // lights
 const sun=W.sun=new THREE.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.near=1;sc.far=90;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=3;scene.add(sun,sun.target);
 W.shadowBox=(c,s)=>{sc.left=-s;sc.right=s;sc.top=s;sc.bottom=-s;sc.updateProjectionMatrix();sun.target.position.copy(c);sun.position.copy(c).addScaledVector(U.sunDir.value,45);sun.target.updateMatrixWorld()};
 const hemi=W.hemi=new THREE.HemisphereLight('#bcd8ff','#c49a6c',1.2);scene.add(hemi);
 const rim=W.rim=new THREE.DirectionalLight('#ffd9a0',1.2);rim.position.set(9,9,-14);scene.add(rim);
 const pt=W.pt=new THREE.PointLight('#a35bff',0,30,1.6);scene.add(pt);
 scene.fog=new THREE.Fog('#bfd8ee',45,150);
 // sky
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,32,20),new THREE.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:U,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 d;uniform float time,night,ecl,dusk;uniform vec3 sunDir;${NOISE}
  void main(){vec3 v=normalize(d);float h=max(v.y,0.);
   vec3 day=mix(vec3(.95,.80,.62),vec3(.16,.42,.86),pow(h,.45));vec3 du=mix(vec3(1.25,.48,.22),vec3(.18,.13,.42),pow(h,.5));vec3 ni=mix(vec3(.20,.05,.34),vec3(.012,.008,.05),pow(h,.55));
   vec3 c=mix(day,du,dusk);
   float sd=dot(v,sunDir),an=acos(clamp(sd,-1.,1.));
   vec2 q=v.xz/(abs(v.y)+.25);float cl=smoothstep(.48,.8,fbm(q*1.6+time*.012));c=mix(c,mix(vec3(1.,.97,.93),vec3(1.2,.55,.4),dusk),cl*.75*smoothstep(.0,.25,h));
   c*=1.-.62*ecl;c+=vec3(1.,.75,.4)*(pow(max(sd,0.),18.)*.35+pow(max(sd,0.),220.)*1.2)*(1.-.75*ecl);
   c=mix(c,ni,night);
   float neb=fbm(q*1.1+3.+time*.01);c+=night*vec3(.30,.08,.55)*pow(neb,3.)*1.6;
   vec2 sp=vec2(atan(v.x,v.z)*38.,v.y*46.);float st=h21(floor(sp));vec2 sf=fract(sp)-.5;c+=night*step(.955,st)*smoothstep(.16,.0,length(sf))*(1.2+sin(time*3.+st*90.))*vec3(1.1,1.,1.4);
   float R=.105;float disc=smoothstep(R,R-.006,an);
   vec3 up=vec3(0,1,0),sx=normalize(cross(up,sunDir)),sy=cross(sunDir,sx);vec2 sl=vec2(dot(v,sx),dot(v,sy));
   vec2 mo=sl-vec2(mix(.30,.0,ecl),mix(.12,.0,ecl));float md=smoothstep(R*1.03,R*1.03-.006,length(mo));
   c=mix(c,mix(vec3(6.,4.6,2.6),vec3(3.4,2.5,1.3),ecl),disc);
   if(ecl>0.&&sd>0.){float a=atan(sl.y,sl.x);float ray=.55+.45*vn(vec2(a*5.,time*.6))+.3*vn(vec2(a*13.,time*.9));float co=night*exp(-max(an-R,0.)*mix(26.,13.,ray))*ray;c+=co*vec3(1.5,.8,2.3);c+=night*smoothstep(.016,.0,abs(an-R*1.01))*vec3(5.,3.,4.);c=mix(c,vec3(.012,.004,.03),md);}
   gl_FragColor=vec4(c,1.);}`}));scene.add(sky);W.sky=sky;
 const real=scene,AR=W.arena=new THREE.Group(),SH=new THREE.Group();W.lampM=new THREE.MeshStandardMaterial({color:'#ffe3ae',emissive:'#ffb752',emissiveIntensity:.3,roughness:.3});real.add(AR,SH);scene=AR;
 // ground
 const stoneTex=canvasTex(2048,2048,(g,S)=>{const r=rng(4);g.fillStyle='#d9bd92';g.fillRect(0,0,S,S);const c=S/2;for(let k=0;k<17;k++){const r0=k*60,r1=r0+60,n=Math.max(6,Math.round(k*5.2));for(let i=0;i<n;i++){const a=(i+(k%2)*.5)/n*6.2832,b=a+6.2832/n;const L=70+r()*11;g.fillStyle=`hsl(${34+r()*7},${36+r()*10}%,${L}%)`;g.beginPath();g.arc(c,c,r1-2.5,a+1.4/r1,b-1.4/r1);g.arc(c,c,r0+2.5,b-1.4/Math.max(r0,9),a+1.4/Math.max(r0,9),true);g.closePath();g.fill();g.strokeStyle='rgba(255,246,220,.5)';g.lineWidth=2.5;g.beginPath();g.arc(c,c,r1-5,a+.02,b-.02);g.stroke()}}
   for(let i=0;i<4200;i++){g.fillStyle=r()<.5?'rgba(120,85,50,.10)':'rgba(255,245,220,.13)';g.beginPath();g.arc(r()*S,r()*S,1+r()*5,0,7);g.fill()}});
 const gr=new THREE.Mesh(new THREE.CircleGeometry(20,64),new THREE.MeshStandardMaterial({map:stoneTex,roughness:.9}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;scene.add(gr);
 const grass=new THREE.Mesh(new THREE.CircleGeometry(170,40),mat('#7fae58',1));grass.rotation.x=-Math.PI/2;grass.position.y=-.06;SH.add(grass);
 // platform
 const pf=new THREE.Group();scene.add(pf);
 const cyl=(r0,r1,h,y,c,ro=.8)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,48),mat(c,ro));m.position.y=y;m.castShadow=m.receiveShadow=true;pf.add(m);return m};
 cyl(6.3,6.4,.25,.125,'#cdb48c');cyl(5.6,5.7,.3,.3,'#efe0c2');cyl(5.72,5.72,.07,.47,'#e9b23c',.35);
 const topT=canvasTex(1024,1024,(g,S)=>{const c=S/2;g.fillStyle='#f4e9d2';g.fillRect(0,0,S,S);g.translate(c,c);g.strokeStyle='#dca532';g.lineWidth=12;for(const r of[470,300,130]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}g.lineWidth=5;g.beginPath();g.arc(0,0,446,0,7);g.stroke();
   for(let i=0;i<16;i++){g.save();g.rotate(i/16*6.2832);g.fillStyle=i%2?'#dca532':'#4d5f94';g.beginPath();g.moveTo(-34,-150);g.lineTo(0,-285);g.lineTo(34,-150);g.closePath();g.fill();g.fillStyle='#d9c7a0';g.fillRect(-2,-440,4,130);g.fillStyle='#dca532';g.beginPath();g.arc(0,-375,i%2?10:20,0,7);g.fill();g.restore()}
   g.fillStyle='#4d5f94';g.beginPath();g.arc(0,0,112,0,7);g.fill();g.fillStyle='#ffcf57';for(let i=0;i<12;i++){g.save();g.rotate(i/12*6.2832);g.beginPath();g.moveTo(-13,-56);g.lineTo(0,-102);g.lineTo(13,-56);g.fill();g.restore()}g.beginPath();g.arc(0,0,50,0,7);g.fill()});
 const tp=new THREE.Mesh(new THREE.CircleGeometry(5.58,48),new THREE.MeshStandardMaterial({map:topT,roughness:.55}));tp.rotation.x=-Math.PI/2;tp.position.y=.512;tp.receiveShadow=true;scene.add(tp);W.topY=.512;
 // shadow wall
 const wall=new THREE.Group();wall.position.set(0,0,-19);scene.add(wall);
 const wt=canvasTex(1024,1024,(g,S)=>{const r=rng(8);g.fillStyle='#f3e4c6';g.fillRect(0,0,S,S);for(let y=0;y<16;y++)for(let x=-1;x<10;x++){const X=x*110+(y%2)*55;g.fillStyle=`hsl(${38+r()*5},${50+r()*10}%,${83+r()*6}%)`;g.beginPath();g.roundRect(X+2,y*64+2,106,60,8);g.fill()}g.translate(512,512);g.strokeStyle='rgba(205,155,70,.5)';g.lineWidth=6;for(const R of[470,430]){g.beginPath();g.arc(0,0,R,0,7);g.stroke()}for(let i=0;i<48;i++){g.rotate(6.2832/48);g.fillStyle='rgba(205,155,70,.5)';g.beginPath();g.moveTo(-8,-436);g.lineTo(0,-462);g.lineTo(8,-436);g.fill()}});
 const disc=new THREE.Mesh(new THREE.CircleGeometry(9.3,64),new THREE.MeshStandardMaterial({map:wt,roughness:.9}));disc.position.set(0,9.6,.62);disc.receiveShadow=true;wall.add(disc);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(9.5,.5,10,72),mat('#e8ae35',.35,{metalness:.35}));ring.position.set(0,9.6,.6);ring.castShadow=true;wall.add(ring);
 const slab=box(24,20,1.1,'#dcc498',.3,2);slab.position.set(0,9.2,0);wall.add(slab);
 const gold={metalness:.5};
 for(const s of[-1,1]){const p=box(3,23,3.4,'#ecdab4',.35,2);p.position.set(s*12.2,11,.5);wall.add(p);for(const y of[2.2,8,14,20]){const b=box(3.4,.7,3.8,'#4d5f94',.15,2);b.position.set(s*12.2,y,.5);wall.add(b)}const k=new THREE.Mesh(new THREE.ConeGeometry(2.5,4.6,4),mat('#3f5c9c',.6));k.rotation.y=Math.PI/4;k.position.set(s*12.2,24.8,.5);k.castShadow=true;wall.add(k);const o=new THREE.Mesh(new THREE.IcosahedronGeometry(.55,1),mat('#ffc83a',.3,gold));o.position.set(s*12.2,27.4,.5);wall.add(o)}
 const bm=box(27,1.5,3,'#ecdab4',.3,2);bm.position.set(0,20,.3);wall.add(bm);const sn=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,.7,24),mat('#ffc83a',.3,gold));sn.rotation.x=Math.PI/2;sn.position.set(0,21.6,1.2);wall.add(sn);for(let i=0;i<12;i++){const a=i/12*6.283,c=new THREE.Mesh(new THREE.ConeGeometry(.32,1.2,4),mat('#ffc83a',.3,gold));c.position.set(Math.sin(a)*2.4,21.6+Math.cos(a)*2.4,1.2);c.rotation.z=-a;wall.add(c)}
 // stands
 const v2=p=>new THREE.Vector2(...p);
 const prof=[[17.2,0],[17.2,1.7],[17.7,1.7],[17.7,1.3],[19.7,1.3],[19.7,2.5],[21.7,2.5],[21.7,3.7],[23.7,3.7],[23.7,4.9],[25.7,4.9],[25.7,8.2],[26.7,8.2],[26.7,0]].map(v2);
 const st=new THREE.MeshStandardMaterial({color:'#e6d1a8',roughness:.85,flatShading:true,side:2});
 const T0=.2,T1=2.36;
 for(const s of[0,1]){const m=new THREE.Mesh(new THREE.LatheGeometry(prof,40,s?-T1:T0,T1-T0),st);m.receiveShadow=m.castShadow=true;scene.add(m);
  const tr=new THREE.Mesh(new THREE.LatheGeometry([[17.05,1.7],[17.85,1.7],[17.85,1.95],[17.05,1.95],[17.05,1.7]].map(v2),40,s?-T1:T0,T1-T0),mat('#4d5f94',.6,{side:2}));tr.castShadow=true;scene.add(tr)}
 // banners and flags
 W.flags=[];const cols=['#c8413b','#3f6fb5','#e0a32e','#4f9a62','#8451a8'];
 let bi=0;for(const s of[-1,1])for(let a=T0+.14;a<T1;a+=.36){const th=s*a,c=cols[bi++%5];const g=new THREE.Group();g.position.set(Math.sin(th)*26.2,8,Math.cos(th)*26.2);g.rotation.y=th+Math.PI;scene.add(g);
   const po=new THREE.Mesh(new THREE.CylinderGeometry(.11,.13,6,6),mat('#8d6238'));po.position.y=3;po.castShadow=true;g.add(po);const fg=new THREE.PlaneGeometry(2.6,1.5,8,2);fg.translate(1.3,0,0);const f=new THREE.Mesh(fg,mat(c,.8,{side:2}));f.position.y=5.1;g.add(f);f.userData={p:fg.attributes.position.array.slice(),ph:bi};W.flags.push(f);
   const bn=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.25),new THREE.MeshStandardMaterial({roughness:.85,side:2,map:canvasTex(128,90,(q,w,h)=>{q.fillStyle=c;q.fillRect(0,0,w,h);q.strokeStyle='#ffd873';q.lineWidth=7;q.strokeRect(6,6,w-12,h-12);q.fillStyle='#ffe3a0';q.beginPath();for(let i=0;i<10;i++){const R=i%2?11:25,A=i/10*6.283-1.57;q.lineTo(64+Math.cos(A)*R,45+Math.sin(A)*R)}q.fill()})}));bn.position.set(Math.sin(th)*17.0,.92,Math.cos(th)*17.0);bn.rotation.y=th+Math.PI;scene.add(bn)}
 // towers, castle, gate
 W.castle=[];const tower=(x,z,r,h,c='#ead7b0',rc='#3f5c9c')=>{const g=new THREE.Group();g.position.set(x,0,z);const a=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.08,h,14),mat(c,.85));a.position.y=h/2;const b=new THREE.Mesh(new THREE.CylinderGeometry(r*1.22,r*1.05,h*.09,14),mat('#d8bf90',.85));b.position.y=h;const k=new THREE.Mesh(new THREE.ConeGeometry(r*1.4,r*2.7,14),mat(rc,.6));k.position.y=h+r*1.5;const o=new THREE.Mesh(new THREE.IcosahedronGeometry(r*.18,1),mat('#ffc83a',.3,gold));o.position.y=h+r*2.95;g.add(a,b,k,o);for(let i=0;i<3;i++)for(let j=0;j<5;j++){const w=box(r*.26,r*.62,.2,'#3a3f63',.1,2);const th=j/5*6.283;w.position.set(Math.sin(th)*r*1.03,h*(.35+i*.22),Math.cos(th)*r*1.03);w.rotation.y=th;g.add(w)}g.children.forEach(m=>{m.castShadow=m.receiveShadow=true});if(z<0)W.castle.push(g);scene.add(g)};
 tower(-19,-31,3.4,25);tower(19,-31,3.4,25);tower(-10,-39,4,33,'#f0dfbb','#4a6bb0');tower(10,-39,4,33,'#f0dfbb','#4a6bb0');tower(0,-46,5.4,42,'#f3e4c4','#3f5c9c');tower(-29,-22,2.6,17,'#ead7b0','#b4483e');tower(29,-22,2.6,17,'#ead7b0','#b4483e');tower(-6.4,27,2.3,14,'#ead7b0','#b4483e');tower(6.4,27,2.3,14,'#ead7b0','#b4483e');
 const arch=new THREE.Mesh(new THREE.TorusGeometry(4.2,.8,8,24,Math.PI),mat('#ead7b0',.85));arch.position.set(0,6,27);scene.add(arch);
 {const r=rng(21),g=[];for(let i=0;i<44;i++){const a=i/44*6.283,R=95+r()*45,h=18+r()*30;const c=new THREE.ConeGeometry(14+r()*12,h,5+Math.floor(r()*3),1);c.rotateY(r()*6);c.translate(Math.sin(a)*R,h/2-3,Math.cos(a)*R);g.push(c)}SH.add(new THREE.Mesh(mergeGeometries(g),new THREE.MeshStandardMaterial({color:'#7d9cc4',roughness:1,flatShading:true})))}
 {const r=rng(33),t=[],l=[];for(let i=0;i<70;i++){const a=r()*6.283,R=31+r()*34,x=Math.sin(a)*R,z=Math.cos(a)*R;if(Math.abs(x)<17&&z<0)continue;const s=1+r();const q=new THREE.CylinderGeometry(.35*s,.5*s,3*s,6);q.translate(x,1.5*s,z);t.push(q);for(let j=0;j<3;j++){const b=new THREE.IcosahedronGeometry((2.1-j*.45)*s,1);b.translate(x+(r()-.5)*s,(3.6+j*1.6)*s,z+(r()-.5)*s);l.push(b)}}scene.add(new THREE.Mesh(mergeGeometries(t),mat('#7a5434',1)));scene.add(new THREE.Mesh(mergeGeometries(l),new THREE.MeshStandardMaterial({color:'#5f9a4c',roughness:1,flatShading:true})))}
 {const r=rng(5),g=[];for(let i=0;i<9;i++){const a=(i/9+r()*.05)*6.283,R=105+r()*20,y=42+r()*30;for(let j=0;j<7;j++){const b=new THREE.IcosahedronGeometry(4+r()*5,1);b.scale(1.3,.75,1);b.translate(Math.sin(a)*R+(j-3)*5.4*Math.cos(a),y+(r()-.3)*4-Math.abs(j-3)*.9,Math.cos(a)*R-(j-3)*5.4*Math.sin(a));g.push(b)}}W.cloudM=new THREE.MeshStandardMaterial({color:'#fff',roughness:1,flatShading:true,emissive:'#a9b9d8',emissiveIntensity:.5,fog:false});W.clouds=new THREE.Mesh(mergeGeometries(g),W.cloudM);SH.add(W.clouds)}
 // crowd (instanced)
 const seats=[];const r=rng(77);for(const s of[-1,1])for(let k=0;k<4;k++){const R=18.75+k*2,y=1.3+k*1.2,da=1.5/R;for(let a=T0+.07+(k%2)*da*.5;a<T1-.04;a+=da){if(r()<.05)continue;seats.push({th:s*a,R,y,ph:r()*6.28,sp:.8+r()*.5,h:.92+r()*.14})}}
 const N=seats.length;const im=(g,m,cf)=>{const i=new THREE.InstancedMesh(g,m,N);i.castShadow=true;i.receiveShadow=true;i.frustumCulled=false;if(cf)for(let j=0;j<N;j++)i.setColorAt(j,new THREE.Color(cf(j)));scene.add(i);return i};
 const wm=()=>new THREE.MeshStandardMaterial({roughness:.8});const pick=a=>()=>a[Math.floor(r()*a.length)];
 const skins=['#f3c39b','#e9b185','#c98d5f','#8f5b3b','#ffd3ae'],shirts=['#d9534a','#3f78c0','#eab03a','#56a86b','#8f5fb8','#ef8b4a','#4fb3b0','#f0e6d2'],hairs=['#2b1d1a','#5b3420','#e0b04a','#b5532c','#3b3550','#7b3f86','#4b7f5c'];
 const sk=[...Array(N)].map(pick(skins)),tops=[...Array(N)].map(pick(shirts));
 const G={head:new RoundedBoxGeometry(1.14,1.0,1.02,2,.2),torso:new RoundedBoxGeometry(1.12,1.7,.64,1,.1),arm:new RoundedBoxGeometry(.42,1.0,.46,1,.09).translate(0,-.4,0),hand:new RoundedBoxGeometry(.36,.36,.4,1,.09).translate(0,-1.02,0)};
 const hg=['messy','spiky','curly'].map(s=>{const h=hair(s,'#fff',s.length);const l=[];h.children.forEach(m=>{m.updateMatrix();let g=m.geometry.clone().applyMatrix4(m.matrix);if(g.index)g=g.toNonIndexed();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);g.clearGroups();l.push(g)});return mergeGeometries(l)});
 const C=W.crowd={head:im(G.head,wm(),j=>sk[j]),torso:im(G.torso,wm(),j=>tops[j]),aL:im(G.arm,wm(),j=>tops[j]),aR:im(G.arm,wm(),j=>tops[j]),hL:im(G.hand,wm(),j=>sk[j]),hR:im(G.hand,wm(),j=>sk[j]),hair:hg.map(g=>im(g,new THREE.MeshStandardMaterial({roughness:.7,flatShading:true}),pick(hairs)))};
 const ftex={};for(const[k,f]of Object.entries({cheer:{eye:'happy',mouth:'laugh',open:1},calm:{eye:'open',mouth:'smile'},laugh:{eye:'tight',mouth:'laugh',open:1},shock:{eye:'wide',mouth:'o',browY:10}}))ftex[k]=canvasTex(128,128,g=>drawFace(g,128,{iris:'#3b2a22',browC:'#2a1d1a',...f}));
 C.face=im(new THREE.PlaneGeometry(1,1).translate(0,0,.515),new THREE.MeshStandardMaterial({map:ftex.calm,transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2}));C.face.castShadow=false;C.face.renderOrder=1;
 const all=[C.head,C.torso,C.aL,C.aR,C.hL,C.hR,C.face,...C.hair];
 const M=new THREE.Matrix4(),B=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),Z=new THREE.Matrix4().makeScale(0,0,0),one=V(1,1,1),p3=V(0,0,0);
 const L=(x,y,z,rx,ry,rz)=>{M.compose(p3.set(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),one);return M.premultiply(B)};
 W.setCrowd=(mode,t)=>{const vis=mode!=='none';all.forEach(m=>m.visible=vis);if(!vis)return;C.face.material.map=ftex[ftex[mode]?mode:'calm'];
  seats.forEach((s,i)=>{let jy=0,al=.12,ar=.12,ax=0,hx=0,hz=0,sw=0;const q=t*s.sp*7+s.ph;
   if(mode==='cheer'){jy=Math.abs(Math.sin(q))*.5;al=2.6+.3*Math.sin(q*1.3);ar=2.6+.3*Math.cos(q*1.2);hx=-.15}
   else if(mode==='laugh'){jy=Math.abs(Math.sin(q*1.4))*.12;const pt=i%3===0;ax=pt?-1.5:0;al=pt?0:.35;ar=.45;hx=-.28+.12*Math.sin(q*2.2);sw=.07*Math.sin(q)}
   else if(mode==='shock'){al=2.2;ar=2.2;ax=-.5;hx=.05;sw=.03*Math.sin(q*4);jy=.03*Math.sin(q*6)}
   else{sw=.025*Math.sin(q*.3);hz=.05*Math.sin(q*.25)}
   B.compose(p3.set(Math.sin(s.th)*s.R,s.y+jy,Math.cos(s.th)*s.R),Q.setFromEuler(E.set(0,s.th+Math.PI,sw)),V(s.h,s.h,s.h));
   C.torso.setMatrixAt(i,L(0,.85,0,0,0,0));C.head.setMatrixAt(i,L(0,2.22,0,hx,0,hz));C.face.setMatrixAt(i,L(0,2.2,0,hx,0,hz));L(0,1.7,0,hx,0,hz);C.hair.forEach((h,j)=>h.setMatrixAt(i,(i*7)%3===j?M:Z));
   C.aL.setMatrixAt(i,L(-.76,1.5,0,ax,0,-al));C.hL.setMatrixAt(i,M);C.aR.setMatrixAt(i,L(.76,1.5,0,mode==='laugh'?0:ax,0,ar));C.hR.setMatrixAt(i,M)});
  all.forEach(m=>m.instanceMatrix.needsUpdate=true)};
 scene=real;W.school=new THREE.Group();W.street=new THREE.Group();real.add(W.school,W.street);buildSchool(W.school,W);buildStreet(W.street,W);W.room=new THREE.Group();real.add(W.room);buildRoom(W.room,W);W.room.visible=false;
 // creeping darkness on the ground
 W.darkU={time:U.time,k:{value:0},c:{value:new THREE.Vector2(0,0)}};
 const dk=W.dark=new THREE.Mesh(new THREE.CircleGeometry(16.9,64),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:W.darkU,vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float time,k;uniform vec2 c;${NOISE}
  void main(){vec2 q=p-c;float r=length(q);vec2 dir=q/max(r,.001);float n=fbm(dir*3.4+vec2(sin(r*.6-time*1.4)*.2,r*.18-time*.4));float n2=fbm(dir*9.+vec2(r*.5-time*.9,0.));float R=mix(17.5,.9,k);float e=r-R-(n-.48)*9.*smoothstep(0.,6.,r)*(1.-k*.45)-(n2-.5)*2.4*smoothstep(0.,3.,r);
  float m=smoothstep(0.,.5,e);float ln=smoothstep(.38,.0,abs(e-.1));vec3 col=mix(vec3(.012,.003,.03),vec3(.10,.02,.22),fbm(p*.7+time*.5)*.8);col+=ln*vec3(1.5,.45,3.2);gl_FragColor=vec4(col,max(m*.97,ln)*smoothstep(0.,.05,k));}`}));dk.rotation.x=-Math.PI/2;dk.position.y=.535;dk.renderOrder=1;scene.add(dk);
 // titan made of night sky
 const TU=W.titanU={time:U.time,res:{value:new THREE.Vector2(1080*(window.PXS||1),1920*(window.PXS||1))}};
 const tm=new THREE.ShaderMaterial({uniforms:TU,fog:false,vertexShader:`varying vec3 n,v,w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;v=normalize(cameraPosition-q.xyz);n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 n,v,w;uniform float time;uniform vec2 res;${NOISE}
  void main(){vec2 s=gl_FragCoord.xy/res.y;float f=pow(1.-max(dot(normalize(n),normalize(v)),0.),2.4);float neb=fbm(s*5.+vec2(time*.03,-time*.05));float neb2=fbm(s*11.-time*.05);
  vec3 c=vec3(.008,.004,.026)+vec3(.16,.03,.36)*pow(neb,2.6)*1.7+vec3(.02,.10,.32)*pow(neb2,4.)*1.6;
  vec2 g=s*70.;float h=h21(floor(g));vec2 p=fract(g)-.5;c+=step(.93,h)*smoothstep(.22,0.,length(p))*vec3(1.3,1.1,1.8)*(.7+.6*sin(time*4.+h*80.));vec2 g2=s*30.;float h2=h21(floor(g2)+9.);p=fract(g2)-.5;c+=step(.965,h2)*(smoothstep(.13,0.,length(p))*2.5+smoothstep(.45,0.,length(p))*.18)*vec3(1.2,1.1,2.);
  float key=max(dot(normalize(n),normalize(vec3(-.5,.7,.5))),0.);c+=vec3(.12,.06,.26)*key*.5;c+=f*vec3(1.1,.34,2.6)*(.75+.35*neb2);
  c=mix(vec3(.05,.012,.10),c,smoothstep(-2.,14.,w.y));gl_FragColor=vec4(c,1.);}`});
 const T=W.titan=new THREE.Group();scene.add(T);const tb=(w,h,d,x,y,z,r=1.2,p=T,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01)),tm);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);p.add(m);return m};
 tb(24,26,13,0,14,0,3);tb(17,6,12,0,28,0,2.6);for(const s of[-1,1]){tb(12,10,13,s*16.5,24,1,3,T,0,0,s*-.18);for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(2-i*.3,8-i*1.2,5),tm);c.position.set(s*(12.5+i*4),31-i*1.2,-1);c.rotation.z=-s*(.3+i*.28);T.add(c)}}
 const H=W.titanHead=new THREE.Group();H.position.set(0,30,3);T.add(H);tb(13,11.5,12,0,6,0,3.4,H);tb(9,3.6,3,0,1.4,5.4,1.2,H);
 for(const s of[-1,1]){let x=s*5.4,y=10,a=s*.95;for(let i=0;i<7;i++){const L=3.6-i*.25,m=new THREE.Mesh(new THREE.CylinderGeometry(1.45-i*.21,1.7-i*.21,L,7),tm);m.position.set(x+Math.sin(a)*L/2,y+Math.cos(a)*L/2,0);m.rotation.z=-a;H.add(m);x+=Math.sin(a)*L*.92;y+=Math.cos(a)*L*.92;a-=s*.27}}
 for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(1.3,4.6-Math.abs(i-3)*.6,4),tm);c.position.set((i-3)*1.75,12.6-Math.abs(i-3)*.25,1);c.rotation.z=-(i-3)*.12;H.add(c)}
 W.eyeM=new THREE.MeshBasicMaterial({color:new THREE.Color(3.4,2.6,5.2),fog:false,side:2});W.eyeL=W.eyeM.clone();for(const s of[-1,1]){const sh=new THREE.Shape();sh.moveTo(s*1.1,5.1);sh.quadraticCurveTo(s*3.2,5.7,s*5.2,8.1);sh.quadraticCurveTo(s*4.9,4.6,s*1.1,5.1);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh,12),s>0?W.eyeM:W.eyeL);if(s<0)W.eyeLm=m;m.position.z=6.15;H.add(m)}
 {const sh=new THREE.Shape();sh.moveTo(-3.3,3.1);for(let i=0;i<=10;i++)sh.lineTo(-3.3+i*.66,i%2?2.0:3.15);for(let i=10;i>=0;i--)sh.lineTo(-3.1+i*.62,(i%2?1.75:1.0)+.1);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),W.eyeM);m.position.set(0,-.4,7.05);H.add(m)}
 W.hands=[];for(const s of[-1,1]){const h=new THREE.Group();tb(7.5,5,6,0,0,0,1.6,h);for(let i=0;i<4;i++){tb(1.6,4.4,2,-2.8+i*1.87,-.9,3.6,.7,h,.35);tb(1.5,3.4,1.7,-2.8+i*1.87,-4.0,4.1,.7,h,-.1)}tb(6,18,6,s*1.5,-3,-9,2,h,1.1,0,s*-.15);T.add(h);W.hands.push(h)}
 // particles
 const PN=420,pg=new THREE.BufferGeometry(),pp=new Float32Array(PN*3),ps=new Float32Array(PN);const pr=rng(9);const seed=[...Array(PN)].map(()=>[pr(),pr(),pr(),pr()]);pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('s',new THREE.BufferAttribute(ps,1));
 const PU={col:{value:new THREE.Color('#ffe2a8')},size:{value:1},op:{value:.6}};const pts=new THREE.Points(pg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:PU,vertexShader:`#define PXS ${(window.PXS||1).toFixed(4)}
attribute float s;varying float z;uniform float size;void main(){z=s;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(size*(.4+s)*150.*PXS/-m.z,90.*PXS);}`,fragmentShader:`varying float z;uniform vec3 col;uniform float op;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.);gl_FragColor=vec4(col*(1.+z*2.),a*op);}`}));pts.frustumCulled=false;pts.renderOrder=3;scene.add(pts);
 W.setParts=(mode,t)=>{const c={dust:['#ffe2a8',.32,.30],ember:['#ff8a30',.42,1],magic:['#a65cff',.55,1],snow:['#e8f2ff',.34,.55]}[mode];pts.visible=!!c;if(!c)return;PU.col.value.set(c[0]);PU.size.value=c[1];PU.op.value=c[2];const v={dust:.25,ember:3.2,magic:2.6,snow:1.1}[mode],hh=mode==='dust'||mode==='snow'?10:15;seed.forEach((s,i)=>{const life=(s[1]+t*v*(.5+s[3])/hh)%1,a=s[0]*6.28+t*.12*(mode==='dust'?.4:1)+life*(mode==='magic'?2.2:.4),R=mode==='dust'||mode==='snow'?2+s[2]*12:(mode==='ember'?2.5+s[2]*9:1.2+s[2]*8);pp[i*3]=Math.sin(a)*R+.4*Math.sin(t+i);pp[i*3+1]=mode==='snow'?(1-life)*hh:life*hh+.3;pp[i*3+2]=Math.cos(a)*R;ps[i]=(.3+s[3]*.7)*Math.sin(life*3.14)});pg.attributes.position.needsUpdate=true;pg.attributes.s.needsUpdate=true};
 // props
 W.broom=new THREE.Group();{const h=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,3,8),mat('#a9753f'));h.position.y=.2;const b=new THREE.Mesh(new THREE.CylinderGeometry(.13,.42,.75,9),mat('#e2b659',.95,{flatShading:true}));b.position.y=-1.6;const k=new THREE.Mesh(new THREE.CylinderGeometry(.15,.17,.18,9),mat('#c2423a'));k.position.y=-1.22;W.broom.add(h,b,k);W.broom.children.forEach(m=>m.castShadow=true)}scene.add(W.broom);
 const mud=W.mud=new THREE.Mesh(new THREE.CircleGeometry(1.9,40),new THREE.MeshStandardMaterial({color:'#6b3d1c',roughness:.35}));{const p=mud.geometry.attributes.position;for(let i=1;i<p.count;i++){const a=Math.atan2(p.getY(i),p.getX(i)),k=1+.16*Math.sin(a*3+1)+.1*Math.sin(a*5);p.setXY(i,p.getX(i)*k,p.getY(i)*k*.8)}}mud.rotation.x=-Math.PI/2;mud.position.set(0,.02,0);mud.receiveShadow=true;scene.add(mud);
 W.drops=[...Array(22)].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.05+.07*pr(),1),mat('#6b4526',.3));m.castShadow=true;scene.add(m);return m});
 W.leaves=[...Array(46)].map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.3,.2),mat(['#e08a2c','#c9502c','#e6b23c'][i%3],.9,{side:2}));m.castShadow=true;m.userData=[pr(),pr(),pr()];scene.add(m);return m});

 // the egg: two rock halves around a living eye
 const rockT=canvasTex(512,512,(g,S)=>{const q=rng(6);g.fillStyle='#85868f';g.fillRect(0,0,S,S);for(let i=0;i<700;i++){g.fillStyle=`hsla(${230+q()*20},${5+q()*8}%,${34+q()*38}%,.35)`;g.beginPath();g.ellipse(q()*S,q()*S,3+q()*20,3+q()*13,q()*3,0,7);g.fill()}g.strokeStyle='rgba(30,28,40,.65)';g.lineWidth=3;for(let i=0;i<9;i++){let x=q()*S,y=q()*S;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(q()-.5)*70;y+=(q()-.5)*70;g.lineTo(x,y)}g.stroke()}});
 const rockM=new THREE.MeshStandardMaterial({map:rockT,roughness:.75,side:2});W.eggU={time:U.time,gl:{value:1}};
 W.makeEgg=()=>{const G=new THREE.Group();const up=new THREE.Group(),dn=new THREE.Group();G.add(up,dn);for(const[p,a]of[[up,0],[dn,Math.PI/2]]){const m=new THREE.Mesh(new THREE.SphereGeometry(.62,40,14,0,6.2832,a,Math.PI/2),rockM);m.scale.set(1,a?1.08:1.36,1);m.castShadow=m.receiveShadow=true;p.add(m)}
  const e=new THREE.Mesh(new THREE.SphereGeometry(.555,48,32),new THREE.ShaderMaterial({uniforms:W.eggU,vertexShader:`varying vec3 p,n,v;void main(){p=normalize(position);vec4 q=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-q.xyz);n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:`varying vec3 p,n,v;uniform float time,gl;${NOISE}
   void main(){float a=acos(clamp(p.z,-1.,1.));float an=atan(p.y,p.x);float R=.74;vec3 sc=mix(vec3(.05,.015,.10),vec3(.22,.05,.38),fbm(vec2(an*3.,a*6.)));float ve=smoothstep(.62,.7,vn(vec2(an*9.,a*3.)));sc+=ve*vec3(.5,.08,.9)*.5;
    float st=fbm(vec2(an*11.,a*5.-time*.25));vec3 ir=mix(vec3(.42,.07,1.15),vec3(1.5,.62,.10),smoothstep(.62,.2,a+st*.22));ir*=.45+st*1.5;ir*=smoothstep(R,R-.12,a)*.8+.35;
    vec3 c=mix(ir,sc,smoothstep(R-.03,R+.02,a));c*=1.-.8*smoothstep(.06,.0,abs(a-R));
    float w=.105+.035*sin(time*2.);float sl=length(vec2(p.x/w,p.y/.60));c=mix(vec3(.01,.0,.02),c,smoothstep(.86,1.02,sl));c+=smoothstep(.25,0.,abs(sl-1.08))*vec3(1.3,.55,.1)*.5;
    c*=gl;vec3 h=normalize(v+normalize(vec3(-.5,.8,.5)));c+=pow(max(dot(n,h),0.),160.)*vec3(1.3);c+=pow(1.-max(dot(n,v),0.),3.)*vec3(.35,.12,.8)*gl;gl_FragColor=vec4(c,1.);}`}));G.add(e);G.eye=e;G.up=up;G.dn=dn;
  const cr=new THREE.Mesh(new THREE.TorusGeometry(.625,.03,6,60),new THREE.MeshBasicMaterial({color:new THREE.Color(5,2,8)}));cr.rotation.x=Math.PI/2;{const p=cr.geometry.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getY(i),p.getX(i));p.setZ(i,p.getZ(i)+.055*Math.sin(a*13)+.03*Math.sin(a*29))}}G.add(cr);G.crack=cr;
  G.open=k=>{up.rotation.x=-1.25*k;up.position.set(0,.05*k,-.12*k);dn.rotation.x=.95*k;dn.position.set(0,-.05*k,-.12*k)};return G};
 W.egg=W.makeEgg();scene.add(W.egg);W.rock=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,1),new THREE.MeshStandardMaterial({map:rockT,roughness:.85,flatShading:true}));{const p=W.rock.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=1+.18*Math.sin(p.getX(i)*9+p.getY(i)*7);p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*.8,p.getZ(i)*k)}W.rock.geometry.computeVertexNormals()}W.rock.castShadow=true;scene.add(W.rock);
 W.nanaScarf=(x,y,z)=>{const m=W.scarfM;m.visible=true;m.position.set(x+.6,y,z-.3)};W.scarfM=box(1.5,.2,.62,'#d9b98a',.09,2);W.scarfM.visible=false;real.add(W.scarfM);
 W.wrap=new THREE.Mesh(new THREE.TorusGeometry(.6,.2,10,28),mat('#d9803a',.9));W.wrap.rotation.x=Math.PI/2-.1;W.wrap.castShadow=true;scene.add(W.wrap);W.lanC=W.lanterns.map(m=>m.color.clone());
 // coloured hatched shells
 W.shell=(()=>{const G=new THREE.Group();const mk=(c,sp)=>std2(canvasTex(256,256,(g,S)=>{const q=rng(4);g.fillStyle=c;g.fillRect(0,0,S,S);g.fillStyle=sp;for(let i=0;i<22;i++){g.beginPath();g.ellipse(q()*S,q()*S,8+q()*16,8+q()*16,0,0,7);g.fill()}}));function std2(t){return new THREE.MeshStandardMaterial({map:t,roughness:.3,side:2})}const M={dragon:mk('#d8412c','#ffb23a'),wolf:mk('#4f7fc0','#dcecff'),lion:mk('#e9a22c','#7a4312')};const g=new THREE.SphereGeometry(2.3,26,12,0,6.2832,Math.PI*.52,Math.PI*.48);const p=g.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>-.25){const a=Math.atan2(p.getX(i),p.getZ(i));p.setY(i,p.getY(i)+.55*Math.abs(((a*9/3.1416)%2+2)%2-1))}}g.computeVertexNormals();const m=new THREE.Mesh(g,M.dragon);m.scale.y=1.0;m.castShadow=m.receiveShadow=true;G.add(m);G.set=k=>{m.material=M[k];G.frag.forEach(f=>f.material=M[k])};G.frag=[...Array(18)].map((_,i)=>{const f=new THREE.Mesh(new THREE.SphereGeometry(2.3,4,3,0,.42,1,.42),M.dragon);f.geometry.translate(-.38,-1.0,-1.8);f.castShadow=true;scene.add(f);return f});return G})();scene.add(W.shell);
 // fire breath
 const FN=260,fg=new THREE.BufferGeometry(),fp=new Float32Array(FN*3),fs=new Float32Array(FN),fl=new Float32Array(FN);fg.setAttribute('position',new THREE.BufferAttribute(fp,3));fg.setAttribute('s',new THREE.BufferAttribute(fs,1));fg.setAttribute('l',new THREE.BufferAttribute(fl,1));
 W.fire=new THREE.Points(fg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{time:U.time},vertexShader:`#define PXS ${(window.PXS||1).toFixed(4)}
attribute float s,l;varying float a,q;void main(){a=l;q=fract(s*37.);vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(s*1500.*PXS/-m.z,620.*PXS);}`,fragmentShader:`varying float a,q;uniform float time;${NOISE}void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;float n=fbm(p*5.+q*20.+vec2(0.,time*3.));float k=smoothstep(1.,.15,d+n*.7);vec3 c=mix(vec3(2.6,1.35,.42),vec3(1.5,.24,.04),smoothstep(.0,.6,a+d*.35));gl_FragColor=vec4(c*k*(1.-a)*.75,k*(1.-a)*.62);}`}));W.fire.frustumCulled=false;W.fire.renderOrder=4;scene.add(W.fire);
 const fr=rng(31),FS=[...Array(FN)].map(()=>[fr(),fr(),fr(),fr()]);W.setFire=(a,b,t,k=1)=>{W.fire.visible=k>.01;if(k<=.01)return;const L=a.distanceTo(b);FS.forEach((q,i)=>{const l=(q[0]+t*1.7)%1;const e=l*1.0;const sp=.10+l*.85,th=q[1]*6.28+t*3;fp[i*3]=lerp(a.x,b.x,e)+Math.cos(th)*sp*q[2];fp[i*3+1]=lerp(a.y,b.y,e)+Math.sin(th)*sp*q[2]+l*l*.5;fp[i*3+2]=lerp(a.z,b.z,e)+Math.sin(th*1.7)*sp*q[2];fs[i]=(.5+l*1.7)*(.6+q[3]*.7)*k;fl[i]=l*.85});for(const n of['position','s','l'])fg.attributes[n].needsUpdate=true};
 // cast
 W.ch={
  hero:new Char({skin:'#f2bf97',top:'#5f7f9e',trim:'#3f556e',pants:'#4a4f63',hair:'messy',hairC:'#3a2a26',iris:'#3f7fd0',scarf:'#d9803a',style:'hoodie',hood:1,seed:3,shoe:'#c5473c'}),
  drake:new Char({skin:'#f6cba6',top:'#1f1d27',trim:'#e2483a',pants:'#23202c',hair:'spiky',hairC:'#e8e4ee',browC:'#8f8a9c',iris:'#e2483a',collar:'#2b2836',coat:1,style:'jacket',shirt:'#b32b2b',lapel:'#2e2b3a',leather:1,chain:1,band:'#e2483a',seed:7,shoe:'#15131b'}),
  luna:new Char({skin:'#ffd9bd',top:'#34539b',trim:'#cfe2ff',pants:'#2b3557',hair:'long',hairC:'#dfe9ff',browC:'#8fa3c9',iris:'#5fa8ff',style:'uniform',tie:'#7fb2ff',crest:'#34539b',seed:5}),
  leo:new Char({skin:'#8c5a3c',top:'#d8892a',trim:'#fff0cf',pants:'#5d4028',hair:'curly',hairC:'#241613',iris:'#8a4a18',style:'uniform',tie:'#7a2e1f',crest:'#7a3a12',seed:9}),
  mia:new Char({skin:'#f7cfae',top:'#2f8a78',trim:'#ffe9a8',pants:'#2c4a46',hair:'buns',hairC:'#f08fb4',browC:'#a65474',iris:'#2f9a78',style:'uniform',tie:'#f0b432',crest:'#2f8a78',glasses:'#e2483a',seed:4}),
  sam:new Char({skin:'#c98d5f',top:'#7a4fb5',trim:'#ffe9a8',pants:'#3a2c55',hair:'curly',hairC:'#6d2f1a',iris:'#6b4a2a',style:'uniform',tie:'#ff9a3c',crest:'#7a4fb5',seed:11}),
  nana:new Char({skin:'#f0c4a2',top:'#8a4f7d',trim:'#e9d3b0',pants:'#5b4256',hair:'granny',hairC:'#d9d5dc',browC:'#a7a1ab',iris:'#6b7fa8',scarf:'#d9b98a',style:'hoodie',patch:'#d9b98a',glasses:'#c9a24a',seed:21,shoe:'#5b3a34'}),
  kai:new Char({skin:'#ffd3ae',top:'#c94a3a',trim:'#ffe9a8',pants:'#4a2a2c',hair:'messy',hairC:'#f0c04a',browC:'#a37a20',iris:'#3f8a5e',style:'uniform',tie:'#2f4fa0',crest:'#c94a3a',seed:13})};
 W.bs={dragon:new Beast({kind:'dragon',body:'#b3261e',dark:'#3a0f14',belly:'#f0a23c',eye:'#ffb020',wing:'#e2602a'}),wolf:new Beast({kind:'wolf',body:'#5b7fae',dark:'#26385c',belly:'#e8f2ff',eye:'#59d0ff'}),lion:new Beast({kind:'lion',body:'#e0a03a',dark:'#7a3a14',belly:'#ffe6b0',mane:'#b0501c',eye:'#ffe14a'})};
 for(const b of Object.values(W.bs))scene.add(b.root);
 for(const c of Object.values(W.ch))scene.add(c.root);
 // environment reflections per time of day
 W.env={};W.makeEnv=R=>{const pm=new THREE.PMREMGenerator(R);const es=new THREE.Scene();const m=sky.clone();m.material=sky.material;es.add(m);for(const[k,v]of[['day',{}],['dusk',{dusk:1}],['night',{night:1}]]){W.mood(v);U.sunDir.value.set(-.42,.62,.66).normalize();W.env[k]=pm.fromScene(es,.02,.1,400).texture}};
 // mood
 const C1=(a,b,c,k,d)=>new THREE.Color(a).lerp(new THREE.Color(b),d).lerp(new THREE.Color(c),k);
 W.mood=({night=0,ecl=0,dusk=0})=>{U.night.value=night;U.ecl.value=ecl;U.dusk.value=dusk;sun.color.copy(C1('#ffe2b4','#ff9350','#8f7bff',night,dusk));sun.intensity=lerp(lerp(3.5,2.7,dusk),.62,night);hemi.color.copy(C1('#b9d6ff','#9d8fe6','#7a62d8',night,dusk));hemi.groundColor.copy(C1('#d9a873','#8a5a66','#2a1650',night,dusk));hemi.intensity=lerp(lerp(.75,.75,dusk),.8,night);real.environment=W.env[night>.5?'night':dusk>.5?'dusk':'day']||null;real.environmentIntensity=night>.5?.4:dusk>.5?.7:.55;W.lampM.emissiveIntensity=lerp(.3,3.2,Math.max(night,dusk));rim.color.copy(C1('#ffdca6','#ff7b45','#b05cff',night,dusk));rim.intensity=lerp(1.5,2.3,night);scene.fog.color.copy(C1('#c9d9e6','#d98a68','#1d0b38',night,dusk));W.cloudM.color.copy(C1('#fff','#ffb08a','#2a1748',night,dusk));W.cloudM.emissive.copy(C1('#a9b9d8','#8a4a6a','#140828',night,dusk))};
 W.tick=t=>{U.time.value=t;for(const f of W.flags){const p=f.geometry.attributes.position,q=f.userData.p;for(let i=0;i<p.count;i++){const x=q[i*3];p.setZ(i,Math.sin(x*2.2-t*6+f.userData.ph)*.22*x/1.5)}p.needsUpdate=true}};
 return W}
