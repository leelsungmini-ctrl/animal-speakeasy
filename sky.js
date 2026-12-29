// 하늘 동네: 풍선 배, 무게와 기울기, 날개 끝에서 떨어지는 적, 키 잡기, 돌풍과 별똥별. 숫자와 글은 sky_data.js에 있어요.
const SK=()=>TOWN==2;
// 저장할 때 따라가면 안 되는 값(적을 가리키는 값)은 숨겨서 붙여요
const hid=(f,k,v)=>{Object.defineProperty(f,k,{value:v,writable:true,configurable:true,enumerable:false});return v};
const tipX=s=>s>0?RX()+SKY.WL:LX-SKY.WL,pastTip=(e,m=0)=>(e.x-tipX(e.side))*e.side>m;
const onWing=e=>e.route=='g'&&!e.fly&&!e.air&&!e.up&&!e.fall&&!e.out&&!e.hang&&!ENEMY[e.k].fix;
// ---------- 배의 생김새: 방 위에 풍선, 풍선 위에 갑판 ----------
const BZ=.68,BTOP=432; // 풍선 그림의 배율과 높이
const mastY=()=>{let t=1;for(let c=0;c<NC;c++)t=Math.max(t,colTop(c));return topY(t)-34};
const deckY=()=>mastY()-BTOP;
let sky=null;const newSky=()=>({th:0,v:0,T:0,roll:0,cd:SKY.helm.first,rt:0,rs:1,level:0,gust:null,gt:14,star:[],st:9,bt:16,y:null,even:false,wheel:0});
const k_roofY=roofY;roofY=t=>SK()?deckY():k_roofY(t);
const k_slots=slots;slots=function(){const o=k_slots();if(!SK())return o;const y=deckY(),L=o.filter(s=>s.ty!='u');for(let c=0;c<NC;c++)[150,410].forEach((x,i)=>L.push({id:`u:${c}:${i}`,ty:'u',x:colX(c)+x,y,c,f:(G-y)*SKY.deck/250}));return L};
const k_ext=ext;ext=function(f){return SK()&&f==-1?[LX,RX()]:k_ext(f)};
const k_lay=layout;layout=function(dt){k_lay(dt);if(SK()&&S&&S.an){const y=deckY();for(const s of SLA)if(s.ty=='u'){s.y=y;s.f=(G-y)*SKY.deck/250}}};
// ---------- 무게와 기울기 ----------
const heft=f=>{const w=SKY.weight[f.k]??2,n=f.t[0]+f.t[1]+f.t[2];return f.k=='she'?w-[0,2,4,7][f.t[1]]-n*.4:w*(1+SKY.grow*n)};
function torque(){let q=0;const ad=(w,x)=>{q+=w*(x-CX)/1000};for(const f of S.an)if(!f.mv)ad(heft(f),pos(f).x);for(const k in S.rooms)ad(SKY.room,colX(+k.split(',')[0])+RW/2);
 for(const id in S.spots||{}){const o=geo(id);ad(spK(id)=='bal'?-6:1,o.ax)}
 for(const e of en)if(!e.dead&&!e.out&&!e.air&&(onWing(e)||e.hang||e.k=='g_claw'))ad(e.k=='gin'?6:e.k=='g_claw'?9:e.k=='pum'?4.5:isBig(e)?SKY.foeBig:SKY.foe,e.x);return q}
