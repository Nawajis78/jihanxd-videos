// Bakes the fjord once: eroded height map + wear map, and rock arches by marching cubes. Output: land.bin, rocks.bin
import fs from 'fs';import {edgeTable,triTable} from './node_modules/three/examples/jsm/objects/MarchingCubes.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k;
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},h3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const q5=t=>t*t*t*(t*(t*6-15)+10);
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=q5(x-i),v=q5(y-j);return lerp(lerp(h2(i,j),h2(i+1,j),u),lerp(h2(i,j+1),h2(i+1,j+1),u),v)};
const vn3=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=q5(x-i),v=q5(y-j),w=q5(z-k);const f=d=>lerp(lerp(h3(i,j,k+d),h3(i+1,j,k+d),u),lerp(h3(i,j+1,k+d),h3(i+1,j+1,k+d),u),v);return lerp(f(0),f(1),w)};
const fbm=(x,y,o=6)=>{let a=.5,s=0;for(let i=0;i<o;i++){s+=a*vn(x,y);const t=x;x=x*1.6-y*1.2+17;y=t*1.2+y*1.6+9;a*=.5}return s};
const ridge=(x,y,o=7)=>{let a=.5,s=0,p=1;for(let i=0;i<o;i++){let n=1-Math.abs(vn(x,y)*2-1);n*=n;s+=n*a*p;p=cl(n*1.6);const t=x;x=x*1.6-y*1.2+11;y=t*1.2+y*1.6+5;a*=.5}return s};
/* ---------- land: x -260..260, z -470..50 ---------- */
const N=416,X0=-260,Z0=-470,SZ=520,H=new Float32Array(N*N);const mid=z=>18*Math.sin(z*.012+.5)+9*Math.sin(z*.031);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=X0+i/(N-1)*SZ,z=Z0+j/(N-1)*SZ,wx=x+26*(fbm(x*.012+3,z*.012)-.5),wz=z+26*(fbm(x*.012,z*.012+9)-.5);const w=lerp(30,58,ss(-20,-330,z)),d=Math.abs(wx-mid(z));const side=ss(w*.62,w*3.4,d),back=ss(-330,-440,z);const m=Math.max(side,back*.9);let h=-9+lerp(0,118,Math.pow(m,1.25))*(.32+1.05*ridge(wx*.0085+2.3,wz*.0085+.4))+lerp(0,13,ss(w*.45,w*.95,d))+9*(fbm(x*.05,z*.05)-.5)*ss(.02,.3,m);H[j*N+i]=h}
const before=H.slice();
/* droplets: run down the slope, pick up and drop earth (CS418 particle method with inertia and a soft brush) */
{const S=1/118;for(let k=0;k<H.length;k++)H[k]*=S;let seed=12345;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const R=3,br=[];let bw=0;for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const w=Math.max(0,R-Math.hypot(x,y));if(w>0){br.push([x,y,w]);bw+=w}}for(const b of br)b[2]/=bw;
 const inertia=.06,Kc=5,minCap=.008,Kd=.28,Ks=.30,evap=.018,grav=5;for(let n=0;n<230000;n++){let px=rnd()*(N-2),py=rnd()*(N-2),dx=0,dy=0,v=1,w=1,s=0;for(let l=0;l<46;l++){const i=px|0,j=py|0,u=px-i,f=py-j,k=j*N+i,a=H[k],b=H[k+1],c=H[k+N],d=H[k+N+1];const gx=(b-a)*(1-f)+(d-c)*f,gy=(c-a)*(1-u)+(d-b)*u,h=a*(1-u)*(1-f)+b*u*(1-f)+c*(1-u)*f+d*u*f;dx=dx*inertia-gx*(1-inertia);dy=dy*inertia-gy*(1-inertia);const q=Math.hypot(dx,dy);if(q<1e-9)break;dx/=q;dy/=q;px+=dx;py+=dy;if(px<R+1||py<R+1||px>=N-R-2||py>=N-R-2)break;const i2=px|0,j2=py|0,u2=px-i2,f2=py-j2,k2=j2*N+i2;const nh=H[k2]*(1-u2)*(1-f2)+H[k2+1]*u2*(1-f2)+H[k2+N]*(1-u2)*f2+H[k2+N+1]*u2*f2,dh=nh-h;const cap=Math.max(-dh*v*w*Kc,minCap);if(s>cap||dh>0){const e=dh>0?Math.min(dh,s):(s-cap)*Kd;s-=e;H[k]+=e*(1-u)*(1-f);H[k+1]+=e*u*(1-f);H[k+N]+=e*(1-u)*f;H[k+N+1]+=e*u*f}else{const e=Math.min((cap-s)*Ks,-dh);for(const[x,y,g]of br)H[(j+y)*N+i+x]-=e*g;s+=e}v=Math.sqrt(Math.max(0,v*v-dh*grav));w*=1-evap;if(h*118<-7)break}}for(let k=0;k<H.length;k++)H[k]/=S}
