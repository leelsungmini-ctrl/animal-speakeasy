// 술이 꼭 필요한 밤 아홉 개와, 술끼리 만나면 생기는 일 (v43). 값은 KEY43과 MIX43만 고치면 돼요.
// k: 꼭 필요한 술, foe: 그 밤의 주인공 적, n: 시간마다 더 오는 수, hp: 주인공이 단단한 만큼, pw: 그 밤의 위험이 센 만큼(1이 기본)
const KEY43={
 4:{k:'bour',foe:'',n:0,hp:1.3,pw:2,ask:'안개가 너무 짙어서 적이 코앞에 와야 보인대.',t:['g2','안개 속에서도 불붙은 놈은 훤히 보이지. 팝콘 튀는 버번을 던져 봐.']},
 11:{k:'rum',foe:'boat',n:4,hp:1.6,pw:2.5,ask:'오늘은 보름이라 물이 벽 앞까지 찬대. 배가 그대로 벽에 닿으면 큰일이야.',t:['g9','배 바닥은 끈적한 걸 제일 싫어합니다. 럼을 물에 쏟아 보세요.']},
 13:{k:'beer',foe:'balloon',n:11,hp:2.2,pw:5,all:1.6,ask:'하늘 좀 봐. 별이 아니라 다 열기구야! 쏴도 쏴도 안 떨어진대.',t:['g0','거품이 묻으면 무거워져서 못 날아요. 맥주를 하늘로 던지세요!']},
 21:{k:'wine',foe:'rice',n:8,hp:3.2,pw:1,all:1.4,ask:'벼들이 연을 타고 아주 높이 온대. 땅에서는 손이 안 닿는다던데?',t:['g1','종이는 젖으면 끝이지. 와인 한 병이면 줄줄이 떨어진다.']},
 23:{k:'mak',foe:'plu',n:5,hp:1.8,pw:6,all:1.3,ask:'먹구름이 높은 곳에 있는 친구만 골라서 벼락을 떨군대.',t:['g3','벼락은 구름이 대신 맞으면 되지! 막걸리 구름, 한 잔 띄워!']},
 24:{k:'teq',foe:'aga',n:12,hp:3,pw:6,all:1.4,ask:'단단한 헬기들이 나란히 줄을 맞춰 온대. 웬만해선 꿈쩍도 안 한다나.',t:['g10','눈이 부시면 줄을 못 맞추죠. 데킬라가 번쩍이면 서로 부딪힐 거예요.']},
 33:{k:'ins',foe:'chi',n:7,hp:1.2,pw:2.5,ask:'고추들이 심지에 불을 붙이고 뛰어와. 불 나는 술을 던졌다간 같이 터져.',t:['g1','심지는 꺼 버리면 그만이다. 인삼주 한 잔이면 푸시식 해.']},
 34:{k:'chk',foe:'tur',n:0,hp:1,pw:1.2,ask:'순무가 볼링공처럼 굴러온대. 줄 맞춰 선 친구들이 볼링 핀이야.',t:['g8','굴러오는 건 묶어서 되돌려 보내요. 칡술 덩굴이 딱입니다.']},
 35:{k:'whiskey',foe:'kud',n:0,hp:1,pw:1.3,ask:'오늘은 기름이 떨어져서 등불이 꺼진대. 어둠 속의 칡 거미는 쏠 수가 없어.',t:['g2','등불이 없으면 위스키를 바닥에 부어. 한참 타면서 둘레를 밝혀 주거든.']}};
const MIX43={gap:6,r:420,
 toffee:{a:'rum',b:'bour',n:'달고나!',d:'끈적한 럼이 팝콘 불에 굳어서 적이 꼼짝 못 해요',t:3.4,big:1.7,hurt:1.35},
 dazzle:{a:'mak',b:'teq',n:'눈부신 구름!',d:'구름 속에서 데킬라가 번쩍여 모두 눈이 부셔요',t:2.8,big:1.3},
 bloom:{a:'chk',b:'ins',n:'칡꽃이 피었다!',d:'인삼주를 마신 덩굴에 꽃이 피어 친구들이 나아요',t:6,heal:.075,r:640}};
