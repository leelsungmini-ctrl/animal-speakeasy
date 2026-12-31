// 느긋한 밤 (v24). 천천히 오래, 동물은 적게 크게. 숫자는 PACE만 고치면 돼요.
// 다른 동네에도 쓰려면 towns에 번호를 넣고(0 골목, 1 항구, 2 하늘, 3 지하) hard에 그 동네 밤들의 힘을 재서 넣어요.
const PACE={
 towns:[0],
 time:1.7,          // 식물이 오는 간격을 이만큼 늘려요
 walk:.7,           // 식물이 걷는 빠르기
 quiet:45,          // 시간과 시간 사이의 쉬는 초 (전에는 24)
 cap:[8,9,10,11,12,13,14], // 밤 차례대로 함께할 수 있는 동물 수
 capT:{1:[14,15,16,17,18,19,20],2:[14,15,16,17,18,19,20],3:[14,15,16,17,18,19,20]}, // 항구, 하늘, 땅속의 동물 수 (v28)
 price:1.25,        // 동물 값
 evo:[1.15,2,3],   // 2단, 3단, 4단 진화 값. 진화가 일곱 밤에 걸쳐 하나씩 오도록 뒤 단계가 비싸요
 grow4:1.38,        // 4단이 한 마리 늘 때마다 다음 4단 값이 이만큼 곱해져요
 tired:160,         // 마지막 무리 뒤 식물이 열받기까지 (전에는 100)
 hard:{0:1.05,6:.94,1:1.02,7:.8,8:.95,9:.94,2:.97}, // 밤마다 적의 힘을 한 번 더 곱해요
};
const slowN=()=>!!(S&&!S.endless&&!S.rich&&!demo&&PACE.towns.includes(TOWN)&&!Lesson.on);
const capOn=()=>slowN()||!!(S&&!S.endless&&!S.rich&&!demo&&!Lesson.on&&PACE.capT[TOWN]);
const maxAn=()=>{if(!capOn())return 99;const h=HOODS.find(h=>h.nights.includes(S.night)),i=h?h.nights.indexOf(S.night):0;const C=slowN()?PACE.cap:PACE.capT[TOWN];return C[Math.min(i,C.length-1)]};
const capped=()=>S.an.filter(f=>!f.temp).length>=maxAn();
// ---------- 시간 ----------
const pc_gap=gapOf;gapOf=function(){return slowN()?PACE.quiet*(S.heat>3?.5:1):pc_gap()};
const pc_start=startHour;startHour=function(){const o=N;pc_start();if(N&&N!==o){RAGET=slowN()?PACE.tired:100;if(slowN()&&!N.slow){N.slow=1;for(const q of N.q)q.t*=PACE.time}for(const f of S.an)f.k0=f.kills}};
const pc_spawn=spawn;spawn=function(k,side,cl){const e=pc_spawn(k,side,cl);if(e&&slowN()&&ENEMY[e.k]&&!ENEMY[e.k].fix)e.sp*=PACE.walk;return e};
const pc_heat=heatMul;heatMul=()=>pc_heat()*(slowN()?PACE.hard[S.night]??1:1);
// ---------- 값 ----------
const pc_price=price;price=k=>slowN()?window.BOT&&capped()?1e9:Math.round(pc_price(k)*PACE.price/5)*5:pc_price(k);
const pc_step4=step4;step4=()=>{if(!slowN())return pc_step4();const n=n4();return n?(PACE.grow4**n-1)/n:0};
const pc_up=upCost;upCost=(f,p)=>{const c=pc_up(f,p);return slowN()?Math.round(c*PACE.evo[f.t[p]]/5)*5:c};
const capNo=()=>no(`오늘 밤은 ${maxAn()}마리까지예요. 이제 키워 봐요`);
const pc_place=place;place=function(k,slot){if(capOn()&&capped()){capNo();return false}return pc_place(k,slot)};
stage.addEventListener('pointerdown',e=>{if(!started||!S||!capOn()||!capped()||!e.target.closest('.fc'))return;Snd.init();capNo();e.stopImmediatePropagation()},true);
// 상점 위에 몇 마리인지
const pc_ui=ui;ui=function(){pc_ui();if(!S||!started)return;let q=$('#capN');if(!q){q=document.createElement('div');q.id='capN';$('#shop').append(q)}const on=capOn();q.hidden=!on;if(on){set(q,`${S.an.filter(f=>!f.temp).length}/${maxAn()}마리`);const c=capped();q.classList.toggle('full',c);if(c)for(const e of document.querySelectorAll('.fc'))e.classList.add('poor')}};
// ---------- 쉬는 동안: 한 마리씩 뽐내고, 자랄 준비가 된 친구는 다음 모습을 떠올려요 ----------
const resting=()=>!!(N&&N.clear>0&&slowN()&&!over);
const nextP=f=>{const c=[0,1,2].filter(i=>!canUp(f,i)&&S.coins>=upCost(f,i));if(!c.length)return[];const m=Math.max(...c.map(i=>f.t[i]));return c.filter(i=>f.t[i]==m)};
let RT=null;
const pc_update=update;update=function(dt){pc_update(dt);if(window.BOT||paused||over)return;if(!resting()){RT=null;return}
 if(!RT){RT={t:1.2,L:S.an.filter(f=>!inside(f)&&f.kills>(f.k0||0)).sort((a,b)=>(b.kills-b.k0||0)-(a.kills-a.k0||0)).slice(0,7),i:0}}
 RT.t-=dt;if(RT.t<=0&&RT.i<RT.L.length){RT.t=3.1;const f=RT.L[RT.i++];if(S.an.includes(f)&&!inside(f)&&!f.ko&&!f.mv){f.proud=2.3;const p=pos(f);talk(f,(RT.i==1?'오늘 으뜸! ':'')+(f.kills-(f.k0||0))+'마리!');if(RT.i==1){puff(p.x,p.y-hOf(f)/2,12,STARC,{v:240,r:12,k:'star'});Snd.play('heart')}}}};
