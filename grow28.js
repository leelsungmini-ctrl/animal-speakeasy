// 경험치로 자라기 (v28). 많이 쓴 친구일수록 경험치를 모으고, 그걸로 3단과 4단을 배워요. 다 더한 경험치로 술집 레벨이 오르고 새 친구가 찾아와요.
// 숫자는 GROWTH만 고치면 돼요.
const GROWTH={
 pool:12,far:.12,      // 한 시간을 버티면 나눠 갖는 경험치, 밤이 하나 뒤로 갈수록 늘어나는 비율
 win:2,wall:1.5,lose:.5, // 밤을 이기면 몇 시간어치를 더, 벽을 60% 넘게 지키면 또 더, 졌을 때 그 시간의 절반
 cost:{2:50,3:150,4:200}, // 3단, 4단, 5단을 배우는 값
 lv:18,                // 술집 레벨 L에 필요한 총 경험치 = lv*(L-1)*(L+2)
 friend:{ele:{lv:5},fla:{lv:7},axo:{lv:9},she:{hood:2,pos:0},squ:{hood:2,pos:3},mol:{hood:3,pos:0},bat:{hood:3,pos:3}}, // 새 친구가 오는 때
};
const PAW='<svg class="paw" viewBox="0 0 32 32" aria-label="경험치"><g stroke="#1d1210" stroke-width="2.2" fill="#ffd23c"><path d="M16 15q8 1 8 8t-8 6q-8 1-8-6t8-8z"/><circle cx="6.5" cy="13.5" r="3.6"/><circle cx="12.6" cy="7" r="3.7"/><circle cx="19.6" cy="7" r="3.7"/><circle cx="25.6" cy="13.5" r="3.6"/></g></svg>';
const LOCK28='아직 못 배웠어요',ALL28=()=>[...CORE,...Object.keys(GROWTH.friend)];
const poolOf=f=>GROWTH.pool*(1+GROWTH.far*f),own28=()=>[...(trip.duck||S&&S.roster&&S.roster.includes('duck')?CORE:ROSTER0),...pets()];
const wanted28=f=>{let s=0;for(let i=0;i<f;i++)s+=poolOf(i)*8;return s}; // f번째 밤까지 왔다면 이만큼은 모았을 거예요
const lvNeed=l=>{const m=Math.min(l,D33.lvFlat);return GROWTH.lv*(m-1)*(m+2)+D33.lvStep*(l-m)},lvOf=s=>{let l=1;while(lvNeed(l+1)<=s)l++;return l};
// ---------- 저장: trip.gx = {xp:{동물:남은 것}, tot:{동물:모은 것}, sum, know:{배운 모습}, tip:{비법}, nw:[방금 온 친구]} ----------
function gx(){const t=trip;if(t.gx)return t.gx;const q=t.gx={xp:{},tot:{},sum:0,know:{},tip:{},nw:[]};
 // 예전부터 하던 사람: 이긴 밤만큼 경험치를 채우고, 이미 본 모습은 배운 것으로 해요
 const won=Object.keys(t.star||{}).map(n=>farOf(+n)+1),far=Math.max(0,...won,t.run&&t.run.night!=null?farOf(t.run.night):0);
 if(!window.BOT){catchUp(far);const know=(k,p,n)=>{for(let i=2;i<=n;i++)q.know[k+p+i]=1};for(const id in evSeen){const m=/^(\D+)(\d)(\d)$/.exec(id);if(m)know(m[1],+m[2],+m[3])}
  let s=null;try{s=JSON.parse(localStorage.getItem(SAVE))}catch(e){}for(const f of[...((t.run||{}).carry||{}).an||[],...(s&&s.an||[])])if(f&&f.t)f.t.forEach((n,p)=>know(f.k,p,n));for(const k of t.jobs||[])know(k,JOBS[k].p,3);
  for(const c of t.caps||[]){if(c=='norm'){const k=Object.keys(JOBS).find(k=>!cards().includes(k));if(k){t.jobs=[...cards(),k];know(k,JOBS[k].p,3)}}else{const k=(c=='sky'?SKYP:c=='deep'?DEEPP:PETS).find(k=>!pets().includes(k));if(k)join28(k)}}}
 t.caps=[];return q}
