// 빌런의 2단계와 3단계: 막는 공격과 약점, 저마다 다른 공격, 움직이는 그림, 표시와 안내. 숫자와 글은 veteran_data.js에 있어요.
// harbor.js처럼 옛 함수를 감싸요. 대왕 참나무는 k가 늘 'boss'이고 체력이 줄면 e.form(2, 3)으로 변신해요.
const vkey=e=>e.k=='boss'?(e.form?'king'+e.form:''):e.k,vetOf=e=>VET[vkey(e)],vetT=e=>(vetOf(e)||{}).t||1;
// ---------- 맞은 공격의 종류 ----------
const hitIs=(o,q)=>q=='fire'?!!o.fire:q=='ice'?!!(o.ice||o.cold):q=='wine'?o.wet>0:q=='beer'?!!o.brew:q=='blow'?!!o.smash:!!o.shot;
const without=(o,ks)=>{o={...o};for(const k of ks)delete o[k];return o};
function vsay(e,s,c,size=30){if(T-(e.vsT||-9)<1.1)return;e.vsT=T;say(e.x,e.y-e.h-44,s,{c,size,t:1})}
const v_hurt=hurt;hurt=function(e,d,o={}){const V=vetOf(e);if(!V||e.dead)return v_hurt(e,d,o);
 const X=(V.f=='king'?KINGX:VETX)[V.t],k=e.k;let brk=0;
 if(hitIs(o,V.weak)&&!(V.f=='grape'&&e.bare)){d*=X.weak;vsay(e,'약점!','#ffd23c',36);o={...o,show:1};
  if(V.f!='king')brk=1;
  if(V.f=='grape'){e.bare=1;brk=1;say(e.x,e.y-e.h-90,V.t==3?'대포가 뻥!':'방패를 놓쳤다!',{c:'#ffe88a',size:36,t:1.3});dead.push({l:spl(V.t==3?'cork':'grape2_shd'),x:e.x-e.side*30,y:e.y-e.h*.7,s:V.t==3?1.1:e.s,w:30,h:60,flip:e.side<0,k:'cork',vx:e.side*260,vy:-760,rot:0,vr:9*e.side,t:0});Snd.play('cork')}
  if(V.f=='barley'){e.chill=(e.chill||0)+d;if(V.t==3&&e.chill>e.max*.35&&e.hp>d)return shatter(e,o)}}
 else if(hitIs(o,V.res)&&!(V.f=='grape'&&e.bare)){d*=X.res;const T3=V.t==3||V.f=='king';if(!o.q&&!(o.fire&&!o.by))vsay(e,{shot:'팅!',beer:'꿀꺽!',ice:'안 얼어!',blow:'휙!',fire:'치익',wine:'꿀꺽!'}[V.res],'#cfe0e6');
  if(V.res=='shot')o=without(o,['knock']);if(V.res=='beer'){o=without(o,['stun','lift','slow']);e.rage=4}
  if(V.res=='ice'){const i=o.ice;o=without(o,['ice','cold','slow','slowT']);if(!T3&&i)o.stun=i*.4}
  if(V.res=='blow')o=without(o,T3?['stun','lift','knock']:['lift','knock']);if(V.res=='fire'){o=without(o,['burn']);e.burn=0}if(V.res=='wine')o=without(o,T3?['wet','slow','slowT']:['slow','slowT'])}
 if(V.f=='yam'&&e.wet>0&&!hitIs(o,V.weak))d*=V.t==3?1.5:1.25;
 v_hurt(e,d,o);if(e.dead||e.k!=k)return;if(brk&&e.act&&e.act.w)cancel(e);
 const A=e.act;if(e.k=='boss'&&A&&A.k=='ham'&&A.w){A.d=(A.d||0)+d;if((o.stun||0)>=1||A.d>e.max*.05){cancel(e);e.stun=2.4;banner('끊었다!',vetOf(e).name+'이 비틀거려요');shake=14;Snd.play('chain')}}};
// 공격을 준비하다 끊기면 잠깐 비틀거려요
function cancel(e){if(!e.act)return;e.act=null;e.vc=3;e.stun=Math.max(e.stun,1.1);say(e.x,e.y-e.h-84,'끊었다!',{c:'#b8ffb0',size:36,t:1.1});Snd.play('slap')}
// 얼어붙은 맥주잔이 깨지면 기수만 남아 1단계 보리가 돼요
function shatter(e,o){const m=mul(),r=e.s/ENEMY.barley3.s;ring(e.x,e.y-60,190,'#d8fbff',.4,18);puff(e.x,e.y-60,34,['#d8fbff','#ffd25a','#fff8e0'],{v:520,r:15,k:'shard',t:1.1});puff(e.x,e.y-40,18,FOAM,{v:300,r:20,k:'foam',g:40});Snd.play('glass');shake=Math.max(shake,8);say(e.x,e.y-e.h-60,'와장창!',{c:'#bff4ff',size:46,t:1.3});
 S.coins+=Math.round(8*m**.22);drops.push({i:'barley',x:e.x,y:e.y-60,vx:-60,vy:-380,fy:e.y,t:0,d:.8},{i:'barley',x:e.x,y:e.y-60,vx:60,vy:-380,fy:e.y,t:0,d:.8});const D=ENEMY.barley;Object.assign(e,{k:'barley',act:null,s:D.s*r,w:D.w*r,sp:D.speed*1.7,hp:D.hp*m,max:D.hp*m,ice:0,cold:0,stun:1.4,chill:0,num:null,odd:0});e.h=ART.barley[3]*e.s}
