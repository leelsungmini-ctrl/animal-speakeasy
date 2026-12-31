// 키운 친구가 다음 밤에도 남아요. 밤이 끝날 때 배치, 진화, 벽 무기를 여행 저장(trip.run)에 넣고 다음 밤에 이어 놓아요.
// KEEP.mode  all = 이사 전까지 모두 남음, best = 가장 활약한 친구 하나만, minus = 모두 남지만 진화가 한 단계씩 내려감, none = 예전처럼 모두 새로
// KEEP.mul[방식][밤] = [첫 시간, 마지막 시간]의 적 힘. 이어 온 친구가 있는 밤에만 곱해요 (첫째 밤과 항구 첫째 밤은 새로 시작이라 없음)
const KEEP={mode:'all',ref:{1:3000,2:8500,4:5500,5:13000},mul:{all:{1:[2.3,1.6],2:[4.2,4],4:[3.4,3],5:[3,2.4]},best:{1:[1,1],2:[1,1],4:[1,1],5:[1,1]},minus:{1:[1,1],2:[1,1],4:[1,1],5:[1,1]},none:{}}};
// 지금 밤의 술집에서 남길 것. 이사하는 밤(2)과 마지막 밤(5) 뒤에는 새 술집이라 남기지 않아요
function carryOf(){if(KEEP.mode=='none'||S.solo||S.rich||lastOf(S.night))return null;
 let L=S.an.map(f=>({k:f.k,t:[...f.t],slot:f.slot,paid:f.paid,ep:f.ep,u:f.u,fav:f.fav,face:f.face,kills:f.kills,nights:(f.nights||0)+1,dmg:f.dmgSum}));
 if(KEEP.mode=='best')L=L.sort((a,b)=>b.dmg-a.dmg).slice(0,1);
 if(KEEP.mode=='minus')for(const f of L)f.t=f.t.map(v=>Math.max(0,v-1));
 for(const f of L)delete f.dmg;const all=KEEP.mode!='best';
 return{an:L,guns:all?{...S.guns}:{},gk:all?{...S.gk}:{},gl:all?JSON.parse(JSON.stringify(S.gl)):{},finK:{...S.finK}}}
// 새 밤을 열기 직전에 이어 놓기 (trip.js의 go가 불러요)
function applyCarry(s,r){const c=r.carry;if(!c||!c.an.length)return;s.carried=c.an.length;s.worth=worth(c);
 s.an=c.an.map(f=>Object.assign(mkA(f.k,f.slot),{t:[...f.t],paid:f.paid,ep:f.ep||0,u:Math.min(.5,f.u??.5),face:f.face||1,kills:f.kills||0,nights:f.nights,...(f.fav?{fav:f.fav}:{})}));
 if(s.an.length==1){const t=s.team,k=['capy','cat',...t].find(k=>t.includes(k)&&k!=s.an[0].k),b=['s:1:0','r:1,1:0'].find(q=>q!=s.an[0].slot);if(k){const f=mkA(k,b);f.paid=FRIENDS[k].cost;s.an.push(f)}}
 Object.assign(s,{guns:{...c.guns},gk:{...c.gk},gl:JSON.parse(JSON.stringify(c.gl)),finK:{...c.finK}});for(const id in s.gk)if(s.gk[id]=='can')s.gs[id]=[CANSHOT,s.guns[id]==3?CANSHOT:0];if(Object.keys(s.guns).length)s.sec=true}