function catchUp(far){const q=trip.gx,E=wanted28(far)*.9;if(q.sum>=E)return;const L=own28(),each=E/Math.max(4,L.length);for(const k of L){const a=each-(q.tot[k]||0);if(a>0){q.tot[k]=(q.tot[k]||0)+a;q.xp[k]=(q.xp[k]||0)+a}}q.sum=Math.max(q.sum,E)}
const xpOf=k=>Math.floor(gx().xp[k]||0),know28=(k,p,n)=>n<2||!!gx().know[k+p+n];
const free28=()=>!S||S.rich||demo||!!S.day;
// ---------- 새 친구 ----------
function join28(k){if(pets().includes(k))return;trip.pets=[...pets(),k];const q=trip.gx;q.nw.push(k);if(S&&S.roster&&!S.roster.includes(k)&&!S.rich)S.roster.push(k);if(trip.run&&trip.run.roster&&!trip.run.roster.includes(k))trip.run.roster.push(k);
 // 늦게 온 친구도 금방 따라오게
 const m=Math.max(0,...Object.values(q.tot))*.35;if((q.tot[k]||0)<m){q.xp[k]=(q.xp[k]||0)+m-(q.tot[k]||0);q.tot[k]=m}}
const came28=k=>{const u=GROWTH.friend[k];if(u.lv)return lvOf(gx().sum)>=u.lv;const h=HOODS[u.hood];if(!h)return false;const at=trip.run&&trip.run.night!=null?farOf(trip.run.night):-1;return u.pos?h.nights.some((n,i)=>i>=u.pos-1&&wonN(n))||at>=farOf(h.nights[u.pos]):!!(u.hood==2?trip.sky:trip.deep)||at>=farOf(h.nights[0])};
function meet28(){for(const k in GROWTH.friend)if(!pets().includes(k)&&came28(k))join28(k)}
// ---------- 경험치 나누기: 절반은 함께한 만큼, 절반은 활약한 만큼 ----------
function share28(P){const L=S.an.filter(f=>!f.gone);if(!L.length||free28())return null;const q=gx(),d=f=>Math.max(0,f.dmgSum-(f.xd||0)),out=L.filter(f=>!inside(f)),av=out.length?out.reduce((a,f)=>a+d(f),0)/out.length:1,act=f=>inside(f)?av*.8:d(f),sum=L.reduce((a,f)=>a+act(f),0)||1,g={};
 for(const f of L){g[f.k]=(g[f.k]||0)+P*(.5/L.length+.5*act(f)/sum);f.xd=f.dmgSum}
 const l0=lvOf(q.sum);S.xg=S.xg||{};for(const k in g){q.xp[k]=(q.xp[k]||0)+g[k];q.tot[k]=(q.tot[k]||0)+g[k];q.sum+=g[k];S.xg[k]=(S.xg[k]||0)+g[k]}if(tip28('b3'))q.sum+=P*.1;
 if(window.BOT)botLearn();const l1=lvOf(q.sum);meet28();return{g,up:l1>l0?l1:0}}