const v_kill=kill;kill=function(e,by,o){const V=vetOf(e),hot=o&&o.fire||e.burn>0,odd=e.odd,x=e.x,y=e.y,h=e.h;e.act=null;v_kill(e,by,o);if(!V||!e.dead)return;
 if(V.f=='potato'&&V.t==3&&hot){say(x,y-h-40,'펑!',{c:'#ffb03c',size:54,t:1.2});ring(x,y-60,190,'#ff8a1e',.4,20);flash(x,y-60,460,'#ff9a3c');puff(x,y-60,34,FIRE,{v:480,r:20,g:-60});Snd.play('burst');shake=Math.max(shake,12);boom(x,y-50,190,120*M6(),{fire:1,burn:2,by,lv:e.route=='t'?'t':'g'})}
 if(V.f=='barley'&&V.t==3){puff(x,y-60,20,FOAM,{v:380,r:20,k:'foam'});puff(x,y-60,14,['#c8e6e0','#fff'],{v:420,r:11,k:'shard'});Snd.play('glass')}
 if(V.f=='oak'){hitstop=.05;shake=Math.max(shake,10)}
 if(odd){const c=6+(S.req.hunt?45:0);S.coins+=c;S.st.odd=(S.st.odd||0)+1;say(x,y-h-40,`별난 식물 +${c}`,{c:'#ffd23c',size:36,t:1.4})}};
const v_oakLook=oakLook;oakLook=e=>e.form?spl('king'+e.form):e.k=='oak'||e.k=='boss'?v_oakLook(e):spl(e.k);
// ---------- 등장 ----------
// 별난 식물이 나올 차례면 색만 바꾼 것 대신 윗단계가 나와요 (밤이 깊으면 3단계)
const VFROM=['grape','potato','yam','oak'];
const v_spawn=spawn;spawn=function(k,side,cl){let odd=0;if(N&&!demo&&N.odd>0&&VFROM.includes(k)&&!cl&&Math.random()<.45){N.odd--;odd=1;k+=S.endless||S.night>1&&S.hour>3?3:2}
 const e=v_spawn(k,side,cl);if(!e||!vetK(k)||demo)return e;e.odd=odd;e.vc=rnd(.4,1.6);meet2(k);return e};