const on43=()=>!demo&&started&&S&&!S.endless&&KEY43[S.night]||null,pw43=()=>{const K=on43();return K?1+(K.pw-1)*((trip&&trip.easy)?.4:1):0};
const has43=k=>S&&cur41(D41[k].s)==k;
let RD43=[],NT43=[],LAST43={},TF43=[],WK43=-9;
// 딱 맞는 술을 던지면 잠깐 그 밤의 적이 모두 기세가 꺾여요: t초 동안 h배 더 아파하고 벽은 w배로만 때려요
const WEAK43={t:12,h:1.4,w:.6},wk43=()=>WK43>T&&!!on43();
// ---------- 위험을 더하기: 그 밤의 주인공이 더 많이, 더 단단하게 와요 ----------
{const o=startHour;startHour=function(){const b=N;o();const K=on43();if(!K||!N||N===b||!K.n)return;const h=S.hour,m=Math.round(K.n*(trip&&trip.easy?.5:1)*(h<1?.34:h<3?.7:1+(h-3)*.25));for(let i=0;i<m;i++){const s=S.night==11?1:i%2?-1:1;N.q.push({t:3+i*(18/Math.max(1,m))+rnd(0,2),k:K.foe,s,cl:K.foe=='boat'?[['barley',0],['barley',0],[h>3?'grape':'barley',0]]:K.foe=='balloon'?0:0})}N.q.sort((a,b)=>a.t-b.t);N.tot=N.q.length}}
{const o=spawn;spawn=function(k,s,c){const e=o(k,s,c),K=on43();if(e&&K&&K.all&&e.k!=K.foe&&!ENEMY[e.k].fix){const q=1+(K.all-1)*(trip&&trip.easy?.4:1);e.hp*=q;e.max*=q}if(e&&K&&(K.foe?e.k==K.foe:!ENEMY[e.k].fix)&&K.hp!=1){const q=1+(K.hp-1)*(trip&&trip.easy?.4:1);e.hp*=q;e.max*=q}return e}}
// ---------- 항구 셋째: 안개. 버번 불은 옆으로 옮겨붙고 오래 타요 ----------
window.see43=()=>on43()&&S.night==4?1/(pw43()):1;
// 안개 속에서 갑자기 나타난 적은 벽을 더 세게 때려요. 불붙어 들킨 적은 힘이 빠져요
{const o=hitWall;hitWall=function(e,D){if(wk43())D*=WEAK43.w;return o(e,on43()&&S.night==4?D*(e.fire43>0?.6:1+(pw43()-1)*.25):D)}}
// 안개가 짙어서 등대 불빛도 벽 앞까지만 닿아요
window.dim43=e=>dim43.on()&&Math.abs(e.x-CX)>Math.abs(ext(1)[e.x>CX?1:0]-CX)+400;dim43.on=()=>!!on43()&&S.night==4&&pw43()>1;
function fog43(dt){for(const e of en){if(e.dead)continue;if(e.fire43>0){e.fire43-=dt;e.burn=Math.max(e.burn,.3);if((e.fq43=(e.fq43||0)-dt)<=0){e.fq43=.55;for(const q of near(e.x,e.y-40,125,e.route=='t'?'t':'g'))if(q!==e&&!(q.fire43>0)){q.fire43=5.5;q.burn=Math.max(q.burn,1);if(Math.random()<.4)puff(q.x,q.y-50,5,FIRE,{v:180,r:9,g:-80})}}}
  if(hidden(e)&&!ENEMY[e.k].fix&&!e.fly&&!e.jp&&e.stun<=0)e.x-=Math.sign(e.x-CX)*e.sp*.45*(pw43()-1)*dt}}
