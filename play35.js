// 손으로 돕는 재미와 후반 화면 (v35): 딱 좋은 때, 다가가는 화면, 위험한 쪽 표시, 5단이 있는 밤의 거인 식물. 숫자는 PLAY35에.
const PLAY35={
 near:560,                              // 벽에서 이만큼 안을 "벽 앞"으로 봐요
 cheer:[6,13],ult:[6,13],toss:5,        // 딱 좋은 때: 벽 앞의 무게(보통 1, 큰 적 4). [가장 적게, 가장 많이] 사이에서 그 시간 적의 수에 맞춰요. toss=술 한 잔이 맞힐 무게
 share:.24,                             // 그 시간에 오는 적의 이 몫만큼 모이면 좋은 때
 cheerT:1.6,cheerD:60,ultBack:.4,tossM:1.6,combo:1.15, // 좋은 때의 덤: 건배가 더 오래, 벽 앞 충격, 필살 다시 채움, 던진 술이 더 세게
 cam:{zoom:.34,pull:.62,most:.27,on:.8,off:2.2,min:2,full:6,lean:.3,see:820,sp:1.5}, // 다가가는 화면(v39): 더 가까이, 싸움 쪽으로 끌리는 몫, 옆으로는 화면 너비의 이만큼까지만, 다가갈 때까지 초, 물러날 때까지 초, 이만큼 모이면 시작, 이만큼이면 끝까지, 한쪽으로 이만큼 쏠려야, 맨 앞 친구에게서 이 거리 안을 싸움으로 봐요, 빠르기
 five:{hp:.13,most:4,every:9,big:1.42,bigHp:2.6,sp:.86}, // 5단 한 마리마다 식물 체력이 이만큼 늘고, 아홉 번째마다 거인이 와요
};
const wt35=e=>isBig(e)?4:e.kid?.4:1,on35=()=>!!(N&&!N.clear&&!demo&&!over&&!lesn35());
const need35=k=>clamp((N.tot||20)*PLAY35.share,...PLAY35[k]);
function near35(){let L=0,R=0;const X=ext(1)||[CX-200,CX+200];for(const e of en){if(e.dead||e.fall||e.x<-20||e.x>WW+20)continue;const d=e.x>CX?e.x-X[1]:X[0]-e.x;if(d<PLAY35.near)e.x>CX?R+=wt35(e):L+=wt35(e)}return{L,R,n:L+R}}
const hotCheer=()=>on35()&&near35().n>=need35('cheer');
const tossW=(k,e)=>{if(!e)return 0;let v=0;for(const q of en)if(!q.dead&&q.route==e.route&&Math.hypot(q.x-e.x,q.y-e.y)<200)v+=wt35(q)*(k=='whiskey'&&q.wet>0?1.6:1);return v};
const hotUlt=f=>on35()&&!!f&&ultAim(f).v>=need35('ult');
// 칭찬: 이어서 잘하면 점점 커져요
const PR35=['딱 좋아요!','기가 막혀요!','오늘 되는 날!','전설의 손맛!'];
function nice35(x,y,s,dl=0){S.st.nice=(S.st.nice||0)+1;const c=S.c35&&T-S.c35.t<14?S.c35.n+1:1;S.c35={t:T,n:c};if(window.BOT)return;const w=PR35[Math.min(3,c-1)];pra35={s:w,b:s,t:-dl,n:c};Snd.play('nice');shake=Math.max(shake,10);slowmo=Math.max(slowmo,.22);ring(x,y-60,300,'#ffe07a',.5,26);puff(x,y-60,22,STARC,{v:520,r:17,k:'star'})}
let pra35=null;
// ---------- 건배 ----------
{const o=cheers;cheers=function(){const h=hotCheer(),r=o();if(!r||!h)return r;for(const f of S.an)if(f.buff){f.buff.t*=PLAY35.cheerT;f.buff.max*=PLAY35.cheerT}const X=ext(1)||[CX,CX];for(const e of en.slice()){if(e.dead)continue;const d=e.x>CX?e.x-X[1]:X[0]-e.x;if(d<PLAY35.near)hurt(e,PLAY35.cheerD*mul(),{stun:1.3,knock:46,c:'#ffe07a'})}bn=null;nice35(CX,G-160,`${S.an.filter(f=>f.buff||f.drink).length}마리가 더 오래 마셔요`);return r}}
// ---------- 술 던지기 ----------
{const o=land;land=function(p){const e=near(p.tx,p.ty-60,170,p.lv).filter(e=>!e.dead),v=e.reduce((a,q)=>a+wt35(q)*(p.d=='whiskey'&&q.wet>0?1.6:1),0),h=on35()&&v>=PLAY35.toss;if(h)p.pm=(p.pm||1)*PLAY35.tossM;o(p);if(h)nice35(p.tx,p.ty,`${DRINKS[p.d].name} 한 잔에 ${e.length}${e.length>1?'마리':'마리, 큰 놈'}!`)}}
// ---------- 필살기 ----------
{const o=ultFire;ultFire=function(k){const L=S.an.filter(f=>f.k==k&&ultOf(f)&&(f.u||0)>=1),h=L.some(f=>canUlt(f)&&hotUlt(f)),r=o(k);if(r&&h){const f=L.find(f=>(f.u||0)<1);if(f){f.u=Math.max(f.u||0,PLAY35.ultBack);const p=pos(f);nice35(p.x,p.y-60,'필살기가 더 빨리 차요',1.2)}}return r}}
// ---------- 지금이 좋은 때라고 단추가 알려 줘요 ----------
{let t=0;const o=ui;ui=function(){o();if(!S||!started||window.BOT||performance.now()-t<350)return;t=performance.now();const on=on35()&&!paused,b=$('#toast'),c=on&&S.toast>=1&&hotCheer();b.classList.toggle('now35',!!c);if(c)set(b.querySelector('small'),'지금이 딱!');
 for(const e of document.querySelectorAll('.dr')){const k=e.dataset.d;e.classList.toggle('now35',!!(on&&S.stock[k]>=1&&tossW(k,bestSpot(k))>=PLAY35.toss+1.5))}
 let any=0;for(const e of document.querySelectorAll('#ults button')){const f=on&&S.an.find(f=>f.k==e.dataset.u&&ultOf(f)&&(f.u||0)>=1&&canUlt(f)&&hotUlt(f));e.classList.toggle('now35',!!f);any|=!!f}const u=$('#ultT');if(u)u.classList.toggle('now35',!!any)}}
{const o=drawBanner;drawBanner=function(){const q=pra35;if(q&&q.t>=0&&bn&&!window.BOT){const b=bn;bn=null;o();bn=b;if(!paused)b.t=Math.max(0,b.t-1/60)}else o();if(!q||window.BOT)return;if(!paused)q.t+=1/60;if(q.t<0)return;const u=q.t/1.35;if(u>=1){pra35=null;return}const s=u<.12?.4+u*5.8:u<.2?1.1-(u-.12)*1.2:1,a=u>.8?(1-u)/.2:1,y=H*(PH?.3:.27);g.save();g.globalAlpha=a;g.translate(W/2,y);g.rotate(-.035);g.scale(s,s);txt(q.s,0,0,62+Math.min(3,q.n-1)*12,['#ffe07a','#ffc23c','#ff9a4a','#ff7ab8'][Math.min(3,q.n-1)]);txt(q.b,0,54+Math.min(3,q.n-1)*6,29,'#fff3cf');g.restore()}}
// ---------- 싸움이 몰린 쪽으로 조금 다가가는 화면. 손으로 화면을 옮기면 그 시간에는 그대로 둬요 ----------
let base35=null,mine35=null,side35=0,sideT=0,camOff=false;
{const o=homeCam;homeCam=function(now){o(now);base35={tx:cam.tx,ty:cam.ty,tz:cam.tz,fresh:1};mine35=null;camOff=false}}
{const o=startHour;startHour=function(){const n=N;o();if(N&&N!==n&&base35&&!window.BOT&&camOff&&Math.abs(cam.tz-base35.tz)<.02&&Math.abs(cam.tx-base35.tx)<60)camOff=false}}
const autoCam=()=>set35().cam!==0&&!REDUCE&&!(window.Pad&&Pad.on); // 패드로 할 때는 R3로 직접 가니까 저절로 움직이지 않아요 (v46)
// 싸움이 벌어지는 곳: 맨 앞에 선 친구(없으면 벽)에서 가까운 적들. 친구들이 벽에 닿기 전에 막아도 화면이 따라가요
function fight39(){const X=ext(1)||[CX-200,CX+200],F={'-1':X[0],1:X[1]},W8={'-1':0,1:0},P={'-1':0,1:0};for(const f of S.an){if(f.ko||f.mv||inside(f))continue;const x=pos(f).x;if(x>CX)F[1]=Math.max(F[1],x);else F[-1]=Math.min(F[-1],x)}
 for(const e of en){if(e.dead||e.fall||e.x<-20||e.x>WW+20)continue;const s=e.x>CX?1:-1;if((e.x-F[s])*s>PLAY35.cam.see)continue;const w=Math.max(.6,wt35(e));W8[s]+=w;P[s]+=w*e.x}
 return{L:W8[-1],R:W8[1],n:W8[-1]+W8[1],x:s=>W8[s]?(P[s]/W8[s]+F[s])/2:F[s]}}