function meet2(k){if(window.BOT||S.rich||S.found['v_'+k])return;S.found['v_'+k]=1;if((trip&&trip.book||{})['v_'+k])return;learn('v_'+k);vcard(k,9)}
const v_end=endWave;endWave=function(n){const a=v_end(n),b=[];for(const q of a){const f=q[0],t=n>2&&n%2?3:2;if(!(f+t in VET)||q[1]<4)continue;const c=f=='barley'?10:2+(q[1]>9?2:0),m=f=='barley'?2:1;q[1]-=c;b.push([f+t,m,q[2],q[3]+4,4])}return[...a,...b]};
// ---------- 공격 ----------
const inLane=(e,f)=>{const p=pos(f);return!f.ko&&!f.mv&&(p.dl||0)==(e.dl||0)&&p.side==e.side&&(p.ty=='s'||p.ty=='t')&&(p.ty=='t')==(e.route=='t')},ahead=(e,f)=>(e.x-pos(f).x)*e.side-(bodyOf(f)-62),foes=(e,r)=>S.an.filter(f=>inLane(e,f)&&ahead(e,f)>-40&&ahead(e,f)<r).sort((a,b)=>ahead(e,a)-ahead(e,b)),toWall=e=>(e.x-wallX(e))*e.side;
const daze=(f,t)=>{f.stun=Math.max(f.stun||0,t)};
const free2=e=>!e.up&&!e.climb&&!e.jp&&!e.swim&&!e.pull&&!e.tau&&e.fear<=0&&e.stun<=0;
const act=(e,k,w,o)=>{e.act={k,t:0,w,...o}};
// 공격 중이면 남은 시간을 돌리고 true. 기절하면 준비가 끊겨요
function acting(e,dt){const A=e.act;if(!A)return false;if(tick(e,dt)||e.fear>0){if(!e.dead&&e.act)if(A.w)cancel(e);else e.act=null;return true}if(e.act!==A)return true;A.t+=dt;return true}
FOES.barley2=FOES.barley3=(e,dt)=>{const q=VA.dash[vetT(e)],D=ENEMY[e.k];e.rage=(e.rage||0)-dt;const A=e.act;
 if(A){acting(e,dt);if(e.act!==A)return true;e.ph+=dt*8;
  if(A.k=='rev'){if(Math.random()<.5)puff(e.x+e.side*e.w,e.y-24,1,FOAM,{v:140,vx:e.side*200,r:11,k:'foam',g:-20});if(A.t>=q.t){act(e,'dash',0,{hit:new Set(),x0:e.x});Snd.play('whoomph')}}
  else if(A.k=='dash'){const v=q.v*(e.rage>0?1.3:1);e.x-=e.side*v*dt;if(Math.random()<.8)puff(e.x+e.side*e.w,e.y-20,1,FOAM,{v:120,vx:e.side*160,r:13,k:'foam',g:-10});
   for(const f of foes(e,e.w+50)){if(A.hit.has(f))continue;A.hit.add(f);hitF(f,D.dmg*q.D*hard());daze(f,.35);shake=Math.max(shake,7);const p=pos(f);puff(p.x,p.y-60,8,STARC,{v:300,r:13,k:'star'});Snd.play('punch');
    if(f.k=='capy'||f.k=='ele'){act(e,'back',0);e.flip=1;e.stun=Math.max(e.stun,1.8);say(e.x,e.y-e.h-50,'꽝! 막혔다',{c:'#b8ffb0',size:38,t:1.3});e.vc=q.cd;return true}
    if(!q.all){act(e,'back',0);e.vc=q.cd;return true}}
   if(toWall(e)<=e.w*.6){e.x=wallX(e)+e.side*e.w*.6;hitWall(e,D.dmg*q.W);shake=Math.max(shake,10);act(e,'back',0);e.vc=q.cd}else if(Math.abs(e.x-A.x0)>q.r+260)e.act=null,e.vc=q.cd}
  else if(A.k=='back'){e.x+=e.side*620*Math.max(0,1-A.t*2.5)*dt;if(A.t>.45){e.act=null;e.flip=0}}
  return true}
 e.vc=(e.vc||0)-dt*(e.rage>0?1.6:1);if(e.vc<=0&&free2(e)&&e.x>20&&e.x<WW-20){const f=foes(e,q.r)[0],d=f?ahead(e,f):toWall(e);if(d<q.r&&d>e.w+90){act(e,'rev',1);Snd.play('charge');return acting(e,dt)}}return false};
FOES.grape2=FOES.grape3=(e,dt)=>{const q=VA.jab[vetT(e)],D=ENEMY[e.k],A=e.act;
 if(A&&A.k=='aim'){acting(e,dt);if(e.act!==A)return true;const G0=VA.gun;if(A.t>=G0.t){A.w=0;const i=Math.floor((A.t-G0.t)/.28);if(i>=A.n&&A.n<G0.n){A.n++;const L=foes(e,G0.r),f=L[(A.n-1)%Math.max(1,L.length)];vcork(e,f)}if(A.t>G0.t+.28*G0.n+.2){e.act=null;e.vg=G0.cd}}return true}
 if(A){acting(e,dt);if(e.act!==A)return true;const n=Math.floor((A.t-.16)/.24)+1;
  while(A.n<Math.min(q.n,n)){A.n++;e.at=.2;const L=foes(e,q.r+e.w);Snd.play(q.n>1?'shoot':'punch',.05);if(q.n>1)puff(e.x-e.side*(q.r*.7),e.y-e.h*.32,3,['#fff','#dfe6e2'],{v:200,r:7,k:'shard'});
   for(const f of q.n>1?L:L.slice(0,1)){hitF(f,D.dmg*q.D*hard());if(q.stun)daze(f,q.stun)}if(toWall(e)<q.r*.8)hitWall(e,D.dmg*q.D)}
  if(A.t>.2+.24*q.n){e.act=null;e.vc=q.cd}return true}
 e.vc=(e.vc||0)-dt*e.slow;if(e.up||e.climb||!free2(e))return false;if(q.n>1&&!e.bare&&(e.vg=(e.vg??1.5)-dt)<=0){const L=foes(e,VA.gun.r);if(L.length&&ahead(e,L[0])>VA.gun.min||!L.length&&toWall(e)<VA.gun.r&&toWall(e)>VA.gun.min){act(e,'aim',1,{n:0});Snd.play('charge');return acting(e,dt)}}
 const f=foes(e,(e.bare&&q.n==1?66:q.r)+e.w)[0],near=f||toWall(e)<(q.n>1?q.r*.6:e.w*.6+6);
 if(!near)return false;if(e.vc>0){if(tick(e,dt))return true;e.ph+=dt*3;return true}act(e,'jab',0,{n:0});return acting(e,dt)};
