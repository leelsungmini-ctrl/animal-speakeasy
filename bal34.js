// 돈과 어려움 다시 맞추기 (v34). 숫자는 BAL34만 고치면 돼요.
const BAL34={
 fold:1.6,             // 술값 배수가 이만큼을 넘으면 그 위는 제곱근으로만 늘어요 (보너스를 겹쳐도 몇십 배가 되지 않게)
 full:[2200,1300],     // 하룻밤 술 판 돈이 [첫째 밤, 밤마다 더] 쯤 되면 손님 주머니가 얇아지기 시작해요
 least:.22,            // 아무리 많이 팔아도 술값은 이 밑으로 안 내려가요
 town:[1,1,1,1],       // 동네마다 위 돈에 곱하는 값
 kid:{from:{0:3,1:0,2:0},n:[6,1],sp:2.7,hp:3,s:.62,hit:.025}, // 꼬마 포도알: 친구를 지나쳐 벽으로 달려가요. from=동네마다 몇째 밤부터(0이 첫째), n=[한 시간에 몇, 밤마다 더], hit=벽을 깎는 몫
 arm:.25,              // 벽 무기(술통, 대포, 총)가 주는 피해에 곱하는 값. 동물 대신 벽 무기가 다 막아 버리지 않게
 armPat:.6,            // 순찰 밤에는 벽 무기만 안 들키니까 이만큼 제 힘을 내요
 crew:4,               // 벽 무기는 밖에 선 친구가 이만큼은 있어야 제 힘을 내요 (장전해 줄 친구). 적으면 그만큼 약해져요
 many:{from:4,part:.5,least:.3}, // 밖에 선 친구 가운데 같은 동물이 from마리 이상이고 part(절반)를 넘으면 그 동물들이 약해져요. 모두 같은 동물이면 least까지
 soft:{6:.75,1:.75,7:.75,8:.6}, // 골목에서 땅굴 감자의 체력에 곱하는 값. 땅굴을 못 막아 첫판에 지는 사람이 많아서
 softOak:{7:.7,8:.45}, // 땅굴 밤과 순찰 밤의 참나무 체력에 곱하는 값
 pow:{6:[0.45,0.48],1:[0.81,0.86],7:[0.27,0.29],8:[0.15,0.17],9:[0.97,1.06],2:[0.77,0.84],      // 골목
  3:[1.05,1.1],10:[1.65,1.8],4:[1.81,1.95],11:[1.78,1.96],12:[2.42,2.71],13:[1.21,1.33],5:[1.87,2.09],     // 항구
  20:[2.71,3.2],21:[3.94,4.67],22:[2.71,2.94],23:[3.3,3.9],24:[4.35,5.3],25:[10.05,12.63],26:[8.5,10.56],  // 하늘
  30:[2.88,3.33],31:[2.43,2.79],32:[2.35,2.7],33:[2.96,3.39],34:[3.17,3.7],35:[4.67,5.54],36:[3.89,4.57]},      // 땅속. 밤마다 적의 힘에 한 번 더 곱하는 [첫 시간, 마지막 시간]. 이어 온 친구가 있는 밤에만
};
const idx34=()=>{const h=HOODS.find(h=>h.nights.includes(S.night));return h?h.nights.indexOf(S.night):6};
const purse34=()=>{const c=(BAL34.full[0]+BAL34.full[1]*idx34())*(BAL34.town[TOWN]||1);return Math.max(BAL34.least,1/(1+((S.st.earn||0)/c)**2))};
{const o=served;served=function(id,k,pm=1){const q=S.guests[id];if(q&&!q.out&&started&&!S.rich&&!demo){const r=J.price*(q.m==5?1:GUESTS[q.m].pay)*seatPay(id)*pm,F=BAL34.fold;if(r>F)pm*=F*Math.sqrt(r/F)/r;pm*=purse34()}return o(id,k,pm)}}
{const o=heatMul;heatMul=()=>{const q=S&&S.carried&&!S.solo&&!S.rich&&!S.endless&&BAL34.pow[S.night];return o()*(q?1+(q[0]+(q[1]-q[0])*Math.min(1,S.hour/(HR().length-1))-1)*rich34():1)}}
// 많이 키워 온 사람에게는 더 세게, 덜 키운 사람에게는 덜 세게
const rich34=()=>clamp((S.worth||0)/(KEEP.ref[S.night]||1),.4,1.8);

