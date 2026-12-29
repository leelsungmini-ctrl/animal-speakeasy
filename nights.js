// 일곱 밤의 규칙. 숫자와 글은 nights_data.js, 그림은 nights_art.js에 있어요. 옛 함수를 감싸기만 하고, 옛 파일에서 꼭 바꿔야 하는 몇 줄은 art/patch_nights.py가 바꿔요.
// ---------- 밤의 차례 ----------
const hoodI=n=>Math.max(0,HOODS.findIndex(h=>h.nights.includes(n))),hoodOf=n=>HOODS[hoodI(n)],posOf=n=>Math.max(0,hoodOf(n).nights.indexOf(n)),townOf=n=>hoodOf(n).town,pickN=n=>hoodOf(n).pick;
const lastOf=n=>posOf(n)==hoodOf(n).nights.length-1;
const nextOf=n=>{const h=hoodOf(n);if(!lastOf(n))return h.nights[posOf(n)+1];const q=HOODS.find(q=>q.key==h.next);return q?q.nights[0]:null};
const farOf=n=>hoodI(n)*7+posOf(n); // 처음부터 몇째 밤인지
// 이사: 다음 동네의 첫 밤으로. 동네마다 다르게 시작하려면 HOODS[].run(s)를 적어요
const moveRun=s=>{const n=nextOf(s.night),h=hoodOf(n);return{...harborRun(s),night:n,...(h.run?h.run(s):{})}};
// 이겼거나, 같은 동네의 더 뒤 밤을 이긴 적이 있으면 지도에서 열려요 (세 밤만 하고 이미 다 깬 사람도 새 밤을 바로 고를 수 있어요)
const openN=n=>{const L=hoodOf(n).nights;return L.slice(posOf(n)).some(wonN)};
// ---------- 밤마다 하나씩 여는 것 ----------
const openK=k=>{const n=OPENN[k];if(n==null||!S||S.rich||S.endless)return true;const p=farOf(n);return farOf(S.night)>=p||HOODS.some(h=>h.nights.some(m=>wonN(m)&&farOf(m)>=p-1))};
const armOpen=()=>S.rich?['can','keg','gun']:['can','keg','gun'].filter(openK),armsOn=()=>S.rich||armOpen().length>0,junkOn=()=>openK('junk');
// ---------- 세기를 제자리에 ----------
for(const n in POW7){const q=POW7[n];KEEP.mul.all[n]=q.pow;KEEP.ref[n]=q.ref;EASE.mul[n]=q.ease}
if(typeof FB!='undefined')for(const n in HARD7)FB.hard[n]=HARD7[n];
NIGHTS.forEach((D,n)=>{if(D.goal)GOALS[n]=D.goal;if(PREB7[n])PREB[n]=PREB7[n]});
const allStars=()=>HOODS.reduce((a,h)=>a+h.nights.length*3,0);
// ---------- 저장 옮기기: 세 밤이던 여행을 일곱 밤으로 ----------
// 별, 등급, 캡슐은 밤 번호 그대로라 손대지 않아요. 이어 하던 여행만 "이긴 밤의 수"가 같은 자리로 옮겨요. 하던 밤이 저장돼 있으면 그 밤을 마저 해요
function seven(t){if(t.v7)return t;t.v7=1;const r=t.run,O=[0,6,1,3,10,4];if(r&&r.night>=0&&r.night<6){let s=null;try{s=JSON.parse(localStorage.getItem(SAVE))}catch(e){}if(!(s&&s.night===r.night)){r.was=r.night;r.night=O[r.night]}}return t}
const n_get=getTrip;getTrip=()=>{const t=n_get();if(t.v7)return t;const r=JSON.stringify(t);seven(t);if(r!='{}')setTrip(t);return t};
// ---------- 규칙 틀 ----------
// RULES[이름]={name, begin(), hour(D), rest(), step(dt), st(f,s,p), sp(e), hit(e,d,o), ...} 있는 것만 불러요. 새 동네의 규칙도 여기에 더해요
// 하늘(2)과 땅속(3) 동네는 같은 이름의 규칙을 스스로 읽으니, 여기 규칙은 골목(0)과 항구(1)에서만 돌아요. 이 틀을 쓰는 새 동네는 HOODS에 rules:1을 적어요
const RULES={},ruleOn=k=>!!(S&&started&&!demo&&(townOf(S.night)<2||hoodOf(S.night).rules)&&!S.rich&&!S.endless&&((NIGHTS[S.night].rules||[]).includes(k)||tw(k)));
let RU=[],ruKey='';const hookR=(k,...a)=>{for(const r of RU)if(RULES[r][k])RULES[r][k](...a)};
const NH=()=>N&&!N.clear&&N.D&&N.D.w?N.D:S&&!S.endless?HR()[S.hour]||{}:{}; // 지금(쉬는 동안은 다음) 시간
const outF=f=>!inside(f),alive=e=>!e.dead&&!e.fall;
function ruSync(){const k=(S?S.night+'/'+(S.tw||[]).join()+'/'+(S.endless?1:0):'')+started+!!demo;if(k==ruKey)return;ruKey=k;RU=Object.keys(RULES).filter(ruleOn);propSync()}
// ---------- 거리의 물건 ----------
let PR={};function propSync(){PR={};if(!S||demo||S.rich||!started)return;for(const[k,id]of NIGHTS[S.night].props||[])PR[id]=k}
const propOf=f=>f&&PR[f.slot],nearFire=f=>{if(!f||!f.slot||f.slot[0]!='s')return false;const q=f.slot.split(':'),i=+q[2];for(const d of[-1,0,1])if(PR[`s:${q[1]}:${i+d}`]=='fire')return true;return false};
const n_st=st;st=function(f,T3){const p=SM[f.slot],k=PR[f.slot];let s;if(k=='crates'&&p&&p.ty=='s'){const o=p.ty,z=p.f;p.ty='u';p.f=RV.crates.hi;s=n_st(f,T3);p.ty=o;p.f=z}else s=n_st(f,T3);
 if(k=='hyd'&&WATERY.includes(f.k)){s.dmg*=RV.hyd.dmg;if(s.splash)s.splash*=RV.hyd.splash}
 if(RU.length&&p)for(const r of RU)if(RULES[r].st)RULES[r].st(f,s,p);return s};