let fx39=0,u39=0;
{const o=camStep;camStep=function(dt){const ok=base35&&started&&!demo&&S&&!FU&&!cut;if(ok&&base35.fresh){base35.fresh=0;o(dt);base35.tx=cam.tx;base35.ty=cam.ty;base35.tz=cam.tz;mine35={...base35};side35=0;u39=0;return}
 if(ok&&mine35&&!camOff){if(Math.abs(cam.tx-mine35.tx)>1||Math.abs(cam.ty-mine35.ty)>1||Math.abs(cam.tz-mine35.tz)>.002){camOff=true;return o(dt)}
  const C=PLAY35.cam,held=drag||sel||paused||!autoCam();let u=0;if(on35()&&!held){const q=fight39(),d=q.n?(q.R-q.L)/q.n:0,a=q.n>=C.min&&Math.abs(d)>C.lean?Math.sign(d):0;if(a==side35)sideT=0;else if((sideT+=dt)>(a&&!side35?C.on:C.off)){side35=a;sideT=0;if(a)fx39=q.x(a)}
   if(side35){const w=side35>0?q.R:q.L;if(w)fx39+=(q.x(side35)-fx39)*Math.min(1,dt*1.2);u39+=((w?.55+.45*Math.min(1,w/C.full):.55)-u39)*Math.min(1,dt*1.5);u=u39}else u39=0}else if(!on35())side35=0;
  if(!held||!on35()){const z=Math.min(1.5,base35.tz*(1+C.zoom*u)),k=Math.min(1,dt*C.sp);cam.tz+=(z-cam.tz)*k;const r=cam.tz/base35.tz,tx=CX+(base35.tx-CX)/r,ty=G+(base35.ty-G)/r,mv=W*C.most/z,to=u?tx+clamp((fx39-tx)*C.pull*Math.min(1,u/.8),-mv,mv):tx;cam.tx+=(to-cam.tx)*k;cam.ty+=(ty-cam.ty)*k}
  o(dt);mine35={tx:cam.tx,ty:cam.ty,tz:cam.tz};return}
 o(dt)}}
