// 내가 짓는 자리: 물탱크, 발코니, 망루, 곤돌라, 승강기. 거기에 다는 오늘의 고물, 덩치 큰 4단의 등에 태우기.
// 옛 함수를 감싸는 방식이라 다른 파일은 고치지 않아요. 가장 마지막에 읽어요. 숫자와 글은 spots_data.js에 있어요.
// 새 자리의 종류: 'x'=지은 자리, 'k'=4단의 등. S.spots={자리:{c:낸 오렌지}}, S.junk={offer:[둘],on:자리,k:고른 것}
const SP=()=>S.spots||(S.spots={}),spK=id=>id.split(':')[0],spN=id=>+id.split(':')[1],exS=f=>{const p=SM[f.slot];return p&&p.ex?p:null};
const seatOf=f=>f&&f.t.indexOf(3)>=0&&(SEATS[f.k]||{})[f.t.indexOf(3)]||null;
const canRide=(k,t)=>!NORIDE.includes(k)&&!t.includes(3),fitsSlot=(k,t,s)=>!s||s.ty!='k'||canRide(k,t);
// ---------- 지을 수 있는 곳 ----------
const wallE=s=>{const e=ext(1);return e?e[s>0?1:0]:CX},rowE=s=>s>0?RX():LX,pier=s=>TOWN==1&&s>0;
function sites(){const o=[];for(let c=0;c<NC;c++)if(colTop(c))o.push('tank:'+c);for(const s of[-1,1]){o.push('balc:'+s);if(!pier(s))o.push('lift:'+s,'gon:'+s);o.push('tower:'+s)}return o}
const clash=id=>{const[k,n]=id.split(':');return Object.keys(SP()).some(q=>q==id||k=='tank'&&spK(q)=='tank'||(k=='tower'&&q=='gon:'+n)||(k=='gon'&&q=='tower:'+n))};
const openSites=k=>sites().filter(id=>spK(id)==k&&!clash(id));
// 서 있는 곳과 그림의 기준점. a=기준점, 나머지는 발 놓는 곳
function geo(id){const k=spK(id),n=spN(id),o={side:n};if(k=='tank'){const y=topY(colTop(n))-50;Object.assign(o,{side:0,ax:colX(n)+280,ay:y,x:colX(n)+280,y:y-252})}
 if(k=='balc')Object.assign(o,{ax:wallE(n)+n*4,ay:G-328,x:wallE(n)+n*132,y:G-326});
 if(k=='tower'){const x=rowE(n)+n*(pier(n)?930:640);Object.assign(o,{ax:x,ay:G+4,x,y:G-346})}
 if(k=='gon'){const a=rowE(n)+n*235,b=rowE(n)+n*(TOWN==1?930:1010);Object.assign(o,{ax:a,bx:b,ay:G+2,x:(a+b)/2,y:G-332})}
 if(k=='lift'){const x=rowE(n)+n*132;Object.assign(o,{ax:x,ay:G+8,x,y:G+12})}return o}
const EXO={};// 움직이는 자리(곤돌라, 승강기)의 지금 상태
function addEx(){if(!S||!S.an)return;for(const id in SP()){const k=spK(id),q=geo(id),sid='x:'+id,o=EXO[sid]&&EXO[sid].side==q.side?EXO[sid]:(EXO[sid]={id:sid,ex:id,lv:0,u:0,wait:0});const mv=o.x!=null&&k=='gon'?o.x:q.x;Object.assign(o,{ty:'x',side:q.side,fit:BSPOT[k].fit,hi:BSPOT[k].hi,x:clamp(mv,...(k=='gon'?gonR(q):[q.x,q.x])),y:q.y,f:0,geo:q});if(k=='gon')o.y=gonY(o);SL.push(o);SM[sid]=o;if(k=='lift')liftPos(o);
  if(k=='tank')for(const s of SL)if(s.ty=='u'&&s.c==spN(id)){s.x=colX(s.c)+(s.id.endsWith(':0')?72:488)}}
 for(const f of S.an)if(seatOf(f)&&SM[f.slot]&&SM[f.slot].ty=='s'&&!f.mv){const id='k:'+f.slot,o=EXO[id]||(EXO[id]={id});Object.assign(o,{ty:'k',car:f,fit:RIDERFIT,f:0,ride:seatOf(f),...seatXY(f)});SL.push(o);SM[id]=o}}
const gonR=q=>[Math.min(q.ax,q.bx)+140,Math.max(q.ax,q.bx)-140],cableY=(q,x)=>{const u=clamp((x-q.ax)/(q.bx-q.ax),0,1);return G-618+Math.sin(u*3.1416)*34},gonY=o=>cableY(o.geo,o.x)+283;
function liftPos(o){o.y=lerp(G+12,G+322,o.u);o.ty=o.u>.5?'t':'x';o.f=o.u>.5?-1:0}
function seatXY(f){const p=SM[f.slot],A=SEATART[seatOf(f).id],w=wOf(f),h=hOf(f),ax=clamp((five(f)?FIVEART[f.k]:EVOART[f.k][f.t.indexOf(3)][2])[2],.38,.62),d=f.face<0?-1:1;return{x:p.x+d*(A.feet[0]-ax)*w,y:p.y-(1-A.feet[1])*h,k:fitOf(f)}}
const x_reslot=reslot2;reslot2=()=>{x_reslot();addEx();SLA=SL};let SLA=[];
// 옆자리 간격 계산에는 새 자리를 빼고, 물탱크 옆의 옥상 두 자리와 승강기 옆 줄은 비켜 서게 해요
const x_layout=layout;layout=function(dt){const all=SLA.length?SLA:SL,keepL=SL;SL=all.filter(s=>!s.ex&&s.ty!='k');for(const s of SL)if(s.off){s.x-=s.off;s.off=0}x_layout(dt);
 if(S&&S.spots)for(const id in S.spots){const k=spK(id),n=spN(id);if(k=='tank')for(const s of SL)if(s.ty=='u'&&s.c==n)s.x=colX(n)+(s.id.endsWith(':0')?72:488);if(k=='lift')for(const s of SL)if((s.ty=='s'||s.ty=='t')&&s.side==n){s.off=n*(s.ty=='t'?205:190);s.x+=s.off}}SL=keepL};