// 빽빽한 무리에서 불과 얼음이 끝없이 옮겨붙으면 게임이 멈출 수 있어서, 열두 번째부터는 다음 순간으로 미뤄요
let hdep=0,LATE=[];const lateHits=()=>{if(!LATE.length)return;const L=LATE;LATE=[];for(const[e,d,o]of L)if(!e.dead)hurt(e,d,o)};
const n_hurt=hurt;hurt=function(e,d,o={}){if(e.dead)return;if(hdep>11){if(LATE.length<400)LATE.push([e,d,o]);return}hdep++;try{hurt7(e,d,o)}finally{hdep--}};
function hurt7(e,d,o){const f=o.by;if(RU.length)for(const r of RU)if(RULES[r].hit)o=RULES[r].hit(e,d,o)||o;n_hurt(e,d,o);
 if(e.dead||!f||!f.slot||o.fire||o.sub||(e.pf||0)>T||!nearFire(f))return;e.pf=T+RV.fire.every;n_hurt(e,RV.fire.d*mul()**.6+d*RV.fire.k,{fire:1,burn:RV.fire.burn,by:f,sub:1,c:'#ffb03c'})}
// 열린 맨홀: 땅굴이 더 바쁘면 그쪽을 때려요
const n_stepA=stepA;stepA=function(f,dt){const p=SM[f.slot];if(RU.length&&p)for(const r of RU)if(RULES[r].busy&&RULES[r].busy(f,p,dt))return idleA(f,dt);
 if(PR[f.slot]!='hole'||!p||p.ty!='s'||f.mv||f.ko>0)return n_stepA(f,dt);let u=0,g0=0;for(const e of en){if(e.dead||e.side!=p.side||Math.abs(e.x-p.x)>760)continue;const v=(isBig(e)?4:1)/(120+Math.abs(e.x-p.x));if(e.route=='t')u+=v;else g0+=v}
 f.dn=u>g0*1.05;if(!f.dn)return n_stepA(f,dt);const y=p.y;p.ty='t';p.y=G+322;try{n_stepA(f,dt)}finally{p.ty='s';p.y=y}};
