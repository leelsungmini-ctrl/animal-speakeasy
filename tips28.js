// 비법 노트 (v28): 술집 레벨이 오를 때마다 한 점. 한 번 배우면 모든 밤에 힘이 돼요. 그리고 노릴 적 고르기.
const TIPS28={
 a1:['단단한 코르크','공격 +4%','sword',1],a2:['몸 풀기','필살이 10% 빨리 차요','aim',2],a3:['가벼운 발','옮긴 뒤 4초만 기다려요','swirl',3],
 b1:['비상금','오렌지 40개 더 들고 시작','mug',1],b2:['빠른 쟁반','배달이 12% 빨라요','mug',2],b3:['소문난 집','술집 레벨이 10% 빨리 올라요','heart',3],
 w1:['두꺼운 벽돌','벽 +8%','shield',1],w2:['좋은 못','고치기 한 번에 두 배','shield',2],w3:['틈새 메우기','시간마다 벽 5% 회복','shield',3]};
const tip28=k=>!!(trip&&trip.gx&&trip.gx.tip&&trip.gx.tip[k])&&!free28();
const pts28=()=>{const q=gx();return all33()-Object.keys(q.tip).reduce((a,k)=>a+(TIPS28[k]?TIPS28[k][3]:0),0)};
function tips28(back){trip=getTrip();gx();const n=pts28();box(`<h1>비법 노트</h1><p>남은 점수 <b class="pt28">${n}</b>. 술집 레벨이 오르면 하나씩 생겨요</p><div class="tp28">${['a','b','w'].map((r,i)=>`<div><h2>${['싸움','술집','벽'][i]}</h2>${[1,2,3].map(j=>{const k=r+j,[t,d,ic,c]=TIPS28[k],on=trip.gx.tip[k],op=j==1||trip.gx.tip[r+(j-1)];return`<button data-k="${k}" class="${on?'on':op&&n>=c?'can':''}" ${on||!op||n<c?'disabled':''}>${PICS[ic]}<b>${t}</b><span>${d}</span><em>${on?'배웠어요':c+'점'}</em></button>`}).join('')}</div>`).join('')}</div>`,[['돌아가기',back||closeD]]);$('#dlg .bx').classList.add('bx28');
 for(const b of document.querySelectorAll('.tp28 [data-k]'))b.onclick=()=>{trip=getTrip();gx().tip[b.dataset.k]=1;setTrip(trip);Snd.play('evolve');tips28(back)}}
{const o=reqSt;reqSt=function(f,s,P){s=o(f,s,P)||s;if(tip28('a1'))s.dmg*=1.04;return s}}
{const o=stepRooms;stepRooms=function(dt){o(dt);if(!N||N.clear||over||!tip28('a2'))return;for(const f of S.an){const U=ultOf(f);if(U)f.u=Math.min(1,(f.u||0)+dt*.1/U.cd)}}}
{const o=move;move=function(f,s){o(f,s);if(tip28('a3'))for(const q of S.an)if(q.lock>4.9)q.lock=4}}
{const o=go;go=function(t){o(t);if(tip28('b1')){S.coins+=40;save();ui()}}}
{const o=wallMax;wallMax=()=>Math.round(o()*(tip28('w1')?1.08:1))}
{const o=fix;fix=function(){const w=S.wall;o();if(S.wall>w&&tip28('w2')){S.wall=Math.min(wallMax(),S.wall+(S.wall-w));ui()}}}
// ---------- 노릴 적 고르기 ----------
const AIM28=[['알아서'],['앞선 적',e=>-Math.abs(e.x-CX)+(e.climb?500:0)],['센 적',(e,p)=>e.hp-Math.hypot(e.x-p.x,e.y-p.y)*.001],['가까운 적',(e,p)=>-Math.hypot(e.x-p.x,e.y-e.h*.4-p.y)]];
let AF28=null;{const o=stepA;stepA=function(f,dt){AF28=f.aim28?f:null;try{o(f,dt)}finally{AF28=null}};const b=best;best=function(p,r,by){const a=AF28&&AIM28[AF28.aim28][1];return b(p,r,a?e=>{const v=by?by(e):0;return v<-1e6?v:a(e,p)}:by)}}
{const o=panel;panel=function(){o();if(!sel||!sel.f||demo)return;const f=sel.f,P=$('#panel');if(inside(f)||f.k=='capy'||S.les<9&&Lesson.on)return;const h=P.querySelector('.hd');if(!h||P.querySelector('.aim28'))return;const d=document.createElement('div');d.className='aim28';d.innerHTML='<span>먼저 노릴 적</span>'+AIM28.map((a,i)=>`<button data-i="${i}" class="${(f.aim28||0)==i?'on':''}">${a[0]}</button>`).join('');h.after(d);for(const b of d.querySelectorAll('button'))b.onclick=()=>{f.aim28=+b.dataset.i;Snd.play('pick');panel()};if(PH)slideAll()}}
