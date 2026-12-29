// 별과 밤 지도, 소문 등급, 별난 식물, 오늘의 밤, 다음 무리 예고, 전체 보기. 숫자와 글은 stars_data.js에 있어요.
// S.solo=1이면 밤 지도에서 고른 한 밤(여행 저장과 따로), S.heat=소문 등급, S.tw=오늘의 밤 규칙들, S.day=날짜
const ARR=[];
function tw(k){return!!(S&&S.tw&&S.tw.includes(k))}
function heatMul(){const h=S.heat||0;return HMUL[h]*(S.night==0?1+.16*h:1)} // 첫 밤은 등급을 올려도 너무 쉬워서 더 가파르게. 둘째 밤은 갑자기 어려워서 여행에서만 조금 약하게
function gapOf(){return S.heat>3?GAP/2:GAP}
function calm(){return!N||!N.hitT||T-N.hitT>3} // 벽을 맞는 동안에는 저절로 안 나아요 (밤이 안 끝나던 문제)
function starN(){return Object.values(trip.star||{}).reduce((a,v)=>a+v.reduce((x,y)=>x+y,0),0)}
const wonN=n=>!!(trip.star&&trip.star[n]);
function waves(w){return w.map(q=>{q=[...q];if(tw('flip')&&TOWN!=1)q[2]=q[2]=='R'?'L':q[2]=='L'?'R':q[2];if(tw('small')&&!['boss','galleon','canbot'].includes(q[0])){q[1]=Math.round(q[1]*1.6);q[4]/=1.6}return q})}
function endWave(n){const a=[['barley',30,'B',0,.3],['grape',10+n,'B',2,1],['grape',8,'B',8,1,1],['potato',8,'B',5,1.5],['oak',4+n,'B',10,2.4]];if(TOWN!=1)return a;const b=[[['corn',6+n,'B',4,1.6]],[['olives',4+(n>>1),'B',4,2.4]],[['canbot',1+(n>>2),'B',2,4],['balloon',4,'B',8,2]],[['grape',10+n,'R',4,.7,'sw'],['corn',4,'L',6,2]]][n%4];return[a[0],n%2?a[1]:a[2],n%2?a[3]:a[4],...b]}
// ---------- 끝나지 않는 밤 막기 ----------
// 마지막 무리가 온 뒤 오래 버티면 식물들이 열받아서 점점 세게 벽을 쳐요. low=이번 밤에 벽이 가장 낮았던 비율
let RAGET=100;const s_arms=stepArms;stepArms=function(dt){s_arms(dt);const l=S.wall/wallMax();if(l<(S.st.low??1))S.st.low=l;if(N.q.length||N.clear)N.endT=N.t;const o=N.t-(N.endT||0)-(N.ship?60:0)-RAGET;if(o>0&&en.length){if(!N.rage){Snd.play('charge');banner('식물들이 단단히 열받았어요!','점점 빨라지고 벽을 세게 쳐요',{t:3});for(const e of en)if(!ENEMY[e.k].fix)e.sp*=1.6}N.rage=1+o/15;for(const e of en)if(!isPart(e)){e.stun=Math.min(e.stun,.4);e.fear=0}
 // 그래도 안 끝나면 식물이 지쳐서 차례로 쓰러져요. 어떤 시간도 끝없이 이어지지 않게 하는 마지막 장치
 if(o>60){if(!N.tired){N.tired=1;banner('식물들이 지쳤어요','오래 버틴 보람이 있어요',{t:3})}if((N.tiredT=(N.tiredT||0)+dt)>1){N.tiredT=0;for(const e of [...en])if(!isPart(e)&&!e.dead){e.arm=0;hurt(e,e.max*.12,{})}}}}};
