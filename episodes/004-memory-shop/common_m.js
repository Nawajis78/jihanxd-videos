import {helpers,V} from './base.js';import {lerp,ss,eo,clamp,back} from './kit.js';
export function kitM(W,TL,cam){const H={set:'shop',pre:t=>{W.clear(t)}};const K=helpers(W,TL,cam,H);const{over,front,S,hand,C}=K;
 // jar held in both hands in front of the chest
 K.holdJ=(c,i,o={})=>{const a=o.a??-1.15;c.arm[0].rotation.set(a,0,.36);c.arm[1].rotation.set(a,0,-.36);const p=front(c,o.y??.12,o.z??1.35,o.x||0);const s=(o.s||.8)*c.root.scale.x;W.jar(i,p,s,{t:S.t,ry:c.root.rotation.y,...o});return V(p.x,p.y+.85*s,p.z)};
 // a memory leaves a head (from) and flows into `to`
 K.stream=(t,c,to,k=1,o={})=>{const h=over(c,.9);W.flow(t,to,q=>[h.x+(q[1]-.5)*.9,h.y+(q[2]-.3)*.9,h.z+(q[3]-.5)*.7],{k,s:.10,sw:.35,sp:1.0,arc:.8,cols:[[2.4,1.4,.4],[2.4,1.8,.9],[2.2,1.0,.5]],...o})};
 K.jars=(t,brk=0,dim=1)=>{W.jars.set(t,brk,dim)};
 return K}
export const CAP={hot:/^(MEMORIES|BIRTHDAY|SUMMER|PANCAKES|TERRIBLE|WEDDING|SONG|NAME|ME|MOM|GOODBYE|HAND|DEAL|TIGHT|KNOW|YOU\?|FORGET|TRUST|HER|CRYING|YOURS\?|THOUSAND|HIS|HUM|CRACK|BELONG|BACK|JAR|TWO|BUYS|NOBODY)$/,voices:{af_heart:'#ffb3c8',bm_george:'#c9a2ff'}};
