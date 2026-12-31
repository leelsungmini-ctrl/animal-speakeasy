// 오늘만: 오렌지가 남을 때 고르는 세 가지 (v35). 찬장을 뒤집으면 나와요. 숫자는 SPEND35만 고치면 돼요.
const SPEND35={
 from:2,            // 골목 몇째 밤부터 보이는지 (0이 첫째). 다른 동네는 처음부터
 again:1.6,         // 같은 밤에 또 살 때마다 값이 이만큼 곱해져요
 star:{cost:.17,dmg:1.35,glass:1.7}, // 별빛 한 잔: 이번 시간만 모두의 공격과 던진 술이 세져요
 inv:{cost:.13,toast:.2},            // 단골 초대: 바로 와서 두 배로 도와요
 crew:{cost:.26,lv:[2,2,3]},         // 급한 증원: 우리 팀에 없는 친구가 한 시간만. lv=밤마다 몇 단계까지 큰 친구인지(3이면 4단)
}; // cost=하룻밤에 벌 만한 돈(bal34의 full)에 곱하는 몫
const SP35={star:['별빛 한 잔','이번 시간 동안 모두의 공격이 35% 세지고, 던지는 술은 훨씬 크게 터져요'],inv:['단골 초대','단골이 바로 와요. 술을 내주면 두 배로 도와줘요'],crew:['급한 증원','와서 이번 시간만 도와주고 돌아가요. 필살기도 쓸 수 있어요']};
const hk35=()=>S.endless?'e'+S.endless:S.hour,open35=()=>!!S&&started&&!demo&&!S.rich&&!lesn35()&&S.hour<99&&(TOWN>0||idx34()>=SPEND35.from||S.endless>0);
const cost35=id=>Math.round((BAL34.full[0]+BAL34.full[1]*(S.endless?6:idx34()))*(S.endless?1+S.endless*.25:1)*SPEND35[id].cost*SPEND35.again**(((S.b35||{})[id])||0)/10)*10;
const star35=()=>!!(S&&S.sp35!=null&&S.sp35===hk35());
// 이번 시간에 올 단골과 도와줄 친구는 시간마다 하나로 정해져 있어요
function who35(){const h=hk35(),w=S.w35;if(w&&w.h===h)return w;const here=Object.values(S.guests||{}).map(q=>q.m),G=GUESTS.map((q,i)=>i).filter(i=>i!=5&&i!=6&&i!=7&&farOf(S.night)*2+S.hour>=GUESTS[i].from&&(i<9||TOWN==2&&i<11||TOWN==3&&i>10)&&!here.includes(i)&&(!w||w.m!=i)),P=(TOWN>1||S.roster.length>S.team.length?S.roster:CORE).filter(k=>!S.team.includes(k)&&(!w||w.k!=k)),A=P.length?P:S.roster.filter(k=>!w||w.k!=k);
 const k=pick(A.length?A:S.team),lv=TOWN>0||S.endless?3:SPEND35.crew.lv[Math.min(2,Math.floor(idx34()/2))];return S.w35={h,m:pick(G.length?G:[0,1,2]),k,p:ULT[k]?ULT[k].p:0,lv}}