// 싸우지 않고 숨만 쉬어요 (시치미, 잠)
function idleA(f,dt){f.at-=dt;f.hurt-=dt;f.lock-=dt;f.stun-=dt;f.ph+=dt;if(f.ko>0||f.mv||f.evo){const c=f.cd;f.cd=9;n_stepA(f,0);f.cd=c;if(f.mv&&(f.mv.t+=dt/.55)>=1){f.mv=null}if(f.ko>0&&(f.ko-=dt)<=0){f.ko=0;f.hp=st(f).hp*.7}if(f.evo&&(f.evo.t+=dt)>.9)f.evo=null}else if(f.buff&&(f.buff.t-=dt)<=0)f.buff=null}
const n_step=stepEnemy;stepEnemy=function(e,dt){let k=1;if(RU.length)for(const r of RU)if(RULES[r].sp)k*=RULES[r].sp(e);if(k==1)return n_step(e,dt);const v=e.sp;e.sp=v*k;n_step(e,dt);if(e.sp==v*k)e.sp=v;else e.sp/=k};
const n_update=update;update=function(dt){ruSync();lateHits();n_update(dt);if(paused||over||!S||cut||!started||demo||!RU.length)return;const q=dt*speed*(slowmo>0?.3:1);hookR('step',q)};
const n_begin=begin;begin=function(s,o){ruKey='';RU=[];PR={};LATE=[];WD=TD=0;n_begin(s,o);ruKey='';ruSync();hookR('begin');for(const f of S.an)f.hp=st(f).hp};
const n_hour=startHour;startHour=function(){const o=N;n_hour();if(N&&N!==o)hookR('hour',N.D)};
// 한 시간을 버틴 순간
const n_stepN=stepNight;stepNight=function(dt){const f=N&&!N.clear;n_stepN(dt);if(f&&N&&N.clear&&!over)hookR('rest')};
const n_jobs=jobs;jobs=function(){const L=S.an;for(const r of RU)if(RULES[r].twice)S.an=RULES[r].twice(S.an);n_jobs();S.an=L};
const n_fix=fix;fix=function(){const w=S.wall;n_fix();if(S.wall>w)S.st.fixN=(S.st.fixN||0)+1};
const n_wall=hitWall;hitWall=function(e,D){if(e.route=='t')S.st.tunHit=(S.st.tunHit||0)+1;n_wall(e,D)};
// ---------- 새로 오는 길: 땅굴로, 열기구에 타고 ----------
const thick=()=>{const q=S&&S.carried&&!S.solo&&!S.endless&&POW7[S.night];return q&&q.hp?1+(q.hp*(window.HK||1)-1)*full():1};
const n_spawn0=spawn;spawn=function(k,side,cl){const e=n_spawn0(k,side,cl),t=e&&!demo?thick()*(N&&N.mad||1):1;if(t!=1){e.hp*=t;e.max*=t;if(e.armAt)e.armAt*=t}return e};
let RIDE=null;const n_spawn=spawn;spawn=function(k,side,cl){if(k=='hop'&&RIDE)k=RIDE;if(cl=='dig'){const e=n_spawn(k,side,0);e.route='t';e.climb=false;e.y=G+322+rnd(-6,8);e.dig=1;return e}
 if(typeof cl=='string'&&cl.startsWith('air:')){const e=n_spawn(k,side,0);e.ride=cl.slice(4);return e}return n_spawn(k,side,cl)};