const dreams=()=>resting()&&!SHOW&&!WATCH?dream27(S.an.filter(f=>!f.mv&&!(f.proud>0)&&!bub.some(b=>b.o===f)&&nextP(f).length).sort((a,b)=>Math.max(...b.t)-Math.max(...a.t)||a.id-b.id)):[];
const darkC={};function darkOf(k,t){const L=look(k,t),i=k+t.join('');if(darkC[i]&&darkC[i].l===L)return darkC[i];const c=document.createElement('canvas');c.width=L.c.width;c.height=L.c.height;const x=c.getContext('2d');x.drawImage(L.c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#2b1a3a';x.fillRect(0,0,c.width,c.height);return darkC[i]={l:L,c}}
// 그림을 네모 안에 꽉 차게
function fitArt(k,t,x,y,w,h,dark){const L=look(k,t),b=bbox(L),s=Math.min(w/b[2],h/b[3]);g.drawImage(dark?darkOf(k,t).c:L.c,b[0],b[1],b[2],b[3],x-b[2]*s/2,y-b[3]*s/2,b[2]*s,b[3]*s)}
const dreamAt=f=>{const p=pos(f),k=Math.max(1,.6/cam.z);return{x:p.x+34*k,y:p.y-Math.min(hOf(f),inside(f)?170:400)-74*k,k}};
function drawDreams(){for(const f of dreams()){const q=dreamAt(f),L=nextP(f),i=L[Math.floor(T/1.6+f.id)%L.length],t=[...f.t];t[i]++;const k=q.k,b=Math.sin(T*2.4+f.id)*4*k;g.save();g.translate(q.x,q.y+b);g.fillStyle='#fff8e6';g.strokeStyle=INK;g.lineWidth=5*k;for(const[x,y,r]of[[-44,66,8],[-30,50,13]]){g.beginPath();g.arc(x*k,y*k,r*k,0,7);g.stroke();g.fill()}
 for(const st of[1,0]){g.beginPath();for(const[x,y,r]of[[0,0,46],[-34,8,28],[34,8,28],[-20,-24,28],[20,-24,28]]){g.moveTo(x*k+r*k,y*k);g.arc(x*k,y*k,r*k,0,7)}st?g.stroke():g.fill()}
 fitArt(f.k,t,0,-4*k,84*k,72*k,1);txt('?',0,-4*k,40*k,'#ffd23c');g.restore()}}
const pc_hitA=hitA;hitA=(x,y)=>{if(!drag)for(const f of dreams()){const q=dreamAt(f);if(Math.hypot(x-q.x,y-q.y)<54*q.k)return f}return pc_hitA(x,y)};
const pc_trip=drawTripWorld;drawTripWorld=function(){pc_trip();if(started&&!demo&&!window.BOT)drawDreams()};