// 이어 온 친구들의 값어치(산 값 + 진화 값 + 벽 무기). KEEP.ref보다 적으면 적도 그만큼 덜 세져요. 조금만 키운 사람이 막히지 않게
const worth=c=>c.an.reduce((a,f)=>a+(f.paid||0)-(f.ep||0)+grownOf(f),0)+Object.keys(c.guns).reduce((a,id)=>{for(let l=0;l<c.guns[id];l++)a+=ARMS[c.gk[id]][l].cost;return a},0),full=()=>Math.min(TOWN>1?1:1.15,(S.worth||0)/(KEEP.ref[S.night]||1));
const keepMul=()=>{const q=S.carried&&!S.solo&&(KEEP.mul[KEEP.mode]||{})[S.night];return q?(1+(q[0]+(q[1]-q[0])*Math.min(1,S.hour/(NIGHTS[S.night].hours.length-1))-1)*full())*easeOf():1};
// 같은 밤에 두 번 넘게 지면 질 때마다 적이 12%씩 약해져요 (가장 많이 40%까지). 이어 온 친구들은 바꿀 수 없으니 막히지 않게
const easeOf=()=>{const n=(trip.run||{}).lose||0;return Math.max(.2,.86**Math.min(n,3)*.76**Math.max(0,n-3))}; // 질 때마다 조금씩 약해지고, 세 번 넘게 지면 더 빨리. 아무도 한 밤에 갇히지 않게
const k_lose=lose;lose=function(){const was=over;k_lose();if(was||!over||window.BOT||S.solo||S.rich||S.endless||!S.carried)return;trip=getTrip();if(!trip.run)return;trip.run.lose=(trip.run.lose||0)+1;setTrip(trip);if(trip.run.lose>0){const p=document.createElement('p');p.textContent='식물들도 지쳤어요. 다시 하면 조금 약하게 와요';$('#dlg .bx>div:last-child').before(p)}};
const k_heat=heatMul;heatMul=()=>k_heat()*keepMul();
const k_won=nightWon;nightWon=function(){const c=carryOf(),solo=S.solo,n=S.night;k_won();if(window.BOT||solo||S.rich)return;trip=getTrip();if(trip.run){trip.run.carry=c;setTrip(trip)}
 const b=[...document.querySelectorAll('#dlg .bx>div:last-child button')].find(b=>b.textContent=='다음 밤으로');if(b)b.onclick=()=>carryUI(c,n)};
// ---------- 무엇이 남고 무엇이 새로 시작할까 ----------

function carryUI(c,n){const mv=lastOf(n),r=trip.run,L=c?c.an:[],G=c?Object.keys(c.guns).filter(k=>c.guns[k]):[],rooms=Object.keys(S.rooms).length,ups=Object.values(S.rlv||{}).length,m=L.reduce((a,f)=>f.t.reduce((x,y)=>x+y)>a.t.reduce((x,y)=>x+y)?f:a,L[0]||{t:[0]});
 const it=(p,t)=>`<li><img src="${src(p)}" alt="">${t}</li>`;
 box(`<h1>${mv?'이삿짐을 싸요':'내일도 그대로예요'}</h1><div class="kp"><div><h2>${mv?'함께 가요':'남아요'}</h2>${L.length?`<div class="ka">${L.slice(0,14).map((f,i)=>`<canvas width="150" height="150" data-i="${i}"></canvas>`).join('')}${L.length>14?`<em>+${L.length-14}</em>`:''}</div><p>친구 ${L.length}마리가 ${KEEP.mode=='minus'?'제자리에서, 한 단계 쉬었다가':'제자리에 그대로'} 있어요${L.length&&m.t.some(v=>v)?'.<br>제일 많이 자란 친구: '+nick(m):''}</p>`:''}<ul>${mv?it('i_coin','함께한 친구들과 배운 기술'):''}${G.length?it('gun1',`벽 무기 ${G.length}개`):''}${mv?'':it('i_wood',`방 ${rooms}개${ups?`, 업그레이드 ${ups}곳`:''}, 나무 ${S.ing.wood}조각`)}${it('i_whiskey','별, 조합 도감, 단골의 이야기')}</ul></div><div class="nw"><h2>새로 시작해요</h2><ul>${mv?it('sign','동물 배치와 진화, 방과 벽 무기'):''}${it('i_coin',`오렌지 (내일은 ${NIGHTS[nextOf(n)].coins}개로 시작)`)}${it('i_beer','담가 둔 술, 포도와 보리')}${it('man3','단골의 부탁과 건배 잔')}</ul>${!mv&&L.length?'<p>친구들이 자란 만큼 식물도 더 세게 와요</p>':''}</div></div>`,[[mv?HOODNAME(nextOf(n))+'로 가기':'다음 밤으로',rumor]]);
 for(const e of document.querySelectorAll('.ka canvas')){const f=L[+e.dataset.i];thumb(e,f.k,f.t)}}
// 저녁 소문 창: 이미 있는 친구를 알려 줘요
const k_rumor=rumor;rumor=function(){k_rumor();const c=trip.run&&trip.run.carry;if(!c||!c.an.length||$('#dlg').hidden)return;for(const p of document.querySelectorAll('#dlg .bx>p'))if(/데려갈|함께해요/.test(p.textContent))p.textContent=`친구 ${c.an.length}마리가 이미 술집에 있어요. 오늘 새로 부를 수 있는 친구를 고르세요`;for(const b of document.querySelectorAll('.pickA button')){const k=c.an.filter(f=>f.k==b.dataset.k).length;if(k){const e=document.createElement('i');e.textContent=`${k}마리 있음`;b.append(e)}}};