FOES.potato2=FOES.potato3=(e,dt)=>{if(vetT(e)<3)return false;const q=VA.bomb;e.vc=(e.vc||0)-dt;if(e.vc<=0&&free2(e)){const L=foes(e,560),f=L[L.length-1],w=toWall(e)<560;if(f||w){e.vc=q.cd;const p=f&&pos(f);vbomb.push({x:e.x,y:e.y-e.h*.5,sx:e.x,sy:e.y-e.h*.5,tx:p?p.x:wallX(e),ty:p?p.y-30:e.y-40,t:0,side:e.side,f,e});e.at=.28;Snd.play('fire',.1);talk(e,'발파!')}}return false};
FOES.yam2=FOES.yam3=(e,dt)=>{const t=vetT(e),q=VA.rope[t],A=e.act;if(e.wet>0){if(e.pull)cutVine(e);e.pc=Math.max(e.pc??0,1.5);if(A){e.act=null}}
 if(e.pull)e.pull.t+=dt*q.x;
 if(A){acting(e,dt);if(e.act!==A)return true;const f=A.f;if(f.ko||f.mv||!S.an.includes(f)){e.act=null;return true}if(A.t>VA.tie.t){daze(f,VA.tie.stun);hitF(f,ENEMY[e.k].dmg*hard());say(pos(f).x,pos(f).y-190,'꽁꽁!',{c:'#ff9a7a',size:32,t:1.2});e.act=null;Snd.play('slap')}return true}
 if(t<3)return false;e.vc=(e.vc||0)-dt;if(e.vc<=0&&free2(e)&&e.wet<=0){const f=foes(e,VA.tie.r).filter(f=>ahead(e,f)>150&&!(f.stun>0))[0];if(f){e.vc=VA.tie.cd;act(e,'tie',1,{f});Snd.play('wave');return acting(e,dt)}}return false};
const v_yank=yank;yank=function(e,f){v_yank(e,f);if(!vetK(e.k))return;const q=VA.rope[vetT(e)];e.ropes=(e.ropes||0)+1;e.pc=e.ropes%q.n?.25:q.cd};
FOES.oak2=FOES.oak3=(e,dt)=>slam(e,dt,VA.slam[vetT(e)],ENEMY[e.k].dmg);
function slam(e,dt,q,dmg){const A=e.act;if(A){acting(e,dt);if(e.act!==A)return true;if(A.w&&A.t>=q.t){A.w=0;A.t=0;quake(e,q,dmg*q.D*hard(),dmg*q.W)}else if(!A.w&&A.t>.55){e.act=null;e.vc=q.cd}return true}
 e.vc=(e.vc??2)-dt;if(e.vc<=0&&free2(e)&&(foes(e,q.r)[0]||toWall(e)<q.r*.7)){act(e,'slam',1);talk(e,'쿵!');return acting(e,dt)}return false}
function quake(e,q,D,W){const x=e.x-e.side*q.r*.5;Snd.play('wall');Snd.play('thump');shake=Math.max(shake,q.r>400?26:15);hitstop=Math.max(hitstop,.04);zones.push({k:'vq',x:e.x-e.side*e.w,y:G+10,s:e.side,r:q.r,t:0,max:.7});puff(x,G+6,q.r>400?34:20,['#8a7a6a','#bda88a','#5a4a44'],{v:420,r:17,vy:-160,g:500});for(const f of foes(e,q.r)){hitF(f,D);daze(f,q.stun)}if(toWall(e)<q.r)hitWall(e,W)}
// 대왕: 체력 3분의 2, 3분의 1에서 변신해요. 뿌리 공격과 내려치기를 번갈아 써요
FOES.boss=(e,dt)=>{for(const t of[2,3])if((e.form||1)<t&&e.hp<e.max*KINGAT[t])grow2(e,t);if(!e.form)return false;const q=VA.ham[e.form],A=e.act;
 if(A){acting(e,dt);if(e.dead)return true;if(e.act!==A)return true;if(A.w&&A.t>=q.t){A.w=0;A.t=0;quake(e,q,q.D*(1+(mul()-1)*.25),q.W)}else if(!A.w&&A.t>.7)e.act=null;return true}
 if(!(e.tele>0)&&e.stun<=0&&e.x<WW-500&&(e.cast??5)<=dt&&(e.alt=!e.alt)&&(foes(e,q.r)[0]||toWall(e)<q.r)){e.cast=7;act(e,'ham',1,{d:0});talk(e,e.form==3?'술통 맛 좀 봐라!':'비켜라!');Snd.play('charge');return acting(e,dt)}return false};
