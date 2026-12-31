// 세 밤 여행: 저녁 소문과 동물 고르기, 단골 부탁, 비, 고구마 덩굴, 조합 도감. 숫자와 글은 data.js의 NIGHTS, RAIN, PULL, REQS에 있어요.
const HR=()=>NIGHTS[S.night].hours,raining=()=>!!(started&&!demo&&S&&(NIGHTS[S.night].rain||tw('rain'))&&!S.endless);
const nightDread=()=>clamp((posOf(S.night)*.95+S.hour*(S.night==2?.42:.12))/9,0,1);
// ---------- 저장: 여행(trip)은 밤이 끝날 때, 밤 안의 상태는 game.js의 save가 시간마다 ----------
const TRIP='animal-speakeasy-trip';
let getTrip=()=>{try{return JSON.parse(localStorage.getItem(TRIP))||{}}catch(e){return{}}};const setTrip=t=>{try{localStorage.setItem(TRIP,JSON.stringify(t))}catch(e){}};
let trip={};
// 밤이 바뀌어도 남는 것
const keep=()=>({night:S.night,rooms:S.rooms,rlv:S.rlv,built:S.built,wood:S.ing.wood,roster:S.roster,met:S.met,coach:S.coach,log:S.log});
function learn(key){if(window.BOT||demo)return;trip=getTrip();trip.book=trip.book||{};if(!trip.book[key]){trip.book[key]=1;setTrip(trip)}}
function newTrip(){trip=getTrip();trip.run={night:0,rooms:fresh().rooms,rlv:{},built:0,wood:START.ing.wood,roster:trip.duck?[...CORE,...pets()]:[...ROSTER0],met:{},coach:trip.duck?9:0,log:[]};setTrip(trip);wipe();trip.duck?rumor():go(ROSTER0)}
const wipe=()=>{try{localStorage.removeItem(SAVE+(started&&S&&S.solo?'-solo':''))}catch(e){}};
function resume(){const s=load();trip=getTrip();s?begin(s):trip.run?rumor():newTrip()}
function titleUI(){trip=getTrip();const s=load(),n=s?s.night:trip.run?trip.run.night:-1;$('#tC').hidden=n<0;if(n>=0)$('#tC').textContent='이어 하기: '+NIGHTS[n].name;const c=n<0?null:$('#tN');if(c){c.className='';c.textContent='처음부터';$('#tC').className='red'}}
// 고른 동물로 밤을 시작해요. 동전은 새로, 방과 키운 친구는 그대로 (keep.js)
function go(team){const r=trip.run,D=NIGHTS[r.night],s=fresh();Object.assign(s,{night:r.night,rooms:{...r.rooms},rlv:{...r.rlv},built:r.built,roster:[...r.roster],team:[...team],met:{...r.met},jobs:nightJobs(),sec:hoodI(r.night)>0,coach:r.coach,log:[...r.log],coins:D.coins});s.ing.wood=Math.max(r.wood,START.ing.wood);for(const k in D.ing)s.ing[k]+=D.ing[k];s.found={...(trip.book||{})};s.log[r.night]={team:[...team],req:[]};applyCarry(s,r);begin(s);S.wall=wallMax();save();ui();banner(D.title,D.rain?'불은 약하고 얼음은 세요':'준비되면 영업 시작',{t:2.8})}
// 처음 두 친구는 공짜: 튼튼한 친구는 거리, 하나는 술집 안
function starters(){const t=S.team,a=t.includes('cat')?'cat':t.includes('capy')?'capy':t[0],b=t.includes('capy')&&a!='capy'?'capy':t.find(k=>k!=a);for(const[k,s]of[[a,'s:1:0'],[b,'r:1,1:0']]){const f=mkA(k,s);f.paid=FRIENDS[k].cost;S.an.push(f)}for(const f of S.an)f.hp=st(f).hp}
// ---------- 저녁 소문 ----------
function strip(n){return`<div class="trip">${NIGHTS.map((D,i)=>i/3>>0!=n/3>>0?"":`<div class="${D.rain?'rain':i%3==2?'last':''} ${i==n?'now':i<n?'done':'todo'}">${D.name}<small>${i<=n?D.title:'???'}</small><img src="${src(D.pic)}" alt=""></div>`).join('')}</div>`}
function box(h,b,wide=1){dialog(h,b);$('#dlg .bx').classList.toggle('wide',!!wide)}
let choice=[];
function rumor(){trip=getTrip();const r=trip.run;if(!r)return newTrip();S=S||fresh();const D=NIGHTS[r.night],all=r.roster,n=pickN(r.night);if(!started){$('#title').hidden=true}over=true;Snd.mode('day');wipe();
 const last=(r.log[r.night]||{}).team;choice=(last||teamGuess(all,n)).filter(k=>all.includes(k)).slice(0,n);
 box(`<h1>${D.name}: ${D.title}</h1>${strip(r.night)}<div class="say"><img src="${src('man'+(D.man??[1,4,2,8,1,2][r.night]))}" alt=""><div><b>"${D.rumor}"</b><span>${D.rule}</span></div></div>${all.length>n?`<p>오늘 데려갈 친구 ${n>3?'넷':'셋'}을 고르세요</p>`:'<p>오늘은 이 친구들이 함께해요</p>'}${starGoal(r.night)}<div class="pickA">${all.map(k=>`<button data-k="${k}"><canvas width="190" height="190"></canvas>${FRIENDS[k].name}<small>${FRIENDS[k].role}</small></button>`).join('')}</div>`,[['문 열러 가기',()=>{if(choice.length<n){Snd.play('no');return}go(all.filter(k=>choice.includes(k)))}],['조합 도감',()=>book(rumor)],...capsuleBtn(rumor)]);jobRow();
 const mark=()=>{for(const b of document.querySelectorAll('.pickA button'))b.classList.toggle('on',choice.includes(b.dataset.k));const g=$('#dlg .bx>div:last-child .red');g.disabled=choice.length<n;g.textContent=choice.length<n?`${n-choice.length}마리 더 골라요`:'문 열러 가기'};
 for(const b of document.querySelectorAll('.pickA button')){thumb(b.querySelector('canvas'),b.dataset.k,[0,0,0]);b.onclick=()=>{const k=b.dataset.k;if(choice.includes(k)){if(all.length>n)choice=choice.filter(q=>q!=k)}else if(choice.length<n)choice.push(k);else{Snd.play('no');return}Snd.play('pick');mark()}}mark()}