const s_hitWall=hitWall;hitWall=function(e,D){s_hitWall(e,D*(N&&N.rage||1))};
// ---------- 별난 식물 ----------
const oddN=()=>(S.endless?1:S.night>0&&S.hour>1?1:0)+(S.heat>0?1:0)+(S.heat>2?1:0)+(tw('odd')?3:0)+(S.req.hunt?2:0);
const s_start=startHour;startHour=function(){const o=N;s_start();if(N&&N!==o)N.odd=oddN()};
const s_spawn=spawn;spawn=function(k,side,cl){const e=s_spawn(k,side,cl);if(!e||demo||!N)return e;const D=ENEMY[k],grow=(h,s)=>{e.hp*=h;e.max*=h;if(e.armAt)e.armAt*=h;e.s*=s;e.h*=s;e.w*=s};
 if(!D.fix&&k!='boat'){if(tw('big')){grow(1.5,1.22);e.sp*=.8}if(tw('small')&&!D.big&&k!='boss')grow(.6,.82)}
 if(S.heat>4&&isBig(e)&&!D.fix)grow(1.3,1.04);
 if(N.odd>0&&ELOK.includes(k)&&Math.random()<.45){N.odd--;const q=pick(Object.keys(ELITE)),E=ELITE[q];e.el=q;grow(E.hp,E.s);if(q=='fast')e.sp*=1.9;if(q=='bub')e.bub=e.max*.6;if(!S.found['el'+q]){S.found['el'+q]=1;if(!window.BOT&&!(trip.book||{})['el'+q]){learn('el'+q);bn={a:`${E.name} ${D.name}! ${E.d}`,b:'',t:0,max:3.6,sm:1}}}}return e};
const s_hurt=hurt;hurt=function(e,d,o={}){if(e.el&&!e.dead){if(e.el=='ice'){if(o.cold||o.ice||o.slow){o={...o,cold:0,ice:0,slow:0};d*=.5}if(o.fire)d*=1.5}
  if(e.el=='wet'){if(o.fire){o={...o,burn:0};d*=.35;e.burn=0}if(o.cold)d*=1.6}
  if(e.bub>0){e.bub-=d;if(o.brew||o.smash&&o.by&&o.by.k=='capy')e.bub=0;if(e.bub>0){e.hurt=.1;return}e.bub=0;ring(e.x,e.y-e.h/2,120,'#ffd8ea',.35,14);puff(e.x,e.y-e.h/2,16,['#fff','#ffd8ea'],{v:300,r:14,k:'foam'});Snd.play('pop');e.stun=Math.max(e.stun,.8)}}s_hurt(e,d,o);if(!ENEMY[e.k].fix&&e.k!='balloon')e.x=clamp(e.x,-90,WW+90)}; // 화면 밖으로 끝없이 밀려나지 않게