const low=s=>sky?sky.th*s:0; // 그쪽 날개가 얼마나 내려갔는지 (도)
function skyStep(dt){const k=sky;k.T=k.level>0?0:torque();const to=clamp(k.T*SKY.k,-SKY.max,SKY.max);k.v+=(to-k.th)*dt*5-k.v*dt*3.4;k.th+=k.v*dt;k.level-=dt;
 const ev=Math.abs(k.th)<SKY.even;if(ev!=k.even){k.even=ev;if(ev&&N&&!N.clear&&!window.BOT&&T-(k.et||-99)>12){k.et=T;Snd.play('heart');k.ring=1}}k.ring=Math.max(0,(k.ring||0)-dt*1.5);
 const H=SKY.helm;if(k.cd>0)k.cd-=dt;if(k.rt>0){k.rt-=dt;const u=1-k.rt/H.t;k.roll=Math.sin(Math.min(1,u*1.15)*Math.PI)*H.roll*k.rs;const v=Math.sin(u*Math.PI)*1.571/H.t*H.slide*dt;
  for(const e of en)if(!e.dead&&onWing(e)&&e.side==k.rs&&!e.jp)e.x+=e.side*v*(isBig(e)?H.big:1)}else k.roll=0;k.wheel=lerp(k.wheel,k.rt>0?k.rs*2.6:k.th*.05,Math.min(1,dt*6));
 if(!N||N.clear||over)return;if(window.BOT){const q=S.st;q.thN=(q.thN||0)+1;q.thA=(q.thA||0)+Math.abs(k.th);q.evn=(q.evn||0)+k.even}const R=NIGHTS[S.night].rules||[],on=en.some(e=>!e.dead);
 // 처음 한 번씩만 알려 주는 말
 if(!window.BOT&&!bn&&S.night==SKYN[0]){const tip=(q,a)=>{if(!S.found[q]&&!(trip.book||{})[q]){S.found[q]=1;learn(q);bn={a,b:'',t:0,max:4,sm:1};return true}};if(N.t>5&&tip('sk1','방울이 가운데 오면 모두 빨라져요'));else if(k.cd<=0&&helmSide()[1]>=2&&tip('sk2','키를 누르면 적이 미끄러져요'));}
 // 돌풍: 1.6초 전에 알려 주고, 2.2초 동안 한쪽으로 불어요
 if(k.gust){const w=k.gust;w.t+=dt;if(w.t>1.6&&w.t<3.8){if(!w.go){w.go=1;Snd.play('whoomph');Snd.play('wave');shake=Math.max(shake,8)}for(const e of en)if(!e.dead&&(onWing(e)||e.air||e.fly&&!ENEMY[e.k].fix))e.x+=w.s*dt*(isBig(e)?70:e.air?120:155)}if(w.t>4.2)k.gust=null}
 else if((R.includes('wind')||S.endless)&&on&&(k.gt-=dt)<=0){k.gt=rnd(15,21);let r=0,l=0;for(const e of en)if(onWing(e))e.side>0?r++:l++;k.gust={t:0,s:Math.random()<.7?(r>=l?1:-1):(r>=l?-1:1)};if(!S.found.gust){S.found.gust=1;if(!window.BOT)bn={a:'돌풍이 불어요!',b:'',t:0,max:1.8,sm:1}}}
 if(R.includes('storm')&&on&&(k.bt-=dt)<=0){k.bt=rnd(17,23);const f=tallest();if(f)k.bolt={f,t:0}}
 if(k.bolt){const b=k.bolt;b.t+=dt;if(b.t>1.7){k.bolt=null;if(S.an.includes(b.f)&&!inside(b.f))strike(b.f,46*hard())}}
 if(R.includes('stars')&&on&&(k.st-=dt)<=0){k.st=rnd(6,9);k.star.push({x:cam.x+rnd(-.36,.36)*W/cam.z,y:cam.y-H/2/cam.z-60,vx:rnd(-90,90),t:0})}
 for(const q of k.star){q.t+=dt;q.x+=q.vx*dt;q.y+=190*dt;if(q.hit||q.t>12)q.dead=1;if(window.BOT&&q.t>1.5&&Math.random()<dt*.35)grabStar(q)}k.star=k.star.filter(q=>!q.dead)}
const k_arms=stepArms;stepArms=function(dt){k_arms(dt)};
const k_update=update;update=function(dt){k_update(dt);if(!SK()||!sky||paused||over||!S||!S.an||cut)return;skyStep(dt*speed*(slowmo>0?.3:1))};
const k_begin=begin;begin=function(s,o){sky=newSky();k_begin(s,o);sky.th=SK()?clamp(torque()*SKY.k,-SKY.max,SKY.max):0};
// 가장 높은 친구: 갑판, 높은 자리, 날개 차례
const tallest=()=>S.an.filter(f=>!inside(f)&&!f.ko&&!f.mv&&pos(f).ty!='t').sort((a,b)=>(pos(a).y-hOf(a)*.2)-(pos(b).y-hOf(b)*.2)||Math.random()-.5)[0];
// 벼락: 구름양이 밖에 있으면 대신 먹고 힘을 얻어요
function strike(f,D){const she=S.an.find(q=>q.k=='she'&&!inside(q)&&!q.ko&&!q.mv),t=she||f,p=pos(t);zones.push({k:'bolt',x:p.x,y:p.y-hOf(t)*.7,t:0,max:.4});Snd.play('glass');Snd.play('burst');shake=Math.max(shake,14);flash(p.x,p.y-80,700,'#cfe8ff',.35);
 if(she){she.u=Math.min(1,(she.u||0)+.35);she.shield=Math.max(she.shield,90*mul()**.4);she.cd=0;say(p.x,p.y-hOf(she)-60,'냠냠, 충전!',{c:'#9fe8ff',size:38,t:1.4});S.st.ate=(S.st.ate||0)+1;return}
 S.st.bolt=(S.st.bolt||0)+1;hitF(t,D);t.stun=Math.max(t.stun||0,1.1);puff(p.x,p.y-90,16,['#fff','#ffe25a','#9fe8ff'],{v:360,r:11,k:'shard'})}
