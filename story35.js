// 단골의 사연이 싸움을 바꿔요 (v35): 이야기를 하나 들을 때마다 그 손님이 술을 받고 하는 일이 하나씩 늘어요. 글과 숫자는 여기에.
const GIFT35=[
 ['서류를 두 적에게 던져요','서류를 세 적에게 던져요','서류가 훨씬 넓게 흩어져요','퇴근 선언! 거리의 적이 모두 잠깐 멈춰요'],
 ['벽을 더 많이 고쳐요','다친 친구 둘을 낫게 해요','8초 동안 벽이 반만 아파요','쓰러진 친구를 바로 일으켜요'],
 ['도끼를 두 자루 던져요','나무를 하나 더 두고 가요','도끼에 맞은 적이 느려져요','도끼를 네 자루 던져요'],
 ['건배 잔을 더 채워요','친구 하나가 바로 한 잔 마셔요','건배 잔을 절반 넘게 채워요','친구 셋이 바로 한 잔 마셔요'],
 ['5초 더 연주해요','연주하는 동안 적이 느려져요','5초 더 연주해요','연주하는 동안 필살기가 두 배 빨리 차요'],
 ['뒷면이어도 술값은 내요','앞면이면 동전이 적에게 쏟아져요','동전이 더 많이 쏟아져요','뒷면이면 한 번 더 던져요'],
 ['놓쳐도 벽을 반만 부숴요','포도를 세 송이 더 두고 가요','이제 벽을 부수지 않아요','거리의 포도들을 데리고 물러나요'],
 ['조금 더 느긋하게 기다려요','좋은 소문이 10초 더 가요','필살기를 4분의 1 채워 줘요','놓쳐도 나쁜 소문을 안 내요'],
 ['물대포가 더 세져요','양쪽 거리에 물을 뿌려요','물에 맞은 적이 잠깐 멈춰요','물대포를 한 번 더 쏴요']];
const lv35=m=>S&&S.day||!GIFT35[m]?0:Math.min(GIFT35[m].length,Math.floor(chOf('g'+m)*GIFT35[m].length/ARC['g'+m].ch.length));
const lag35=(i,f)=>i?setTimeout(f,i*140):f();
const outA=()=>S.an.filter(f=>!inside(f)&&!f.ko);
{const o=gift;gift=function(m,p){const v=lv35(m);if(!v||!N)return o(m,p);const M=mul()**.62,L=en.filter(e=>!e.dead&&e.route!='t'&&e.x>0&&e.x<WW);
 if(m==0){L.sort((a,b)=>Math.abs(a.x-CX)-Math.abs(b.x-CX));const P=[];for(const e of L){if(P.length>=(v>1?3:2))break;if(P.every(q=>Math.abs(q.x-e.x)>120))P.push(e)}say(p.x,p.y-280,v>3?'퇴근합니다!':GUESTS[0].gift,{c:'#a8f0d8',size:v>3?44:34,t:1.5});P.forEach((e,i)=>lag35(i,()=>shots.push({k:'papers',sx:p.x,sy:p.y-120,x:p.x,y:p.y-120,tx:e.x,ty:e.y-e.h*.5,e,t:0,dur:.7,m:M*(v>2?1.6:1)})));if(v>3)for(const e of L)if(!ENEMY[e.k].fix)e.stun=Math.max(e.stun||0,isBig(e)?1:2);return}
 if(m==1){o(m,p);S.wall=Math.min(wallMax(),S.wall+14*wallS());if(v>1){const f=outA().sort((a,b)=>a.hp/st(a).hp-b.hp/st(b).hp)[0];if(f){const h=st(f).hp;f.hp=Math.min(h,f.hp+h*.6)}}if(v>2){S.knit=T+8;say(CX,G-330,'뜨개 이불!',{c:'#ffb8c8',size:36,t:1.6})}if(v>3){const f=S.an.find(f=>f.ko>0);if(f){f.ko=0;f.hp=st(f).hp*.8;const q=pos(f);say(q.x,q.y-hOf(f)-20,'일어나렴!',{c:'#ffb8c8',size:34,t:1.4})}}return}
 if(m==2){say(p.x,p.y-280,GUESTS[2].gift,{c:'#a8f0d8',size:34,t:1.5});L.sort((a,b)=>b.hp-a.hp);const n=v>3?4:2;for(let i=0;i<n&&L.length;i++){const e=L[i%L.length];lag35(i,()=>shots.push({k:'axe',sx:p.x,sy:p.y-120,x:p.x,y:p.y-120,tx:e.x,ty:e.y-e.h*.5,e,t:0,dur:.7,m:M}));if(v>2){e.slow=Math.min(e.slow||1,.55);e.slowT=Math.max(e.slowT||0,4)}}return}
 if(m==8){o(m,p);const X=ext(1)||[LX,RX()],hit=(s,k)=>{const x=s>0?X[1]+10:X[0]-10;zones.push({k:'wave',x,y:G+10,s,t:0,max:1.5,hit:new Set(),m:M*.5*k,ex:{wet:7,...(v>2?{stun:1.4}:{})},soda:1,lv:null});ring(x,G-60,200,'#bff0ff',.4,18)};const s=L.filter(e=>e.x>CX).length*2>=L.length?1:-1;hit(s,v>2?.8:.5);if(v>1)hit(-s,1);if(v>3)setTimeout(()=>{if(N){hit(s,1);hit(-s,1)}},900);return}
 return o(m,p)}}
