// 5단 진화 (v31): 갈래가 다른 4단 셋이 한자리에 모이면 하나로 합쳐요. 이름과 숫자는 five_data31.js.
const T5=[3,3,3],five=f=>!!f&&f.t[0]==3&&f.t[1]==3&&f.t[2]==3,has5=k=>S.an.some(f=>f.k==k&&five(f));
window.FIVE5=k=>S&&S.an&&has5(k)?FIVE[k].u:'';
const know5=k=>free28()||!!gx().know[k+'5'];
const hero5=(k,x,y,z,o={},f={k,t:T5})=>{const a=MOF,b=MOMODE;MOF=f;MOMODE='fly';try{warp(g,look(k,T5),x,y,FRIENDS[k].s*1.12*z,o)}finally{MOF=a;MOMODE=b}};
// ---------- 셋 모으기 ----------
// 갈래마다 하나씩, 세 마리. 술집 안에 있어도 돼요
function trio5(k){if(!FIVE[k]||has5(k))return null;const L=S.an.filter(f=>f.k==k&&!five(f)&&!f.gone&&!f.temp),o=[],go=p=>{if(p==3)return true;for(const f of L)if(f.t[p]==3&&!o.includes(f)){o.push(f);if(go(p+1))return true;o.pop()}return false};return go(0)?o:null}
const lack5=k=>{const L=S.an.filter(f=>f.k==k&&!five(f)&&!f.temp),q=[0,0,0],u=[];for(let p=0;p<3;p++){const f=L.find(f=>f.t[p]==3&&!u.includes(f));if(f){u.push(f);q[p]=1}}return q};
const kinds5=()=>[...new Set(S.an.map(f=>f.k))].filter(k=>know5(k)&&trio5(k));
const free5=f=>!f.mv&&!f.fly&&!f.evo&&!(f.away>0)&&!(f.ko>0);
function merge5(L,f){const o=L.filter(q=>q!==f);for(const q of o){f.paid+=q.paid;f.ep=(f.ep||0)+(q.ep||0);f.kills+=q.kills;f.dmgSum=(f.dmgSum||0)+(q.dmgSum||0);f.xd=(f.xd||0)+(q.xd||0);if(q.tank&&f.tank)f.tank.push(...q.tank);q.gone=1}
 S.an=S.an.filter(q=>!o.includes(q));f.t=[...T5];f.u=1;f.sp=1;f.s5=1.4;f.buff=null;f.las=null;f.ko=0;f.stun=0;f.rest=1;S.st.five=(S.st.five||0)+1;if(!S.rich&&!window.BOT&&trip&&!trip.m5){trip.m5=1;setTrip(trip)}S.found['five_'+f.k]=1;if(sel&&sel.f&&sel.f!==f)sel=null;reslot();jobs();f.hp=st(f).hp;return f}
function fuse5(k,at){const L=trio5(k);if(!L||over||paused||demo||FU||!know5(k))return false;if(!L.every(free5)){no('셋 다 자리에 있을 때 합칠 수 있어요');return false}
 const f=at&&L.includes(at)&&!inside(at)?at:L.find(q=>pos(q).ty=='s')||L.find(q=>!inside(q))||L[0];
 if(window.BOT||REDUCE){merge5(L,f);if(!window.BOT){banner(FIVE[k].n,FIVE[k].d,{t:3});ui();panel()}return true}
 if(typeof SHOW!='undefined'&&SHOW)endShow();if(WATCH)endWatch();
 FU={k,L,f,t:0,ph:0,go:L.map(q=>{const p=pos(q);return{k:q.k,t:[...q.t],x:p.x,y:p.y-hOf(q)/2,h:hOf(q)}}),c0:{tx:cam.tx,ty:cam.ty,tz:cam.tz}};sel=null;panel();cine5();Snd.play('charge');bn=null;return true}