function grow2(e,t){const V=VET['king'+t],w=e.w;e.form=t;e.s=ENEMY.boss.s*{2:.95,3:1}[t]*ENEMY.boss.kz;e.h=ART['king'+t][3]*e.s;e.tele=0;e.act={k:'grow',t:0,w:0};e.cast=4;banner(V.name,t==2?'잎이 붉게 물들고 배가 갈라져요':'술통이 된 친구들이 배 속에 있었어요!',{t:2.6});ring(e.x,e.y-e.h/2,420,'#ffb43a',.6,24);flash(e.x,e.y-e.h/2,800,'#ff9a30',.6);puff(e.x,e.y-e.h*.8,60,['#c9622a','#d98f2c','#a83a2a','#6c9436'],{v:560,r:20,t:1.4,k:'shard',g:300});shake=22;Snd.play('evolve');meet2('king'+t)}
{const b=ENEMY.boss;b.kz=ART.oak[3]*1.12/ART.king3[3]}
// ---------- 샴페인 코르크 대포와 술병 폭탄 ----------
function vcork(e,f){const q=VA.gun,p=f&&pos(f),x=e.x+e.side*e.w*.3,y=e.y-e.h*.92;vbomb.push({c:1,x,y,sx:x,sy:y,tx:p?p.x:wallX(e),ty:p?p.y-40:G-40,t:0,side:e.side,f,e});e.at=.28;e.kick=T;Snd.play('cork');shake=Math.max(shake,8);flash(x,y,260,'#fff0c0');puff(x-e.side*20,y-20,16,FOAM,{v:360,r:15,k:'foam',vx:-e.side*160,vy:-160})}
let vbomb=[];const v_begin=begin;begin=function(s,o){vbomb=[];v_begin(s,o)};
const v_stepRooms=stepRooms;stepRooms=function(dt){v_stepRooms(dt);const q=VA.bomb;for(const b of vbomb){b.t+=dt/q.t;const u=Math.min(1,b.t);if(b.f&&S.an.includes(b.f)&&!b.f.mv)b.tx=pos(b.f).x;b.x=lerp(b.sx,b.tx,u);b.y=lerp(b.sy,b.ty,u)-Math.sin(u*3.14)*(b.c?230:110);if(Math.random()<.4)puff(b.x,b.y-(b.c?0:30),1,b.c?FOAM:FIRE,{v:40,g:b.c?60:-120,r:7});if(u<1)continue;b.dead=1;if(b.c){const Q=VA.gun;ring(b.tx,b.ty,Q.s,'#fff0c0',.3,14);puff(b.tx,b.ty,20,FOAM,{v:340,r:17,k:'foam'});Snd.play('pop');shake=Math.max(shake,8);if(b.f)for(const f of S.an){const p=pos(f);if(!f.ko&&!f.mv&&p.ty=='s'&&p.side==b.side&&Math.abs(p.x-b.tx)<Q.s)hitF(f,ENEMY.grape3.dmg*Q.D*hard())}else hitWall(b.e,ENEMY.grape3.dmg*Q.D);continue}ring(b.tx,b.ty-20,q.r,'#ff8a1e',.35,14);flash(b.tx,b.ty,340,'#ff9a3c');puff(b.tx,b.ty-20,18,FIRE,{v:340,r:16});Snd.play('burst');shake=Math.max(shake,8);
  for(const f of S.an){const p=pos(f);if(f.ko||f.mv||p.ty!='t'||p.side!=b.side||Math.abs(p.x-b.tx)>q.r)continue;hitF(f,ENEMY.potato3.dmg*q.D*hard())}if(!b.f)hitWall(b.e,q.W)}vbomb=vbomb.filter(b=>!b.dead)};
