// 술집 안 일, 떼 보너스, 재료, 떠나보내기 (v23). 숫자는 WORK만 고치면 돼요.
const WORK={
 bab:[4.5,3.2,2.6,1.3],cups:[1,1,2,3], // 뱁새: 연사 단계마다 몇 초에 몇 잔
 other:10,step:.92,pay:.75,                    // 다른 친구: 10초에 한 잔, 진화 한 단계마다 8% 빨라져요. 술값은 75%만 받아 와요 (뱁새와 직접 건넬 때는 제값)
 sup:[1,1],                            // 10초마다 저절로 오는 포도와 보리
 lack:6,help:2,                        // 포도나 보리가 lack개보다 적으면 그쪽을 help개 더
 swap:6,                               // 한쪽이 이만큼 더 많으면 적이 모자란 쪽을 떨어뜨려요
};
// ---------- 재료 ----------
function supply23(){const I=S.ing;I.grape+=WORK.sup[0];I.barley+=WORK.sup[1];const late=1+Math.floor(Object.keys(S.rooms).filter(k=>S.rooms[k]=='brew').length/2);for(const k of['grape','barley'])if(I[k]<WORK.lack)I[k]+=WORK.help*late}
function drop23(i){if(i!='grape'&&i!='barley'||demo)return i;const I=S.ing,o=i=='grape'?'barley':'grape';return I[i]-I[o]>WORK.swap?o:i}
// ---------- 배달: 술집 안의 모든 친구가 날라요 ----------
const serveT=f=>(f.k=='bab'?WORK.bab[f.t[0]]:WORK.other*WORK.step**pts(f))/flock(f.k)/(tip28('b2')?1.12:1);
const w_work=workA;workA=function(f,s,dt,p){w_work(f,s,dt,p);if(!N||demo||Lesson.on)return;f.dl=Math.max(0,(f.dl??1.5)-dt);if(f.dl>0)return;let n=f.k=='bab'?WORK.cups[f.t[0]]:1,did=0;
 for(const id of Object.keys(S.guests).filter(i=>{const q=S.guests[i];return!q.out&&!q.wait&&q.in>=1&&S.stock[q.want]>0}).sort((a,b)=>S.guests[a].pat-S.guests[b].pat)){const q=S.guests[id];if(!n||S.stock[q.want]<1)continue;n--;did=1;const c=gpos(id);shots.push({k:'serve',d:q.want,sx:p.x,sy:p.y-90,x:p.x,y:p.y-90,tx:c.x,ty:c.y-120,t:0,dur:.5,id,by:f});q.wait=1;S.stock[q.want]--;f.at=.3;f.face=Math.sign(c.x-p.x)||1}
 if(did)f.dl=serveT(f)};
function served23(p){const c=S.coins,f=p.by;served(p.id,p.d,f&&f.k!='bab'?WORK.pay:1);if(f){const w=f.wS=f.wS||{n:0,c:0};w.n++;w.c+=Math.max(0,S.coins-c)}}
// 다음 배달까지 차오르는 잔 표시
function drawWork(f){if(!N||demo||f.mv||f.ko>0||!inside(f))return;const p=pos(f),k=Math.max(1,.52/cam.z),r=21*k,x=p.x-bodyOf(f)*.55,y=p.y-Math.min(hOf(f),190)-r*.2,u=1-clamp((f.dl||0)/serveT(f),0,1),b=u>=1?1+.07*Math.sin(T*7+f.id):1;g.save();g.translate(x,y);g.scale(b,b);g.fillStyle='#3d1b0a';g.strokeStyle=INK;g.lineWidth=5*k;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.fill();g.strokeStyle=u>=1?'#8fe05a':'#ffd23c';g.lineWidth=5*k;g.beginPath();g.arc(0,0,r-2*k,-1.57,-1.57+6.28*u);g.stroke();im('i_beer',0,0,.13*k,{c:1});g.restore()}
// ---------- 떼 보너스 ----------
let flT=0,flK='';const flP=k=>Math.round((flock(k)-1)*100),flNext=k=>Math.round(FLOCK*100*Math.min(typeof PAIR34=='undefined'?5:PAIR34.flock,nOf(k)));
function flockShow(k){flK=k;flT=T+3;for(const f of S.an)if(f.k==k){const p=pos(f);ring(p.x,p.y-hOf(f)/2,150,'#ff9a3c',.6,12)}}
const flOn=f=>nOf(f.k)>1&&(flK==f.k&&T<flT||sel&&sel.f&&sel.f.k==f.k||drag&&drag.on&&(drag.k||drag.f&&drag.f.k)==f.k);
function drawFlock(f){if(f.mv||f.fly||!flOn(f))return;const p=pos(f),k=Math.max(1,.62/cam.z),s=`떼 +${flP(f.k)}%`;txt(s,p.x,p.y+22*k,21*k,'#ffb43a')}
const w_drawA=drawA;drawA=function(f){w_drawA(f);if(NOSH||!started||!S||!S.an.includes(f))return;drawWork(f);drawFlock(f)};
const w_ui=ui;ui=function(){w_ui();if(!S||!started)return;for(const e of document.querySelectorAll('.fc')){const k=e.dataset.k;let q=e.querySelector('.fk');if(!q){q=document.createElement('span');q.className='fk';e.append(q)}set(q,nOf(k)?`떼 +${flNext(k)}%`:'')}};
const w_card=traitCard;traitCard=function(k){w_card(k);const n=nOf(k);$('#tcard>div').insertAdjacentHTML('beforeend',`<span class="fk2">${n?`데려오면 떼 ${n+1}마리. ${FRIENDS[k].name} 모두 공격 +${flNext(k)}%`:'같은 친구를 더 데려오면 모두 세져요'}</span>`)};
// ---------- 동물 창: 밖에서 하는 일과 안에서 하는 일을 나란히, 떼, 떠나보내기 ----------
const secT=v=>v<3?v.toFixed(1):Math.round(v);
let sellQ=0;const w_panel=panel;panel=function(){w_panel();if(!sel||!sel.f)return;const f=sel.f,P=$('#panel'),F=FRIENDS[f.k],inn=inside(f),n=nOf(f.k),h=P.querySelector('.hd p');
 h.className='io';h.innerHTML=`<span class="${inn?'':'on'}"><b>밖</b>${TRAIT[f.k].one}</span><span class="${inn?'on':''}"><b>안</b>${secT(serveT(f))}초마다 배달. ${F.jobD}</span>${inn&&f.wS?`<span class="ws">오늘 ${f.wS.n}잔 날라서 ${won(f.wS.c)} 벌었어요</span>`:''}${n>1?`<span class="fk3"><b>떼 ${n}</b>모두 공격 +${flP(f.k)}%, 배달도 빨라요</span>`:''}`;P.querySelector('.hd').append(h);
 const nu=P.querySelector('.hd .num');if(nu)nu.textContent=`물리친 식물 ${f.kills}`;
 const b=$('#sellb');if(b){const v=Math.round(f.paid*.7),t=`떠나보내기 +${v}`;b.textContent=t;b.onclick=()=>{if(sellQ!=f.id){sellQ=f.id;b.textContent=`정말 보낼까요? +${v}`;b.classList.add('red');Snd.play('pick');setTimeout(()=>{if(sellQ==f.id){sellQ=0;if(b.isConnected){b.textContent=t;b.classList.remove('red')}}},3000);return}sellQ=0;sell(f)};if(PH)P.querySelector('.hd').append(b.closest('.sl'))}if(PH)slideAll()};