// ---------- 자리 고르기: 놓을 수 없는 자리는 끄는 동안 아예 빼요 ----------
function syncSlots(){if(!S||!S.an)return;const seats=S.an.filter(f=>seatOf(f)&&!f.mv&&SM[f.slot]&&SM[f.slot].ty=='s').map(f=>'k:'+f.slot),old=SLA.filter(s=>s.ty=='k').map(s=>s.id);if(seats.length!=old.length||seats.some(i=>!old.includes(i))){SLA=SLA.filter(s=>s.ty!='k');for(const i of old)if(!seats.includes(i)&&!S.an.some(f=>f.slot==i))delete SM[i];SL=SLA;for(const f of S.an)if(seats.includes('k:'+f.slot)){const id='k:'+f.slot,o=EXO[id]||(EXO[id]={id});Object.assign(o,{ty:'k',car:f,fit:RIDERFIT,f:0,ride:seatOf(f)});SLA.push(o);SM[id]=o}}
 for(const s of SLA)if(s.ty=='k'&&S.an.includes(s.car)&&SM[s.car.slot])Object.assign(s,seatXY(s.car));
 for(const f of S.an)if(!SM[f.slot]){const s=freeSlot(f,1);if(s){f.slot=s.id;f.mv=null}}
 const d=drag&&drag.on&&(drag.f||drag.k)?drag:null,k=d&&(d.k||d.f.k),t=d&&(d.f?d.f.t:[0,0,0]);SL=d?SLA.filter(s=>fitsSlot(k,t,s)&&!(d.f&&s.car===d.f)):SLA}
const freeSlot=(f,side)=>{const L=SLA.filter(s=>!at(s.id)&&s.ty!='k'&&s.ty!='r'),r=s=>(s.ty=='s'?0:s.ty=='u'?300:s.ty=='x'?500:900)+(s.side&&side&&s.side!=side?700:0)+Math.abs(s.x-CX)*.1;return L.sort((a,b)=>r(a)-r(b))[0]||SLA.find(s=>s.ty=='r'&&!at(s.id))};
// 덩치가 움직이면 탄 친구도 함께 가요. 안으로 들어가거나 떠나면 탄 친구는 가까운 빈자리에 내려요
const pairs=()=>S.an.filter(f=>f.slot[0]=='k').map(r=>[at(r.slot.slice(2)),r]).filter(p=>p[0]);
function settle(L,home){for(const[c,r]of L){if(r.slot[0]!='k')continue;const ok=S.an.includes(c)&&SM[c.slot]&&SM[c.slot].ty=='s'&&seatOf(c);if(ok){r.slot='k:'+c.slot;const o=EXO[r.slot]||(EXO[r.slot]={id:r.slot});Object.assign(o,{ty:'k',car:c,fit:RIDERFIT,f:0,ride:seatOf(c),...seatXY(c)});SM[r.slot]=o;if(!SLA.includes(o))SLA.push(o);continue}
  const a={...pos(r)},s=home&&SM[home]&&!at(home)&&SM[home].ty!='r'?SM[home]:freeSlot(r,a.side);if(s){r.slot=s.id;r.mv={x:a.x,y:a.y,t:0}}}syncSlots()}