// thermal step: slopes steeper than the talus angle slide a little
for(let it=0;it<6;it++)for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;for(const o of[1,-1,N,-N]){const d=H[k]-H[k+o],T=2.6;if(d>T){const e=(d-T)*.12;H[k]-=e;H[k+o]+=e}}}
const wear=new Uint8Array(N*N);for(let k=0;k<wear.length;k++)wear[k]=255*cl(.5+(H[k]-before[k])*.11);
fs.writeFileSync('land.bin',Buffer.concat([Buffer.from(H.buffer),Buffer.from(wear.buffer)]));
/* ---------- rock arch and sea stacks: a field of soft solids plus noise, turned into triangles by marching cubes ---------- */
const cap=(p,a,b,r)=>{const ab=b.map((x,i)=>x-a[i]),ap=p.map((x,i)=>x-a[i]);const t=cl((ap[0]*ab[0]+ap[1]*ab[1]+ap[2]*ab[2])/(ab[0]**2+ab[1]**2+ab[2]**2));return Math.hypot(ap[0]-ab[0]*t,ap[1]-ab[1]*t,ap[2]-ab[2]*t)-r};const sm=(a,b,k)=>{const h=cl(.5+.5*(b-a)/k);return lerp(b,a,h)-k*h*(1-h)};
const rock=(x,y,z)=>{const strata=.55*Math.sin(y*1.15+.35*x*.3+2*vn3(x*.12,y*.1,z*.12))+.22*Math.sin(y*3.7+1.5*vn3(x*.3,y*.2,z*.3)*3);return 3.4*(vn3(x*.16,y*.11,z*.16)-.5)+1.7*(vn3(x*.42,y*.30,z*.42)-.5)+.8*(vn3(x*1.0,y*.8,z*1.0)-.5)+.45*strata};
const shapes=[{b:[-22,-7,-9,22,30,9],s:.62,f:(x,y,z)=>{const p=[x,y,z];let d=cap(p,[-13,-8,0],[-9.5,15,0],5.0);d=sm(d,cap(p,[12,-8,1],[9,13,0],4.3),3);d=sm(d,cap(p,[-9.5,17,0],[0,22.5,0],3.7),4);return sm(d,cap(p,[0,22.5,0],[9.5,15,0],3.3),4)}},
 {b:[-9,-7,-9,9,26,9],s:.60,f:(x,y,z)=>{const p=[x,y,z];let d=cap(p,[0,-8,0],[1.2,15,.6],lerp(5.0,2.6,cl(y/18)));return sm(d,cap(p,[-4,-8,2],[-3,4,2],2.6),3)}}];
const V=[],I=[],meta=[];for(const q of shapes){const[x0,y0,z0,x1,y1,z1]=q.b,s=q.s,nx=Math.ceil((x1-x0)/s)+1,ny=Math.ceil((y1-y0)/s)+1,nz=Math.ceil((z1-z0)/s)+1,F=new Float32Array(nx*ny*nz);const P=(i,j,k)=>[x0+i*s,y0+j*s,z0+k*s];for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=P(i,j,k);F[(k*ny+j)*nx+i]=q.f(...p)+rock(...p)*.55}
 const vs=V.length/3,is=I.length,map=new Map();const C=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];// three's table: corner bits 1,2,4,8 = (0,0),(x),(y),(xy); 16..128 the same one step in z
 const E=[[0,1],[1,3],[2,3],[0,2],[4,5],[5,7],[6,7],[4,6],[0,4],[1,5],[3,7],[2,6]];
 const vert=(a,b)=>{const key=a<b?a*1e7+b:b*1e7+a;if(map.has(key))return map.get(key);const u=F[a]/(F[a]-F[b]),pa=[a%nx,Math.floor(a/nx)%ny,Math.floor(a/nx/ny)],pb=[b%nx,Math.floor(b/nx)%ny,Math.floor(b/nx/ny)];const A=P(...pa),B=P(...pb);const id=V.length/3-vs;V.push(lerp(A[0],B[0],u),lerp(A[1],B[1],u),lerp(A[2],B[2],u));map.set(key,id);return id};
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const c=C.map(o=>((k+o[2])*ny+j+o[1])*nx+i+o[0]);let m=0;const bits=[1,2,8,4,16,32,128,64];for(let t=0;t<8;t++)if(F[c[t]]<0)m|=bits[t];if(!edgeTable[m])continue;const e=[];for(let t=0;t<12;t++)if(edgeTable[m]&(1<<t))e[t]=vert(c[E[t][0]],c[E[t][1]]);for(let t=m*16;triTable[t]!==-1&&t<m*16+16;t+=3)I.push(e[triTable[t]],e[triTable[t+2]],e[triTable[t+1]])}
 meta.push([vs,V.length/3-vs,is,I.length-is])}
fs.writeFileSync('rocks.json',JSON.stringify({meta}));fs.writeFileSync('rocks.bin',Buffer.concat([Buffer.from(new Float32Array(V).buffer),Buffer.from(new Uint32Array(I).buffer)]));
let mn=1e9,mx=-1e9;for(const h of H){mn=Math.min(mn,h);mx=Math.max(mx,h)}console.log('height',mn.toFixed(1),mx.toFixed(1),'rocks',meta,V.length/3);
// quick look from above: hill shade
const o=Buffer.alloc(N*N);for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const gx=H[j*N+i+1]-H[j*N+i-1],gy=H[(j+1)*N+i]-H[(j-1)*N+i],l=Math.hypot(gx,gy,2.5);o[j*N+i]=H[j*N+i]<0?30:cl((.6*-gx/l+.3*-gy/l+.75*2.5/l))*230+20}fs.writeFileSync('shade.pgm',Buffer.concat([Buffer.from(`P5 ${N} ${N} 255\n`),o]));