const n_ball=FOES.balloon;FOES.balloon=function(e,dt){const q=e.ride,r=n_ball(e,dt);if(q&&e.k=='hop'){const D=ENEMY[q];e.k=q;e.ride=null;e.s=D.s;e.h=ART[q][3]*D.s;e.w=D.w;e.hp=e.max=D.hp*mul()*thick();e.sp=D.speed*1.7}return r};
const n_kill=kill;kill=function(e,by,o){const b=e.k=='balloon',h=e.k;RIDE=b?e.ride||null:null;try{n_kill(e,by,o)}finally{RIDE=null}if(b&&e.dead)S.st.ball=(S.st.ball||0)+1};
// ---------- 규칙 여덟 ----------
// 길 막힘: 무리는 자료(w)가 정하고, 여기서는 알려 주기만 해요
RULES.block={name:'공사',hour(D){const b=D.block;if(b!=S.blk){if(S.blk!==undefined&&b)shake=Math.max(shake,10);S.blk=b||null}},begin(){S.blk=(HR()[S.hour]||{}).block||null},rest(){const b=(HR()[S.hour]||{}).block||null;if(b!=S.blk){S.blk=b;Snd.play('wall');shake=Math.max(shake,14)}}};
// 땅 울림: 싸우는 동안 가끔 땅이 흔들려요 (그림만)
RULES.quake={name:'땅굴 떼',step(dt){if(!N||N.clear)return;if((N.qk=(N.qk??5)-dt)<0){N.qk=rnd(9,14);if(en.some(e=>e.route=='t'&&!e.dead)){shake=Math.max(shake,7);Snd.play('rumble',.2);for(const x of[LX-260,RX()+260])puff(x+rnd(-160,160),G+22,6,['#8a7a6a','#bda88a'],{v:170,r:10,vy:-120,g:500})}}}};
// 순찰차: 불빛이 거리를 훑어요
const PT0=()=>S.pat||(S.pat={x:LX-420,to:-1,wait:3,off:0,n:0}),litX=x=>{const q=S&&S.pat;return !!(q&&q.off<=0&&Math.abs(x-q.x)<RV.patrol.r)},litF=(f,p)=>(p.ty=='s'||p.ty=='k'||p.ex&&!/^(tank|balc)/.test(p.ex)&&p.ty!='t')&&litX(p.x);
const patX=s=>s>0?RX()+400:LX-400,crowdOn=s=>S.an.filter(f=>{const p=pos(f);return !f.ko&&(p.ty=='s'||p.ex&&!/^(tank|balc)/.test(p.ex))&&p.side==s}).length;
// 양쪽 거리를 오가며, 친구가 많이 나와 있는 쪽에 더 오래 머물러요
RULES.patrol={name:'순찰차',begin(){PT0()},step(dt){const q=PT0(),V=RV.patrol;if(q.off>0){q.off-=dt;if(q.off<=0){Snd.play('bell');ring(q.x,G-60,200,'#fff0b0',.4,12)}return}if(!N||N.clear)return;const tx=patX(q.to),d=tx-q.x;if(Math.abs(d)>6){q.v=Math.min(V.v,(q.v||0)+900*dt,Math.abs(d)*2.4+40);q.x+=Math.sign(d)*Math.min(Math.abs(d),q.v*dt);if(Math.abs(tx-q.x)<=6)q.wait=Math.min(V.most,V.stay+V.each*crowdOn(q.to));return}q.v=0;if((q.wait-=dt)<=0){q.to*=-1;Snd.play('pick')}},
 busy(f,p,dt){const on=!!N&&!N.clear&&f.ko<=0&&!f.mv&&litF(f,p);if(on&&!f.lit&&!S.found.lit){S.found.lit=1;if(!window.BOT)bn={a:'쉿! 불빛 속에서는 시치미를 떼요',b:'',t:0,max:3.2,sm:1}}f.lit=on;return on},
 sp:e=>e.route!='t'&&!e.up&&!e.fly&&litX(e.x)?RV.patrol.slow:1};