const x_move=move;move=function(f,slot){const o=at(slot);if(o===f)return;if(!fitsSlot(f.k,f.t,SM[slot]))return no(NORIDE.includes(f.k)?'너무 커서 못 타요':'4단은 너무 커서 못 타요');if(o&&!fitsSlot(o.k,o.t,SM[f.slot]))return no('그 친구는 너무 커서 못 타요');const L=pairs().filter(p=>p[1]!==f&&p[1]!==o),h=f.slot,was=f.slot;x_move(f,slot);if(f.slot==was)return;settle(L,h[0]=='s'?h:null);if(slot[0]=='k')mounted(f)};
const x_place=place;place=function(k,slot){if(!fitsSlot(k,[0,0,0],SM[slot]))return no('너무 커서 못 타요'),false;const r=x_place(k,slot);if(r&&slot[0]=='k')mounted(at(slot));return r};
const x_sell=sell;sell=function(f){const L=pairs().filter(p=>p[1]!==f),h=f.slot;x_sell(f);settle(L,h)};
const x_canUp=canUp;canUp=function(f,p){const w=x_canUp(f,p);return w||(f.slot&&f.slot[0]=='k'&&f.t[p]==2?'내려와야 4단이 돼요':'')};
const x_evolve=evolve;evolve=function(f,p){const had=seatOf(f);x_evolve(f,p);if(!had&&seatOf(f)){syncSlots();if(!S.found.seat&&!window.BOT){S.found.seat=1;setTimeout(()=>{bn={a:'등에 자리가 생겼어요! 작은 친구를 끌어다 태워 보세요',b:'',t:0,max:4.5,sm:1}},2800)}}};
function mounted(f){const s=SM[f.slot];if(!s||!s.car||window.BOT)return;const q=s.ride;Snd.play('combo');say(s.x,s.y-190,q.name+' 출동!',{c:'#ffe07a',size:42,t:1.8,vy:-24});ring(s.x,s.y-60,170,'#ffd23c',.5,16);bn={a:q.d,b:'',t:0,max:2.6,sm:1}}
// 고구마에게 끌려 내려오거나 하는 일은 옥상 친구에게만 있어서 새 자리는 안전해요
const x_ko=ko;ko=function(f){x_ko(f);const r=seatOf(f)&&at('k:'+f.slot);if(r&&r.ko<=0){r.stun=Math.max(r.stun,2.5);say(pos(r).x,pos(r).y-120,'어지러워…',{c:'#b8e0ff',size:28,t:1.4})}};
// ---------- 능력치 ----------
const junkAt=id=>S.junk&&S.junk.on==id?S.junk.k:null;
const x_st=st;st=function(f,T3){const p=SM[f.slot];let s;if(p&&(p.ex||p.ty=='k')){const o=p.ty,of=p.f,hi=p.ex?p.hi:.6;if(hi&&o!='t'){p.ty='u';p.f=hi}s=x_st(f,T3);p.ty=o;p.f=of;const k=p.ex&&spK(p.ex);
  if(k=='tower')s.hp*=SPOTV.towerHp;if(o!='t'&&hi)s.range=Math.max(s.range,SPOTV.minRange+(k=='tank'?220:0));const q=p.ride;if(q){if(q.dmg)s.dmg*=q.dmg;if(q.as)s.cd/=q.as;if(q.range)s.range*=q.range}}else s=x_st(f,T3);
 if(S.junk&&S.junk.on&&S.junk.k=='horn'&&p&&p.ty!='r'){const h=SM['x:'+S.junk.on];if(h&&Math.hypot(h.x-p.x,h.y-p.y)<JUNKV.horn.r)s.cd/=JUNKV.horn.k}return s};
const x_fit=fitOf;fitOf=function(f){const p=SM[f.slot];if(!p||!p.fit)return x_fit(f);const z=sizeOf(f.k,f.t);return Math.min(1,p.fit[0]/z.w,p.fit[1]/z.h)*(p.ty=='k'?p.k||1:1)};
// ---------- 싸움 ----------
const x_hurt=hurt;hurt=function(e,d,o={}){const f=o.by,p=f&&f.slot&&SM[f.slot];if(!p||o.sub||!(p.ex||p.ty=='k'))return x_hurt(e,d,o);const k=p.ex&&spK(p.ex),j=p.ex&&junkAt(p.ex);let q=o;
 if(k=='balc'&&e.climb)d*=SPOTV.climb;if(j=='pump'&&(e.pz||0)<T&&!ENEMY[e.k].fix){e.pz=T+JUNKV.pump.every;q={...q,knock:(q.knock||0)+JUNKV.pump.knock,slow:Math.min(q.slow||1,JUNKV.pump.slow),slowT:Math.max(q.slowT||0,JUNKV.pump.t)};puff(e.x,e.y-e.h/2,7,['#d8f6ff','#7fd8f0','#fff'],{v:260,r:12,k:'bubble',vx:e.side*160})}
 if(p.ride&&p.ride.drunk&&(e.dz||0)<T){e.dz=T+1.4;q={...q,slow:Math.min(q.slow||1,p.ride.drunk),slowT:Math.max(q.slowT||0,1.8),stun:Math.max(q.stun||0,.35)};say(e.x,e.y-e.h-18,'딸꾹',{c:'#ffc0dc',size:26})}
 x_hurt(e,d,q);if(e.dead)return;
 if(j=='fire'&&(e.fz||0)<T){e.fz=T+JUNKV.fire.every;x_hurt(e,JUNKV.fire.d*mul()**.6+d*JUNKV.fire.k,{fire:1,burn:JUNKV.fire.burn,by:f,sub:1,c:'#ffb03c'});if(e.dead)return}
 if(k=='tank'&&(e.wz||0)<T){e.wz=T+SPOTV.wetEvery;e.wet=Math.max(e.wet,SPOTV.wet);puff(e.x,e.y-e.h/2,6,['#e08aa8','#c0405e'],{v:200,r:9,k:'bubble'})}};
