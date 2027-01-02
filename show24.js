// 진화 구경과 관찰하기 (v24). 처음 보는 모습은 길게, 다시 볼 때는 짧게. 누르면 바로 넘어가요.
const SHOWT={ // 초
 long:{in:.75,flick:1.25,pose:1.55,demo:2.7,ult:4.2},
 short:{in:.18,flick:.36,pose:.85},
};
let SHOW=null,WATCH=null;const EVK='animal-speakeasy-evo';let evSeen={};try{evSeen=JSON.parse(localStorage.getItem(EVK)||'{}')}catch(e){}
const cine=()=>document.body.classList.toggle('cine',!!(SHOW||WATCH));
const showOn=()=>!window.BOT&&S&&started&&!demo&&!S.rich&&!S.endless&&PACE.towns.includes(TOWN);
const sh_evolve24=evolve;evolve=function(f,p){if(!showOn()||canUp(f,p)||S.coins<upCost(f,p))return sh_evolve24(f,p);if(SHOW)endShow();if(WATCH)endWatch();
 // 이미 본 모습이면 구경 장면 없이 그 자리에서 바로 (v46). 그래서 이어서 연타할 수 있어요
 if(evSeen[f.k+p+(f.t[p]+1)]){const c={tx:cam.tx,ty:cam.ty,tz:cam.tz};sh_evolve24(f,p);if(cut){cut=null;Object.assign(cam,c)}slowmo=0;bn=null;shake=Math.min(shake,6);return}
 const old=[...f.t],c0={tx:cam.tx,ty:cam.ty,tz:cam.tz},late=[],ST=window.setTimeout;window.setTimeout=(q,t)=>{late.push(q);return 0};try{sh_evolve24(f,p)}finally{window.setTimeout=ST}
 const n=f.t[p],id=f.k+p+n,first=!evSeen[id];evSeen[id]=1;try{localStorage.setItem(EVK,JSON.stringify(evSeen))}catch(e){}
 if(cut&&!first)cut=null;slowmo=0;shake=0;bn=null;f.evo=null;const D=first?SHOWT.long:SHOWT.short;
 SHOW={f,p,n,old,late,c0,first,D,t:0,ph:cut?'cut':'in',P:pathOf(f.k,p),sp:0,flip:0,bit:0};if(cut){cam.tx=c0.tx;cam.ty=c0.ty}cine()};
const lateGo=()=>{const L=SHOW.late,y=say;SHOW.late=[];if(SHOW.first)say=()=>{};try{for(const q of L)q()}finally{say=y}};
// 구경하는 동안 표지판과 화살표는 감춰요
const hideIn=()=>!!(typeof FU!='undefined'&&FU||SHOW&&SHOW.ph!='cut'||WATCH);
const h24=f=>function(...a){if(!hideIn())return f(...a)};drawLots=h24(drawLots);drawRoomMarks=h24(drawRoomMarks);arrows=h24(arrows);
const sh_guns=drawGuns;drawGuns=function(){if(!hideIn())return sh_guns();const m0=mounts;mounts=(...a)=>m0(...a).filter(m=>S.guns[m.id]);try{sh_guns()}finally{mounts=m0}};
function toPh(s,ph){s.ph=ph;s.t=0}
function endShow(){const s=SHOW;if(!s)return;if(s.box)boxOff(s);const f=s.f;f.evo=null;if(s.late.length&&S.an.includes(f))lateGo();SHOW=null;Object.assign(cam,s.c0);if(cut)cut=null;cine();jobs();ui();panel()}
// ---------- 새 기술 시범: 다른 시간에서 이 친구만 움직여요. 돈, 재료, 기록은 그대로예요 ----------