const s_kill=kill;kill=function(e,by,o){const arm=e.armAt,el=e.el,x=e.x,y=e.y;s_kill(e,by,o);if(!e.dead||arm)return;if(S.req.snack&&!e.jp&&Math.random()<.14)drops.push({i:Math.random()<.5?'pop':'olive',x,y:y-50,vx:rnd(-90,90),vy:-380,fy:y,t:0,d:.7});if(!el)return;const c=(el=='gold'?Math.round(28*mul()**.4):6)+(S.req.hunt?45:0);S.coins+=c;S.st.odd=(S.st.odd||0)+1;say(x,y-e.h-40,`별난 식물 +${c}`,{c:'#ffd23c',size:36,t:1.4});for(let i=0;i<(el=='gold'?8:2);i++)drops.push({i:'coin',x,y:y-40,vx:rnd(-220,220),vy:rnd(-520,-300),fy:y,t:0,d:rnd(.5,.9)})};
// 별난 식물은 검은 선은 살리고 색만 바꿔요
const ETC={};function elLook(e){const k=e.k+e.el;if(ETC[k])return ETC[k];const l=spl(e.k),c=document.createElement('canvas');c.width=l.c.width;c.height=l.c.height;const x=c.getContext('2d'),f=(o,a)=>{x.globalCompositeOperation=o;x.globalAlpha=a;x.fillStyle=ELITE[e.el].tint;x.fillRect(0,0,c.width,c.height)};x.drawImage(l.c,0,0);f('color',.85);f('soft-light',.8);if(e.el=='gold')f('screen',.28);x.globalCompositeOperation='destination-in';x.globalAlpha=1;x.drawImage(l.c,0,0);return ETC[k]={...l,c}}
// 별난 식물의 머리 장식
const s_drawE=drawE;drawE=function(e){s_drawE(e);if(!e.el||e.dead||e.jp||!vis(e.x))return;const x=e.x,y=e.y-e.h-26,a=hidden(e)?.25:1,q=Math.sin(T*5+e.ph)*3;g.save();g.globalAlpha=a;g.lineJoin='round';g.lineWidth=6;g.strokeStyle=INK;
 if(e.el=='gold'){g.fillStyle='#ffd23c';g.beginPath();g.moveTo(x-26,y+q);g.lineTo(x-30,y-28+q);g.lineTo(x-13,y-13+q);g.lineTo(x,y-34+q);g.lineTo(x+13,y-13+q);g.lineTo(x+30,y-28+q);g.lineTo(x+26,y+q);g.closePath();g.stroke();g.fill();g.fillStyle='#c0283c';g.beginPath();g.arc(x,y-9+q,5,0,7);g.fill()}
 if(e.el=='ice'){g.fillStyle='#d8f6ff';for(const[d,h]of[[-20,24],[0,40],[20,28]]){g.beginPath();g.moveTo(x+d-10,y+4);g.lineTo(x+d*1.2,y-h);g.lineTo(x+d+10,y+4);g.closePath();g.stroke();g.fill()}}
 if(e.el=='wet'){g.fillStyle='#8fa8d8';g.beginPath();g.arc(x-18,y-12,15,0,7);g.arc(x+18,y-12,15,0,7);g.arc(x,y-20,20,0,7);g.stroke();g.fill();g.fillStyle='#8adcff';for(let i=-1;i<2;i++){g.beginPath();g.ellipse(x+i*16,y+8+(T*50+i*17+90)%26,3.5,7,0,0,7);g.fill()}}
 if(e.el=='fast'){for(let i=0;i<3;i++){g.fillStyle='#ff9ab0';g.beginPath();g.arc(x+(i-1)*22+q*2,y-8-i*9+q,6+i*3,0,7);g.stroke();g.fill()}}
 if(e.bub>0){g.globalAlpha=a*.16;g.fillStyle='#ffd8ea';g.beginPath();g.ellipse(x,e.y-e.h*.5,e.h*.62+q,e.h*.68,0,0,7);g.fill();g.globalAlpha=a*.9;g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.fillStyle='#fff';g.beginPath();g.ellipse(x-e.h*.28,e.y-e.h*.82,12,7,-.7,0,7);g.fill()}g.restore()};
// ---------- 별로 열린 부탁과 오늘의 규칙 ----------
const s_reqJobs=reqJobs;reqJobs=function(j){s_reqJobs(j);if(tw('dry')||tw('gold'))j.price*=1.4};
const s_reqSt=reqSt;reqSt=function(f,s,P){s=s_reqSt(f,s,P);if(S.req.solo)s.dmg*=f.t.includes(3)?1.35:.8;return s};
const s_cheers=cheers;cheers=function(){const r=s_cheers();if(r&&S.req.mend)S.wall=Math.min(wallMax(),S.wall+wallMax()*.15);return r};
const s_fix=fix;fix=function(){if(S.req.mend)return no('오늘은 건배로만 고쳐요');s_fix()};
// ---------- 별 ----------
function starGoal(n){const s=(trip.star||{})[n]||[0,0,0];return`<p class="goal"><span class="st">${s.map(v=>v?'★':'<b>★</b>').join('')}</span> 별 도전: 벽을 늘 절반 넘게 지키기, ${GOALS[n].t}</p>`}
function starRow(n){trip.star=trip.star||{};const o=trip.star[n]||[0,0,0],w=[1,+((S.st.low??1)>=STAR2),+!!GOALS[n].ok()],q=o.map((v,i)=>v||w[i]),b=starN();trip.star[n]=q;const a=starN(),nw=[...Object.values(REQS).filter(r=>r.star>b&&r.star<=a).map(r=>`새 부탁 "${r.name}"`),...SIGNS.filter(s=>/^별 /.test(s.w)&&+s.w.match(/\d+/)[0]>b&&+s.w.match(/\d+/)[0]<=a).map(s=>`간판 "${s.n}"`)];
 return`<div class="stars">${['버티기',`벽을 늘 절반 넘게 지키기`,GOALS[n].t].map((t,i)=>`<div class="${q[i]?'on':''} ${q[i]&&!o[i]?'new':''}">${t}</div>`).join('')}</div>${nw.length?`<p class="goal">별 ${a}개! ${nw.join(', ')}이 열렸어요</p>`:''}`}