// ---------- 균형: 배가 평평하면 모두 빨라져요 ----------
const k_st=st;st=function(f,T3){const s=k_st(f,T3);if(!T3&&SK()&&sky&&sky.even&&started&&pos(f).ty!='r')s.cd/=SKY.evenAs;return s};
// ---------- 날개 끝에서 떨어지기 ----------
const goneB=new Set();
function plunge(e,by){if(e.dead||e.out)return;const s=e.side;S.st.drop=(S.st.drop||0)+1;Snd.play('drop');
 if(T-(plunge.t||-9)>.25){plunge.t=T;say(e.x,G-110,'추락!',{c:'#ffe25a',size:isBig(e)?64:44,t:1.1});chain('drop',{x:e.x,y:G,h:120})}
 if(cl('q_L')&&by)boom(e.x-s*120,G-40,240,70*M6(),{knock:90,by});
 if(isBig(e)){e.hp-=e.max*SKY.fall.big;if(e.hp<=0)return drop1(e,by);e.act=null;e.out=SKY.fall.back;e.vy=120;return}
 drop1(e,by)}
function drop1(e,by){const h=en;e.armAt=0;kill(e,by||null,{fell:1});const d=dead[dead.length-1];if(d&&e.dead){d.vx=e.side*rnd(60,170);d.vy=rnd(-160,40);d.vr=e.side*rnd(3,8);d.char=0;d.tree=0}}
const k_hurt=hurt;hurt=function(e,d,o={}){if(!SK()||e.dead||demo)return k_hurt(e,d,o);if(e.out)return;if(e.air&&!o.fire)d*=SKY.airD;
 if(o.knock&&onWing(e)){const p=o.by&&o.by.slot&&SM[o.by.slot],pr=p&&p.ex&&spK(p.ex)=='prop'?1.7:1;o={...o,knock:o.knock*SKY.knock*pr*(1+.05*low(e.side))}}
 k_hurt(e,d,o);if(!e.dead&&onWing(e)&&pastTip(e))plunge(e,o.by)};
// ---------- 적의 걸음 ----------
const landX=s=>CX+s*(NC*RW/2+rnd(...SKY.land));
const k_spawn=spawn;spawn=function(k,side,c){if(!SK()||demo)return k_spawn(k,side,c);if(SPAWN2[k])return SPAWN2[k](side,c);const e=k_spawn(k,side,c),D=ENEMY[k];if(!e||e.dead||D.fix||e.fly)return e;
 if(e.route=='t'){e.x=side>0?WW-300:300;return e}
 e.air=1;e.x=side>0?WW+rnd(0,260):-rnd(0,260);e.x0=e.x;e.lx=landX(side);e.y0=G-rnd(760,1150);e.y=e.y0;e.g1=G+rnd(4,34);if(FOES2[k]&&FOES2[k].init)FOES2[k].init(e);return e};