// ---------- 그리기 ----------
// 몸과 부위를 따로 그려요. 그림의 (700, 1200)이 발밑
let V_T=1;
const VP2={barley3:1,grape2:1,grape3:1,potato2:1,potato3:1,yam2:1,yam3:1,oak2:1,oak3:1,king3:1};
function vetDraw(e,x,y,o){const k=vkey(e),A=e.act,K=A?A.k:'',tn=T-(e.fl||-9)<.08&&e.big>0?'#ffffffb0':e.wet>0?'#a01e5055':e.burn>0?'#ff5a1455':'',P0=(n,dx=0,dy=0,rot=0,px=700,py=1200)=>{const l=tn?tinted(n,tn):spl(n),m=ART[n];g.save();g.translate(dx+px-700,dy+py-1200);if(rot)g.rotate(rot);g.drawImage(l.c,m[0]-px,m[1]-py,m[2],m[3]);g.restore()};
 if((V_T=vetT(e))>1)lights.push({x,y:y-e.h*.5,r:e.h*(V_T==3?1.5:1.1),c:'#ffd8a8',t:V_T==3?0:.015,max:.04});g.save();g.translate(x,y);let lean=(o.lean||0),rot=(o.rot||0),dx=0,dy=0;const s=e.s,wk=Math.sin(e.ph*2),q=A?A.t:0;
 if(K=='rev'){dx=e.side*(20+q*50)/s*.3+Math.sin(T*70)*10;lean+=.07}if(K=='dash')lean-=.12;if(e.flip&&K=='back')rot+=e.side*Math.min(1,q*3)*.9;
 let up=0,dn=0;if(K=='slam'||K=='ham'){const D=K=='slam'?VA.slam[vetT(e)]:VA.ham[e.form];if(A.w){up=clamp(q/D.t*1.5,0,1);if(up>=1)dx+=Math.sin(T*60)*6}else dn=clamp(1-q/.5,0,1)}
 lean+=up*.1-dn*.16;if(K=='grow'){const u=Math.min(1,q/.6);o={...o,sx:1+.25*Math.sin(u*9)*(1-u),sy:1-.2*Math.sin(u*9)*(1-u)};if(q>.6)e.act=null}
 g.scale(s*(o.flip?-1:1)*(o.sx||1),s*(o.sy||1));if(rot)g.rotate(o.flip?-rot:rot);g.transform(1,0,-lean*1.2,1,0,0);
 if(!VP2[k])P0(k,dx,dy);
 else{const J=(K=='jab'?Math.max(0,Math.sin(((q-.04)%.24)/.24*3.14)):e.at>0?Math.sin(clamp(e.at/.28,0,1)*3.14):0);
 if(k=='barley3'){P0('barley3_b',dx,dy+wk*7);const r=-(e.x*.0125/s*.115)*e.side*(K=='rev'?1:1)-(K=='rev'?q*26:0);for(const X of[410,890])P0('barley3_whl',dx+X-410,0,r,410,1078);P0('barley3_lan',dx+(K=='dash'?-90:K=='rev'?90:-J*110),dy+wk*7,K=='dash'?-.09:0,700,650);P0('barley3_arm',dx+(K=='dash'?-20:0),dy+wk*7)}
 if(k=='grape2'){P0('grape2_spr',dx,dy,wk*.05,1090,500);P0('grape2_b',dx,dy);if(!e.bare)P0('grape2_shd',dx-J*170,dy+wk*6,-J*.12,420,850)}
 if(k=='grape3'){const kc=e.kick?Math.max(0,1-(T-e.kick)*4):0;if(K=='aim'&&A.w)dx+=Math.sin(T*55)*5;P0('grape3_b',dx-J*40+kc*50,dy);if(!e.bare)P0('grape3_gun',dx+kc*150,dy+kc*60,kc*.25-(K=='aim'?.22:0)+wk*.02,1150,420);P0('grape3_spr',dx-J*(K=='jab'?360:60)+(K=='jab'?0:wk*8),dy)}
 if(k=='potato2'){const w=e.at>0;P0('potato2_b',dx,dy+(w?Math.sin(T*50)*4:0));P0('potato2_drl',dx+(w?-34+Math.sin(T*70)*16:0),dy+(w?Math.sin(T*90)*7:0))}
 if(k=='potato3'){const w=e.at>0;P0('potato3_b',dx+(w?Math.sin(T*60)*5:0),dy);P0(T*14%2<1?'potato3_drl':'potato3_drl2',dx+(w?-70+Math.sin(T*80)*22:0),dy+(w?Math.sin(T*95)*9:0))}
 if(k=='yam2'){P0('yam2_b',dx,dy);if(!e.pull)P0('yam2_las',dx,dy,Math.sin(T*5+e.ph)*.16-J*.7,290,600)}
 if(k=='yam3'){const sw=Math.sin(T*4+e.ph);P0('yam3_las2',dx,dy,sw*.12-J*.6,900,540);P0('yam3_b',dx,dy+Math.abs(wk)*-14);P0('yam3_las',dx,dy+Math.abs(wk)*-14,(e.pull||K=='tie'?-.35:sw*.14)-J*.6,480,710);if(0){const cx=170,cy=-40;g.lineCap='round';for(const[w,c]of[[46,INK],[26,'#6f8f34'],[9,'#bcd66c']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();const a=T*9;g.moveTo(-440,-760);g.quadraticCurveTo(-430+Math.cos(a)*40,-980,cx-700+Math.cos(a)*150,cy-1200+Math.sin(a)*50);g.stroke();g.beginPath();g.ellipse(cx-700+Math.cos(a)*30,cy-1200,270,86+Math.sin(a)*24,Math.sin(a)*.12,0,7);g.stroke()}}}
 if(k=='oak2'||k=='oak3'){const r=(k=='oak3'?1.5:1.75)*up-dn*.35-J*.35+wk*.03;if(k=='oak3')P0('oak3_bk',dx-dn*120,dy,-up*1.35+dn*.25,1130,480);P0(k+'_b',dx,dy);P0(k+'_arm',dx,dy,r,k=='oak3'?380:420,k=='oak3'?500:680)}
 if(k=='king3'){P0('king3_b',dx,dy);P0('king3_ham',dx-dn*260+J*-60,dy+dn*120,up*.3-dn*1.35-J*.35,1180,650);P0('king3_arm',dx,dy,up*.12-dn*.1+wk*.02,200,620)}}
 g.restore();
 if(e.burn>0)for(let i=0;i<2;i++)tongue(x+(i-.5)*e.w*.8,y-e.h*(.55+i*.14),e.h*.3,T+e.ph+i)}
const v_step=stepEnemy;stepEnemy=function(e,dt){const V=vetOf(e);if(V&&e.fl!=null&&e.big>0&&!e.dead){}v_step(e,dt)};
// 바닥 예고, 갈라지는 땅, 폭탄, 올가미
function danger(x,s,r,u){const y=G+26;g.save();g.beginPath();g.ellipse(x-s*r/2,y,r/2,30,0,0,7);g.fillStyle='#ff5a30';g.globalAlpha=.2+.14*Math.sin(T*18);g.fill();g.clip();g.globalAlpha=.5;g.fillRect(s>0?x-r*u:x,y-40,r*u,80);g.restore();g.save();g.setLineDash([20,12]);g.lineWidth=6;g.strokeStyle='#ffb03c';g.beginPath();g.ellipse(x-s*r/2,y,r/2,30,0,0,7);g.stroke();g.restore()}
const v_zones=drawSlots;drawSlots=function(){v_zones();if(demo)return;for(const e of en){const A=e.act;if(!A||!A.w||e.dead)continue;if(A.k=='slam'||A.k=='ham'){const q=A.k=='slam'?VA.slam[vetT(e)]:VA.ham[e.form];danger(e.x,e.side,q.r,A.t/q.t)}if(A.k=='rev'){const q=VA.dash[vetT(e)],d=Math.min(q.r,Math.max(120,toWall(e)));danger(e.x-e.side*e.w,e.side,d,A.t/q.t)}}
 for(const z of zones){if(z.k!='vq')continue;const u=z.t/z.max;g.save();g.globalAlpha=1-u*u;g.lineJoin='round';g.lineCap='round';let y=z.y+14;const pt=[];for(let i=0;i<=9;i++)pt.push([z.x-z.s*z.r*Math.min(1,u*5)*i/9,y+(i%2?16:-12)]);for(const[w,c]of[[24,INK],[10,'#ffb03c']]){g.lineWidth=w*(1-u*.5);g.strokeStyle=c;g.beginPath();pt.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}g.restore()}};
const v_dtw=drawTripWorld;drawTripWorld=function(){v_dtw();
 for(const b of vbomb){if(b.c){im('cork',b.x,b.y,.85,{rot:b.t*14*-b.side});continue}g.save();g.translate(b.x,b.y);g.rotate(b.t*9*-b.side);g.lineJoin='round';g.lineWidth=7;g.strokeStyle=INK;g.fillStyle='#7a2a42';g.beginPath();g.roundRect(-13,-20,26,44,8);g.stroke();g.fill();g.beginPath();g.roundRect(-6,-38,12,20,3);g.stroke();g.fill();g.fillStyle='#f2e2b6';g.fillRect(-12,-6,24,16);g.restore();im('star',b.x,b.y-44,.05+.02*Math.sin(T*40),{c:1})}
 for(const e of en){if(e.dead||!vis(e.x))continue;const A=e.act;if(A&&A.k=='tie'){const p=pos(A.f),u=clamp(A.t/VA.tie.t*1.6,0,1),x0=e.x-e.side*e.w*1.2,y0=e.y-e.h*.6,tx=lerp(x0,p.x,u),ty=lerp(y0,p.y-60,u);g.save();g.lineCap='round';for(const[w,c]of[[20,INK],[11,'#6f8f34'],[4,'#bcd66c']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+tx)/2,Math.min(y0,ty)-110,tx,ty);g.stroke();g.beginPath();g.ellipse(tx,ty,56,22,0,0,7);g.stroke()}g.restore()}badge(e)}};