// ---------- 벽이 맞는 쪽에 위험 표시 ----------
const dgr={};{const o=hitWall;hitWall=function(e,D){dgr[(e.x>CX?1:-1)+(e.route=='t'?'t':'')]=T;o(e,D)}}
{const o=drawTripWorld;drawTripWorld=function(){o();if(window.BOT||!on35())return;const X=ext(1);if(!X)return;for(const k in dgr){const a=T-dgr[k];if(a>1.4||a<0)continue;const s=k[0]=='-'?-1:1,t=k.endsWith('t'),z=Math.max(1,.62/cam.z),x=(s>0?X[1]+34:X[0]-34)+s*20*z,y=t?G+190:G-300-Math.abs(Math.sin(T*9))*14,r=36*z;g.save();g.globalAlpha*=Math.min(1,(1.4-a)*2);g.fillStyle=INK;g.beginPath();g.arc(x,y,r+7*z,0,7);g.fill();g.fillStyle='#e8402c';g.beginPath();g.arc(x,y,r,0,7);g.fill();txt('!',x,y+2,r*1.5,'#fff',{flat:1});g.restore()}}}
// ---------- 5단이 있는 밤: 식물도 커져요 ----------
const n5=()=>S&&!S.rich&&!demo?S.an.filter(f=>five(f)&&!f.temp).length:0;
{const o=spawn;spawn=function(k,s,c){const e=o(k,s,c);if(!e||demo||!S||S.rich)return e;const n=n5();if(!n)return e;const F=PLAY35.five,q=1+F.hp*Math.min(F.most,n);e.hp*=q;e.max*=q;if(e.armAt)e.armAt*=q;
 if(!e.kid&&!isBig(e)&&!e.fly&&!e.ride&&!ENEMY[e.k].fix&&e.k!='balloon'&&e.k!='boat'&&(S.g35=(S.g35||0)+1)%F.every==0){e.gi=1;e.s*=F.big;e.h*=F.big;e.w*=F.big;e.hp*=F.bigHp;e.max*=F.bigHp;if(e.armAt)e.armAt*=F.bigHp;e.sp*=F.sp;if(!window.BOT&&!trip.gi35){trip=getTrip();trip.gi35=1;setTrip(trip);banner('식물도 커졌어요!','5단 친구가 있는 밤에는 거인 식물이 섞여 와요',{t:3})}}return e}}
VIEW34.big=1.34;