const FOES2={},SPAWN2={};
function airStep(e,dt){if(tick(e,dt)&&e.dead)return;const v=e.sp*3.2*(e.slow||1)*(e.stun>0?.35:1);e.ph+=dt*2;if(e.burn>0&&!e.nochute){e.nochute=1;puff(e.x,e.y-e.h-70,14,FIRE,{v:260,r:15,g:-90});Snd.play('fire',.2)}
 if(e.nochute){e.vy=(e.vy||60)+900*dt;e.y+=e.vy*dt;e.x-=e.side*v*.6*dt;if(!pastTip(e)&&e.y>=e.g1){if(pastTip(e,-20))return plunge(e,e.burnBy);land2(e);hurt(e,e.max*.3,{by:e.burnBy,fire:1});return}if(e.y>G+500)drop1(e,e.burnBy);return}
 e.x-=e.side*v*dt;const u=clamp((e.x-e.lx)/(e.x0-e.lx||1),0,1);e.y=lerp(e.g1,e.y0,u**1.35)+Math.sin(e.ph*1.3)*22*Math.min(1,u*4);if((e.x-e.lx)*e.side<=0)land2(e)}
function land2(e){e.air=0;e.vy=0;e.y=e.g1;e.cd=Math.max(e.cd,.4);puff(e.x,e.y,5,['#fff','#cfe0c0'],{v:120,r:9,k:'foam'});e.chute=T}
function outStep(e,dt){e.out-=dt;e.vy+=1400*dt;e.y+=e.vy*dt;if(e.out<=0){e.out=0;const s=e.side;e.air=1;e.nochute=0;e.burn=0;e.x=s>0?WW+60:-60;e.x0=e.x;e.y0=G-760;e.y=e.y0;e.lx=landX(s);e.g1=G+rnd(4,30);e.stun=0;talk(e,pick(['다시 왔다!','아직 멀었다!']))}}
const k_step=stepEnemy;stepEnemy=function(e,dt){if(!SK()||demo)return k_step(e,dt);if(e.out>0)return outStep(e,dt);if(e.air)return airStep(e,dt);if(!onWing(e))return k_step(e,dt);if(pastTip(e))return plunge(e,e.burnBy);
 const q=clamp(1-SKY.slope*low(e.side),.45,1.5),r=sky.rt>0&&sky.rs==e.side;if(r)e.stun=Math.max(e.stun,.12);e.sp*=q;k_step(e,dt);e.sp/=q;if(!e.dead&&onWing(e)&&pastTip(e))plunge(e,e.burnBy)};
// ---------- 키 잡기: 배를 기우뚱해서 적을 밀어내요 ----------
function helmSide(){let r=0,l=0;for(const e of en)if(!e.dead&&onWing(e)){const w=(isBig(e)?2:1)*(1+clamp(1-(tipX(e.side)-e.x)*e.side/900,0,1));e.side>0?r+=w:l+=w}return r>=l?[1,r]:[-1,l]}
function helm(){if(!SK()||!N||N.clear||over||paused)return false;if(sky.cd>0){no(`${Math.ceil(sky.cd)}초 뒤에 키를 돌릴 수 있어요`);return false}const[s,n]=helmSide();if(!n){no('날개에 적이 내려오면 돌려요');return false}
 sky.rs=s;sky.rt=SKY.helm.t;sky.cd=SKY.helm.cd;S.st.helm=(S.st.helm||0)+1;Snd.play('charge');Snd.play('roots');Snd.play('whoomph');shake=Math.max(shake,16);slowmo=Math.max(slowmo,.12);banner('기우뚱!','',{t:1});for(const e of en)if(!e.dead&&onWing(e)&&e.side==s)hurt(e,18*M6(),{stun:SKY.helm.stun,q:1});for(const f of S.an)if(!inside(f)&&Math.random()<.4)talk(f,pick(['어어어?','꽉 잡아!','으악!']));return true}