// ---------- 막힘과 약점 표시 ----------
function vicon(c,k,x,y,r){c.save();c.translate(x,y);c.scale(r/20,r/20);c.lineJoin=c.lineCap='round';const f=(col,w=3)=>{c.lineWidth=w;c.strokeStyle=INK;c.stroke();c.fillStyle=col;c.fill()},b=()=>c.beginPath();
 if(k=='fire'){b();c.moveTo(0,-16);c.bezierCurveTo(14,-4,13,14,0,15);c.bezierCurveTo(-13,14,-13,2,-5,-4);c.bezierCurveTo(-4,0,-1,0,0,-16);c.closePath();f('#ff7a20',5);b();c.ellipse(1,8,4,5,0,0,7);c.fillStyle='#ffe07a';c.fill()}
 if(k=='ice'){for(const[w,q]of[[8,INK],[4,'#a8ecff']]){c.lineWidth=w;c.strokeStyle=q;for(let i=0;i<3;i++){c.save();c.rotate(i*1.047);b();c.moveTo(0,-14);c.lineTo(0,14);c.moveTo(-4,-13);c.lineTo(0,-8);c.lineTo(4,-13);c.moveTo(-4,13);c.lineTo(0,8);c.lineTo(4,13);c.stroke();c.restore()}}}
 if(k=='wine'){b();c.moveTo(0,-16);c.bezierCurveTo(7,-4,13,2,11,8);c.bezierCurveTo(8,17,-8,17,-11,8);c.bezierCurveTo(-13,2,-7,-4,0,-16);c.closePath();f('#c0405e',5);b();c.ellipse(-4,7,2.4,4,.3,0,7);c.fillStyle='#f6b0c0';c.fill()}
 if(k=='beer'){b();c.roundRect(6,-4,9,13,4);c.lineWidth=8;c.strokeStyle=INK;c.stroke();c.lineWidth=3.4;c.strokeStyle='#ffd23c';c.stroke();b();c.roundRect(-11,-8,18,23,3);f('#ffc030',5);b();c.arc(-8,-9,5,0,7);c.arc(-1,-12,6,0,7);c.arc(6,-9,5,0,7);f('#fff8e0',4)}
 if(k=='blow'){b();c.roundRect(-13,-9,24,20,7);f('#f0b070',5);c.lineWidth=2.6;c.strokeStyle=INK;for(const q of[-7,-1,5]){b();c.moveTo(q,-8);c.lineTo(q,1);c.stroke()}b();c.roundRect(-9,1,14,7,3);f('#f8c890',2.6)}
 if(k=='shot'){c.rotate(-.6);b();c.moveTo(-15,-5);c.lineTo(3,-6);c.quadraticCurveTo(16,-4,16,0);c.quadraticCurveTo(16,4,3,6);c.lineTo(-15,5);c.closePath();f('#dfe6e2',5);b();c.rect(-15,-5,7,10);f('#cf9f66',2.6)}c.restore()}