// ---------- 단골 부탁 ----------



const wallK=()=>S?(S.req.rich?.5:1)*(S.req.fire?.7:1)*(S.heat>4?.8:1)*wallC():1;
const canBrew=k=>true,ingOf=(k,v)=>k=='wine'&&S.req.wine?1:v;
// 손님은 지금 빚을 수 있는 술만 시켜요
function wantOf(d){if(S.night<1&&S.hour<1&&d=='whiskey')d='beer';return canBrew(d)||S.stock[d]>0?d:d=='beer'?'wine':'beer'}
function reqJobs(j){const q=S.req;if(q.rich)j.price*=2;if(q.cheers)j.price*=.7}
function reqSt(f,s,P){const q=S.req;if(q.family)s.dmg*=nOf(f.k)>2?1.6:.75;if(q.roof){if(P.ty=='u'){s.dmg*=1.35;s.range*=1.35}if(P.ty=='s')s.hp*=.7}if(q.brawl){if(P.ty=='s'){s.hp*=2;s.dmg*=1.3}if(P.ty=='u')s.range*=.75}if(q.ice&&f.k=='duck')s.freeze=Math.min(.9,s.freeze+.3);return s}
// 비와 얼음 부탁이 피해에 주는 영향
function weather(e,d,o){const w=raining();if(o.fire)d*=(w?RAIN.fire:1)*(S.req.ice?.5:1);if(o.cold){if(w)d*=RAIN.cold;}return d}
// 불장난: 불타던 적이 쓰러지면 옆으로 옮겨붙어요
function reqKill(e,o){if(!S.req.fire||!(e.burn>0||o&&o.fire))return;for(const q of near(e.x,e.y-40,230,e.route=='t'?'t':'g').slice(0,4)){q.burn=Math.max(q.burn,2.6);parts.push({x:e.x,y:e.y-e.h/2,vx:(q.x-e.x)*2.4,vy:-160,g:300,life:0,max:.42,r:20,c:'#ff8a1e',k:'flame'})}ring(e.x,e.y-30,200,'#ff8a1e',.3,12);if(e.max>60*mul())for(const q of near(e.x,e.y-40,170,e.route=='t'?'t':'g'))if(q!==e&&!q.dead)q.hp-=Math.min(q.hp-1,18*mul()**.6)}
// ---------- 고구마 덩굴꾼 ----------
const roofs=()=>S.an.filter(f=>pos(f).ty=='u'&&!f.ko&&!f.mv);
function cutVine(e){if(!e.pull)return;const p=pos(e.pull.f);say((e.x+p.x)/2,(e.y+p.y)/2-60,'덩굴이 끊겼다!',{c:'#b8ffb0',size:36,t:1.3});puff((e.x+p.x)/2,(e.y+p.y)/2,12,LEAFC,{v:240,r:12,k:'shard'});Snd.play('slap');e.pull=null;e.pc=PULL.cd*.7}
function yamStep(e,dt){e.pc=(e.pc??.6)-dt;const u=e.pull;if(u){if(!S.an.includes(u.f)||pos(u.f).ty!='u'||u.f.ko){e.pull=null;return false}u.t+=dt;e.at=.1;if(u.t>=PULL.t)yank(e,u.f);return true}
 const X=ext(1),d=e.side>0?e.x-X[1]:X[0]-e.x;if(e.pc>0||d>PULL.r)return false;const L=roofs().filter(f=>!en.some(q=>q.pull&&q.pull.f==f)).sort((a,b)=>Math.abs(pos(a).x-e.x)-Math.abs(pos(b).x-e.x));if(!L.length)return false;e.pull={f:L[0],t:0};Snd.play('wave');talk(L[0],'어, 어어?');if(!S.found.yam){S.found.yam=1;if(!window.BOT)bn={a:'고구마를 기절시키면 덩굴이 끊겨요',b:'',t:0,max:3.4,sm:1}}return true}