const can28=k=>{const q=[];for(let p=0;p<3;p++)for(const n of[2,3])if(!know28(k,p,n)&&know28(k,p,n-1)){q.push([p,n]);break}return q};
const ready28=k=>can28(k).some(([,n])=>xpOf(k)>=GROWTH.cost[n])||jobReady(k);
const jobReady=k=>!gx().know[k+'5']&&[0,1,2].every(i=>know28(k,i,3))&&xpOf(k)>=GROWTH.cost[4];
function learn28(k,p,n){const q=gx(),c=GROWTH.cost[n];if(xpOf(k)<c)return false;if(n==4){if(q.know[k+'5']||![0,1,2].every(i=>know28(k,i,3)))return false;q.know[k+'5']=1}else{if(know28(k,p,n)||!know28(k,p,n-1))return false;q.know[k+p+n]=1}q.xp[k]-=c;if(!window.BOT)setTrip(trip);return true}
function botLearn(){for(const k of new Set(S.an.map(f=>f.k)))for(let i=0;i<4;i++){const m=[0,0,0];for(const f of S.an)if(f.k==k)f.t.forEach((v,p)=>m[p]=Math.max(m[p],v));const L=can28(k).sort((a,b)=>b[1]-a[1]||(ULT[k].p==b[0])-(ULT[k].p==a[0])||m[b[0]]-m[a[0]]);if(!L.length||xpOf(k)<GROWTH.cost[L[0][1]]||!learn28(k,...L[0]))break}}
// ---------- 밤 안에서 ----------
const fresh28=()=>{if(!window.BOT){const t=getTrip();if(t&&Object.keys(t).length)trip=t}gx()};
function hour28(){fresh28();const r=share28(poolOf(farOf(S.night)));if(!r)return;if(tip28('w3'))S.wall=Math.min(wallMax(),S.wall+wallMax()*.05);if(window.BOT)return;setTrip(trip);
 const seen={};let one=0;for(const f of S.an){if(seen[f.k]||f.mv)continue;seen[f.k]=1;const p=pos(f),v=Math.round(r.g[f.k]||0);if(v)say(p.x,p.y-hOf(f)-46,`경험 +${v}`,{c:'#ffe07a',size:28,t:2.2,vy:-16});if(!one&&S.an.some(q=>q.k==f.k&&[0,1,2].some(i=>canUp(q,i)==LOCK28&&xpOf(f.k)>=GROWTH.cost[q.t[i]+1]))){one=1;talk(f,'새 모습을 배울래요!')}}
 if(r.up)banner(`술집 레벨 ${r.up}!`,trip.gx.nw.length?`${FRIENDS[trip.gx.nw.at(-1)].name}, 새 친구가 왔어요`:'비법을 하나 배울 수 있어요',{t:2.6})}
const g_upd=update;update=function(dt){const c=N&&!N.clear;g_upd(dt);if(c&&N&&N.clear>0&&!over)hour28()};
function end28(win){if(!S||free28()||S.xEnd)return;S.xEnd=1;fresh28();const P=poolOf(farOf(S.night)),k=win?1+GROWTH.win+(S.wall/wallMax()>=CHAL?GROWTH.wall:0):GROWTH.lose,l0=lvOf(gx().sum);share28(P*k);S.xLv=lvOf(gx().sum)>l0;if(!window.BOT)setTrip(trip)}
const row28=()=>{const g=S.xg||{},L=Object.keys(g).sort((a,b)=>g[b]-g[a]).slice(0,5);if(!L.length)return null;const e=document.createElement('div');e.className='xpr';e.innerHTML=L.map(k=>`<div class="${ready28(k)?'rd':''}"><canvas width="150" height="150" data-k="${k}"></canvas><b>${PAW}+${Math.round(g[k])}</b>${ready28(k)?'<em>배울 수 있어요</em>':''}</div>`).join('');return e};
function dress28(win){const B=$('#dlg .bx');if($('#dlg').hidden||!B||B.querySelector('.xpr'))return;const r=row28(),w=B.lastElementChild;if(!r||!w)return;w.before(r);for(const c of r.querySelectorAll('canvas'))thumb(c,c.dataset.k,[0,0,0]);
 for(const o of B.querySelectorAll('button'))if(/^친구 수첩/.test(o.textContent))o.remove();const b=document.createElement('button');b.textContent=g_cap()?'친구 수첩 !':'친구 수첩';if(r.querySelector('.rd'))b.className='grn';b.onclick=()=>{const save=[...B.childNodes],c=B.className;friends28(r.querySelector('.rd canvas')?.dataset.k,()=>{const D=$('#dlg .bx');D.className=c;D.replaceChildren(...save);D.scY=0;D.style.translate='';slideAll();const n=row28();if(n){r.replaceWith(n);for(const c of n.querySelectorAll('canvas'))thumb(c,c.dataset.k,[0,0,0])}})};w.append(b)}
