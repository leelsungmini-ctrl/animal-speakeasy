// 5단 합체의 화면 (v31): 동물 창, 합체 단추, 친구 수첩의 다섯째 메달, 첫 화면의 해 보기
const f5_nick=nick;nick=function(f){return five(f)?FIVE[f.k].n:f5_nick(f)};
// 예전 전직은 5단으로 바뀌었어요. 산 값은 한 번 돌려줘요
const f5_gx=gx;gx=function(){const q=f5_gx();if(!q.v5){q.v5=1;for(const k of trip.jobs||[])q.xp[k]=(q.xp[k]||0)+GROWTH.cost[4];trip.jobs=[];if(S&&S.jobs)S.jobs={}}return q};
const open5=k=>[0,1,2].every(p=>know28(k,p,3));
const f5_botL=botLearn;botLearn=function(){f5_botL();for(const k of new Set(S.an.map(f=>f.k)))if(!gx().know[k+'5']&&open5(k)&&xpOf(k)>=GROWTH.cost[4])learn28(k,1,4)};
// ---------- 동물 창 ----------
const row5=(k,L,btn)=>`<div class="m5 ${btn?'go':''}"><div class="tr5">${[0,1,2].map(p=>`<canvas width="150" height="150" data-m="${p}" class="${L[p]?'on':''}"></canvas>`).join('<i></i>')}<b></b><canvas width="190" height="190" data-m="5"></canvas></div>${btn?'<button class="red fu5">합체!</button>':`<span>갈래가 다른 4단 셋이 모이면 ${FIVE[k].n}</span>`}</div>`;
const paint5=(P,k,L)=>{for(const c of P.querySelectorAll('[data-m]')){const m=+c.dataset.m,t=[0,0,0];if(m==5)thumb(c,k,T5);else{t[m]=3;thumb(c,k,t)}if(m==5?!L.every(Boolean):!L[m])shade29(c,'#2a150c')}};
const f5_panel=panel;panel=function(){f5_panel();if(!sel||!sel.f||demo)return;const f=sel.f,k=f.k,P=$('#panel'),F=FIVE[k];if(!F)return;const A=P.querySelector('.path');if(!A)return;
 if(five(f)){for(const e of[...P.querySelectorAll('.path')].slice(1))e.remove();const c=document.createElement('div');c.className='c5';c.innerHTML=`<b class="t5">5단</b><p>${F.d}</p><div><b>${F.sg}</b><span>${F.sd}</span></div><div class="u"><b>${F.u}</b><span>${F.ud}</span></div>`;A.replaceWith(c);if(PH)slideAll();return}
 const L=lack5(k),T0=trio5(k),n=L.reduce((a,b)=>a+b,0);if(has5(k)||!n||!know5(k)&&!T0)return;const d=document.createElement('div');d.innerHTML=row5(k,L,!!T0&&know5(k));const e=d.firstChild;A.before(e);if(T0&&!know5(k))e.querySelector('span').textContent='친구 수첩에서 5단을 배우면 합칠 수 있어요';paint5(e,k,L);const B=e.querySelector('.fu5');if(B)B.onclick=()=>fuse5(k,f);if(PH)slideAll()};
// ---------- 합체 단추: 셋이 모이면 거리 위에 떠요 ----------
{const b=document.createElement('button');b.id='fuse5';b.hidden=true;b.innerHTML='<canvas width="220" height="200"></canvas><b>셋이 합체!</b>';$('#hud').append(b);let key='',t=0,was='';b.onclick=()=>{b.blur();if(key)fuse5(key)};
 const show=()=>{const L=started&&S&&!demo&&!over&&!FU&&!paused&&$('#dlg').hidden&&!Lesson.on?kinds5():[],k=sel?'':L[0]||'';b.hidden=!k;if(k&&k!=key){key=k;thumb(b.querySelector('canvas'),k,T5)}if(k&&k!=was){Snd.play('heart');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}was=k;if(k)key=k};
 const o=ui;ui=function(){o();show()};const u=update;update=function(dt){u(dt);if(!window.BOT&&(t-=dt)<=0){t=.4;show()}}}
// ---------- 첫 화면: 5단 해 보기 ----------
function tryFive(k){const s=fresh(),E=k=='cat'?'capy':'cat',Q=k=='bab'?'duck':'bab';Object.assign(s,{team:[...CORE],roster:[...new Set([...CORE,...PETS,k])],night:2,hour:3,rich:true,coins:6000,coach:9,les:99,sec:true,built:3,rooms:{'0,1':'lounge','1,1':'bar','2,1':'gym','1,-1':'brew','1,2':'onsen'},stock:{wine:5,beer:5,whiskey:5},ing:{grape:30,barley:30,wood:30,olive:3,pop:0}});begin(s,{rich:1});S.an=[];
 for(const[q,sl,p]of[[k,'s:1:0',0],[k,'s:1:1',1],[k,'s:-1:0',2],[E,'s:-1:1',0],[Q,'u:2:1',1]]){const f=mkA(q,sl);f.t[p]=3;f.u=1;f.tank=[];f.face=sl.includes('-1')?-1:1;S.an.push(f)}layout();for(const f of S.an)f.hp=st(f).hp;jobs();S.wall=wallMax();homeCam(1);ui()}
function pickFive(){const L=Object.keys(FIVE);if(typeof S=='undefined'||!S)S=fresh();box(`<h1>누구를 합쳐 볼까요?</h1><div class="pk5">${L.map(k=>`<button data-k="${k}"><canvas width="250" height="210"></canvas><b>${FIVE[k].n}</b></button>`).join('')}</div>`,[['닫기',closeD]]);$('#dlg .bx').classList.add('b5');for(const b of document.querySelectorAll('.pk5 button')){thumb(b.firstChild,b.dataset.k,T5);b.onclick=()=>{Snd.init();closeD();tryFive(b.dataset.k)}}}
{const u=$('#tU');u.insertAdjacentHTML('beforebegin','<button id="t5" class="red">5단 합체 해 보기</button>');$('#t5').onclick=()=>{Snd.init();pickFive()}}

// 다섯째 모습은 깜짝 선물이라, 직접 배우거나 합체해 본 뒤에 해 보기가 열려요 (v34)
{const o=titleUI;titleUI=function(){o();const t=getTrip(),k=(t.gx||{}).know||{};$('#t5').hidden=!(t.m5||Object.keys(k).some(q=>/5$/.test(q)))}}