// 벽을 타는 적은 발코니에서 막혀요
const x_step=stepEnemy;stepEnemy=function(e,dt){if(e.up==1&&!e.dead){const s=SM['x:balc:'+e.side],f=s&&at(s.id);if(f&&!f.ko&&!f.mv&&e.y<=s.y+70&&e.y>s.y-60){if(tick(e,dt))return;e.ph+=dt*4;if((e.cd-=dt*e.slow)<=0){e.cd=ENEMY[e.k].cd;e.at=.28;hitF(f,ENEMY[e.k].dmg*hard())}return}}x_step(e,dt)};
// 카피바라는 높은 자리에서 귤을 던져요
const capyThrow=(f,s,p,lv)=>{const e=best(p,s.range);if(!e)return;f.cd=s.cd;f.at=.28;f.face=Math.sign(e.x-p.x)||1;fire(f,s,e,{k:'ball',v:1150,d:s.dmg*.9,p:0,splash:95,r:15});Snd.play('pick',.1)};
const x_stepA=stepA;stepA=function(f,dt){const p=SM[f.slot];if(f.k!='capy'||!p||!p.ex||!p.hi)return x_stepA(f,dt);NEWATK.capy=capyThrow;try{x_stepA(f,dt)}finally{delete NEWATK.capy}};
const crowd=(s,a,b,t)=>{let n=0;for(const e of en)if(!e.dead&&e.side==s&&(e.route=='t')==!!t&&e.x>a&&e.x<b)n+=isBig(e)?4:1;return n};
function stepSpots(dt){for(const id in SP()){const k=spK(id),o=SM['x:'+id];if(!o)continue;const f=at(o.id);
  if(k=='gon'){const[a,b]=gonR(o.geo);let bx=o.side>0?a:b,bv=0;if(f&&!f.ko&&N)for(const e of en){if(e.dead||e.route=='t'||e.side!=o.side||e.x<a-260||e.x>b+260)continue;const v=near(e.x,e.y-40,170).length+(Math.abs(e.x-o.x)<150?.6:0);if(v>bv){bv=v;bx=clamp(e.x,a,b)}}const d=bx-o.x;o.v=lerp(o.v||0,Math.abs(d)<8?0:Math.sign(d)*Math.min(SPOTV.gonV,Math.abs(d)*2),Math.min(1,dt*4));o.x+=o.v*dt;o.y=gonY(o)}
  if(k=='lift'){o.wait-=dt;if(o.wait<=0&&f&&!f.ko&&!f.mv){const s=o.side,z=700,a=s>0?o.x-120:o.x-z,b=s>0?o.x+z:o.x+120,up=crowd(s,a,b),dn=crowd(s,a,b,1),far=en.some(e=>!e.dead&&e.side==s&&e.route=='t');const w=o.lv?(up>dn+1||!far&&up>0?0:1):(dn>up||far&&!up?1:0);if(w!=o.lv){o.lv=w;o.wait=SPOTV.liftStay;Snd.play('drop')}}const t=o.lv,d=t-o.u;if(Math.abs(d)>.001)o.u+=Math.sign(d)*Math.min(Math.abs(d),dt*SPOTV.liftV/310);liftPos(o)}
  if(N&&junkAt(id)=='lid'){S.junk.t=(S.junk.t??2)-dt;if(S.junk.t<=0&&en.some(e=>!e.dead)){S.junk.t=JUNKV.lid.every;ring(o.x,o.y-60,JUNKV.lid.r*.6,'#c4d0e0',.7,18);Snd.play('clink');for(const q of S.an)if(!inside(q)&&!q.ko&&Math.hypot(pos(q).x-o.x,pos(q).y-o.y)<JUNKV.lid.r)q.shield=Math.max(q.shield,JUNKV.lid.v*mul()**.4)}}}
 for(const z of zones)if((z.k=='tide'||z.k=='wave'||z.k=='twist')&&z.lv!='t'&&TOWN!=3&&z.y<G-100)z.y=G+10}
