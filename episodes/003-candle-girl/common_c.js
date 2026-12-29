import {helpers,V} from './base.js';import {lerp,ss,eo,clamp,back} from './kit.js';
export function kitC(W,TL,cam){const H={set:'plaza',pre:t=>{W.clear(t)}};const K=helpers(W,TL,cam,H);const{over,front,S,hand}=K;
 K.bd=(i,c,l,e,o={})=>{const p=over(c,o.h||1.78);p.y+=(o.dy||0)+.03*Math.sin(S.t*2.3+i);p.x+=o.dx||0;p.z+=o.dz||0;W.badge(i,p,l,e,(o.s||.8)*c.root.scale.x,o)};
 // candle in both hands in front of the chest
 K.holdC=(c,i=0,o={})=>{const a=o.a??-.95;c.arm[0].rotation.set(a,0,.34);c.arm[1].rotation.set(a,0,-.42);const p=front(c,o.y??.22,o.z??1.18,o.x??.42);W.putCandle(i,p,{s:(o.s||.8)*c.root.scale.x,k:o.k,fs:o.fs??.5,h:o.h});return p};
 // candle on the open palm of one stretched arm
 K.liftC=(c,i=0,o={})=>{c.arm[1].rotation.set(o.a??-2.3,0,o.rz??-.15);const p=hand(c,1,-1.22,o.z??.1);p.y+=.1;W.putCandle(i,p,{s:(o.s||.9)*c.root.scale.x,k:o.k,fs:o.fs,h:o.h});return p};
 return K}
export const CAP={hot:/^(HERO|CLASS|FIRE|ICE|THUNDER|CANDLE|CANDLES|DAD|STRONGEST|STORM|LIT|NEVER|EXAM|DARK|WINTER|DIED|SPARK|ANSWERED|FROZEN|FLAME|BADGE|S|SAME|ONE|TEN|CITY|BURNING|MONSTER|COLD|DOG|TWO|THIRD|WINDOW|WOKE)$/,voices:{am_michael:'#ffb38a',bm_daniel:'#7fd0ff',bf_isabella:'#c9a2ff',am_puck:'#9af0b8'}};