// ---------- 항구 넷째: 밀물. 럼이 배 바닥을 붙잡아요 ----------
{const o=FOES.boat;FOES.boat=function(e,dt){if(e.stk43>T){if(tick(e,dt)||e.dead)return true;e.cd=Math.max(e.cd,.3);e.ph+=dt;return true}const r=o(e,dt);if(!e.dead&&!e.ram43&&e.x<=DOCK+2&&on43()&&S.night==11&&!N.ship){e.ram43=1;const d=Math.min(wallMax()*.03*pw43(),wallMax()*.25);S.wall-=d;N.hitT=T;Snd.play('wall');shake=Math.max(shake,16);puff(e.x-120,e.y-60,16,['#8a6352','#dff4ff','#5f9fc0'],{v:360,r:15});say(e.x-60,e.y-170,'쿵!',{c:'#ffb09a',size:46,t:1});if(window.BOT)(S.hw=S.hw||{}).ram=(S.hw.ram||0)+d}return r}}
// ---------- 항구 여섯째: 거품을 뒤집어쓴 열기구는 무거워서 떨어져요 ----------
{const o=FOES.balloon;FOES.balloon=function(e,dt){const r=o(e,dt);if(e.k=='hop'&&!e.dp43&&on43()&&S.night==13){e.dp43=1;const q=pw43();e.hp*=q;e.max*=q;for(let i=1;i<=Math.round(q-1);i++){const n=spawn('hop',e.side,0);Object.assign(n,{x:e.x+e.side*46*i,y:e.y,up:2,route:e.route,sp:e.sp*(1-.08*i),cd:.5+i*.2,dp43:1});n.hp*=q;n.max*=q}}return r}}
function foam43(dt){for(const e of en){if(!e.fm43||e.dead)continue;e.fm43+=dt;if(e.fm43>.45){e.vy43=(e.vy43||0)+1500*dt;e.y+=e.vy43*dt;if(e.y>=G+10){e.y=G+10;const x=e.x;Snd.play('burst',.1);shake=Math.max(shake,8);ring(x,G-20,150,'#fff8e0',.35,14);puff(x,G-20,16,FOAM,{v:360,r:20,k:'foam'});const q0=new Set(en);e.fm43=0;hurt(e,e.hp+1,{smash:1,stun:1});for(const q of en)if(!q0.has(q)&&!q.dead){q.stun=Math.max(q.stun,1.6);hurt(q,q.max*(on43()&&S.night==13?2:.45),{smash:1})}for(const q of near(x,G-30,150))if(q!==e&&!q.fly)hurt(q,70*M6(),{stun:.8,c:'#ffe88a'})}}}}
// ---------- 하늘 넷째: 막걸리 구름이 번개를 대신 맞아요 ----------
{const o=strike;strike=function(f,D){const q=RD43.find(q=>q.n>0);if(!q){const on=on43()&&S.night==23,r=o(f,D*(on?pw43():1));if(on&&pw43()>1){const p=pos(f);for(const b of S.an.filter(b=>b!==f&&!b.ko&&!b.mv&&!inside(b)&&Math.hypot(pos(b).x-p.x,pos(b).y-p.y)<460).slice(0,3)){const u=pos(b);zones.push({k:'bolt',x:u.x,y:u.y-60,t:0,max:.3});hitF(b,D*pw43()*.6)}}return r}q.n--;q.hit=.5;zones.push({k:'bolt',x:q.x,y:q.y,t:0,max:.4});Snd.play('burst');shake=Math.max(shake,12);flash(q.x,q.y,620,'#cfe8ff',.35);say(q.x,q.y-90,'구름이 맞았다!',{c:'#fff3dc',size:38,t:1.3});S.st.rod43=(S.st.rod43||0)+1;const L=en.filter(e=>!e.dead&&Math.abs(e.x-q.x)<420).sort((a,b)=>b.hp-a.hp).slice(0,5);for(const e of L){zones.push({k:'bolt',x:e.x,y:e.y-e.h*.6,t:0,max:.3});hurt(e,170*M6(),{stun:1,c:'#dff4ff'})}}}
// ---------- 땅속 넷째: 젖은 심지는 안 타요. 불 나는 술은 친구까지 다치게 해요 ----------
{const o=FOES.chi;FOES.chi=function(e,dt){if(e.dud43){e.fz=.5;return false}return o(e,dt)}}
{const o=chiBoom;chiBoom=function(e,foe){o(e,foe);if(foe&&on43()&&S.night==33&&pw43()>1)for(const f of S.an){const p=pos(f);if(!inside(f)&&!f.ko&&!f.mv&&(p.dl||0)==dlo(e)&&Math.abs(p.x-e.x)<330)hitF(f,ENEMY.chi.dmg*hard()*(pw43()-1))}if(foe&&on43()&&S.night==33&&outD(e.x,e.side)<420){const d=wallMax()*.014*pw43();S.wall-=d;N&&(N.hitT=T);if(window.BOT)(S.hw=S.hw||{}).chi43=(S.hw.chi43||0)+d}}}
// ---------- 땅속 다섯째: 덩굴 덫에 걸린 순무는 온 길로 되돌아가요 ----------
const back43=e=>{if(!e.roll||e.roll.d>0)e.roll={t:0,d:-1,v:0,hit:new Set()};backRoll(e);say(e.x,e.y-e.h-30,'도로 굴러가!',{c:'#d9b0ff',size:38,t:1.2});S.st.net43=(S.st.net43||0)+1;if(on43()&&S.night==34)hurt(e,e.max*.4,{c:'#d9b0ff'})};
function net43(dt){for(const z of NT43){z.t+=dt;for(const e of en)if(!e.dead&&e.k=='tur'&&e.roll&&e.roll.d<0&&dlo(e)==z.l&&Math.abs(e.x-z.x)<(S.night==34?190:150)){z.snap=.4;back43(e)}if(z.snap>0)z.snap-=dt}NT43=NT43.filter(z=>z.t<z.max)}
{const o=FOES.tur;let ho=hitF;FOES.tur=function(e,dt){if(!on43()||S.night!=34||!(e.roll&&e.roll.d<0))return o(e,dt);const b=e.roll.v;const r=o(e,dt);if(e.roll&&e.roll.d<0&&e.roll.v<b&&!e.dead){e.roll.v=Math.min(b,e.roll.v*1.12);for(const f of e.roll.hit)if(!f.h43||T-f.h43>2){f.h43=T;if(S.an.includes(f)&&!f.ko)hitF(f,ENEMY.tur.dmg*hard()*(pw43()-1))}}return r}}
// ---------- 땅속 여섯째: 불이 나간 밤에는 위스키 불이 등불이 돼요 ----------
const LT43=S0=>{const Q=DEEP.light;if(!LT43.b)LT43.b={me:Q.me,out:Q.out,fed:Q.fed,door:Q.door};const B=LT43.b,K=S0&&!S0.endless&&S0.night==35&&KEY43[35],q=K?1+(K.pw-1)*(trip&&trip.easy?.4:1):1;Q.me=B.me/q;Q.out=B.out/q;Q.fed=B.fed;Q.door=B.door/(1+(q-1)*.3)};
// 어둠 속에서는 적이 숨을 고르고 더 빨리 다가와요
function dark43(dt){for(const e of en)if(!e.dead&&e.li===false&&!e.bore&&!e.jp&&!DPART[e.k]&&!ENEMY[e.k].fix){e.hp=Math.min(e.max,e.hp+e.max*.05*(pw43()-1)*dt);if(e.stun<=0&&Math.abs(e.x-CX)>700)e.x-=e.side*e.sp*.3*(pw43()-1)*e.slow*dt}}
// ---------- 던졌을 때 ----------
{const o=land41;land41=function(p,m,ex){const k=cur41(p.d),K=on43(),r=o(p,m,ex);if(demo)return r;after43(k,p,m,K);return r}}
function after43(k,p,m,K){const{tx:x,ty:y,lv}=p,n=S.night;
 // 딱 맞는 술은 둘레의 적을 모두 한 번 더 때려요
 if(K&&K.k==k){if(!wk43()&&!window.BOT){say(x,y-190,'기세가 꺾였다!',{c:'#bfe6ff',size:46,t:1.6});Snd.play('drop',.1)}WK43=T+WEAK43.t}
 if(K&&K.k==k)for(const e of near(x,y-40,540,lv))if(!ENEMY[e.k].fix&&!e.fly)hurt(e,65*M6()+e.max*(isBig(e)?.1:.28),{stun:isBig(e)?.7:1.4,c:'#ffe07a'});
 if(k=='bour'&&K&&n==4)for(const e of en.slice()){if(e.dead||e.fly||ENEMY[e.k].fix||Math.abs(e.x-x)>600)continue;e.fire43=8;e.burn=Math.max(e.burn,2);if((e.route=='t')!=(lv=='t'))hurt(e,e.max*(isBig(e)?.15:.4),{stun:1.2,c:'#ffb04a'})}
 if(k=='rum'&&TOWN==1){let c=0;for(const e of en)if(e.k=='boat'&&!e.dead&&Math.abs(e.x-x)<620){e.stk43=T+16;c++;say(e.x,e.y-150,'찐득!',{c:'#c8f08a',size:44,t:1.4});puff(e.x,e.y,22,['#86c23e','#c8ee84','#4c7a1c'],{v:260,r:16,k:'foam'});for(let i=0;i<Math.min(3,e.cargo.length);i++)if(Math.random()<.5)e.cargo.pop()}if(c)Snd.play('drop')}
 if(k=='beer'&&(TOWN==1||TOWN==2))for(const e of en)if(e.k=='balloon'&&!e.dead&&e.fly&&Math.abs(e.x-x)<(K&&n==13?520:300)&&Math.abs(e.y-e.h*.4-y)<(K&&n==13?620:420))e.fm43=e.fm43||.01;
 if(k=='beer'&&K&&n==13)for(const e of en)if(e.k=='hop'&&!e.dead&&Math.hypot(e.x-x,e.y-y)<620){e.stun=Math.max(e.stun,2);hurt(e,e.max*.6,{c:'#fff3dc'})}
 if(k=='wine'&&TOWN==2)for(const e of en)if(e.k=='rice'&&!e.dead&&e.fly&&Math.abs(e.x-x)<(K&&n==21?600:430)){e.wet=Math.max(e.wet,7);hurt(e,e.max*(K&&n==21?.75:.38),{wet:7,c:'#f0a0b8'});puff(e.x,e.y-60,12,WINE,{v:260,r:12})}
 if(k=='mak'&&TOWN==2)RD43=RD43.slice(-1).concat({x,y:G-560,t:0,max:16,n:3,hit:0});
 if(k=='teq'&&TOWN==2){const L=en.filter(e=>e.k=='aga'&&!e.dead&&!e.crash&&!e.gr&&Math.abs(e.x-x)<640);L.forEach((e,i)=>{const q=L[i^1]||L[i-1];e.crash=1;e.vy=-120;e.act=null;if(q)e.x+=(q.x-e.x)*.3;S.st.heli=(S.st.heli||0)+1;say(e.x,e.y-e.h-30,L.length>1?'쿵!':'눈부셔!',{c:'#fff6a0',size:44,t:1.2});puff(e.x,e.y-40,12,STARC,{v:340,r:13,k:'star'})})}
 if(TOWN==3){const s=x>CX?1:-1,l=lv=='t'?-1:lvlAt(y-20);
  if(k=='ins'){let c=0;for(const e of en)if(e.k=='chi'&&!e.dead&&!e.bore&&dlo(e)==l&&Math.abs(e.x-x)<760){e.wet=Math.max(e.wet,9);e.dud43=1;c++;if(K&&n==33)hurt(e,e.max*.95,{stun:1.6,c:'#ffe69a'});if(c<6)say(e.x,e.y-e.h-20,'푸시식',{c:'#ffe69a',size:34,t:1.1});puff(e.x,e.y-e.h,6,['#d8d0c8','#f4f0e8'],{v:120,r:12,g:-90,k:'steam'})}DG.gas=DG.gas.filter(q=>!(q.l==l&&Math.abs(q.x-x)<760));if(K&&n==33)for(const f of S.an)if(!f.ko&&!inside(f)){const M=st(f).hp;f.hp=Math.min(M,f.hp+M*.3)}}
  if(k=='chk'){NT43.push({x,l,y:dfl(l)+10,t:0,max:n==34?16:6,snap:0});for(const e of en)if(e.k=='tur'&&!e.dead&&!e.bore&&dlo(e)==l&&Math.abs(e.x-x)<460&&(!e.roll||e.roll.d<0))back43(e)}
  if(k=='whiskey'&&K&&n==35){DG.lan.push({x,y,l,t:24},{x:x+s*330,y,l,t:21},{x:x-s*330,y,l,t:21});for(const e of en)if(!e.dead&&!e.bore&&dlo(e)==l&&Math.abs(e.x-x)<560&&!ENEMY[e.k].fix){e.burn=Math.max(e.burn,6);e.lt43=T+12;e.stun=Math.max(e.stun,isBig(e)?.5:1.1)}};
  if((k=='whiskey'||k=='bour')&&K&&n==33)for(const e of en.slice())if(e.k=='chi'&&!e.dead&&!e.dud43&&!e.bm&&dlo(e)==l&&Math.abs(e.x-x)<190){e.bm=1;chiBoom(e,1);kill(e,null,{})}}
 mix43(k,x,y,lv)}