const g_won=nightWon;nightWon=function(){end28(true);g_won();if(!window.BOT&&!S.rich)dress28(1)};
const g_lose=lose;lose=function(){const w=over;if(!w)end28(false);g_lose();if(!window.BOT&&!w&&over&&!S.rich)dress28(0)};
award=function(){return''};
const g_begin=begin;begin=function(s,...a){g_begin(s,...a);S.xEnd=0;if(!s.xg)S.xg={};if(free28())return;if(!window.BOT)fresh28();else gx();if(!S.solo){catchUp(farOf(S.night)*(window.BOT?1:.7));meet28()}if(!window.BOT)setTrip(trip)};
const g_can=canUp;canUp=function(f,p){const w=g_can(f,p);if(w||free28())return w;return know28(f.k,p,f.t[p]+1)?'':LOCK28};
if(window.BOT||1){window.awardSim=(run)=>{run.pets=[...pets()];run.cards=[]}}
// ---------- 동물 창: 아직 못 배운 모습 ----------
const g_panel=panel;panel=function(){g_panel();if(!sel||!sel.f||free28())return;const f=sel.f,P=$('#panel'),x=xpOf(f.k);[...P.querySelectorAll('.path')].forEach((e,i)=>{if(canUp(f,i)!=LOCK28)return;const n=f.t[i]+1,c=GROWTH.cost[n],ok=x>=c,L=e.querySelectorAll(':scope>.ds'),d=L[L.length-1];e.classList.remove('lock','off');e.classList.add('l28');e.classList.toggle('main',f.t[i]==Math.max(...f.t));
  const b=document.createElement(ok?'button':'div');b.className=ok?'lrn':'xpb';b.innerHTML=ok?`배우기<small>${PAW}${c}</small>`:`<i style="width:${Math.min(100,x/c*100)}%"></i><span>${PAW}${x}/${c}</span>`;if(ok)b.onclick=()=>{fresh28();if(learn28(f.k,i,n)){Snd.play('evolve');const p=pos(f);puff(p.x,p.y-90,18,STARC,{v:320,r:15,k:'star'});panel()}else Snd.play('no')};d.replaceWith(b);
  const cv0=e.querySelector('canvas'),t=[...f.t];t[i]++;cv0.getContext('2d').clearRect(0,0,cv0.width,cv0.height);thumb(cv0,f.k,t);cv0.classList.toggle('sh28',!ok)})
 if(PH)slideAll()};