addEventListener('keydown',e=>{if((e.key=='q'||e.key=='Q'||e.key=='ㅂ')&&started&&!e.repeat&&!paused&&SK())helm()});
// ---------- 별똥별 누르기 ----------
function grabStar(q){if(q.hit)return;q.hit=1;S.st.star=(S.st.star||0)+1;starFall(q.x,q.y,1);S.coins+=8;say(q.x,q.y-40,'+8',{c:'#ffd23c',size:34})}
function starFall(x,y,m,by){const L=en.filter(e=>!e.dead&&!e.out&&!ENEMY[e.k].fix),e=L.sort((a,b)=>near(b.x,b.y-40,170).length+b.hp/b.max-near(a.x,a.y-40,170).length-a.hp/a.max)[0]||en.find(e=>!e.dead);if(!e)return;shots.push({k:'star2',sx:x,sy:y,x,y,tx:e.x,ty:e.y-30,e,t:0,dur:.45,m,by});Snd.play('combo')}
const k_down=vetClick;vetClick=function(x,y){if(SK()&&sky){const q=sky.star.find(q=>!q.hit&&Math.hypot(q.x-x,q.y-y)<Math.max(95,60/cam.z));if(q){grabStar(q);return true}}return k_down(x,y)};
const k_upd2=update;update=function(dt){const L=SK()?shots.filter(p=>p.k=='star2'):0;k_upd2(dt);if(L)for(const p of L)if(p.dead&&!p.bm){p.bm=1;Snd.play('burst');shake=Math.max(shake,12);ring(p.x,p.y,230,'#ffe25a',.45,20);puff(p.x,p.y,24,STARC,{v:480,r:17,k:'star'});flash(p.x,p.y,520,'#ffe9a0',.3);for(const e of near(p.x,p.y-30,210))hurt(e,115*M6()*p.m,{stun:.8,knock:70,by:p.by})}};
// ---------- 새 자리 ----------
const k_sites=sites;sites=function(){if(!SK())return k_sites();const o=[];for(const s of[-1,1])o.push('balc:'+s,'lift:'+s,'gon:'+s,'bal:'+s,'prop:'+s);return o};
const k_geo=geo;geo=function(id){const k=spK(id),n=spN(id);if(k=='bal'){const x=rowE(n)+n*560;return{side:n,ax:x,ay:G-250,x,y:G-250}}if(k=='prop'){const x=tipX(n)-n*30;return{side:n,ax:x,ay:G+10,x:x+n*66,y:G+8}}return k_geo(id)};
const k_open=openSites;const skySpot=k=>SK()?!['tank','tower'].includes(k):!['bal','prop'].includes(k);
// ---------- 끝없는 새벽 ----------
const k_end=endWave;endWave=function(n){if(!SK())return k_end(n);const X=[[['rice',4+n,'B',3,1.6],['pum',1+(n>>2),'B',5,4]],[['aga',2+(n>>1),'B',3,2.6],['bur',2+(n>>2),'B',5,2.6]],[['plu',2+(n>>2),'B',2,4],['gin',2+(n>>2),'B',5,3]],[['dan',10+n,'B',2,.7],['oak',3+(n>>1),'B',6,2.4]]][n%4];return[['barley',28,'B',0,.3],['grape',10+n,'B',2,1],['grape',6,'B',8,1,1],...X]};
// ---------- 이름과 소리 ----------
const k_warn=tunnelWarn;tunnelWarn=function(e){if(!SK())return k_warn(e);if(e.route!='t'||window.BOT||T-warnT<9||S.an.some(f=>pos(f).ty=='t'&&pos(f).side==e.side&&!f.ko))return;warnT=T;banner(`${e.side>0?'오른쪽':'왼쪽'} 바구니가 비었어요!`,'날개 밑 바구니에 친구를 두세요',{t:2.8});Snd.play('cans')};
const SPOT0={...SPOT},SPOTK={s:['날개','적을 끝으로 밀어요'],u:['갑판','하늘 높이 멀리 쏴요'],t:['바구니','날개 밑의 적을 막아요']};
const k_town=setTown;setTown=function(t){k_town(t);Object.assign(SPOT,t==2?SPOTK:SPOT0)};
// 손님: 기구 조종사와 천문학자
const k_gift=giftMore;giftMore=function(m,p,M){if(m==9){sky.level=SKY.level;Snd.play('heart');return}if(m==10){for(let i=0;i<3;i++)setTimeout(()=>starFall(p.x+rnd(-300,300),G-1300,M/M6()*.8),i*220);return}k_gift(m,p,M)};
// 카메라: 배를 가운데에
const k_home=homeCam;homeCam=function(now){k_home(now);if(!SK())return;const a=deckY()-230,b=G+400,top=PH?70:105,bot=PH?120:150,z=PH?cam.tz:clamp(Math.min(cam.tz,(H-top-bot)/(b-a)*getV()),ZMIN,1.5),x=CX+(PH?60:SHOPW/2/z),y=PH?1090:(a+b)/2-(top-bot)/2/z;Object.assign(cam,{tz:z,tx:x,ty:y});if(now)Object.assign(cam,{z,x,y})};