const grab=()=>[S,N,en,shots,zones,drops,dead,bub],put=v=>{[S,N,en,shots,zones,drops,dead,bub]=v};
const inBox=(s,fn)=>{const r=grab();put(s.box);try{return fn()}finally{s.box=grab();put(r)}};
function boxOn(s){const f=s.f,p=pos(f),R=S,q=st(f),side=p.side||(p.x<CX?-1:1),lv=p.ty=='t';s.keep={...f};s.side=side;f.evo=null;f.proud=0;f.stun=0;f.cd=.25;f.ko=0;f.hp=q.hp;f.face=side;f.sp=.9;
 const S2={...R,an:[f],guests:{},brew:[],guns:{},st:{...R.st},ing:{...R.ing},stock:{...R.stock},found:{...R.found},req:{...R.req},prem:{...R.prem},due:0,toast:0,les:99},N2={...(N||{D:{},gt:0}),mul:N&&N.mul||1,q:[{t:1e9}],clear:0,gt:1e9,sup:1e9,odd:0,t:0,endT:0,rage:0,tired:0};
 s.box=[S2,N2,[],[],[],[],[],[]];inBox(s,()=>{const edge=lv?0:Math.abs((side>0?RX():LX)-p.x),x0=Math.max(p.ty=='s'?150:edge+130,170),big=s.n==3;for(let i=0;i<(big?7:5);i++){const e=spawn(lv?'potato':i%3==2&&s.n>1?'barley':'grape',side,0);if(!e||e.dead)continue;e.x=p.x+side*(x0+i*92);e.y=lv?G+322:G+8+(i%2)*14;e.climb=false;e.li=true;e.sp*=.55;e.hp=e.max=Math.max(30,q.dmg*(big?3.4:1.7));e.el=null;e.show=1}bub=[];s.ex=p.x+side*(x0+230);if(ultOf(f)&&ULT[f.k].p==s.p)s.ult=1});}
function boxOff(s){const f=s.f,k=s.keep;for(const q of Object.keys(f))if(!(q in k))delete f[q];Object.assign(f,k);f.evo=null;f.mo&&(f.mo.at=0);s.box=null;slowmo=0;hitstop=0;bn=null;cut=null;jT=0}
const sh_layout=layout;layout=function(dt){if(SHOW&&SHOW.box)return;return sh_layout(dt)};
const sh_update24=update;
function stepShow(dt){const s=SHOW,f=s.f;if(!S.an.includes(f)||over)return endShow();if(s.ph=='cut'){if(cut)return sh_update24(dt);lateGo();bn=null;return inside(f)?endShow():demoGo(s)}
 s.t+=dt;f.ph+=dt;const D=s.D,p=pos(f),h=hOf(f);
 if(s.ph=='in'){if(s.t>=D.in){toPh(s,'flick');f.evo={t:.03,old:s.old};Snd.play('charge')}return}
 if(s.ph=='flick'){const u=s.t/D.flick;s.flip-=dt;if(s.flip<=0){s.flip=lerp(.2,.045,Math.min(1,u*1.15));s.bit^=1;if(s.first)Snd.play('pick',.03)}f.evo={t:s.bit?.03:.085,old:s.old};
  s.sp-=dt;if(s.sp<=0){s.sp=.035;const a=rnd(6.28),r=h*.9+rnd(60,160),v=r/.6;parts.push({x:p.x+Math.cos(a)*r,y:p.y-h/2+Math.sin(a)*r,vx:-Math.cos(a)*v*1.35,vy:-Math.sin(a)*v*1.35,g:0,life:0,max:.55,r:rnd(7,15),c:pick(STARC),k:'star',a:rnd(6),va:6})}
  if(u>=1){toPh(s,'pose');f.evo={t:.5,old:s.old};f.proud=D.pose;lateGo();shake=REDUCE?0:s.first?16:9;Snd.play(s.first?'win':'combo');s.fl=1}return}
 if(s.ph=='pose'){if(f.evo&&(f.evo.t+=dt*.9)>.9)f.evo=null;if(s.t>=D.pose)s.first&&!inside(f)?demoGo(s):endShow();return}
 if(s.ph=='demo'){try{inBox(s,()=>{if(s.ult&&s.t>.45){s.ult=0;f.u=1;s.uf=ultFire(f.k)}for(const e of en)if(!e.dead)e.stun=Math.max(e.stun,0);sh_update24(dt);if(S)S.wall=wallMax();over=false})}catch(e){console.log('시범',e&&e.message);return endShow()}if(s.t>=s.dt)endShow()}}