// ---------- 친구 수첩: 누구를 얼마나 키웠는지, 무엇을 배울지 ----------
const when28=k=>{const u=GROWTH.friend[k];return k=='duck'?'첫째 밤을 지키면 와요':u.lv?`술집 레벨 ${u.lv}에 와요`:`${HOODS[u.hood].name||['','','하늘','땅속'][u.hood]}${u.pos?' 넷째 밤':''}이 열리면 와요`};
function friends28(k0,back){trip=getTrip();gx();setTrip(trip);S=S||fresh();const q=gx(),L=ALL28(),own=own28();let k=k0&&own.includes(k0)?k0:own.find(ready28)||own[0];const l=lvOf(q.sum),a=lvNeed(l),b=lvNeed(l+1),done=()=>back?back():closeD();
 box(`<h1>친구 수첩</h1><div class="lv28"><b>술집 레벨 ${l}</b><div class="xpb"><i style="width:${(q.sum-a)/(b-a)*100}%"></i><span>${Math.floor(q.sum-a)}/${b-a}</span></div><button id="tp28">비법 노트${pts28()?` <u>${pts28()}</u>`:''}</button></div><div class="fb28"><div class="fl28">${L.map(k=>`<button data-k="${k}" class="${own.includes(k)?'':'no'}" aria-label="${own.includes(k)?FRIENDS[k].name:'아직 안 온 친구'}"><canvas width="140" height="140"></canvas>${own.includes(k)&&ready28(k)?'<u></u>':''}</button>`).join('')}</div><div class="fr28"></div></div>`,[[back?'돌아가기':'닫기',done]]);$('#dlg .bx').classList.add('bx28');
 $('#tp28').onclick=()=>tips28(()=>friends28(k,back));
 const show=()=>{const R=$('.fr28'),have=own.includes(k),F=FRIENDS[k];for(const b of document.querySelectorAll('.fl28 button'))b.classList.toggle('on',b.dataset.k==k);
  if(!have){R.innerHTML=`<div class="wait28"><canvas width="360" height="360" class="sh28"></canvas><div><h2>???</h2><p>${when28(k)}</p></div></div>`;thumb(R.querySelector('canvas'),k,[0,0,0]);return}
  const x=xpOf(k);R.innerHTML=`<div class="hd28"><h2>${F.name}</h2><span>${TRAIT[k].one}</span><b>${PAW}${x}</b></div>`+[0,1,2].map(p=>{const P=pathOf(k,p),J=JOBS[k]&&JOBS[k].p==p,cell=(n,t,name,ok,op)=>{const c=GROWTH.cost[n];return`<div class="c28 ${ok?'ok':op?'':'far'}"><canvas width="170" height="170" data-t="${t}" ${n==4?'data-j="1"':''} class="${ok||op&&x>=c?'':'sh28'}"></canvas><span>${ok||op?name:'???'}</span>${ok?'':op&&x>=c?`<button data-l="${p},${n}">배우기 ${PAW}${c}</button>`:`<em>${PAW}${c}</em>`}</div>`},T=n=>{const t=[0,0,0];t[p]=n;return t.join('')};
   return`<div class="r28">${cell(1,T(1),P.t[0],true)}${cell(2,T(2),P.t[1],know28(k,p,2),true)}${cell(3,T(3),P.t[2],know28(k,p,3),know28(k,p,2))}${J?cell(4,T(3),JOBS[k].name,cards().includes(k),know28(k,p,3)):''}</div>`}).join('');
  for(const c of R.querySelectorAll('canvas'))c.dataset.j?thumbJob(c,k):thumb(c,k,[...c.dataset.t].map(Number));for(const b of R.querySelectorAll('[data-l]'))b.onclick=()=>{const[p,n]=b.dataset.l.split(',').map(Number);trip=getTrip();if(learn28(k,p,n)){Snd.play('evolve');if(n==4&&S.jobs&&!S.rich)S.jobs=nightJobs();const u=document.querySelector(`.fl28 [data-k="${k}"] u`);if(u&&!ready28(k))u.remove();show()}else Snd.play('no')}};
 for(const b of document.querySelectorAll('.fl28 button')){thumb(b.firstChild,b.dataset.k,[0,0,0]);b.onclick=()=>{k=b.dataset.k;Snd.play('pick');show()}}show()}
// 새 친구가 온 날
function hello28(back){const q=gx(),k=q.nw.shift();if(!k)return back();setTrip(trip);box(`<h1>새 친구가 왔어요!</h1><div class="hi28"><div class="ray"></div><canvas width="420" height="420"></canvas><div><h2>${FRIENDS[k].name}</h2><p>${TRAIT[k].one}</p><p>${TRAIT[k].why}</p></div></div>`,[['반가워요',()=>hello28(back)]]);thumb($('.hi28 canvas'),k,[0,0,0]);Snd.play('win')}
gacha=function(back){trip=getTrip();gx();trip.caps=[];meet28();setTrip(trip);back?back():friends28()};
const g_rumor=rumor;rumor=function(...a){if(!window.BOT){trip=getTrip();if(trip.run){gx();trip.caps=[];meet28();setTrip(trip);if(trip.gx.nw.length){if(!started)$('#title').hidden=true;S=S||fresh();over=true;return hello28(()=>rumor(...a))}}}return g_rumor(...a)};
// 첫 화면과 저녁 소문의 단추
const g_cap=()=>own28().some(ready28)||pts28()>0;
capsuleBtn=back=>[[g_cap()?'친구 수첩 !':'친구 수첩',()=>friends28(null,back)]];
$('#tG').onclick=()=>{Snd.init();friends28()};
const g_title=titleUI;titleUI=function(){g_title();if(window.BOT)return;const t=$('#tG'),n=$('#title').classList.contains('new');if(!n){gx();setTrip(trip)}t.textContent=!n&&g_cap()?'친구 수첩 !':'친구 수첩'};