// 할머니의 뜨개 이불
{const o=hitWall;hitWall=function(e,D){return o(e,S.knit>T?D*.5:D)}}
const sip35=n=>{const L=outA().filter(f=>!f.buff&&!f.drink).sort((a,b)=>pts(b)-pts(a)).slice(0,n);for(const f of L)feed(favOf(f),f,1)};
{const o=payOf;payOf=function(q){const v=lv35(q.m);let r=o(q);if(q.m==5&&!q.win&&v){if(v>3&&Math.random()<.5){q.win=true;r=GUESTS[5].pay}else r=1}return r}}
{const o=guestDone;guestDone=function(id,q,p){const v=lv35(q.m);o(id,q,p);if(!v)return;const m=q.m;
 if(m==3){addToast(v>2?.24:.1);if(v>1&&N&&!N.clear)sip35(v>3?3:1)}
 if(m==4)q.play+=v>2?10:5;
 if(m==5&&q.win&&v>1&&N&&!N.clear){const L=en.filter(e=>!e.dead&&e.x>0&&e.x<WW).sort((a,b)=>Math.abs(a.x-CX)-Math.abs(b.x-CX)).slice(0,v>2?12:6);L.forEach((e,i)=>setTimeout(()=>{if(e.dead)return;hurt(e,95*mul()**.62,{stun:.5,c:'#ffd23c'});puff(e.x,e.y-e.h*.6,6,['#ffd23c','#f7a81e'],{v:240,r:10});Snd.play('coin',.06)},i*70))}
 if(m==6){if(v>1)S.ing.grape+=3;if(v>3){let n=0;for(const e of en)if(!e.dead&&/^grape/.test(e.k)&&n<8){n++;e.fear=Math.max(e.fear||0,5)}if(n)say(p.x,p.y-330,'얘들아, 오늘은 그만 가자',{c:'#d8b0ff',size:34,t:2})}}
 if(m==7){if(v>1)mood.t+=10;if(v>2)for(const f of S.an)if(ultOf(f))f.u=Math.min(1,(f.u||0)+.25)}}}
{const o=guestLeft;guestLeft=function(id,q){const v=lv35(q.m);if(q.m==6&&v){if(v>2){q.say='다음엔 꼭 한 잔 주세요';S.ing.grape+=2;return}const w=S.wall;o(id,q);S.wall+=(w-S.wall)*.5;return}if(q.m==7&&v>3){q.say='다시 오겠소';return}o(id,q)}}
{const o=guestIn;guestIn=function(){const was=new Set(Object.values(S.guests));o();for(const q of Object.values(S.guests))if(!was.has(q)&&q.m==7&&lv35(7)&&!q.pt35){q.pt35=1;q.pat*=1.5;q.max*=1.5}}}
// 악사의 연주: 적이 느려지고, 필살기가 빨리 차요
{const o=stepEnemy;stepEnemy=function(e,dt){return o(e,musicOn()&&lv35(4)>1?dt*.82:dt)}}
{const o=stepNight;stepNight=function(dt){if(N&&!N.clear&&lv35(4)>3&&musicOn())for(const f of S.an)if(f.u<1&&ultOf(f)&&!inside(f)&&!f.ko)f.u=Math.min(1,f.u+dt/ULT[f.k].cd);o(dt)}}
// ---------- 보여 주기 ----------
{const o=card;card=function(m){o(m);const v=lv35(m);if(v)$('#gcard span').insertAdjacentHTML('beforeend',`<em class="gf35">♥ ${GIFT35[m].slice(0,v).slice(-2).join('. ')}</em>`)}}
{const o=noteOne;noteOne=function(id,back){o(id,back);const m=guestNo(id),A=GIFT35[m];if(!A)return;const n=chOf(id),t=ARC[id].ch.length;const p=aftE.querySelector('.one>div p');if(p)p.insertAdjacentHTML('afterend',`<ul class="gl35">${A.map((x,i)=>{const need=Math.ceil((i+1)*t/A.length);return`<li class="${n>=need?'on':''}">${n>=need?'♥ '+x:`이야기 ${need}개를 들으면 새로 도와줘요`}</li>`}).join('')}</ul>`)}}
{const tell=(id,n0)=>{const m=guestNo(id),A=GIFT35[m];if(!A)return;const t=ARC[id].ch.length,f=n=>Math.min(A.length,Math.floor(n*A.length/t)),a=f(n0-1),b=f(n0);if(b>a){const e=aftE.querySelector('.tz span');if(e)e.insertAdjacentHTML('afterend',`<em class="gn35">이제 술을 받으면: ${A[b-1]}</em>`)}};
 const a=teaser;teaser=function(id,d){a(id,d);tell(id,chOf(id))};const b=gotItem;gotItem=function(id,d){b(id,d);tell(id,chOf(id))}}