function demoGo(s){toPh(s,'demo');s.dt=ultOf(s.f)&&ULT[s.f.k].p==s.p&&s.n==3?SHOWT.long.ult:SHOWT.long.demo;try{boxOn(s)}catch(e){console.log('시범',e&&e.message);endShow()}}
update=function(dt){if(SHOW){if(!paused)stepShow(dt);return}sh_update24(dt);if(WATCH&&(over||paused||cut||!S.an.includes(WATCH.f)||WATCH.f.mv||!$('#dlg').hidden))endWatch()};
// ---------- 카메라 ----------
const sh_cam=camStep;camStep=function(dt){let x,y,z,k=7;
 if(SHOW&&SHOW.ph!='cut'){const s=SHOW,f=s.f,p=pos(f),h=hOf(f);if(s.ph=='demo'){const a=Math.min(p.x,s.ex)-190,b=Math.max(p.x,s.ex)+190,t=Math.min(p.y-h-40,(p.ty=='t'?G+322:G)-240),e=Math.max(p.y,p.ty=='t'?G+322:G)+70;z=clamp(Math.min(W/(b-a),H*.76/(e-t)),.4,1.5);x=(a+b)/2;y=(t+e)/2;k=6}
  else{z=clamp(H*(s.first?.46:.36)/Math.max(190,h),.8,s.first?2:1.35);if(s.ph=='flick')z*=1+.07*s.t/s.D.flick;x=p.x;y=p.y-h*.5+(s.first?H*.045/z:0);k=s.first?6:12}}
 else if(WATCH){const f=WATCH.f,p=pos(f),h=hOf(f);z=clamp(H*.4/Math.max(190,h),.7,1.5);x=p.x+(inside(f)?0:(f.face||1)*W*.12/z);y=p.y-h*.5+H*.1/z;k=4}
 else return sh_cam(dt);const q=Math.min(1,dt*k);cam.x+=(x-cam.x)*q;cam.y+=(y-cam.y)*q;cam.z+=(z-cam.z)*q};
// ---------- 그리기 ----------
const sh_drawA=drawA;drawA=function(f){if(!hideIn())return sh_drawA(f);const t=f.t,d=drag,o=SHOW&&SHOW.f===f&&SHOW.ph=='in';if(o)f.t=SHOW.old;if(!d)drag={};try{return sh_drawA(f)}finally{f.t=t;drag=d}};
// 자라는 순서: 지나온 모습은 그대로, 앞으로 올 모습은 그림자
function strip24(f,p,n,a,big){const w=PH?178:166,h=PH?146:138,y=H-(PH?100:98),t=i=>{const q=[...f.t];if(i)for(let j=0;j<3;j++)if(j!=p)q[j]=Math.min(q[j],i>=n?q[j]:0);q[p]=i;if(!i)return[0,0,0];return q},x0=W/2-w*1.5;g.save();g.globalAlpha=a;
 for(let i=0;i<4;i++){const x=x0+i*w,on=i<=n;if(i){g.strokeStyle=INK;g.fillStyle=i<=n?'#ffd23c':'#5a4668';g.lineWidth=6;g.lineJoin='round';g.beginPath();g.moveTo(x-w/2-9,y-12);g.lineTo(x-w/2+11,y);g.lineTo(x-w/2-9,y+12);g.closePath();g.stroke();g.fill()}
  if(i==n){const r=g.createRadialGradient(x,y,6,x,y,h*.72);r.addColorStop(0,'#ffe07aaa');r.addColorStop(1,'#ffe07a00');g.fillStyle=r;g.fillRect(x-w,y-h,w*2,h*2)}
  const k=i==n?1.08+(big||0):.82;fitArt(f.k,t(i),x,y,w*.8*k,h*.86*k,!on);if(!on)txt('?',x,y,38,'#ffd23c')}g.restore()}