// ---------- 술끼리 만나면 ----------
function mix43(k,x,y,lv){LAST43[k]={x,y,lv,t:T};for(const q in MIX43){const M=MIX43[q];if(!M.a)continue;const o=M.a==k?M.b:M.b==k?M.a:null;if(!o)continue;const p=LAST43[o];if(!p||T-p.t>MIX43.gap||Math.abs(p.x-x)>MIX43.r||p.lv!=lv)continue;LAST43[o]=null;LAST43[k]=null;do43(q,M,(x+p.x)/2,y,lv);return q}}
function do43(q,M,x,y,lv){S.st.mix43=(S.st.mix43||0)+1;hitstop=.06;shake=Math.max(shake,12);const L=near(x,y-40,MIX43.r,lv);
 if(q=='toffee'){Snd.play('freeze');flash(x,y-60,520,'#ffc04a');ring(x,y-30,MIX43.r*.8,'#ffb03c',.45,18);for(const e of L){const t=isBig(e)?M.big:M.t;e.tof43=T+t;e.stun=Math.max(e.stun,t);e.burn=Math.max(e.burn,0)}}
 if(q=='dazzle'){Snd.play('charge');flash(x,y-80,520,'#fffbe0',.3);for(const e of L){const t=isBig(e)?M.big:M.t;e.bl43=T+t;e.stun=Math.max(e.stun,t);puff(e.x,e.y-e.h,4,STARC,{v:200,r:10,k:'star'})}}
 if(q=='bloom'){Snd.play('heart');flash(x,y-60,260,'#e8b0ff',.25);zones.push({k:'bloom43',x,y,t:0,max:M.t,lv,hq:0,sd:rnd(9)})}
 if(!window.BOT&&!S.rich0){const nw=!((trip.mix43||{})[q]);if(nw){trip=getTrip();(trip.mix43=trip.mix43||{})[q]=1;setTrip(trip)}banner(M.n,M.d,{t:nw?3:1.5,sm:nw?0:1})}}
{const o=hurt;hurt=function(e,d,q={}){if(wk43())d*=WEAK43.h;
 if(e.k=='aga'&&!e.crash&&!e.gr&&!e.dead&&on43()&&S.night==24&&pw43()>1&&e.hp>e.max*.4&&(e.ice>0||q.ice)){e.ice=0;q={...q,ice:0}}
 if(e.tof43>T)d*=MIX43.toffee.hurt;if(e.stk43>T||e.lt43>T)d*=1.7;if(on43()&&S.night==4)d*=e.fire43>0?2.4:1/(1+(pw43()-1)*.12);if(e.k=='aga'&&!e.crash&&!e.gr&&!e.dead&&!(e.bl43>T)&&on43()&&S.night==24)d/=pw43();if(e.k=='balloon'&&!(e.fm43>0)&&!q.smash&&on43()&&S.night==13)d/=1+(pw43()-1)*.7;return o(e,d,q)}}