function yank(e,f){e.pull=null;e.pc=PULL.cd;const a=pos(f),s=SL.filter(s=>s.ty=='s'&&s.side==e.side&&!at(s.id)).sort((p,q)=>Math.abs(p.x-CX)-Math.abs(q.x-CX))[0];Snd.play('wall');shake=Math.max(shake,14);tally(f);f.buff=null;f.fly=f.las=null;if(!s){ko(f);say(a.x,a.y-190,'털썩!',{c:'#ff9a7a',size:40,t:1.5});return}f.slot=s.id;f.mv={x:a.x,y:a.y,t:0};f.enter=0;f.lock=0;f.stun=PULL.stun;f.hp-=st(f).hp*.2;if(f.hp<=0)f.hp=1;S.st.yank=(S.st.yank||0)+1;say(s.x,s.y-210,'끌려 내려왔어요! 다시 옥상으로 옮겨요',{c:'#ff9a7a',size:32,t:2.2});jobs()}
function drawTripWorld(){for(const e of en){if(!e.pull||e.dead)continue;const p=pos(e.pull.f),u=clamp(e.pull.t/(PULL.t*.3),0,1),x0=e.x-e.side*46,y0=e.y-e.h*.75,tx=lerp(x0,p.x,u),ty=lerp(y0,p.y-60,u),mx=(x0+tx)/2+e.side*60,my=Math.min(y0,ty)-90+Math.sin(T*26)*(u<1?0:9);g.save();g.lineCap='round';for(const[w,c]of[[24,INK],[14,'#6c9436'],[5,'#a4c456']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx,my,tx,ty);g.stroke()}if(u>=1){g.lineWidth=20;g.strokeStyle=INK;g.beginPath();g.ellipse(p.x,p.y-56,58,22,0,0,7);g.stroke();g.lineWidth=11;g.strokeStyle='#6c9436';g.stroke();const v=(e.pull.t/PULL.t);rr(p.x-60,p.y-208,120,18,9);g.fillStyle=INK;g.fill();rr(p.x-56,p.y-204,112*v,10,5);g.fillStyle='#ff7a4a';g.fill()}g.restore()}}
// ---------- 비 ----------
const DR=Array.from({length:120},(_,i)=>[(i*379.7)%1760,(i*211.3)%1000,.7+((i*7)%10)/14]);
function drawRain(){const fall=REDUCE?0:T;g.save();g.lineCap='round';g.strokeStyle='#c8dcff';for(const q of[0,1]){g.globalAlpha=q?.42:.2;g.lineWidth=q?3:2;g.beginPath();DR.forEach(([x,y,v],i)=>{if(i%2!=q)return;const Y=(y+fall*1500*v)%1000-60,X=(x-fall*330*v%1760+3520)%1760-60;g.moveTo(X,Y);g.lineTo(X-11*v,Y+50*v)});g.stroke()}g.restore();
 const y=toS(0,G+14).y;if(y>0&&y<H){g.save();g.strokeStyle='#dbe8ff';g.lineWidth=2.5;for(let i=0;i<16;i++){const t=(T*2.2+i*.37)%1,k=Math.floor(T*2.2+i*.37);const x=((k*7919+i*2371)%1700)-40;g.globalAlpha=(1-t)*.6;g.beginPath();g.ellipse(x,y+(i%4)*7,4+t*18,1.5+t*5,0,0,7);g.stroke()}g.restore()}}
