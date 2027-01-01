import {THREE} from './kit.js';
const VS=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export function makePost(R,W,H){
 const HF=THREE.HalfFloatType,rt=(w,h,o={})=>new THREE.WebGLRenderTarget(w,h,{type:HF,depthBuffer:false,...o});
 const main=rt(W,H,{samples:4,depthBuffer:true});main.depthTexture=new THREE.DepthTexture(W,H,THREE.UnsignedIntType);
 const h2=[W>>1,H>>1],h4=[W>>2,H>>2];const ao=rt(...h2),ao2=rt(...h2),dof=rt(...h2),b1=rt(...h4),b2=rt(...h4),b3=rt(W>>3,H>>3),b4=rt(W>>3,H>>3),b5=rt(W>>5,H>>5),b6=rt(W>>5,H>>5),gr=rt(...h4);
 const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),s=new THREE.Scene();s.add(q);q.frustumCulled=false;
 const P={near:{value:.1},far:{value:400},tanF:{value:1},asp:{value:W/H},focus:{value:8},ap:{value:1}};
 const LIN=`uniform sampler2D tD;uniform float near,far;float ld(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*near*far/(far+near-z*(far-near));}`;
 const M=(fs,un)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 u;\n'+fs,uniforms:un,depthTest:false,depthWrite:false});
 const T=x=>({value:x});
 const mAO=M(LIN+`uniform float tanF,asp;vec3 pos(vec2 p){float d=ld(p);return vec3((p*2.-1.)*vec2(tanF*asp,tanF)*d,-d);}
 void main(){vec3 p=pos(u);float d=-p.z;if(d>90.){gl_FragColor=vec4(1.);return;}vec2 e=vec2(1./${W}.,1./${H}.)*1.5;vec3 px=pos(u+vec2(e.x,0.)),mx=pos(u-vec2(e.x,0.)),py=pos(u+vec2(0.,e.y)),my=pos(u-vec2(0.,e.y));vec3 dx=abs(px.z-p.z)<abs(mx.z-p.z)?px-p:p-mx;vec3 dy=abs(py.z-p.z)<abs(my.z-p.z)?py-p:p-my;vec3 cr=cross(dx,dy);vec3 n=cr/max(length(cr),1e-9);
 float rad=mix(.75,1.6,smoothstep(8.,40.,d));float sr=rad/(d*tanF)*.5;float rot=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;float o=0.;for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;float a=rot+float(i)*2.4;vec2 of=vec2(cos(a)/asp,sin(a))*sr*sqrt(f);vec3 v=pos(u+of)-p;float l=dot(v,v);o+=max(0.,dot(v,n)-.002*d-.015)/(l+.06)*smoothstep(rad*rad*2.2,0.,l);}
 if(!(o>=0.&&o<1e4))o=0.;if(!(d<1e4))d=90.;float a=clamp(1.-o*rad*.17,0.,1.);gl_FragColor=vec4(a*a,d,0.,1.);}`,{tD:T(main.depthTexture),...P});
 const mAB=M(`uniform sampler2D t;void main(){vec2 e=vec2(1./${h2[0]}.,1./${h2[1]}.);vec4 c=texture2D(t,u);float s=c.r*.001,w=.001;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec4 q=texture2D(t,u+(vec2(x,y)+.5)*e);float k=exp(-abs(q.g-c.g)*3./(1.+c.g*.08));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`,{t:T(ao.texture)});
 const COC=`float coc(float d,float f,float a){return clamp(a*abs(d-f)/max(d,.1),0.,1.);}`;
 const mD=M(LIN+COC+`uniform sampler2D t;uniform float focus,ap;void main(){float d=ld(u);float c=coc(d,focus,ap);vec3 s=min(texture2D(t,u).rgb,vec3(9.));float w=1.;float R=.017;for(int i=0;i<30;i++){float f=(float(i)+.5)/30.;float a=float(i)*2.39996;vec2 q=u+vec2(cos(a)*${(H/W).toFixed(4)},sin(a))*sqrt(f)*R*max(c,.02);float dq=ld(q);float cq=coc(dq,focus,ap);float k=dq<d-.4?smoothstep(sqrt(f)*c*.8,sqrt(f)*c+.02,cq):max(cq,.05);vec3 x=min(texture2D(t,q).rgb,vec3(9.));s+=x*k;w+=k;}gl_FragColor=vec4(s/w,c);}`,{tD:T(main.depthTexture),t:T(main.texture),...P});
 const mBr=M(`uniform sampler2D t;void main(){vec2 e=vec2(1./${W}.,1./${H}.);vec3 s=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++)s+=min(texture2D(t,u+(vec2(x,y)*2.-1.)*e).rgb,vec3(14.));s*=.25;float l=max(s.r,max(s.g,s.b));if(!(l<1e5))s=vec3(0.),l=0.;gl_FragColor=vec4(s*smoothstep(1.05,2.2,l),1.);}`,{t:T(main.texture)});
 const mBl=M(`uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,u).rgb*.1964;s+=(texture2D(t,u+d*1.411).rgb+texture2D(t,u-d*1.411).rgb)*.2969;s+=(texture2D(t,u+d*3.294).rgb+texture2D(t,u-d*3.294).rgb)*.0945;s+=(texture2D(t,u+d*5.176).rgb+texture2D(t,u-d*5.176).rgb)*.0104;gl_FragColor=vec4(s,1.);}`,{t:T(null),d:T(new THREE.Vector2())});
 const mG=M(`uniform sampler2D t;uniform vec2 sp;uniform float g;void main(){vec3 s=vec3(0.);if(g>0.){vec2 d=(sp-u)/28.;vec2 p=u;float w=1.;for(int i=0;i<28;i++){p+=d;s+=texture2D(t,p).rgb*w;w*=.95;}}gl_FragColor=vec4(s*g*.05,1.);}`,{t:T(b1.texture),sp:T(new THREE.Vector2()),g:T(0)});
 const F={t:T(main.texture),tA:T(ao2.texture),tF:T(dof.texture),tB:T(b1.texture),tC:T(b3.texture),tE:T(b5.texture),tG:T(gr.texture),night:T(0),time:T(0),flash:T(0),fade:T(0),sad:T(0),fcol:T(new THREE.Color('#fff')),speed:T(0),aoK:T(1),lift:T(new THREE.Vector3(0,0,0)),gamm:T(new THREE.Vector3(1,1,1)),gain:T(new THREE.Vector3(1,1,1)),satu:T(1.2),expo:T(.8)};
 const mF=M(`uniform sampler2D t,tA,tF,tB,tC,tE,tG;uniform float night,time,flash,fade,sad,speed,aoK;uniform vec3 fcol,lift,gamm,gain;uniform float satu,expo;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.54);}
 void main(){vec4 f=texture2D(tF,u);vec3 c=mix(texture2D(t,u).rgb,f.rgb,smoothstep(.05,.22,f.a));float a=texture2D(tA,u).r;c*=mix(vec3(1.),mix(vec3(.42,.30,.36),vec3(1.),a),aoK);
 c+=texture2D(tB,u).rgb*.35+texture2D(tC,u).rgb*.4+texture2D(tE,u).rgb*.42+texture2D(tG,u).rgb;
 c*=expo;c=aces(c);c=pow(max(c*gain+lift*(1.-c),0.),1./gamm);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,mix(satu,.6,sad));c=mix(c,c*vec3(.86,.95,1.12),sad*.6);c=mix(c,c*c*(3.-2.*c),.28);
 vec2 v=u-.5;c*=1.-dot(v,v)*mix(.55,.95,max(night,sad));
 if(speed>0.){float an=atan(v.y*1.78,v.x);float r=length(v*vec2(1.,1.78));float n=hh(vec2(floor(an*46.),floor(time*18.)));c=mix(c,vec3(1.),step(.8,n)*smoothstep(.62,1.05,r)*speed*.8);}
 c=mix(c,fcol,flash);c*=1.-fade;c=pow(max(c,0.),vec3(1./2.2));c+=(hh(u*vec2(1080.,1920.)+fract(time)*91.)-.5)*.018;gl_FragColor=vec4(c,1.);}`,F);
 const go=(m,to)=>{q.material=m;R.setRenderTarget(to);R.render(s,cam)};
 const blur=(a,b)=>{mBl.uniforms.t.value=a.texture;mBl.uniforms.d.value.set(1/a.width,0);go(mBl,b);mBl.uniforms.t.value=b.texture;mBl.uniforms.d.value.set(0,1/a.height);go(mBl,a)};
 const cp=M(`uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}`,{t:T(null)});const copy=(a,b)=>{cp.uniforms.t.value=a.texture;go(cp,b)};
 return{F,G:mG.uniforms,render(scene,c,o){P.near.value=c.near;P.far.value=c.far;P.tanF.value=Math.tan(c.fov*Math.PI/360);P.focus.value=o.focus;P.ap.value=o.ap;R.setRenderTarget(main);R.clear();R.render(scene,c);go(mAO,ao);go(mAB,ao2);go(mD,dof);go(mBr,b1);go(mG,gr);blur(b1,b2);copy(b1,b3);blur(b3,b4);copy(b3,b5);blur(b5,b6);blur(b5,b6);go(mF,null)}}}