function crewSlot35(k,t){const w={'-1':0,1:0};for(const e of en)if(!e.dead)w[e.side]+=isBig(e)?4:1;if(N&&!N.clear)for(const q of N.q)w[q.s]+=.7;else{const D=hourDef();if(D)for(const[q,n,s]of waves(D.w))s=='B'?(w[1]+=n/2,w[-1]+=n/2):w[s=='R'?1:-1]+=n}const s=w[1]>=w[-1]?1:-1,L=SL.filter(q=>(q.ty=='s'||q.ty=='u'||q.ty=='t')&&!at(q.id)&&fitsSlot(k,t,q)&&(TOWN<3||q.ty!='t'||true));const v=q=>(weak35(k,q.ty)?5000:0)+(q.ty=='s'?0:q.ty=='u'?600:900)+(q.side&&q.side!=s?1500:0)+Math.abs(q.x-CX);return L.sort((a,b)=>v(a)-v(b))[0]}
function why35(id){if(!open35()||over)return'지금은 살 수 없어요';if(id=='star'&&star35())return'이미 마셨어요';if(id=='inv'&&S.inv35)return'단골이 오는 중이에요';if(id=='inv'&&!seatIds().some(i=>!S.guests[i]))return'빈자리가 없어요';if(id=='crew'){if(S.an.some(f=>f.temp))return'이미 와 있어요';const w=who35(),t=[0,0,0];t[w.p]=w.lv;if(!crewSlot35(w.k,t))return'설 자리가 없어요'}const c=cost35(id);return S.coins<c?`오렌지가 ${won(c-Math.floor(S.coins))} 모자라요`:''}
function buy35(id){const y=why35(id);if(y){no(y);return false}const c=cost35(id),w=who35();S.coins-=c;S.b35=S.b35||{};S.b35[id]=(S.b35[id]||0)+1;S.st.spend35=(S.st.spend35||0)+c;Snd.play('coin');
 if(id=='star'){S.sp35=hk35();Snd.play('toast');for(const f of S.an)if(!inside(f)){const p=pos(f);puff(p.x,p.y-hOf(f)*.6,7,STARC,{v:190,r:11,k:'star'})}banner('별빛 한 잔!','이번 시간은 모두가 훨씬 세요',{t:2})}
 if(id=='inv')S.inv35={m:w.m,h:hk35()};
 if(id=='crew'){const t=[0,0,0];t[w.p]=w.lv;const s=crewSlot35(w.k,t),f=mkA(w.k,s.id);f.t=t;f.temp=1;f.u=1;f.hp=st(f).hp;S.an.push(f);reslot&&reslot();jobs();f.hp=st(f).hp;const p=pos(f);f.mv={x:p.x,y:p.y-700,t:.2};f.face=p.x<CX?-1:1;Snd.play('start');banner(`${FRIENDS[w.k].name} 도착!`,'이번 시간만 도와줄게',{t:2})}
 if(!N||N.clear)save();ui();return true}
{const o=st;st=function(f,T3){const s=o(f,T3);if(star35()){s.dmg*=SPEND35.star.dmg}return s}}
{const o=throwDrink;throwDrink=function(k,x,y){const n=shots.length;o(k,x,y);if(star35()&&shots[n]&&shots[n].k=='glass'){shots[n].pm=(shots[n].pm||1)*SPEND35.star.glass;shots[n].star=1}}}
{const o=canUp;canUp=function(f,p){return f.temp?'이번 시간만 있어요':o(f,p)}}
// 초대한 단골: 두 배로 도와요
{const o=served;served=function(id,k,pm){const q=S.guests[id],was=q&&!q.out;o(id,k,pm);if(!q||!q.inv||!was||!q.out)return;q.inv=0;const p=gpos(id);addToast(SPEND35.inv.toast);say(p.x,p.y-330,'두 배로 도울게요!',{c:'#ffd23c',size:36,t:1.8});setTimeout(()=>{if(N&&en.some(e=>!e.dead))gift(q.m,p)},700)}}
const bye35=()=>{const L=S.an.filter(f=>f.temp);if(!L.length)return;for(const f of L){const p=pos(f);puff(p.x,p.y-hOf(f)*.5,16,STARC,{v:240,r:12,k:'star'});say(p.x,p.y-hOf(f)-20,'또 불러 줘!',{c:'#ffe9a8',size:36,t:2})}S.an=S.an.filter(f=>!f.temp);if(sel&&sel.f&&sel.f.temp){sel=null;panel()}jobs()};
{const o=stepNight;stepNight=function(dt){if(N&&!N.clear&&!demo&&S.inv35&&N.t>1){const s=seatIds().some(i=>!S.guests[i]);if(s){const m=S.inv35.m,n=nextGuest,was=new Set(Object.keys(S.guests));S.inv35=null;nextGuest=()=>m;try{guestIn()}finally{nextGuest=n}for(const i in S.guests)if(!was.has(i)){const q=S.guests[i],p=gpos(i);q.inv=1;q.pat=q.max=q.max*1.6;say(p.x,p.y-250,GUESTS[m].name+' 도착!',{c:'#ffd23c',size:34,t:2})}}}
 if(N&&!N.clear&&!N.q.length&&!en.length)bye35();o(dt)}}