// ---------- 꼬마 포도알: 막힌 줄 옆으로 쪼르르 달려가 벽에 콩 부딪치고 사라져요. 한꺼번에 무너지는 대신 조금씩 깎이게 ----------
const kidN=()=>{const f=BAL34.kid.from[TOWN];return S&&S.carried!=null&&!S.rich&&!S.endless&&!demo&&f!=null&&idx34()>=f&&S.hour>0?Math.round((BAL34.kid.n[0]+BAL34.kid.n[1]*idx34())*easeOf()):0};
{const o=startHour;startHour=function(){const was=N;o();if(!N||N===was||Lesson.on)return;const n=kidN();if(!n)return;const L=N.q.length?N.q[N.q.length-1].t:10;for(let i=0;i<n;i++)N.q.push({t:3+(L*.9)*(i+Math.random()*.6)/n,k:'grape',s:Math.random()<.5?1:-1,cl:'kid'});N.q.sort((a,b)=>a.t-b.t);N.tot=N.q.length;
  if(!window.BOT&&!trip.kid34){trip=getTrip();trip.kid34=1;setTrip(trip);after([[4,()=>banner('꼬마 포도알이다!','친구를 지나쳐 벽으로 달려가요. 멀리서 쏘는 친구가 잘 잡아요',{t:3})]])}}}
{const o=spawn;spawn=function(k,s,c){if(c!='kid')return o(k,s,c);const e=o(k,s,0),K=BAL34.kid;if(!e)return e;e.kid=1;e.s*=K.s;e.h*=K.s;e.w*=K.s;e.sp*=K.sp;e.hp=e.max=e.max*K.hp;return e}}
{const o=stepEnemy;stepEnemy=function(e,dt){if(!e.kid||e.stun>0||e.fear>0||e.ice>0)return o(e,dt);const X=ext(1);if(!X)return o(e,dt);const wx=e.side>0?X[1]+18:X[0]-18,x0=e.x;e.climb=true;o(e,0);e.climb=false;if(e.dead)return;e.up=0;const v=e.sp*e.slow;e.x=x0-e.side*v*dt;e.ph+=dt*12;
 if((e.x-wx)*e.side<=e.w*.6){S.wall-=wallMax()*BAL34.kid.hit*J.dr;S.kl36=(S.kl36||0)+1;N&&(N.hitT=T);if(window.BOT){(S.hw=S.hw||{}).kid=(S.hw.kid||0)+1}Snd.play('wall');shake=Math.max(shake,5);puff(e.x,e.y-e.h*.5,10,['#8a5ab8','#c09070'],{v:240,r:9});say(e.x,e.y-e.h-20,'콩!',{c:'#e8c0ff',size:30,t:.7});e.dead=true;if(S.wall<=0)lose()}}}

// ---------- 멈춘 식물 치우기: 남은 식물도 벽도 40초 동안 그대로면 (서로 닿지 않는 자리에 끼면) 지쳐서 도망가요. 밤이 안 끝나는 일을 막는 안전장치 ----------
let stk34={t:0,n:-1};
{const o=stepRooms;stepRooms=function(dt){o(dt);if(!N||N.clear||over||N.q.length||!en.length||demo||Lesson.on){stk34.t=0;stk34.n=-1;return}const n=en.length,w=S.wall,h=en.reduce((a,e)=>a+e.hp,0),x=en.reduce((a,e)=>a+Math.abs(e.x-CX),0),q=stk34;
 // 나아지는 것: 수가 바뀜, 벽이 깎임, 남은 체력이 3% 넘게 줄어듦, 벽 쪽으로 다가옴. 맞고 다시 낫기를 되풀이하는 것은 멈춘 것으로 봐요
 if(n!=q.n||w<q.w-1||h<q.h*.97||x<q.x-60){stk34={t:0,n,w,h,x};return}if(w>q.w)q.w=w;if((stk34.t+=dt)<40)return;stk34.t=0;if(window.BOT)S.stuck34=(S.stuck34||0)+1;for(const e of en.slice()){puff(e.x,e.y-e.h/2,14,STARC,{v:260,r:12});say(e.x,e.y-e.h-20,'도망!',{c:'#ffe8c0',size:30,t:1});hurt(e,1e9,{});if(!e.dead)e.dead=true}}}