const x_update=update;update=function(dt){x_update(dt);if(paused||over||!S||cut)return;syncSlots();stepSpots(dt*speed*(slowmo>0?.3:1))};
// ---------- 짓기, 허물기, 고물 달기 ----------
const spotCost=k=>BSPOT[k].cost,junkOffer=()=>{if(!S.junk){const L=Object.keys(JUNK),a=pick(L);S.junk={offer:[a,pick(L.filter(k=>k!=a))],on:null,k:null}}return S.junk};
function buildSpot(id){const k=spK(id),[c,w]=spotCost(k);if(S.coins<c||S.ing.wood<w){no(S.coins<c?`오렌지가 ${c-Math.floor(S.coins)} 모자라요`:`나무가 ${w-S.ing.wood} 모자라요`);return false}S.coins-=c;S.ing.wood-=w;SP()[id]={c};reslot();const o=SM['x:'+id];o.grow=0;sel=null;shake=16;Snd.play('wall');setTimeout(()=>Snd.play('win'),260);puff(o.x,o.geo.ay-60,34,['#c9a878','#e8d8b0','#8a6352'],{v:460,r:24,k:'foam',t:1.1});flash(o.x,o.y-40,620,'#ffe0a0',.8);banner(BSPOT[k].name+' 완성!',BSPOT[k].d,{t:2.4});if(!S.rich&&!(N&&!N.clear))save();panel();ui();return true}
function razeSpot(id){const o=SM['x:'+id],k=spK(id),f=at('x:'+id),q=SP()[id];S.coins+=Math.round(q.c*SPOTBACK);S.ing.wood+=spotCost(k)[1];const a=o&&{x:o.x,y:o.y};delete SP()[id];if(S.junk&&S.junk.on==id)S.junk.on=null;delete EXO['x:'+id];reslot();if(f){const s=freeSlot(f,o.side);if(s){f.slot=s.id;f.mv={...a,t:0}}}puff(a.x,a.y,26,['#c9a878','#8a6352'],{v:360,r:20,k:'foam'});Snd.play('wall');sel=null;panel();ui()}
function setJunk(k,id){const J0=junkOffer();J0.k=k;J0.on=id;J0.t=2;const o=SM['x:'+id];sel=null;Snd.play('combo');puff(o.x,o.y-40,18,STARC,{v:300,r:14,k:'star'});banner(JUNK[k].name+'!',JUNK[k].d,{t:2.2});panel();ui()}
// 밤이 바뀌어도 자리는 남고, 고물은 새로 와요
const x_carry=carryOf;carryOf=function(){const c=x_carry();if(c)c.spots=JSON.parse(JSON.stringify(SP()));return c};
const x_apply=applyCarry;applyCarry=function(s,r){if(r.carry&&r.carry.spots)s.spots=JSON.parse(JSON.stringify(r.carry.spots));x_apply(s,r)};
const x_begin=begin;begin=function(s,o){for(const k in EXO)delete EXO[k];pickM=null;x_begin(s,o);syncSlots();for(const f of S.an)f.hp=st(f).hp};
// ---------- 고르는 중: 빛나는 곳을 눌러요 ----------
let pickM=null,camB=null;
const ghosts=()=>pickM?pickM.junk?Object.keys(SP()):openSites(pickM.k):[];
function startPick(m){pickM=m;if(!ghosts().length){pickM=null;return no(m.junk?'먼저 자리를 하나 지어요':'지을 곳이 없어요')}sel=null;held=null;panel();Snd.play('pick');bn=null;camB={x:cam.tx,y:cam.ty,z:cam.tz};const g0=ghosts().map(geo),X=g0.map(q=>q.x),a=Math.min(...X)-420,b=Math.max(...X)+420,z=clamp(Math.min(W/(b-a),H/1150),ZMIN,.62);cam.tz=z;cam.tx=(a+b)/2;cam.ty=G-330;ui()}
function stopPick(){pickM=null;if(camB){cam.tx=camB.x;cam.ty=camB.y;cam.tz=camB.z;camB=null}ui()}
const ghostAt=(x,y)=>{let b=null,bd=Math.max(150,95/cam.z);for(const id of ghosts()){const q=geo(id),o=pickM.junk?SM['x:'+id]:q,d=Math.hypot(o.x-x,(o.y-60-y)*.7);if(d<bd){bd=d;b=id}}return b};
let pd=null;stage.addEventListener('pointerdown',e=>{pd=pickM&&e.target===cv?[e.clientX,e.clientY]:null},true);
addEventListener('pointerup',e=>{if(!pickM||!pd||touch.size>1)return;if(Math.hypot(e.clientX-pd[0],e.clientY-pd[1])>16)return;P(e);const id=ghostAt(ptr.wx,ptr.wy),m=pickM;drag=null;if(!id)return stopPick();const ok=m.junk?(setJunk(m.junk,id),true):buildSpot(id);if(ok)stopPick()},true);
addEventListener('keydown',e=>{if(e.key=='Escape'&&pickM)stopPick()});
const x_hitA=hitA;hitA=(x,y)=>{if(pickM)return null;for(const f of S.an)if(f.slot[0]=='k'&&!f.mv){const p=pos(f);if(Math.abs(p.x-x)<62&&y>p.y-hOf(f)-14&&y<p.y+6)return f}return x_hitA(x,y)};
// 지은 자리를 누르면 그 자리의 판이 열려요
const x_vet=vetClick;vetClick=function(x,y){if(x_vet(x,y))return true;if(!spotsOn())return false;for(const id in SP()){const o=SM['x:'+id],k=spK(id);if(!o)continue;const q=o.geo,R=k=='tank'?[q.ax-140,q.ax+140,q.ay-300,q.ay]:k=='balc'?[Math.min(q.ax,q.ax+q.side*250),Math.max(q.ax,q.ax+q.side*250),q.ay-60,q.ay+110]:k=='tower'?[q.ax-150,q.ax+150,q.ay-400,q.ay+10]:k=='gon'?[o.x-110,o.x+110,o.y-70,o.y+70]:[q.ax-115,q.ax+115,q.ay-280,q.ay+20];if(x>R[0]&&x<R[1]&&y>R[2]&&y<R[3]){sel={sp:id};Snd.play('pick');panel();return true}}return false};
// ---------- 판 ----------
const learned=()=>S.les==null||S.les>=LES.length,spotsOn=()=>!!(started&&S&&!demo&&learned()&&(opened('spot')||Object.keys(SP()).length));
const cst=(c,w)=>`<b class="cs"><img src="${src('i_coin')}" alt="오렌지">${c}<img src="${src('i_wood')}" alt="나무">${w}</b>`;
const x_panel=panel;let spk='';panel=function(){if(!sel||!sel.sp){spk='';$('#panel').classList.remove('spp');return x_panel()}const E=$('#panel'),id=sel.sp;E.hidden=false;E.classList.add('spp');const key='sp'+id;E.style.animation=spk==key?'none':'';spk=key;pk='';
 if(id=='all'){const n=Object.keys(SP()).length,J0=junkOffer();E.innerHTML=`<h2>자리 짓기 ${n} / ${SPOTMAX}</h2><button class="x" aria-label="닫기">닫기</button><div class="rooms sps">${Object.keys(BSPOT).map(k=>{const q=BSPOT[k],[c,w]=q.cost,full=n>=SPOTMAX||!openSites(k).length;return`<button data-s="${k}" class="${full||S.coins<c||S.ing.wood<w?'poor':''}"><img src="${src('bi_'+k)}" alt=""><span>${q.name}</span><small>${q.d}</small>${cst(c,w)}</button>`}).join('')}</div>
  ${junkOn()?'<p class="jt">오늘의 고물 <i>오늘 밤만, 둘 가운데 하나</i></p>':''}<div class="rooms jks">${(junkOn()?J0.offer:[]).map(k=>`<button data-j="${k}" class="${J0.k==k&&J0.on?'on':''}"><img src="${src('bi_p_'+k)}" alt=""><span>${JUNK[k].name}</span><small>${JUNK[k].d}</small></button>`).join('')}</div>`;
  for(const b of E.querySelectorAll('[data-s]'))b.onclick=()=>{const k=b.dataset.s,[c,w]=BSPOT[k].cost;if(Object.keys(SP()).length>=SPOTMAX)return no('한 동네에 셋까지예요. 지은 자리를 눌러 허물 수 있어요');if(S.coins<c)return no(`오렌지가 ${c-Math.floor(S.coins)} 모자라요`);if(S.ing.wood<w)return no(`나무가 ${w-S.ing.wood} 모자라요`);startPick({k})};
  for(const b of E.querySelectorAll('[data-j]'))b.onclick=()=>startPick({junk:b.dataset.j})}
 else{const k=spK(id),q=BSPOT[k],j=junkAt(id),f=at('x:'+id),[,w]=q.cost;if(!SP()[id]){sel=null;return panel()}E.innerHTML=`<h2>${q.name}</h2><button class="x" aria-label="닫기">닫기</button><div class="one1"><img src="${src('bi_'+k)}" alt=""><div><p>${q.d}</p><p>${f?`지금은 ${nick(f)}`:'비어 있어요. 친구를 끌어다 놓으세요'}</p>${j?`<p class="jn"><img src="${src('bi_p_'+j)}" alt="">${JUNK[j].name}: ${JUNK[j].d}</p>`:''}</div></div><div class="sb2">${j||!junkOn()?'':'<button data-a="j">고물 달기</button>'}<button data-a="x">허물기 +${Math.round(SP()[id].c*SPOTBACK)}, 나무 ${w}</button></div>`;
  for(const b of E.querySelectorAll('[data-a]'))b.onclick=()=>{if(b.dataset.a=='x')razeSpot(id);else{sel={sp:'all'};panel()}}}
 E.querySelector('.x').onclick=()=>{sel=null;panel()};ui()};