const topOr=f=>{const m=Math.max(...f.t);return m?f.t.indexOf(m):ULT[f.k]?ULT[f.k].p:0};
let barA=0;const sh_render=render;render=function(){const s=SHOW;if(s&&s.box)inBox(s,()=>sh_render());else sh_render();const on=s&&s.ph!='cut'||WATCH;barA=on?Math.min(1,barA+.09):Math.max(0,barA-.12);if(barA<=0||!S||!started)return;
 g.save();g.setTransform(K,0,0,K,0,0);const f=s?s.f:WATCH&&WATCH.f;
 if(s&&(s.ph=='in'||s.ph=='flick'||s.ph=='pose')){const q=toS(pos(f).x,pos(f).y-hOf(f)/2),c=['#e0607a','#ffd23c','#7fd8f0'][s.p],a=barA*(s.first?1:.7)*(s.ph=='in'?Math.min(1,s.t/.4):s.ph=='pose'?clamp((s.D.pose-s.t)/.3,0,1):1),r0=Math.min(H*.36,hOf(f)*cam.z*.62+60),d=g.createRadialGradient(q.x,q.y,r0,q.x,q.y,H*.95);d.addColorStop(0,'#1a0c2200');d.addColorStop(.45,'#1a0c22b0');d.addColorStop(1,'#1a0c22f2');g.globalAlpha=a;g.fillStyle=d;g.fillRect(-20,-20,W+40,H+40);
  // 뒤에서 퍼지는 빛
  const u=s.ph=='in'?0:s.ph=='flick'?s.t/s.D.flick*.5:1;if(u>0){g.globalCompositeOperation='lighter';g.translate(q.x,q.y);for(let i=0;i<14;i++){g.save();g.rotate(i/14*6.283+performance.now()/2600);const R=H*.9*u,l=g.createLinearGradient(r0*.8,0,R+r0,0);l.addColorStop(0,c+'00');l.addColorStop(.12,c);l.addColorStop(1,c+'00');g.fillStyle=l;g.globalAlpha=a*(i%2?.16:.3)*u;g.beginPath();g.moveTo(r0*.8,0);g.lineTo(R+r0,-R*.11);g.lineTo(R+r0,R*.11);g.fill();g.restore()}g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation='source-over'}
  if(s.fl>0){g.globalAlpha=s.fl*(REDUCE?.35:.9);g.fillStyle='#fff8e0';g.fillRect(-20,-20,W+40,H+40);s.fl-=.09}}
 // 위아래 띠
 const b=(WATCH?PH?.03:.05:PH?.05:.085)*H*barA;g.globalAlpha=1;g.fillStyle='#120a1c';g.fillRect(-20,-20,W+40,b+20);g.fillRect(-20,H-b,W+40,b+20);
 if(s&&s.ph=='pose'){const v=clamp(s.t/.16,0,1),a=clamp((s.D.pose-s.t)/.2,0,1);txt(s.P.t[s.n-1],W/2,H*.15,s.first?92:64,'#ffe07a',{a,sc:1.5-.5*v});if(s.first){txt(`${s.n+1}단 진화!`,W/2,H*.15-70,38,'#fff3cf',{a:a*v});strip24(f,s.p,s.n,a*v)}}
 if(s&&s.ph=='demo'){const a=clamp(Math.min(s.t/.25,(s.dt-s.t)/.2),0,1);txt('새 기술',W/2,H*.15,44,'#a8f0d8',{a});const d=s.P.d[s.n-1];txt(d,W/2,H-(PH?70:42),Math.min(PH?48:44,(W-160)/d.length*1.25),'#fff3cf',{a})}
 if(WATCH&&!s){WATCH.t+=.016;const n=Math.max(...f.t),a=barA,d=g.createLinearGradient(0,H-(PH?270:260),0,H);d.addColorStop(0,'#120a1c00');d.addColorStop(1,'#120a1cdd');g.globalAlpha=a;g.fillStyle=d;g.fillRect(-20,H-(PH?270:260),W+40,280);strip24(f,topOr(f),n,a);txt(nick(f),60,PH?84:104,PH?58:54,'#ffe07a',{a,al:'left'});txt(`물리친 식물 ${won(f.kills)}`,60,PH?140:156,PH?36:32,'#fff3cf',{a,al:'left'});if(WATCH.t<4)txt('누르면 돌아가요',W-60,PH?84:104,PH?34:30,'#c8b8d8',{a:a*clamp(4-WATCH.t,0,1),al:'right'})}
 g.restore()};
// ---------- 관찰하기 ----------
function watch(f){if(WATCH||SHOW||cut)return;WATCH={f,t:0,c0:{tx:cam.tx,ty:cam.ty,tz:cam.tz}};sel=null;panel();Snd.play('pick');cine()}
function endWatch(){const w=WATCH;if(!w)return;WATCH=null;Object.assign(cam,w.c0);cine();ui()}
const sh_panel=panel;panel=function(){sh_panel();if(!sel||!sel.f||!showOn())return;const f=sel.f,h=$('#panel .hd');if(!h||h.querySelector('.wat'))return;const b=document.createElement('button');b.className='wat';b.setAttribute('aria-label','관찰하기');b.onclick=()=>watch(f);h.append(b);const c=h.querySelector('canvas');if(c){c.style.cursor='zoom-in';c.onclick=()=>watch(f)}};
// 누르면 넘어가기. 진화 단추를 누른 그 손가락에 바로 넘어가지 않게 조금 기다려요
const skip24=e=>{if(!SHOW&&!WATCH)return false;if(SHOW){if(SHOW.ph=='cut'){if(cut&&cut.t>.3)cut.t=9}else if(SHOW.t>.12||SHOW.ph!='in'){Snd.play('pick');endShow()}}else endWatch();return true};
stage.addEventListener('pointerdown',e=>{if(skip24(e)){e.stopImmediatePropagation();e.preventDefault();drag=null}},true);
addEventListener('keydown',e=>{if(!SHOW&&!WATCH||e.repeat)return;skip24();e.stopImmediatePropagation();e.preventDefault()},true);
const sh_begin=begin;begin=function(s,o){SHOW=WATCH=null;cine();return sh_begin(s,o)};