// 골목의 땅굴 감자 조금 무르게
{const o=spawn;spawn=function(k,s,c){const e=o(k,s,c),m=S&&S.carried&&!S.solo&&!S.rich&&!S.endless&&!demo&&(/^potato/.test(k)?BAL34.soft:/^oak/.test(k)?BAL34.softOak:{})[S.night];if(e&&m)e.hp=e.max=e.max*m;return e}}
// 벽 무기는 거드는 만큼만. 같은 친구만 너무 많으면 저희끼리 노느라 덜 싸워요 (한 동물만 모으면 다 이기던 것을 막으려고)
let mn37={},mnT=-9;const many37=k=>{if(!S||S.rich||demo||S.les!=null&&S.les<LES.length)return 1;if(T!=mnT||mn37.s!==S){mnT=T;const c={},M=BAL34.many;let n=0;for(const f of S.an)if(!f.temp&&!inside(f)){n++;c[f.k]=(c[f.k]||0)+1}mn37={s:S,m:{},n};for(const a in c)mn37.m[a]=c[a]<M.from?1:1-(1-M.least)*Math.max(0,(c[a]/n-M.part)/(1-M.part))}return mn37.m[k]||1};
{const o=hurt;hurt=function(e,d,q={}){const f=q.by;if(f&&!demo&&S&&!S.rich){if(!f.k){if(f.cd!=null&&f.dmgSum!=null){many37('');d*=(ruleOn('patrol')?BAL34.armPat:BAL34.arm)*Math.min(1,Math.max(.25,(mn37.n||0)/BAL34.crew))}}else{const m=many37(f.k);if(m<1){d*=m;if(q.stun)q={...q,stun:q.stun*m}}}}return o(e,d,q)}}
// 게임 안에서 알려 주기: 고른 친구 창, 데려올 때 카드, 머리 위, 처음 한 번 큰 글
const manyP=k=>Math.round((1-many37(k))*100),willMany=k=>{let n=1,c=1;for(const f of S.an)if(!f.temp&&!inside(f)){n++;if(f.k==k)c++}return c>=BAL34.many.from&&c/n>BAL34.many.part};
{const o=panel;panel=function(){o();const f=sel&&sel.f,p=f&&!inside(f)&&manyP(f.k);if(!p)return;const h=$('#panel .hd .io');if(!h)return;for(const e of h.querySelectorAll('.fk3'))if(e.textContent.startsWith('떼'))e.remove();h.insertAdjacentHTML('beforeend',`<span class="fk3 mn37"><b>몰림</b>공격 -${p}%. 다른 친구를 섞어요</span>`)}}
{const o=traitCard;traitCard=function(k){o(k);if(!S||demo||S.rich||!willMany(k))return;const e=$('#tcard .fk2');if(e){e.textContent=`밖에 ${FRIENDS[k].name}만 너무 많으면 저희끼리 노느라 약해져요`;e.classList.add('wk35')}}}
{const o=drawA;drawA=function(f){o(f);if(window.BOT||NOSH||demo||f.mv||f.temp||f.ko||!started||!S||!S.an.includes(f)||inside(f))return;const m=manyP(f.k);if(!m||(T+f.id*1.7)%9>1.8)return;const p=pos(f),z=Math.max(1,.7/cam.z);txt('우리끼리 놀자!',p.x,p.y-hOf(f)-22*z,24*z,'#ffb0c8')}}
{const o=ui;ui=function(){o();if(window.BOT||!S||!started||demo||S.rich||bn||over||S.found.mn37||N&&!N.clear)return;const k=Object.keys(FRIENDS).find(k=>manyP(k)>9);if(!k)return;S.found.mn37=1;if(trip.mn37)return;trip=getTrip();trip.mn37=1;setTrip(trip);bn={a:'같은 친구만 너무 많아요',b:'밖에 선 친구의 절반이 넘으면 저희끼리 노느라 약해져요',t:0,max:4.5}}}
{const o=ui;ui=function(){o();if(window.BOT||!S||!started||demo||S.rich)return;for(const e of document.querySelectorAll('.fc')){const q=e.querySelector('.fk');if(!q)continue;const m=nOf(e.dataset.k)>0&&willMany(e.dataset.k);if(m&&q.textContent!='너무 많아요')q.textContent='너무 많아요';q.classList.toggle('mn37',m)}}}
for(const k in ARMD)ARMD[k]+='. 밖에 친구가 넷은 있어야 제 힘을 내요';