// 여는 단추
const SB=document.createElement('button');SB.id='spotB';SB.hidden=true;SB.innerHTML=`<img alt=""><b>자리 짓기</b>`;$('#dock').append(SB);SB.onclick=()=>{SB.blur();if(pickM)return stopPick();sel=sel&&sel.sp=='all'?null:{sp:'all'};Snd.play('pick');panel()};
const PT=document.createElement('div');PT.id='pickT';PT.hidden=true;$('#hud').append(PT);
const x_ui=ui;ui=function(){x_ui();const on=spotsOn()&&!over;SB.hidden=!on;if(on){const i=SB.firstChild;if(!i.getAttribute('src')&&IMG.b_tank)i.src=src('bi_tank');set(SB.children[1],pickM?'그만두기':'자리 짓기')}PT.hidden=!pickM;if(pickM)set(PT,(pickM.junk?JUNK[pickM.junk].name+'를 달':BSPOT[pickM.k].name+' 지을')+' 곳을 누르세요');$('#hud').classList.toggle('picking',!!pickM)};
// ---------- 그리기 ----------
const sp=(n,x,y,o)=>im('b_'+n,x,y,o&&o.s||1,o),JPOS={tank:[112,-2,.58],balc:[96,2,.55],tower:[104,-2,.58],gon:[0,62,.42],lift:[66,-262,.5]};
function cable(q,o){const A=[q.ax,G-618],B=[q.bx,G-618];for(const[w,c]of[[13,INK],[6,'#8a94a4']]){g.lineWidth=w;g.strokeStyle=c;g.lineCap='round';g.beginPath();g.moveTo(...A);for(let i=1;i<=16;i++){const x=lerp(A[0],B[0],i/16);g.lineTo(x,cableY(q,x))}g.stroke()}
 for(let i=1;i<9;i++){const x=lerp(A[0],B[0],i/9);if(o&&Math.abs(x-o.x)<80)continue;const y=cableY(q,x)+7;g.fillStyle=['#e0607a','#ffd23c','#7fd8f0'][i%3];g.strokeStyle=INK;g.lineWidth=5;g.lineJoin='round';g.beginPath();g.moveTo(x-15,y);g.lineTo(x+15,y);g.lineTo(x+Math.sin(T*2+i)*3,y+31);g.closePath();g.stroke();g.fill()}}
function spotBack(id,o,gh){const k=spK(id),q=gh?geo(id):o.geo,s=q.side,fl={flip:s<0};
 if(k=='tank'){if(!gh)shadow(q.ax,q.ay+3,140,.3);sp('tank',q.ax,q.ay)}
 if(k=='balc')sp('balcony',q.ax,q.ay,fl);
 if(k=='tower'){if(!gh)shadow(q.ax,q.ay+4,190,.35);sp('tower',q.ax,q.ay,fl)}
 if(k=='gon'){sp('pole',q.ax,q.ay,{flip:s>0});sp('pole',q.bx,q.ay,fl);cable(q,gh?null:o);const x=gh?q.x:o.x,y=gh?cableY(q,x)+283:o.y;sp('gon',x,y,{rot:gh?0:-(o.v||0)*.0006+Math.sin(T*1.3)*.012})}
 if(k=='lift'){sp('lift',q.ax,q.ay);const y=gh?q.y:o.y;for(const d of[-60,60]){g.lineWidth=9;g.strokeStyle=INK;g.beginPath();g.moveTo(q.ax+d,q.ay-236);g.lineTo(q.ax+d,y-90);g.stroke();g.lineWidth=4;g.strokeStyle='#d8b878';g.stroke()}g.save();g.beginPath();g.rect(q.ax-120,q.ay-236,240,900);g.clip();sp('liftP',q.ax,y);g.restore();sp('liftT',q.ax,q.ay-214)}}