// 들어준 부탁을 왼쪽 위에 보여 줘요

// ---------- 밤이 끝나면 ----------
const teamT=l=>l.team.map(k=>FRIENDS[k].name).join(', '),reqT=l=>l.req.length?l.req.map(k=>REQS[k].name).join(', '):'부탁 없음';
function nightWon(){if(S.solo)return soloWon();over=true;Snd.mode('day');Snd.play('win');const D=NIGHTS[S.night],m=[...S.an].sort((a,b)=>b.dmgSum-a.dmgSum)[0],l=S.log[S.night]=S.log[S.night]||{team:S.team,req:[]};l.best=S.st.best?`${S.st.bestN} ${won(S.st.best)}`:'';l.top=m?nick(m):'';if(window.BOT)return;if(D.gift.duck&&!S.roster.includes('duck'))S.roster.push('duck');const end=nextOf(S.night)==null,first=D.gift.duck&&!getTrip().duck;trip=getTrip();const seen=trip.run&&trip.run.seen;trip.run={...keep(),night:nextOf(S.night),seen};if(D.gift.duck)trip.duck=1;const caps=starRow(S.night)+award(S.night);if(lastOf(S.night)&&!end)moveOn(S);if(end){trip.wins=(trip.wins||0)+1;trip.run=null}setTrip(trip);wipe();const bk=Object.keys(trip.book||{}).filter(k=>k.includes('_')).length;
 const head=`${m?`<div class="say" style="justify-content:center"><canvas id="mv" width="260" height="260" style="width:150px;height:150px"></canvas><div><b>오늘의 으뜸: ${l.top}</b><span>물리친 식물 ${won(S.st.kills)} · 판 술 ${S.st.sold}잔${l.best?'<br>가장 센 한 잔: '+l.best:''}<br>조합 도감 ${bk} / ${Object.keys(COMBO).length*3}</span></div></div>`:''}`;
 if(!end){box(`<h1>${D.name}을 버텼어요!</h1>${strip(nextOf(S.night))}${head}${first||!D.gift.duck?`<div class="say"><div style="width:130px;text-align:center">${D.giftPic=='duck'?'<canvas id="gv" width="220" height="220" style="width:126px;height:126px"></canvas>':`<img src="${src(D.giftPic)}" alt="" style="width:130px;height:128px;object-fit:contain">`}</div><div><b>${D.giftT}</b><span>${D.giftD}</span></div></div>`:''}${caps}<p>${lastOf(S.night)?MOVET(S.night):KEEP.mode=='none'?'지은 방과 친구들은 그대로 남아요. 진화와 오렌지는 내일 새로 시작해요':'키운 친구들은 내일도 함께해요'}</p>`,[...capsuleBtn(rumor),['다음 밤으로',rumor],['오늘은 여기까지',()=>{closeD();toTitle()}]]);if($('#gv'))thumb($('#gv'),'duck',[0,0,0])}
 else{const keepS=S;box(`<h1>${ENDT(S.night)}</h1>${head}${caps}<table style="margin:6px auto;font-size:22px;text-align:left;border-spacing:16px 4px">${S.log.map((l,i)=>[l,i]).sort((a,b)=>farOf(a[1])-farOf(b[1])).map(([l,i])=>l?`<tr><td style="color:#7a2230">${NIGHTS[i].name}</td><td>${teamT(l)}</td><td>${reqT(l)}</td></tr>`:'').join('')}</table><p>이번엔 다른 친구, 다른 부탁으로 버텨 볼까요?</p>`,[...capsuleBtn(()=>startTown(townOf(keepS.night))),[HOODNAME(keepS.night)+' 다시 하기',()=>startTown(townOf(keepS.night))],['끝없는 새벽 계속하기',()=>{closeD();S=keepS;over=false;S.endless=1;S.hour=HR().length-1;N={clear:GAP,mul:1,q:[],D:{},gt:2,sup:9,t:0};ui()}],['밤 지도',()=>mapUI()]])}
 if(m&&$('#mv'))thumb($('#mv'),m.k,m.t)}