let FU=null;const cine5=()=>document.body.classList.toggle('cine',!!(FU||SHOW||WATCH));
const FT={rise:.75,spin:1.35,burst:.4,show:2.5};
function end5(){const s=FU;if(!s)return;if(s.ph<2){merge5(s.L,s.f);s.f.proud=.8}FU=null;Object.assign(cam,s.c0);cine5();ui();panel();if(!S.found.five){S.found.five=1}}
function step5(dt){const s=FU;s.t+=dt;T+=0;const p=pos(s.f);
 if(s.ph==0&&s.t>=FT.rise){s.ph=1;s.t=0;Snd.play('evolve')}
 else if(s.ph==1){const u=s.t/FT.spin;s.sp=(s.sp||0)-dt;if(s.sp<=0){s.sp=.03;const a=rnd(6.28),r=rnd(260,420);parts.push({x:p.x+Math.cos(a)*r,y:p.y-230+Math.sin(a)*r,vx:-Math.cos(a)*r*2.2,vy:-Math.sin(a)*r*2.2,g:0,life:0,max:.45,r:rnd(8,17),c:pick([...STARC,FIVE[s.k].c]),k:'star',a:rnd(6),va:6})}
  if(u>=1){s.ph=2;s.t=0;merge5(s.L,s.f);s.fl=1;shake=26;Snd.play('win');Snd.play('burst');puff(p.x,p.y-200,46,[...STARC,FIVE[s.k].c],{v:760,r:22,k:'star',t:1.3});ring(p.x,p.y-190,560,'#fff',.6,34);ring(p.x,p.y-190,420,FIVE[s.k].c,.8,26);s.f.proud=2.2}}
 else if(s.ph==2){s.f.ph+=dt;if(s.t>=FT.burst+FT.show)end5()}}
const f5_update=update;update=function(dt){if(FU){if(over||!S.an.includes(FU.f)){FU=null;cine5();return}if(!paused)step5(dt);return}f5_update(dt)};
const f5_cam=camStep;camStep=function(dt){if(!FU)return f5_cam(dt);const p=pos(FU.f),h=FU.ph==2?sizeOf(FU.k,T5).h*fitOf(FU.f):330,z=clamp(H*(FU.ph==2?.56:.5)/Math.max(300,h),.55,1.5),q=Math.min(1,dt*6);cam.x+=(p.x-cam.x)*q;cam.y+=(p.y-h*(FU.ph==2?.56:.5)-cam.y)*q;cam.z+=(z-cam.z)*q};
const f5_drawA=drawA;drawA=function(f){if(FU&&FU.ph<2&&FU.L.includes(f))return;f5_drawA(f)};
// 합체 장면: 어두운 무대에서 셋이 빛이 되어 돌다가 하나로
const f5_render=render;render=function(){f5_render();const s=FU;if(!s||!S)return;const F=FIVE[s.k],p=pos(s.f);
 g.save();g.setTransform(K,0,0,K,0,0);const c=toS(p.x,p.y-(s.ph==2?sizeOf(s.k,T5).h*fitOf(s.f)*.5:200)),a0=s.ph==0?Math.min(1,s.t/.35):s.ph==2?clamp((FT.burst+FT.show-s.t)/.35,0,1):1,r0=H*(s.ph==2?.4:.2);
 const d=g.createRadialGradient(c.x,c.y,r0*.6,c.x,c.y,H*1.05);d.addColorStop(0,s.ph==2?'#160a2000':'#160a2077');d.addColorStop(.5,'#160a20c8');d.addColorStop(1,'#160a20f6');g.globalAlpha=a0;g.fillStyle=d;g.fillRect(-20,-20,W+40,H+40);
 const pw=s.ph==0?0:s.ph==1?s.t/FT.spin*.7:1;if(pw>0){g.globalCompositeOperation='lighter';g.translate(c.x,c.y);for(let i=0;i<18;i++){g.save();g.rotate(i/18*6.283+performance.now()/(i%2?2300:-3100));const R=H*1.15*pw,l=g.createLinearGradient(0,0,R,0);l.addColorStop(0,F.c+'00');l.addColorStop(.25,F.c);l.addColorStop(1,F.c+'00');g.fillStyle=l;g.globalAlpha=a0*(i%2?.13:.27)*pw;g.beginPath();g.moveTo(0,0);g.lineTo(R,-R*.09);g.lineTo(R,R*.09);g.fill();g.restore()}g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation='source-over'}
 g.globalAlpha=1;if(s.ph==2){g.save();g.translate(W/2,H/2);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);NOSH=1;try{drawA(s.f)}finally{NOSH=0}g.restore()}
 if(s.ph<2){const e=s.ph==0?0:s.t/FT.spin,u=s.ph==0?s.t/FT.rise:1,uu=u*u*(3-2*u);s.go.forEach((q,i)=>{const w=i*2.094-1.57+(s.ph?e*e*15:0),R=(PH?H*.3:H*.27)*(1-e**2.2),A=toS(q.x,q.y),x=lerp(A.x,c.x+Math.cos(w)*R*1.35,uu),y=lerp(A.y,c.y+Math.sin(w)*R*.8,uu),z=lerp(q.h*cam.z/ (H*.3),1,uu)*(1-e*.45);
   if(s.ph){for(let j=1;j<7;j++){const w2=w-j*.13*(1+e*2.4);U25.gl(c.x+Math.cos(w2)*R*1.35,c.y+Math.sin(w2)*R*.8,70*z*(1-j*.1),70*z*(1-j*.1),F.c,(1-j/7)*.7)}}
   U25.gl(x,y,H*.2*z,H*.2*z,F.c,.35+.55*e);const L=look(q.k,q.t),b=L.bb||bbox(L),k=H*.3*z/Math.max(b[3],b[2]*.8),wh=s.ph?clamp(e*2.6,0,1):Math.max(0,u-.5)*.5;g.save();g.translate(x,y);g.scale(k,k);g.drawImage(L.c,b[0],b[1],b[2],b[3],-b[2]/2,-b[3]/2,b[2],b[3]);if(wh>0){g.globalAlpha=wh;g.drawImage(L.w,b[0],b[1],b[2],b[3],-b[2]/2,-b[3]/2,b[2],b[3])}g.restore()});
  if(e>.55)U25.gl(c.x,c.y,H*.5*(e-.5)*2,H*.5*(e-.5)*2,'#fff6d0',(e-.55)*2.2)}
 else{const v=clamp(s.t/.2,0,1),a=clamp((FT.burst+FT.show-s.t)/.25,0,1),n=F.n;txt('셋이 합체!',W/2,H*(PH?.105:.1),PH?44:40,'#fff3cf',{a:a*v});txt(n,W/2,H*(PH?.21:.19),PH?92:96,'#ffe07a',{a,sc:1.6-.6*v});txt(F.d,W/2,H*(PH?.88:.885),Math.min(PH?46:42,(W-140)/F.d.length*1.2),'#fff3cf',{a:a*clamp(s.t*3-1,0,1)});
  if(s.fl>0){g.globalAlpha=s.fl;g.fillStyle='#fffbe8';g.fillRect(-20,-20,W+40,H+40);s.fl-=.05}}
 const b=(PH?.035:.06)*H*a0;g.globalAlpha=1;g.fillStyle='#120a1c';g.fillRect(-20,-20,W+40,b+20);g.fillRect(-20,H-b,W+40,b+20);g.restore()};