const snackCost=()=>RV.patrol.cost+RV.patrol.up*((S.pat||{}).n||0);
function snack(){if(!ruleOn('patrol')||!S.pat||S.pat.off>0||over||paused)return false;const c=snackCost();if(S.coins<c){no(`오렌지가 ${c-Math.floor(S.coins)} 모자라요`);return false}S.coins-=c;S.pat.n++;S.pat.off=RV.patrol.off;S.st.snackN=(S.st.snackN||0)+1;Snd.play('clink');say(S.pat.x,G-380,'냠냠, 잠깐 쉬었다 갈까',{c:'#ffe9a8',size:34,t:2});ui();return true}
// 수배 전단
const wantW=()=>{const o={};for(const f of S.an)o[f.k]=(o[f.k]||0)+(f.paid||0)*.3+grownOf(f);return Object.keys(o).sort((a,b)=>o[b]-o[a])};
const wantHour=()=>3;function wantPick(first){const L=wantW().filter(k=>k!=S.want);if(!L.length)return;S.want=first?wantW()[0]:L[0];jobs();if(!window.BOT){Snd.play('drop')}}
const n_hitF=hitF;hitF=function(f,D,...a){return n_hitF(f,f&&f.k==S.want&&ruleOn('wanted')?D*RV.wanted.hurt:D,...a)};
const hidN=()=>{let n=0;for(const f of S.an)if(f.k==S.want&&inside(f))n++;return n};
RULES.wanted={name:'수배 전단',begin(){if(!S.want&&S.an.length)wantPick(1)},st(f,s,p){if(p.ty=='r'||!S.want)return;if(f.k==S.want)s.dmg*=RV.wanted.dmg;else s.dmg*=1+Math.min(RV.wanted.most,RV.wanted.each*hidN())},twice:L=>S.want?L.concat(L.filter(f=>f.k==S.want&&inside(f))):L,
 rest(){if(S.hour==wantHour()&&!S.want2){S.want2=1;wantPick();banner('전단이 바뀌었어요!',`이제 ${FRIENDS[S.want].name} 차례예요`,{t:3})}},hour(){if(!S.want)wantPick(1);const n=S.an.filter(f=>f.k==S.want&&outF(f)).length;if(n)S.st.caught=1;N.mad=1+Math.min(RV.wanted.madMax,RV.wanted.mad*n);if(n&&!window.BOT)bn={a:'들켰어요! 적이 더 거세져요',b:'',t:0,max:2.6,sm:1}}};
// 졸음: 밖에 선 시간을 세요. f.aw=밖에 있던 시간 수, f.fr=푹 쉬고 나온 힘
const drowsy=f=>(f.aw||0)>=RV.sleepy.at&&pos(f).ty!='r';
RULES.sleepy={name:'졸음',rest(){for(const f of S.an){if(inside(f)){if(f.aw||!f.fr){f.fr=1;f.aw=0}}else{f.aw=(f.aw||0)+1;f.fr=0}}},hour(){const n=S.an.filter(drowsy).length;S.st.doze=Math.max(S.st.doze||0,n)},st(f,s,p){if(p.ty=='r')return;if((f.aw||0)>=RV.sleepy.at){s.cd*=RV.sleepy.cd;s.dz=1}else if(f.fr)s.dmg*=RV.sleepy.fresh}};
// 바람
const windOf=()=>{if(!ruleOn('wind'))return 0;const w=NH().wind||0;return w==2?((N&&!N.clear?Math.floor(N.t/RV.wind.flip):0)%2?1:-1):w};
let WD=0;RULES.wind={name:'바람',begin(){WD=windOf()},step(){const w=windOf();if(w!=WD){WD=w;if(N&&!N.clear&&NH().wind==2){Snd.play('whoosh');say(CX,G-640,w>0?'바람이 오른쪽으로!':'바람이 왼쪽으로!',{c:'#d8f0ff',size:46,t:1.6})}}},
 st(f,s,p){if(!WD||p.ty=='r'||p.ty=='t'||p.ty=='u')return;s.range*=p.side==WD?RV.wind.far:RV.wind.near},
 sp:e=>!WD||e.route=='t'&&!e.swim?1:(-e.side==WD?RV.wind.fast:RV.wind.slow),
 hit(e,d,o){if(!WD||!o.knock||e.route=='t')return o;const f=e.side==WD;if(f&&o.knock>8&&e.side==WD&&!ENEMY[e.k].fix)S.st.blow=(S.st.blow||0)+1;return{...o,knock:o.knock*(f?RV.wind.kn:RV.wind.kn2)}}};