function toTitle(){started=false;over=false;N=null;en=[];$('#hud').hidden=true;$('#title').hidden=false;titleUI()}
// ---------- 조합 도감 ----------
const gwa=s=>(s.charCodeAt(s.length-1)-44032)%28?'과':'와',eul=s=>(s.charCodeAt(s.length-1)-44032)%28?'을':'를';
function book(back){trip=getTrip();const b=trip.book||{},L=[];for(const f in COMBO)for(const d in COMBO[f])L.push([f,d]);const n=L.filter(([f,d])=>b[f+'_'+d]).length;
 box(`<h1>조합 도감 ${n} / ${L.length}</h1><p>친구에게 술을 먹이거나 건배하면 채워져요</p><div class="book">${L.map(([f,d])=>{const k=b[f+'_'+d];return`<div class="${k?'':'no'}"><canvas width="170" height="170" data-k="${f}"></canvas><img src="${src('i_'+d)}" alt="${DRINKS[d].name}">${k?COMBO[f][d][0]:'???'}<small>${k?COMBO[f][d][1]:FRIENDS[f].name+gwa(FRIENDS[f].name)+' '+DRINKS[d].name}</small></div>`}).join('')}</div>`,[['닫기',()=>back?back():closeD()]]);for(const c of document.querySelectorAll('.book canvas'))thumb(c,c.dataset.k,[0,0,0])}
// 땅굴이 비어 있는데 감자가 벽을 치면 크게 알려요
let warnT=-99;function tunnelWarn(e){if(e.route!='t'||window.BOT||T-warnT<9||S.an.some(f=>pos(f).ty=='t'&&pos(f).side==e.side&&!f.ko))return;warnT=T;banner(`${e.side>0?'오른쪽':'왼쪽'} 땅굴이 비었어요!`,'친구를 땅굴 자리로 옮겨 감자를 막으세요',{t:2.8});Snd.play('cans')}