stage.addEventListener('pointerdown',e=>{if(!FU)return;e.stopImmediatePropagation();e.preventDefault();if(FU.ph==2&&FU.t>.8)end5();else if(FU.ph<2&&FU.t>.4){FU.t=9}},true);
const f5_begin=begin;begin=function(s,...a){FU=null;f5_begin(s,...a);cine5()};
// ---------- 저절로 쓰는 큰 기술과 필살 ----------
const lvOf5=f=>pos(f).ty=='t'?'t':'g',gy5=lv=>lv=='t'?G+322:G+8,seen5=(f,r)=>{const p=pos(f),t=p.ty=='t';return en.filter(e=>onMap(e)&&!e.out&&!e.bore&&(lane(e)=='t')==t&&Math.abs(e.x-p.x)<r&&(!t||sameL(e,p,'t')))}; // 5단은 커서 술집 너머까지 봐요
const top5=(L,n)=>L.slice().sort((a,b)=>b.hp-a.hp).slice(0,n),crowd5=(L,r=190)=>{let b=null,v=0;for(const e of L){let c=0;for(const q of L)if(Math.abs(q.x-e.x)<r&&Math.abs(q.y-e.y)<r)c+=1+(isBig(q)?2:0);if(c>v){v=c;b=e}}return b};
const Z5=(k,o)=>{if(!window.BOT)zones.push({k,t:0,...o})};
const face5=(f,L)=>{const x=pos(f).x,r=L.filter(e=>e.x>x).length;return r*2>=L.length?1:-1};
// p5: 큰 기술의 힘. 셋을 따로 뒀을 때보다 조금 세게 맞춘 값 (NOTES.md)
const P5={capy:1.3,cat:.42,bab:.7,duck:.85,ele:1.3,fla:1.4,axo:1.75,she:1.6,squ:.5,mol:.5,bat:1.8};
const base5=f=>(70+FIVE_D[f.k]*st(f).dmg)*P5[f.k]*mul()**.3,FIVE_D={capy:3,cat:2.2,bab:3.4,duck:3,ele:2.4,fla:2.6,axo:2.6,she:2.4,squ:2.6,mol:3,bat:2.4};
const sides5=(f,L)=>{const x=pos(f).x;return[1,-1].filter(q=>L.some(e=>(e.x-x)*q>0))};
const SIG5={
 capy(f,L,d,s){const p=pos(f);Snd.play('foam');Snd.play('wave');shake=Math.max(shake,8);for(const q of sides5(f,L))zones.push({k:'tide',x:p.x+q*60,y:p.y,s:q,t:0,max:2.6,hit:new Set(),d,lv:lvOf5(f),by:f})},
 cat(f,L,d){const T0=top5(L,9);let c=0;for(const e of T0){const cr=Math.random()<.35;hurt(e,d*(cr?2.2:1),{smash:1,by:f,stun:.5,c:'#ffe07a'});Z5('paw5',{x:e.x,y:e.y-e.h*.5,sx:pos(f).x,sy:pos(f).y-hOf(f)*.6,max:.34});c++}S.coins+=c;Snd.play('punch');Snd.play('coin',.2)},
 bab(f,L,d,s){const T0=top5(L,5);for(let i=0;i<5;i++){const e=T0[i%T0.length];f.face=s;fire(f,st(f),e,{k:'phoenix',v:980,d:d*.62,p:4,splash:90,fire:true,a:(i-2)*.13})}Snd.play('fire',.4)},
 duck(f,L,d,s){const p=pos(f);Snd.play('wave');for(const q of sides5(f,L))zones.push({k:'wave5',x:p.x+q*80,y:p.y,s:q,t:0,max:2.8,hit:new Set(),d,lv:lvOf5(f),by:f})},
 ele(f,L,d,s){const p=pos(f),lv=lvOf5(f);Snd.play('freeze');Snd.play('thump');shake=Math.max(shake,12);for(const q of sides5(f,L)){const C=crowd5(L.filter(e=>(e.x-p.x)*q>0),320);if(!C)continue;const x0=q>0?Math.max(p.x,C.x-430):Math.min(p.x,C.x+430);Z5('ice5',{x:x0,y:gy5(lv),s:q,max:1.15,lv});for(let i=0;i<5;i++)after([[.06+i*.07,()=>{for(const e of en.slice())if(onMap(e)&&lane(e)==lv&&(e.x-x0)*q>i*190-60&&(e.x-x0)*q<=i*190+130&&e.y>(lv=='t'?0:G-330))hurt(e,d,{cold:1,ice:1.5,slow:.4,slowT:3,by:f,c:'#a8ecff'})}]])}},
 fla(f,L,d){const p=pos(f);Snd.play('thump');Snd.play('clink');shake=Math.max(shake,12);Z5('stomp5',{x:p.x,y:p.y,max:.85,r:1500});for(const e of L)hurt(e,d,{lift:1,stun:.9,knock:50,by:f,c:'#ff9ab0'})},
 axo(f,L,d){const p=pos(f);Snd.play('heart');for(const q of S.an)if(!q.ko&&!inside(q)&&Math.hypot(pos(q).x-p.x,pos(q).y-p.y)<820){const m=q.max||st(q).hp;q.hp=Math.min(m,q.hp+m*.16);const z=pos(q);ring(z.x,z.y-80,110,'#7af4ff',.5,10)}for(const e of top5(L,7)){hurt(e,d,{wet:3,stun:1.5,lift:1.5,by:f,c:'#a8f8ff'});Z5('bub5',{e,x:e.x,y:e.y-e.h*.5,r:Math.max(56,e.h*.62),max:1.3})}},
 she(f,L,d){const p=pos(f);let x=p.x,y=p.y-hOf(f)*.5;const U=new Set(),P=[[x,y]];for(let i=0;i<6;i++){const e=L.filter(e=>!U.has(e)&&!e.dead).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(!e)break;U.add(e);x=e.x;y=e.y-e.h*.5;P.push([x,y]);hurt(e,d*(1-i*.07),{stun:.7,by:f,c:'#fff3a0'})}Z5('chain5',{P,x:p.x,y:p.y,max:.42,sd:Math.random()*99});flash(x,y,500,'#cfe0ff',.3);Snd.play('burst',.1)},
 squ(f,L,d){const c=crowd5(L);if(!c)return;const lv=lvOf5(f);for(let i=0;i<6;i++)after([[.02+i*.09,()=>{const x=c.x+rnd(-150,150),y=c.fly||c.y<G-60?c.y:gy5(lv);Z5('star5',{x,y,max:.55,lv,i});after([[.2,()=>{boom(x,y-40,135,d*.5,{by:f,smash:1,stun:.35,lv});shake=Math.max(shake,5)}]])}]]);Snd.play('soda')},
 mol(f,L,d){const lv=lvOf5(f),U=[];for(const e of top5(L,12)){if(U.length>2)break;if(U.some(q=>Math.abs(q-e.x)<200))continue;U.push(e.x)}for(const[i,x]of U.entries())after([[i*.1,()=>{Z5('gey5',{x,y:gy5(lv),max:.85,lv});Snd.play('fire',.1);shake=Math.max(shake,8);boom(x,gy5(lv)-90,165,d,{fire:1,burn:2.4,lift:1,by:f,lv,c:'#ffb03c'})}]])},
 bat(f,L,d){const p=pos(f),C=['#ff5a7a','#ffd24a','#5ae0a0','#5ab8ff','#c07aff'];top5(L,5).forEach((e,i)=>{Z5('ray5',{x:p.x+(i-2)*46,y:p.y-hOf(f)*.55,e,tx:e.x,ty:e.y-e.h*.4,c:C[i],max:.6});hurt(e,d,{stun:1.1,slow:.55,slowT:4,by:f,c:C[i]});e.weak5=T+4});Snd.play('laser',.2)},
};
// 색유리 빛을 맞은 적은 4초 동안 더 아파요
const f5_hurt=hurt;hurt=function(e,d,o={}){return f5_hurt(e,e.weak5>T?d*1.18:d,o)};
const RNG5=2300;
function sig5(f,dt){if(!N||N.clear||over||inside(f)||f.ko||f.stun>0||f.mv||f.fly||f.away>0||f.hop)return;f.s5=(f.s5??2)-dt*(f.buff?1.35:1);if(f.s5>0)return;const L=seen5(f,RNG5);if(!L.length){f.s5=.25;return}const s=face5(f,L);f.s5=FIVE[f.k].every;f.face=s;f.at=.42;f.cd=Math.max(f.cd,.3);SIG5[f.k](f,L,base5(f),s)}
const f5_stepA=stepA;stepA=function(f,dt){f5_stepA(f,dt);if(five(f))sig5(f,dt)};
// 필살: 5단이 직접 거리를 휩쓸어요. pr=그 친구가 지나가는 길
const all5=(fn)=>{for(const e of en.slice())if(onMap(e)&&!e.out)fn(e)};
const heal5=(r,c)=>{for(const q of S.an){if(inside(q))continue;if(q.ko>0){q.ko=0;q.hp=st(q).hp*.7}const m=q.max||st(q).hp;q.hp=Math.min(m,q.hp+m*r);const z=pos(q);ring(z.x,z.y-90,150,c,.6,14)}};
const run5=(f,s,D,o)=>{const x0=s>0?-260:WW+260,x1=s>0?WW+260:-260;f.away=o.max+.05;Z5('run5',{f:{k:f.k,t:T5},key:f.k,x0,x1,s,...o});const hit=new Set(),n=Math.ceil(o.max/.05);after(Array.from({length:n},(_,i)=>[i*.05,()=>{const u=i/n,X=lerp(x0,x1,o.ease?u*u*(3-2*u):u);all5(e=>{if(!hit.has(e)&&(X-e.x)*s>-120&&(o.both||lane(e)!='t'||pos(f).ty=='t')){hit.add(e);D(e)}})}]))};
const ULT5={
 capy(f,st1,p,lv,s,m){const D=(260+st1.dmg*3.6)*m;Snd.play('wave');Snd.play('foam');shake=26;S.wall=Math.min(wallMax(),S.wall+wallMax()*.14);Z5('isle5',{f:{k:'capy',t:T5},x:p.x,y:p.y,max:2.1,s});f.away=2.1;after([[.35,()=>{for(const d of[1,-1])for(const y of[0,1])zones.push({k:'tide',x:p.x+d*(120-y*160),y:p.y,s:d,t:0,max:2.1,hit:new Set(),d:D*(y?.55:1),lv,by:f});shake=30;Snd.play('thump')}]])},
 cat(f,st1,p,lv,s,m){const D=(150+st1.dmg*1.7)*m;Z5('halo5',{x:p.x,y:p.y-hOf(f)*.6,max:2.3});f.at=.6;const hit=new Map(),one=()=>{const L=en.filter(e=>onMap(e)&&!e.out);if(!L.length)return;const e=L.sort((a,b)=>b.hp*.5**(hit.get(b)||0)-a.hp*.5**(hit.get(a)||0))[0];hit.set(e,(hit.get(e)||0)+1);const t=lane(e)=='t',x=e.x,y=e.fly?e.y:gy5(t?'t':'g');zones.push({k:'press',x,y,t:0,max:.6,h:t?230:900});after([[.16,()=>{shake=Math.max(shake,16);Snd.play('thump');ring(x,y-20,240,'#ffe07a',.4,20);puff(x,y-10,12,STARC,{v:430,r:15,k:'star'});boom(x,y-50,190,D,{smash:1,stun:1.4,by:f,lv:t?'t':'g'});S.coins+=6}]])};after(Array.from({length:9},(_,i)=>[.1+i*.21,one]))},
 bab(f,st1,p,lv,s,m){const D=(210+st1.dmg*4.4)*m;Snd.play('fire');Snd.play('win');run5(f,s,e=>{hurt(e,D,{fire:1,burn:3,by:f,knock:30,c:'#ffb03c'})},{max:1.7,y:G-250,z:1.5,both:1,arc:120});after([[1.1,()=>{heal5(.5,'#ffb03c')}]])},
 duck(f,st1,p,lv,s,m){const D=(230+st1.dmg*3.4)*m;Snd.play('wave');Snd.play('whoomph');run5(f,s,e=>hurt(e,D,{cold:1,slow:.35,slowT:5,stun:1.2,knock:e.side==s?260:60,wet:3,by:f,c:'#bff0ff'}),{max:2,y:G+36,z:1.7,ease:1});Z5('swash5',{max:2.6})},
 ele(f,st1,p,lv,s,m){const D=(240+st1.dmg*2.9)*m;Snd.play('roots');run5(f,s,e=>{hurt(e,D,{smash:1,cold:1,ice:2.4,lift:1,by:f,c:'#cdefff'})},{max:2.2,y:G+30,z:1.45,both:1,hop:1});after(Array.from({length:6},(_,i)=>[.2+i*.33,()=>{shake=Math.max(shake,24);Snd.play('thump')}]))},
 fla(f,st1,p,lv,s,m){const D=(115+st1.dmg*1.8)*m;Z5('dance5',{f:{k:'fla',t:T5},x:p.x,y:p.y,max:2.4,s});f.away=2.4;after([.45,1.1,1.75].map((t,i)=>[t,()=>{shake=30;Snd.play('thump');Snd.play('clink');Snd.play('combo');Z5('stomp5',{x:p.x,y:p.y,max:.95,r:1500+i*250});all5(e=>hurt(e,D*(1+i*.25),{lift:1.1,stun:1.3,fear:0,by:f,c:'#ff9ab0'}))}]))},
 axo(f,st1,p,lv,s,m){const D=(62+st1.dmg*.95)*m;Snd.play('wave');Z5('sea5',{f:{k:'axo',t:T5},max:3.2,s});f.away=3.1;after(Array.from({length:7},(_,i)=>[.35+i*.38,()=>{all5(e=>{hurt(e,D,{wet:4,slow:.3,slowT:2,stun:i%2?.55:0,by:f,c:'#a8f8ff'});if(!isBig(e)&&!ENEMY[e.k].fix&&!e.up)e.x+=e.side*46});if(i%2==0)heal5(.16,'#7af4ff')}]))},
 she(f,st1,p,lv,s,m){const D=(165+st1.dmg*2.4)*m;Snd.play('charge');Z5('storm',{max:2.2});run5(f,s,e=>boltAt(e,D,f,lane(e)=='t'?'t':'g'),{max:1.5,y:G-70,z:1.45,both:1,bolt:1})},
 squ(f,st1,p,lv,s,m){const D=(330+st1.dmg*4.4)*m,L=en.filter(e=>onMap(e)&&!e.out),c=crowd5(L,300)||{x:p.x+s*400,y:G+8},t=c.route=='t',y=gy5(t?'t':'g'),x=c.x;f.away=1.9;Snd.play('soda');Z5('fall5',{f:{k:'squ',t:T5},x,y,max:1.9,s,at:.75});after([[.75,()=>{shake=34;hitstop=Math.max(hitstop,.05);Snd.play('burst');Snd.play('thump');for(const q of['g','t'])boom(x,gy5(q)-60,470,D,{smash:1,stun:1.8,knock:60,by:f,lv:q});ring(x,y-40,620,'#ffe07a',.7,34)}],...Array.from({length:9},(_,i)=>[.85+i*.1,()=>{const X=x+(i%2?1:-1)*(200+i*70);Z5('star5',{x:X,y,max:.55,i});after([[.2,()=>boom(X,y-40,170,D*.3,{by:f,stun:.4})]])}])])},
 mol(f,st1,p,lv,s,m){const D=(215+st1.dmg*3)*m;f.away=2.2;const U=[],step=i=>{const L=en.filter(e=>onMap(e)&&!e.out&&!U.some(q=>Math.abs(q-e.x)<240)),c=crowd5(L.length?L:en.filter(e=>onMap(e)&&!e.out),240);if(!c)return;U.push(c.x);const x=c.x;Z5('erupt5',{f:{k:'mol',t:T5},x,y:G+20,max:.95,s:i%2?-s:s});after([[.16,()=>{shake=32;Snd.play('fire');Snd.play('wall');for(const q of['g','t'])boom(x,gy5(q)-110,330,D,{fire:1,burn:3,lift:1.4,smash:1,stun:1.2,by:f,lv:q,c:'#ffb03c'})}]])};after([0,1,2].map(i=>[.05+i*.68,()=>step(i)]))},
 bat(f,st1,p,lv,s,m){const D=(85+st1.dmg*1.35)*m;Snd.play('yawn');Snd.play('combo');Z5('lamp5',{f:{k:'bat',t:T5},x:p.x,max:2.9,s});f.away=2.8;if(typeof DP=='function'&&DP()&&typeof DG!='undefined')DG.all=6;for(const q of S.an)if(!inside(q)&&!q.ko){q.cd=0;q.fast5=T+7}after(Array.from({length:5},(_,i)=>[.45+i*.45,()=>all5(e=>{hurt(e,D,{stun:.7,slow:.5,slowT:4,by:f,c:['#ff8a9a','#ffe27a','#8af0c0','#8ad0ff','#d8a8ff'][i]});e.weak5=T+5})]))},
};
// 셋의 힘을 곱해서 너무 세지는 친구는 보통 공격을 낮춰요
const M5={bab:.45,squ:.7,cat:.55,mol:.72,duck:.8};const f5_ST=st;st=function(f,T3){const s=f5_ST(f,T3);if(f.fast5>T)s.cd/=1.35;if(!T3&&five(f))s.dmg*=M5[f.k]||1;return s};
for(const k in ULT5){const o=ULTDO[k];ULTDO[k]=(f,...a)=>five(f)?ULT5[k](f,...a):o(f,...a)}
// 5단은 어디에 서 있든 온 거리를 겨눠요
const f5_aim=ultAim;ultAim=f=>{if(!five(f))return f5_aim(f);const L=en.filter(e=>onMap(e)&&!e.out),x=pos(f).x,v=a=>a.reduce((s,e)=>s+1+(isBig(e)?4:0),0),R=L.filter(e=>e.x>x);return{n:L.length,v:v(L),s:v(R)*2>=v(L)?1:-1}};
// 오리의 옆 파도
const f5_sr=stepRooms;stepRooms=function(dt){f5_sr(dt);for(const z of zones)if(z.k=='wave5'){z.x+=z.s*dt*720;for(const e of en)if(!e.dead&&!z.hit.has(e)&&lane(e)==z.lv&&Math.abs(e.x-z.x)<120){z.hit.add(e);hurt(e,z.d,{cold:1,wet:3,slow:.4,slowT:3,knock:e.side==z.s?150:20,by:z.by,c:'#bff0ff'})}}};
// ---------- 자동 플레이 ----------
if(window.ultBot){const o=ultBot;window.ultBot=ok=>{if(!window.NOFUSE)for(const k of kinds5())fuse5(k);return o(ok)}}