// ---------- 매 순간 ----------
{const o=update;update=function(dt){o(dt);if(demo||!S||!started||paused||over)return;const n=S.night;if(n==4&&N&&on43())fog43(dt);if(n==35&&N&&on43())dark43(dt);if(n==23&&N&&!N.clear&&on43())sky.bt-=dt*1.2*(pw43()-1);foam43(dt);if(NT43.length)net43(dt);for(const q of RD43){q.t+=dt;q.hit=Math.max(0,q.hit-dt)}if(RD43.length)RD43=RD43.filter(q=>q.t<q.max&&(q.n>0||q.hit>0));
 for(const z of zones)if(z.k=='bloom43'&&(z.hq-=dt)<=0){z.hq=.5;for(const f of S.an){if(f.ko||f.mv||inside(f))continue;const p=pos(f);if(Math.abs(p.x-z.x)>MIX43.bloom.r)continue;const M=st(f).hp;if(f.hp<M){f.hp=Math.min(M,f.hp+M*MIX43.bloom.heal);if(Math.random()<.4)puff(p.x+rnd(-30,30),p.y-120,2,['#ff9ab0','#e8b0ff'],{v:70,r:8,g:-60})}}}}}
{const o=begin;begin=function(s,...a){WK43=-9;RD43=[];NT43=[];LAST43={};LT43(s);o(s,...a);
 // 그 밤에 딱 맞는 술을 골라 오면 단골이 두 병을 더 두고 가요
 const K=!demo&&S&&!S.endless&&KEY43[S.night];if(K&&!S.gf43&&!S.hour){S.gf43=1;const d=D41[K.k].s;if(cur41(d)==K.k){S.stock[d]=(S.stock[d]||0)+2;if(!window.BOT)S.gs43=K.k}}}}
{const o=startHour;startHour=function(...a){const r=o(...a);if(S&&S.gs43){const k=S.gs43;S.gs43=0;say(CX,G-430,`단골이 ${D41[k].n} 두 병을 더 두고 갔어요`,{c:'#ffe69a',size:44,t:3})}return r}}
// ---------- 눌러서 던질 때 급한 곳: 오늘의 주인공부터 ----------
function aim43(k){const K=on43();if(!K||cur41(k)!=K.k)return null;const L=en.filter(e=>!e.dead&&e.x>-10&&e.x<WW+10),o=f=>L.filter(f).sort((a,b)=>Math.abs(a.x-CX)-Math.abs(b.x-CX)),best=(A,r)=>A.map(e=>[e,A.filter(q=>Math.abs(q.x-e.x)<r).length]).sort((a,b)=>b[1]-a[1])[0];let A,b;
 switch(S.night){case 4:A=o(e=>hidden(e)&&!e.fly&&!e.up&&e.y>G-60);b=best(A,420);return b&&b[1]>1?b[0]:null;
  case 11:A=o(e=>e.k=='boat'&&!(e.stk43>T)&&e.x<5600);return A[0]||null;
  case 13:A=o(e=>e.k=='balloon'&&e.fly&&!e.fm43);b=best(A,420);return b?b[0]:null;
  case 21:A=o(e=>e.k=='rice'&&e.fly&&!e.fall);b=best(A,400);return b?b[0]:null;
  case 23:{if(RD43.some(q=>q.n>0))return null;A=o(e=>e.k=='plu');const f=A[0]||o(e=>1)[0];return f?{x:f.x,y:G,route:'g',e:f}:null}
  case 24:A=o(e=>e.k=='aga'&&!e.crash&&!e.gr);b=best(A,600);return b?b[0]:null;
  case 33:A=o(e=>e.k=='chi'&&!e.dud43&&!e.bore);b=best(A,600);return b&&b[1]>1?b[0]:null;
  case 34:A=o(e=>e.k=='tur'&&!e.bore&&(!e.roll||e.roll.d<0));return A[0]||null;
  case 35:A=o(e=>e.li===false&&!e.bore);b=best(A,500);return b&&b[1]>1?b[0]:null}return null}
{const o=bestSpot;bestSpot=function(k){return aim43(k)||o(k)}}
// 안개 밤: 불붙은 적은 안개를 뚫고 훤히 보여요
{const o=glow;glow=function(){o();if(demo||!S||S.night!=4||!on43())return;for(const e of en){if(e.dead||!(e.fire43>0)||!vis(e.x))continue;const r=190+Math.sin(T*9+e.x)*12,y=e.y-e.h*.5,a=Math.min(1,e.fire43),G2=g.createRadialGradient(e.x,y,10,e.x,y,r);G2.addColorStop(0,'#ffb84ae6');G2.addColorStop(.45,'#ff8a2a80');G2.addColorStop(1,'#ff8a2a00');g.save();g.globalAlpha=a;g.fillStyle=G2;g.fillRect(e.x-r,y-r,r*2,r*2);g.restore();drawE(e)}}}
const slot43=()=>{const K=on43();return K&&cur41(D41[K.k].s)==K.k?D41[K.k].s:null},need43=()=>{const s=slot43();return s&&N&&!N.clear&&S.stock[s]>0&&aim43(s)?s:null};
// ---------- 그림: 끈적한 럼, 달고나, 눈부신 별, 번개 막는 구름, 칡 그물, 칡꽃 ----------
{const blob=(P,c,lw)=>{g.beginPath();P();g.lineJoin='round';if(lw){g.lineWidth=lw;g.strokeStyle=INK;g.stroke()}g.fillStyle=c;g.fill()};
 const flower=(x,y,s,r)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);for(const[c,k]of[[INK,4],['#c98af0',0]]){g.fillStyle=c;g.beginPath();for(let i=0;i<5;i++){const a=i*1.2566;g.moveTo(Math.cos(a)*11+10+k,Math.sin(a)*11);g.ellipse(Math.cos(a)*11,Math.sin(a)*11,10+k,7.5+k,a,0,7)}g.fill()}g.fillStyle='#ffe07a';g.beginPath();g.arc(0,0,5.5,0,7);g.fill();g.restore()};
 const goo=(x,y,w,h,c1,c2)=>{const n=6,P=()=>{g.moveTo(x-w,y-h*.3);g.quadraticCurveTo(x,y-h*1.25,x+w,y-h*.3);for(let i=n;i>=0;i--){const X=x-w+2*w*i/n,d=h*(.35+.4*Math.abs(Math.sin(i*2.1+x*.01)))+Math.sin(T*2+i)*3;g.quadraticCurveTo(X+w/n,y+d*1.3,X,y+(i%2?.1:.5)*h)}g.closePath()};blob(P,c1,11);g.save();g.beginPath();P();g.clip();g.fillStyle=c2;g.beginPath();g.ellipse(x-w*.25,y-h*.45,w*.55,h*.16,-.05,0,7);g.fill();g.restore()};
 const o=drawZones;drawZones=function(){o();if(demo||!S)return;
  for(const e of en){if(e.dead||!vis(e.x))continue;
   if(wk43()&&e.li!==false&&!ENEMY[e.k].fix){const v=(T*1.1+e.x*.013)%1,X=e.x+(e.x>CX?1:-1)*((e.w||40)*.45+6),Y=e.y-e.h*.92+v*26;g.save();g.globalAlpha=Math.min(1,WK43-T)*(v<.15?v/.15:1-Math.max(0,v-.6)/.4);g.beginPath();g.moveTo(X,Y-15);g.quadraticCurveTo(X+11,Y+2,X,Y+9);g.quadraticCurveTo(X-11,Y+2,X,Y-15);g.lineWidth=6;g.lineJoin='round';g.strokeStyle=INK;g.stroke();g.fillStyle='#9fdcff';g.fill();g.restore()}
   if(e.stk43>T&&e.k=='boat'){g.save();g.globalAlpha=Math.min(1,(e.stk43-T)*2);goo(e.x,e.y-6,150,46,'#86c23e','#d3f09a');g.restore()}
   if(e.tof43>T){const u=e.tof43-T,w=Math.max(40,Math.min(110,(e.w||40)*1.25)),h=Math.min(e.h*.62,150);g.save();g.globalAlpha=Math.min(.93,u*4);const P=()=>{g.moveTo(e.x-w,e.y+8);g.lineTo(e.x-w*.94,e.y-h*.55);g.lineTo(e.x-w*.5,e.y-h*.98);g.lineTo(e.x+w*.22,e.y-h*.86);g.lineTo(e.x+w*.72,e.y-h*1.04);g.lineTo(e.x+w*1.02,e.y-h*.42);g.lineTo(e.x+w*.95,e.y+8);g.closePath()};g.lineWidth=8;g.strokeStyle=INK;g.lineJoin='round';g.beginPath();P();g.stroke();g.globalAlpha*=.8;g.fillStyle='#d97a1c';g.fill();g.globalAlpha=Math.min(1,u*4);g.fillStyle='#ffc765';g.beginPath();g.moveTo(e.x-w*.72,e.y-h*.1);g.lineTo(e.x-w*.66,e.y-h*.52);g.lineTo(e.x-w*.42,e.y-h*.76);g.lineTo(e.x-w*.5,e.y-h*.1);g.fill();g.beginPath();g.arc(e.x+w*.4,e.y-h*.35,7,0,7);g.arc(e.x+w*.1,e.y-h*.6,4.5,0,7);g.fill();g.restore()}
   if(e.bl43>T)for(let i=0;i<3;i++){const a=T*5+i*2.09;g.save();g.translate(e.x+Math.cos(a)*(26+(e.w||40)*.45),e.y-e.h-12+Math.sin(a)*11);g.rotate(a);g.beginPath();for(let j=0;j<10;j++){const r=j%2?6:14,t=j*.628;g[j?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r)}g.closePath();g.lineWidth=6;g.strokeStyle=INK;g.lineJoin='round';g.stroke();g.fillStyle='#fff2a0';g.fill();g.restore()}
   if(e.dud43&&e.k=='chi'&&vis(e.x)&&(T*1.3+e.x*.01)%1<.5){g.save();g.globalAlpha=.55;g.fillStyle='#efeae2';g.beginPath();const v=(T*1.3+e.x*.01)%1;g.arc(e.x+8+v*16,e.y-e.h-14-v*50,7+v*12,0,7);g.fill();g.restore()}}
  for(const q of RD43){if(!vis(q.x))continue;const a=Math.min(1,q.t*3,Math.max(0,q.max-q.t)*2)*(q.n>0?1:q.hit*2),L=[[-96,10,46],[-44,-16,60],[20,-26,66],[78,-6,54],[120,14,36],[-8,22,54]];g.save();g.globalAlpha=a;g.translate(q.x,q.y+Math.sin(T*1.4)*8);for(const[c,k,dy]of[[INK,8,0],[q.hit>.2?'#fff7b0':'#cdbf9f',0,6],[q.hit>.2?'#ffffff':'#fdf6e6',-5,-3]]){g.fillStyle=c;g.beginPath();for(const[x,y,r]of L){g.moveTo(x+r+k,y+dy);g.ellipse(x,y+dy,r+k,(r+k)*.72,0,0,7)}g.fill()}for(const x of[-30,34]){g.fillStyle=INK;g.beginPath();g.ellipse(x,-8,6,9,0,0,7);g.fill()}g.strokeStyle=INK;g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(2,2,13,.3,2.84);g.stroke();
   for(let i=0;i<q.n;i++){const x=-40+i*40;g.beginPath();g.moveTo(x+6,40);g.lineTo(x-10,64);g.lineTo(x+1,64);g.lineTo(x-6,86);g.lineTo(x+14,58);g.lineTo(x+3,58);g.closePath();g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.stroke();g.fillStyle='#ffe25a';g.fill()}g.restore()}
  for(const z of NT43){if(!vis(z.x))continue;const a=Math.min(1,z.t*4,(z.max-z.t)*2),j=z.snap>0?Math.sin(z.snap*50)*9:0;g.save();g.globalAlpha=a;g.lineCap='round';for(const[c,w]of[['#1c2a10',17],['#4f8a34',10],['#9fd05a',3.5]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=-3;i<=3;i++){const x=z.x+i*40;g.moveTo(x-24,z.y+4);g.quadraticCurveTo(x+Math.sin(T*2+i)*6+j,z.y-64-(i%2?18:0),x+26,z.y+2)}g.stroke()}for(let i=-3;i<4;i++)if(FX39.leaf)FX39.leaf(z.x+i*40+j,z.y-44-(i%2?18:0),.7,i*.5);flower(z.x-60+j,z.y-48,1,T*.2);flower(z.x+62+j,z.y-54,.9,-T*.2);g.restore()}
  for(const z of zones)if(z.k=='bloom43'&&vis(z.x)){const a=Math.min(1,z.t*3,(z.max-z.t)*2);g.save();g.globalAlpha=a;for(let i=-6;i<=6;i++){const x=z.x+i*72+Math.sin(i*5+z.sd)*20,s=clamp(z.t*3-Math.abs(i)*.14,0,1)*(1+.08*Math.sin(T*3+i)),h=34+22*Math.abs(Math.sin(i*3.3+z.sd));g.lineCap='round';g.strokeStyle='#1c2a10';g.lineWidth=11;g.beginPath();g.moveTo(x,z.y+6);g.quadraticCurveTo(x+12,z.y-h*.5*s,x,z.y-h*s);g.stroke();g.strokeStyle='#5f9f3a';g.lineWidth=5.5;g.stroke();flower(x,z.y-h*s,1.25*s,i+Math.sin(T+i)*.2)}g.restore()}}}