function vmark(c,w,k,x,y,r){c.save();c.translate(x,y);c.lineJoin='round';c.lineWidth=r*.28;c.strokeStyle=INK;c.beginPath();if(w){for(let i=0;i<20;i++){const a=i*.31416-1.57,q=i%2?r*1.02:r*1.42;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.stroke();c.fillStyle='#ffd23c'}else{c.moveTo(0,-r*1.2);c.quadraticCurveTo(r*.6,-r*.85,r*1.1,-r*.85);c.quadraticCurveTo(r*1.2,r*.7,0,r*1.4);c.quadraticCurveTo(-r*1.2,r*.7,-r*1.1,-r*.85);c.quadraticCurveTo(-r*.6,-r*.85,0,-r*1.2);c.closePath();c.stroke();c.fillStyle='#7f98a8'}c.fill();vicon(c,k,0,w?0:-r*.02,r*.74);c.restore()}
function badge(e){const V=vetOf(e);if(!V||hidden(e)||e.jp&&e.jp.t<.9)return;const z=Math.max(1,.6/cam.z),r=(V.f=='king'?24:V.t==3?16:13)*z,y=e.y-e.h-(V.f=='king'?30:20)-r*1.5+(e.k=='yam3'?e.h*.12:0);const on=V.f=='grape'&&e.bare?0:1;if(on){vmark(g,0,V.res,e.x-r*1.45,y,r);vmark(g,1,V.weak,e.x+r*1.45,y,r)}}
const VI2={};function vimg(w,k){const q=w+k;if(VI2[q])return VI2[q];const c=document.createElement('canvas');c.width=c.height=96;vmark(c.getContext('2d'),w,k,48,48,30);return VI2[q]=c.toDataURL()}
// ---------- 안내 카드: 처음 만났을 때, 그리고 빌런을 눌렀을 때 ----------
let vcT=0;$('#gcard').insertAdjacentHTML('afterend','<div id="vcard" hidden></div>');
function vcard(k,t=7){const V=VET[k],c=$('#vcard');c.innerHTML=`<img class="p" src="${src(k)}" alt=""><div><b>${V.name}<small>${V.t}단계</small></b><span>${V.d}</span><span class="r"><img src="${vimg(0,V.res)}" alt="">${HITS[V.res]}: ${V.rt}</span><span class="w"><img src="${vimg(1,V.weak)}" alt="">${HITS[V.weak]}: ${V.wt}</span></div>`;c.hidden=false;vcT=T+t}
const v_ui=ui;ui=function(){v_ui();const c=$('#vcard'),off=T>=vcT||over||!started||demo;if(!c.hidden&&off)c.hidden=true;c.classList.toggle('low',!$('#gcard').hidden);
 for(const m of document.querySelectorAll('#fore i')){const i=m.querySelector('img');if(!i||m.dataset.v)continue;m.dataset.v=1;const k=Object.keys(VET).find(k=>VET[k].name==i.alt);if(k)m.insertAdjacentHTML('beforeend',`<img class="wk" src="${vimg(1,VET[k].weak)}" alt="약점 ${HITS[VET[k].weak]}">`)}};
function vetClick(x,y){if(!started||over)return false;let b=null;for(const e of en)if(!e.dead&&vetOf(e)&&Math.abs(e.x-x)<e.w*1.4&&y<e.y+20&&y>e.y-e.h-60)b=e;if(!b)return false;vcard(vkey(b));Snd.play('pick');ui();return true}
// 술을 누르면 약한 빌런 쪽으로 더 잘 날아가요
const vetAim=(q,k)=>{const V=vetOf(q);if(!V)return 1;const h={wine:'wine',beer:'beer',whiskey:'fire'}[k];return V.weak==h?1+.5*V.t:V.res==h?.4:1};