// ---------- 찬장 뒤집기 ----------
{const H=$('#hud');H.insertAdjacentHTML('beforeend','<div id="ocard" hidden></div>');let side=0,cur=null,key='';
const TIC={star:'<img alt="" data-s="i_whiskey">',inv:'<img alt="">',crew:'<canvas width="190" height="190"></canvas>'};
const o=setup;setup=function(){o();const p=$('#shop');p.insertAdjacentHTML('beforeend',`<button id="tab35" hidden><img alt=""><b>이번만</b></button><div id="day35" hidden>${Object.keys(SP35).map(k=>`<button class="o35" data-o="${k}"><s>${TIC[k]}</s><em>${SP35[k][0]}</em><b></b></button>`).join('')}</div>`);
 $('#tab35').onclick=e=>{e.stopPropagation();e.currentTarget.blur();side=side?0:1;cur=null;Snd.play('pick');if(!S.found.day35)S.found.day35=1;ui()};
 for(const b of document.querySelectorAll('.o35'))b.onclick=e=>{e.stopPropagation();b.blur();cur=cur==b.dataset.o?null:b.dataset.o;Snd.play('pick');ocard35()};key=''};
const face=(e,k)=>{const n=e.querySelector('s>*');if(k=='inv'){n.src=src('man'+who35().m)}else if(k=='star')n.src=src('i_whiskey');else{const w=who35(),t=[0,0,0];t[w.p]=w.lv;n.getContext('2d').clearRect(0,0,190,190);thumb(n,w.k,t)}};
function ocard35(){const c=$('#ocard');c.hidden=!cur;if(!cur)return;const w=who35(),y=why35(cur);c.innerHTML=`<b>${SP35[cur][0]}</b><span>${cur=='inv'?`<u>${GUESTS[w.m].name}</u> ${GUESTS[w.m].eff}. 초대하면 두 배로 도와줘요`:cur=='crew'?`다 큰 <u>${FRIENDS[w.k].name}</u>${josa(FRIENDS[w.k].name)} ${w.lv>2?SP35.crew[1]:'와서 이번 시간만 도와주고 돌아가요'}`:SP35.star[1]}</span><button class="red" ${y?'disabled':''}>${y||`오렌지 ${won(cost35(cur))}개로 부르기`}</button>`;c.querySelector('button').onclick=e=>{e.stopPropagation();if(buy35(cur)){cur=null;ocard35()}}}
const u=ui;ui=function(){u();if(!S||!started)return;const on=open35()&&!over,p=$('#shop'),t=$('#tab35');if(!t)return;t.hidden=!on;if(!on)side=0;const shut=H.classList.contains('sc26')||H.classList.contains('drg26')||!!sel;if(shut||!side)cur=null;p.classList.toggle('flip35',!!side);$('#day35').hidden=!side;set(t.querySelector('b'),side?'친구':'이번만');
 const im=src(side?'man0':'i_whiskey');if(t.firstChild.getAttribute('src')!=im)t.firstChild.src=im;set($('#shop h3'),side?'이번 시간만':'친구 데려오기');t.classList.toggle('new35',!side&&!S.found.day35&&Object.keys(SP35).some(k=>S.coins>=cost35(k)));
 if(side){const w=who35(),k=[w.h,w.m,w.k,TOWN,S.night].join();const redo=k!=key;key=k;for(const b of document.querySelectorAll('.o35')){const i=b.dataset.o;if(redo)face(b,i);set(b.querySelector('b'),won(cost35(i)));b.classList.toggle('poor',!!why35(i));b.classList.toggle('got',i=='star'?star35():i=='inv'?!!S.inv35:S.an.some(f=>f.temp))}}
 const y=cur?cur+why35(cur)+who35().h:'';if(y!==($('#ocard').dataset.y||'')){$('#ocard').dataset.y=y;ocard35()}};
window.flip35=v=>{side=v?1:0;ui()}}
{const o=begin;begin=function(...a){const r=o(...a);if(window.flip35)flip35(0);return r}}
// 머리 위의 "이번 시간만" 표시, 별빛 잔
{const o=drawA;drawA=function(f){o(f);if(!f.temp||window.BOT||f.mv||demo)return;const p=pos(f),z=Math.max(1,.7/cam.z);txt('이번 시간만',p.x,p.y-hOf(f)-26*z,25*z,'#ffe07a')}}