// 밀물. TD=지금 물 높이 0~1
let TD=0;const tideOn=()=>ruleOn('tide')&&!!NH().tide;
RULES.tide={name:'밀물',begin(){TD=tideOn()?1:0},step(dt){const t=tideOn()?1:0;if(t!=TD){const o=TD;TD+=clamp(t-TD,-dt*.45,dt*.45);if(t&&!o)Snd.play('wave')}},st(f,s,p){if(TD<.5||p.ty!='s'&&p.ty!='t'||p.side<0)return;if(SWIMS.includes(f.k))s.dmg*=RV.tide.good;else if(DRYS.includes(f.k))s.cd*=RV.tide.bad}};
// 물이 차면 배가 부두 위로 떠서 벽 앞까지 와요
const n_boat=FOES.boat;FOES.boat=function(e,dt){if(TD<.6||!ruleOn('tide'))return n_boat(e,dt);if(tick(e,dt)||e.dead)return true;const ahead=en.filter(q=>q.k=='boat'&&!q.dead&&q!==e&&q.x<e.x).sort((a,b)=>b.x-a.x)[0],to=Math.max(RX()+690,ahead?ahead.x+350:0);e.y=G+34-RV.tide.rise*.55*TD;if(e.x>to){e.x=Math.max(to,e.x-SAIL*1.25*e.slow*dt);return true}e.cd-=dt;if(e.cd<=0){e.cd=.2;const q=e.cargo.shift();if(q){const w=n_spawn(q[0],1,q[1]==1?1:0);landing(w,e.x-130-rnd(50),e.x-60,e.y-150);Snd.play('drop',.05)}else{e.dead=true;gone.push({k:'boat',x:e.x,y:e.y,t:0,s:e.s})}}return true};
const n_sink=sink;sink=function(e,by){if(tideOn())S.st.sunkT=(S.st.sunkT||0)+1;n_sink(e,by)};
// 하늘 습격
RULES.sky={name:'하늘 습격'};
// 오늘의 밤에도 섞여요
Object.assign(TWIST,{patrol:{name:'순찰차',d:'불빛 속 친구는 시치미를 떼요',t:0},wanted:{name:'수배 전단',d:'가장 많이 자란 동물은 밖에서 힘을 못 써요'},sleepy:{name:'졸음',d:'두 시간 넘게 밖에 있으면 졸아요'},wind:{name:'바람',d:'시간마다 바람이 바뀌어요',t:1}});
const n_wind=windOf;
// ---------- 상 ----------
// 밤 자료의 cap: gold 새 동물, norm 전직 카드(벽을 잘 지켰을 때), any 남은 것 무엇이든
function award(n){const c=NIGHTS[n].cap;if(!c)return'';trip.caps=trip.caps||[];trip.gold=trip.gold||{};trip.ch=trip.ch||{};const o=[],any=c=='any';
 if((c=='gold'||any)&&!trip.gold[n]&&goldLeft()>0){trip.gold[n]=1;trip.caps.push('gold');o.push('<i class="cap gold"></i><span>금빛 캡슐: 새 동물</span>')}
 const u=S.wall/wallMax();if((c=='norm'||any)&&!trip.ch[n]&&cards().length+capN('norm')<Object.keys(JOBS).length){if(u>=CHAL){trip.ch[n]=1;trip.caps.push('norm');o.push('<i class="cap norm"></i><span>벽을 잘 지켜서 전직 캡슐!</span>')}else o.push(`<span style="font-size:20px">벽을 ${CHAL*100}% 넘게 남기고 이기면 전직 캡슐도 받아요 (이번엔 ${Math.round(u*100)}%)</span>`)}return o.length?`<div class="caps">${o.join('')}</div>`:''}
// 항구부터 하는 사람: 새 동물 하나를 먼저 받아요 (예전과 같아요)
// ---------- 고물은 그 밤이 와야 달 수 있어요 ----------
const n_junk=setJunk;setJunk=function(k,id){if(!junkOn())return;n_junk(k,id)};
// ---------- 가상 플레이어용: 규칙을 읽고 자리를 옮겨요 ----------
window.awardSim=(run,n,u,pet)=>{const c=NIGHTS[n].cap;if((c=='gold'||c=='any')&&run.pets.length<3)pet();if((c=='norm'||c=='any')&&u>=CHAL&&run.cards.length<4)run.cards.push(pick(Object.keys(JOBS).filter(k=>!run.cards.includes(k))))};