function spotFront(id,o,gh){const k=spK(id),q=gh?geo(id):o.geo,s=q.side,fl={flip:s<0};
 if(k=='tank')sp('tankF',q.ax,q.ay);if(k=='balc')sp('balconyF',q.ax,q.ay,fl);if(k=='tower')sp('towerF',q.ax,q.ay,fl);if(k=='gon')sp('gonF',gh?q.x:o.x,gh?cableY(q,q.x)+283:o.y,{rot:gh?0:-(o.v||0)*.0006+Math.sin(T*1.3)*.012});if(k=='lift')sp('liftF',q.ax,gh?q.y:o.y);
 const j=!gh&&junkAt(id);if(!j)return;const[dx,dy,z]=JPOS[k],x=(k=='gon'?o.x:q.x)+(s<0?-dx:dx),y=(k=='gon'?o.y:k=='lift'?q.ay:q.y)+dy-100*z;if(j=='horn'&&N){const b=1+.05*Math.sin(T*9);sp('p_horn',x,y,{s:z*b,flip:s<0});if(Math.random()<.05)parts.push({k:'note',x:x+(s<0?-30:30),y:y-20,vx:rnd(-30,30),vy:-70,g:0,life:0,max:1.3,r:14,c:pick(['#ffd23c','#ffc0dc','#a8ecff'])})}else sp('p_'+j,x,y,{s:z,flip:s<0});
 if(j=='fire'){for(let i=-1;i<2;i++)flame(x+i*22*z*1.6,y+6*z,(56+12*Math.sin(T*11+i*2))*z*1.5);lights.push({x,y,r:240,c:'#ff8a2a',t:0,max:.03})}}
const lampOf={tank:[150,-20],balc:[210,-296],tower:[143,-22],gon:null,lift:[0,-214]};
const x_drawSlots=drawSlots;drawSlots=function(){if(demo||!S||!S.an)return x_drawSlots();const gone1=S.spots||{};for(const id in gone1){const o=SM['x:'+id];if(!o)continue;if(o.grow!=null&&(o.grow+=1/50)>=1)o.grow=null;const u=o.grow,q=o.geo;g.save();if(u!=null){const z=1-Math.exp(-u*5)*Math.cos(u*16);g.translate(q.ax,q.ay);g.scale(2-z,z);g.translate(-q.ax,-q.ay)}spotBack(id,o);if(!at('x:'+id)||at('x:'+id).mv)spotFront(id,o);g.restore();const L=lampOf[spK(id)];if(L)lights.push({x:(spK(id)=='balc'?q.ax+q.side*L[0]:q.x+(q.side<0?-1:1)*L[0]),y:spK(id)=='balc'?q.ay+32:spK(id)=='lift'?q.ay+L[1]:q.y+L[1],r:230,c:'#ffc878',t:0,max:.03})}
 const all=SL;SL=all.filter(s=>!s.ex&&s.ty!='k');x_drawSlots();SL=all;const sh=canSee();if(sh)return;
 for(const id in gone1){const o=SM['x:'+id];if(o&&!at(o.id)&&(!N||N.clear)&&!pickM&&vis(o.x)){const b=Math.sin(T*4+o.x)*6;arrowDn(o.x,o.y-(spK(id)=='gon'?110:70)+b)}}};
function arrowDn(x,y){g.save();g.translate(x,y);g.fillStyle='#ffd23c';g.strokeStyle=INK;g.lineWidth=7;g.lineJoin='round';g.beginPath();g.moveTo(-13,-44);g.lineTo(13,-44);g.lineTo(13,-14);g.lineTo(30,-14);g.lineTo(0,18);g.lineTo(-30,-14);g.lineTo(-13,-14);g.closePath();g.stroke();g.fill();g.restore()}
// 끄는 동안의 자리 표시와 지을 곳은 빛 위에 그려서 밤에도 잘 보여요
const x_lots=drawLots;drawLots=function(){if(!pickM)x_lots();if(!S||!S.an||demo)return;if(canSee())for(const s of SL){if(!s.ex&&s.ty!='k')continue;const h=hov&&hov.id==s.id,p=1+.06*Math.sin(T*5+s.x),k=s.ty=='k';g.save();g.lineWidth=h?11:7;g.strokeStyle=h?'#fff':'#ffd23c';g.fillStyle=h?'#ffe07a77':'#ffd23c33';g.beginPath();g.ellipse(s.x,s.y-(k?6:0),(k?56:66)*p,(k?17:20)*p,0,0,7);g.fill();g.stroke();g.restore();if(!at(s.id))arrowDn(s.x,s.y-34+Math.sin(T*5)*6)}
 if(!pickM)return;for(const id of ghosts()){if(pickM.junk){const o=SM['x:'+id],[dx,dy,z]=JPOS[spK(id)],s=o.geo.side<0?-1:1;g.save();g.globalAlpha=.65+.3*Math.sin(T*5);sp('p_'+pickM.junk,(spK(id)=='gon'?o.x:o.geo.x)+s*dx,(spK(id)=='gon'?o.y:spK(id)=='lift'?o.geo.ay:o.geo.y)+dy-100*z,{s:z*1.15,flip:s<0,alpha:.7+.25*Math.sin(T*5)});g.restore();arrowDn(o.x,o.y-150+Math.sin(T*5)*7);continue}
  const o={alpha:1};g.save();g.globalAlpha=.5+.16*Math.sin(T*4);const im0=im;im=(n,x,y,s,q={})=>im0(n,x,y,s,{...q,alpha:.72+.16*Math.sin(T*4)});spotBack(id,null,1);spotFront(id,null,1);im=im0;g.restore();const q=geo(id);arrowDn(q.x,q.y-70+Math.sin(T*5)*8)}};