function endRecord(){if(!S.endless||window.BOT)return;trip=getTrip();if(S.endless>(trip.endBest||0)){trip.endBest=S.endless;setTrip(trip);banner('새 기록!',`끝없는 새벽 ${S.endless}`)}}
// ---------- 밤 지도 ----------
const today=()=>{const d=new Date();return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
function seeded(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function dailyOf(day){const r=seeded(day),L=NIGHTS.map((_,i)=>i).filter(wonN),n=L.length?L[r()*L.length|0]:0,t=townOf(n),mix=a=>{a=[...a];for(let i=a.length;--i>0;){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};const T0=mix(Object.keys(TWIST)).filter(k=>(TWIST[k].t==null||TWIST[k].t==t)&&(t<2||!RULES[k])).filter(k=>!(k=='rain'&&NIGHTS[n].rain)&&!(k=='fog'&&NIGHTS[n].fog)),a=T0[0],b=T0.slice(1).find(k=>TWIST[k].x!=a&&TWIST[a].x!=k);return{d:day,night:n,tw:[a,b],team:mix([...CORE,...(t?pets():[])]).slice(0,t?4:3)}}
let mapN=null,mapH=0;
function mapUI(n){trip=getTrip();S=S||fresh();const inS=started&&S.solo;if(inS){over=true;N=null;en=[]}else if(started)toTitle();const L=NIGHTS.map((D,i)=>i),top=L.filter(openN).sort((a,b)=>farOf(a)-farOf(b)).pop();if(n!=null)mapN=n;if(mapN==null||!openN(mapN))mapN=top??null;const h=(trip.heat||{})[mapN],mx=h==null?1:Math.min(5,h+1);mapH=Math.min(mapH,mx);
 const D=trip.daily=trip.daily&&trip.daily.d==today()?trip.daily:{...dailyOf(today()),n:(trip.daily||{}).n||0,done:0};setTrip(trip);
 box(`<h1>밤 지도 <span class="st">★ ${starN()} / ${allStars()}</span></h1><div class="map">${NIGHTS.map((D,i)=>{const w=openN(i),s=(trip.star||{})[i]||[0,0,0],q=(trip.heat||{})[i];return`<button data-n="${i}" ${w?'':'disabled'} class="${i===mapN?'on':''}"><img src="${src(D.pic)}" alt="">${w?D.short:'???'}<small>${w?(q?'등급 '+q+' 깸':HOODNAME(i)):'여행에서 먼저 이겨요'}</small><span class="st">${s.map(v=>v?'★':'<b>★</b>').join('')}</span></button>`}).join('')}</div>
 <div class="row2"><div>${mapN==null?'<h3>소문 등급</h3>여행에서 밤을 이기면 여기서 그 밤만 다시 도전할 수 있어요':`<h3>${NIGHTS[mapN].title}</h3>별 도전: ${GOALS[mapN].t}<br><span id="hb">${HEAT.map((_,i)=>`<button data-h="${i}" ${i>mx?'disabled':''} class="${i==mapH?'on':''}">${i||'보통'}</button>`).join('')}</span><br><span id="ht"></span>`}</div>
 <div><h3>오늘의 밤 ${D.done?'(성공!)':''}</h3>${NIGHTS[D.night].short} + <b style="font-weight:400">${D.tw.map(k=>TWIST[k].name).join(', ')}</b><br>${D.tw.map(k=>TWIST[k].d).join('. ')}<br>친구: ${D.team.map(k=>FRIENDS[k].name).join(', ')} · 지금까지 ${D.n}번<br>${wonN(0)?'<button id="dayB" class="red">오늘의 밤 열기</button>':'첫째 밤을 이기면 열려요'}</div></div>
 <div class="row2"><div><h3>가짜 간판</h3>${SIGNS.map((s,i)=>`<button data-s="${i}" ${s.ok()?'':'disabled'} class="${(trip.sign||0)==i?'on':''}">${s.ok()?s.n:s.w}</button>`).join('')}</div></div>`,[...(mapN==null?[]:[['이 밤 도전',()=>soloPick(mapN,mapH)]]),['첫 화면',()=>{closeD();toTitle()}]]);
 const ht=()=>{if($('#ht'))$('#ht').innerHTML=mapH?HEAT.slice(1,mapH+1).join('<br>'):'처음 이겼을 때와 같아요';for(const b of document.querySelectorAll('[data-h]'))b.classList.toggle('on',+b.dataset.h==mapH)};ht();
 for(const b of document.querySelectorAll('[data-n]'))b.onclick=()=>{Snd.play('pick');mapH=0;mapUI(+b.dataset.n)};for(const b of document.querySelectorAll('[data-h]'))b.onclick=()=>{mapH=+b.dataset.h;Snd.play('pick');ht()};
 for(const b of document.querySelectorAll('[data-s]'))b.onclick=()=>{trip.sign=+b.dataset.s;setTrip(trip);Snd.play('clink');mapUI()};if($('#dayB'))$('#dayB').onclick=()=>goSolo(D.night,0,D.team,D)}
// 한 밤만 도전할 때 친구 고르기
function soloPick(n,heat){const all=[...CORE,...(hoodI(n)>0?pets():[])],m=pickN(n);let c=(soloPick.last||teamGuess(all,m)).filter(k=>all.includes(k)).slice(0,m);
 box(`<h1>${NIGHTS[n].title} ${heat?'· 등급 '+heat:''}</h1><div class="say"><img src="${src(NIGHTS[n].pic)}" alt=""><div><b>${NIGHTS[n].rule}</b><span>${heat?HEAT.slice(1,heat+1).join('. '):'별 셋을 모아 보세요'}</span></div></div>${starGoal(n)}<p>데려갈 친구 ${m>3?'넷':'셋'}을 고르세요</p><div class="pickA ${all.length>5?'p7':''}">${all.map(k=>`<button data-k="${k}"><canvas width="190" height="190"></canvas>${FRIENDS[k].name}<small>${FRIENDS[k].role}</small></button>`).join('')}</div>`,[['문 열러 가기',()=>{if(c.length<m)return Snd.play('no');soloPick.last=c;goSolo(n,heat,all.filter(k=>c.includes(k)))}],['밤 지도',()=>mapUI(n)]]);
 const mk=()=>{for(const b of document.querySelectorAll('.pickA button'))b.classList.toggle('on',c.includes(b.dataset.k));$('#dlg .bx>div:last-child .red').disabled=c.length<m};for(const b of document.querySelectorAll('.pickA button')){thumb(b.querySelector('canvas'),b.dataset.k,[0,0,0]);b.onclick=()=>{const k=b.dataset.k;if(c.includes(k))c=c.filter(q=>q!=k);else if(c.length<m)c.push(k);else return Snd.play('no');Snd.play('pick');mk()}}mk()}
function soloState(n,heat,team,day){const D=NIGHTS[n],s=fresh(),P=PREB[n];Object.assign(s,{solo:1,heat:heat||0,tw:day?[...day.tw]:[],day:day?day.d:'',night:n,rooms:{...fresh().rooms,...P},built:Object.keys(P).length-(hoodI(n)>0?1:0),roster:[...CORE,...pets()],team:[...team],met:{},jobs:nightJobs(),sec:hoodI(n)>0,coach:9,log:[],coins:D.coins,found:{...(trip.book||{})}});for(const k in D.ing)s.ing[k]+=D.ing[k];if(s.tw.includes('dry'))s.stock={wine:0,beer:0,whiskey:0};return s}
function goSolo(n,heat,team,day){const s=soloState(n,heat,team,day);begin(s);S.wall=wallMax();save();ui();banner(NIGHTS[n].title,day?day.tw.map(k=>TWIST[k].name).join(' + '):heat?'소문 등급 '+heat:'별 셋에 도전해요',{t:2.8})}

function soloWon(){over=true;Snd.mode('day');Snd.play('win');if(window.BOT)return;trip=getTrip();const n=S.night,h=S.heat||0,day=S.day,row=day?'':starRow(n);if(day){const D=trip.daily;if(D&&D.d==day&&!D.done){D.done=1;D.n=(D.n||0)+1}}else{trip.heat=trip.heat||{};trip.heat[n]=Math.max(trip.heat[n]||0,h)}setTrip(trip);wipe();const m=[...S.an].sort((a,b)=>b.dmgSum-a.dmgSum)[0];
 box(`<h1>${day?'오늘의 밤 성공!':h?`등급 ${h}을 버텼어요!`:'버텼어요!'}</h1>${m?`<div class="say" style="justify-content:center"><canvas id="mv" width="260" height="260" style="width:140px;height:140px"></canvas><div><b>오늘의 으뜸: ${nick(m)}</b><span>물리친 식물 ${won(S.st.kills)} · 별난 식물 ${S.st.odd||0} · 판 술 ${S.st.sold}잔</span></div></div>`:''}${row}${day?`<p>지금까지 ${trip.daily.n}번 성공. 내일은 다른 규칙이 기다려요</p>`:''}`,[...(!day&&h<5?[[`등급 ${h+1} 도전`,()=>soloPick(n,h+1)]]:[]),['밤 지도',()=>mapUI()]]);if($('#mv'))thumb($('#mv'),m.k,m.t)}
// ---------- 간판 ----------
function drawSign(x,y){im('sign',x,y,.78);const q=SIGNS[trip.sign||0];if(!trip.sign||!IMG.sign)return;const m=ART.sign,s=.78,X=x+m[0]*s,Y=y+m[1]*s,w=m[2]*s,h=m[3]*s;rr(X+w*.075,Y+h*.13,w*.85,h*.36,6);g.fillStyle=q.c;g.fill();txt(q.n,X+w/2,Y+h*.315,Math.min(h*.27,w*.72/q.n.length),'#ffe7ae',{flat:1})}
// ---------- 다음 무리 예고 ----------
let foreK='';function foreUI(){const F=$('#fore'),D=!over&&!demo&&started&&!S.rich&&(!N||N.clear>0)?hourDef():null;F.hidden=!D||!!sel;if(!D)return;F.classList.toggle('low',!$('#coach').hidden);const G0={L:{},R:{},T:{},Tr:{}},add=(g,k,n)=>{G0[g][k]=(G0[g][k]||0)+n};for(const[k,n,s,,,c]of waves(D.w)){const t=/^potato|^bur$/.test(k)||c=='dig',f=(d,n)=>n&&add(t?(d=='R'?'Tr':'T'):c=='sw'?'Tr':d,k=='galleon'?'cane':k,n);if(s=='B'){f('R',Math.ceil(n/2));f('L',n>>1)}else f(s,n)}
 const nm={L:'왼쪽 거리',T:'왼쪽 땅굴',Tr:TOWN==1?'물길':'오른쪽 땅굴',R:TOWN==1?'오른쪽 부두':'오른쪽 거리',...TNAME[TOWN]},emp=g=>(g=='T'||g=='Tr')&&!S.an.some(f=>pos(f).ty=='t'&&pos(f).side==(g=='T'?-1:1));const h=['L','T','Tr','R'].filter(g=>Object.keys(G0[g]).length).map(g=>`<div class="${emp(g)?'em':''}">${nm[g]}<span>${Object.entries(G0[g]).map(([k,n])=>`<i><img src="${src(k)}" alt="${ENEMY[k].name}">${n}</i>`).join('')}</span>${emp(g)?'<small>지킬 친구가 없어요</small>':''}</div>`).join('')+(S.endless||!$('#coach').hidden?'':`<div>★ ${GOALS[S.night].t}<small>${GOALS[S.night].n()}</small></div>`);if(h!=foreK){foreK=h;F.innerHTML=h}}
const s_ui=ui;ui=function(){s_ui();foreUI()};
// ---------- 놓을 자리의 사거리 ----------
const s_slots=drawSlots;drawSlots=function(){s_slots();if(!started||demo)return;const f=drag&&drag.on&&hov?{k:drag.k||drag.f&&drag.f.k,t:drag.f?drag.f.t:[0,0,0],slot:hov.id,kills:0,hp:1}:sel&&sel.f&&!inside(sel.f)?sel.f:null;if(!f||!f.k||pos(f).ty=='r')return;const p=pos(f),r=st(f).range;if(!r)return;g.save();g.setLineDash([22,16]);g.lineDashOffset=-T*30;g.lineWidth=6;g.strokeStyle='#ffe9a0';g.globalAlpha=.75;g.beginPath();g.arc(p.x,p.y-70,r,0,7);g.stroke();g.globalAlpha=.07;g.fillStyle='#ffe9a0';g.fill();g.restore()};
// ---------- 전체 보기와 화살표 누르기 ----------
let wide=null;function wideView(){if(!started||demo)return;const h=HOMEZ();if(cam.tz>h*1.2){setV(1);homeCam()}else{cam.tz=h*1.75;cam.tx=CX+(PH?PHW:SHOPW)/2/cam.tz;cam.ty=G-(PH?150:210)}Snd.play('pick')} // 가까이 보기와 넓게 보기를 오가요
function arrowClick(x,y){if(!started||!N)return false;const a=ARR.find(q=>Math.hypot(q[0]-x,q[1]-y)<56);if(!a)return false;const X=ext(1);cam.tx=a[2]>0?X[1]+650:X[0]-650;cam.ty=1230;Snd.play('pick');return true}
$('#zi').insertAdjacentHTML('beforebegin','<button id="zw" aria-label="전체 보기"></button>');$('#zw').onclick=e=>{e.currentTarget.blur();wideView()};
addEventListener('keydown',e=>{if((e.key=='f'||e.key=='F'||e.key=='ㄹ')&&started&&!e.repeat)wideView()});
// ---------- 첫 화면 ----------
$('#tH').insertAdjacentHTML('afterend','<button id="tM">밤 지도</button>');$('#tM').onclick=()=>{Snd.init();mapUI()};
const s_toT=toTitle;toTitle=function(){texts=[];bub=[];bn=null;zones=[];shots=[];s_toT()};
const s_title=titleUI;titleUI=function(){s_title();const n=starN(),c=(trip.caps||[]).length;$('#tM').textContent=n?`밤 지도 ★${n}`:'밤 지도';$('#tG').textContent=c?`캡슐 열기 (${c})`:'캡슐';$('#title p').textContent=n?`별 ${n} / ${allStars()}${trip.endBest?` · 끝없는 새벽 최고 ${trip.endBest}`:''}`:'일곱 밤을 버티면 밤의 항구로 이사해요'};
$('#title .sm').prepend($('#tB'),$('#tG'));