// 덩치와 탄 친구: 몸, 탄 친구, 앞 덮개를 같은 흔들림으로 겹쳐 그려요
const FR={};function frontLook(f,L){const c0=seatOf(f),k=c0.id+L.c.width;if(FR[k])return FR[k];const i=IMG['seat_'+c0.id];if(!i)return null;const c=document.createElement('canvas'),A=SEATART[c0.id].front;c.width=L.c.width;c.height=L.c.height;c.getContext('2d').drawImage(i,A[0]*c.width,A[1]*c.height,A[2]*c.width,A[3]*c.height);return FR[k]={...L,c,w:c,bb:null}}
let RD=null;const x_warp=warp;warp=function(x,l,px,py,s,o={}){if(!RD||RD.L!==l||RD.done||o.white){return x_warp(x,l,px,py,s,o)}RD.done=1;x_warp(x,l,px,py,s,o);const f=RD.f,r=RD.r,A=SEATART[seatOf(f).id],q=s*l.sc,h=l.c.height,w=l.c.width,u=clamp(1-A.feet[1],0,1),d=((o.lean||0)*u**1.5+Math.sin(u*3+(o.ph||0))*(o.bend||0)*u)*h,m=SM[r.slot],b={x:m.x,y:m.y};if(!o.rot){m.x=px+((A.feet[0]*w-l.ax)+d)*q*(o.flip?-1:1)*(o.sx||1);m.y=py+(A.feet[1]*h-l.ay)*q*(o.sy||1)}NOSH=1;x_drawA(r);NOSH=0;m.x=b.x;m.y=b.y;const F=frontLook(f,l);if(F)x_warp(x,F,px,py,s,o)};
SPOT.x=['지은 자리',''];SPOT.k=['등 위',''];
let NOSH=0;const x_shadow=shadow;shadow=function(x,y,w,a){if(!NOSH)x_shadow(x,y,w,a)};
const x_drawA=drawA;drawA=function(f){const p=SM[f.slot];if(p&&p.ty=='k'&&!f.mv&&!f.fly&&!(f.away>0)&&p.car&&S.an.includes(p.car)&&!p.car.mv&&!(p.car.away>0))return;
 if(p&&p.ex){x_drawA(f);if(!f.mv&&!(f.away>0))spotFront(p.ex,p);return}
 const r=p&&p.ty=='s'&&!f.mv&&seatOf(f)&&at('k:'+f.slot);if(!r||r.mv||r.fly||r.away>0)return x_drawA(f);RD={f,r,L:look(f.k,f.t)};try{x_drawA(f)}finally{RD=null}};
// 간판은 물탱크가 있는 칸을 피해요
const x_sign=drawSign;drawSign=function(x,y){const t=S&&S.spots&&Object.keys(S.spots).find(i=>spK(i)=='tank');if(t){const n=spN(t);if(Math.abs(colX(n)+197-x)<5){const c=[...Array(NC).keys()].filter(c=>c!=n&&colTop(c)).sort((a,b)=>colTop(b)-colTop(a))[0];if(c==null)return;x=colX(c)+197;y=topY(colTop(c))-228}}x_sign(x,y)};
const x_render=render;render=function(){syncSlots();if(hov&&hov.ex)SPOT.x=[BSPOT[spK(hov.ex)].name,BSPOT[spK(hov.ex)].d];if(hov&&hov.ride)SPOT.k=[hov.ride.name,hov.ride.d];x_render()};
// 자동 플레이용
window.spotBot=(ids,junk=1)=>{for(const id of ids)if(!SP()[id]&&!clash(id)&&S.coins>=BSPOT[spK(id)].cost[0]&&S.ing.wood>=BSPOT[spK(id)].cost[1])buildSpot(id);if(junk&&S.junk&&S.junk.on==null&&Object.keys(SP()).length)setJunk(junkOffer().offer[0],Object.keys(SP())[0])};
// 자리 짓기 단추가 손님, 빌런 설명 카드와 겹치면 비켜요
const sb_ui=ui;ui=function(){sb_ui();if(SB.hidden)return;const C=['#gcard','#vcard'].map($).filter(c=>!c.hidden&&c.offsetWidth),key=C.map(c=>c.id+c.className+c.offsetHeight).join();if(SB._k===key)return;SB._k=key;SB.style.left=SB.style.top='';
 if(!C.length)return;const z=SB.offsetWidth&&SB.getBoundingClientRect().width/(C[0].getBoundingClientRect().width/C[0].offsetWidth)/SB.offsetWidth||1,w=SB.offsetWidth*z,h=SB.offsetHeight*z,ml=c=>parseFloat(getComputedStyle(c).marginLeft)||0,il=ml(C[0]);
 const hit=(x,y)=>C.some(c=>x<c.offsetLeft-ml(c)+il+c.offsetWidth&&x+w>c.offsetLeft-ml(c)+il&&y<c.offsetTop+c.offsetHeight&&y+h>c.offsetTop);if(!hit(SB.offsetLeft,SB.offsetTop))return;
 const b=Math.max(...C.map(c=>c.offsetTop+c.offsetHeight))+8,fl=$('#fore').offsetTop||760;if(b+h<Math.min(fl,$('#dock').offsetHeight-170)&&!hit(SB.offsetLeft,b))SB.style.top=b+'px';else{SB.style.left=Math.max(...C.map(c=>c.offsetLeft+c.offsetWidth))+10+'px';SB.style.top=C[0].offsetTop+'px'}};
