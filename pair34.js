// 짝 기술 (v34): 서로 다른 두 동물이 밖에서 가까이 서면, 둘이 함께 쓰는 기술이 저절로 나와요. 한 종류만 모으기보다 섞어 세울 이유.
// 숫자는 PAIR34. p=갈래 셋 가운데 몇 단이 있어야 하는지는 두지 않았어요 (처음부터 볼 수 있게).
const PAIR34={
 near:560,          // 두 친구가 이만큼 안에 서 있으면 짝이에요
 cd:15,gap:3.2,     // 같은 짝이 다시 쓰기까지, 다른 짝과의 사이 (초)
 grow:.14,          // 두 친구가 진화한 단마다 세지는 몫
 flock:2,           // 같은 동물 떼 보너스는 이만큼까지만 더해져요 (전에는 5)
 from:1,            // 골목 몇째 밤부터 나오는지 (0이 첫째 밤)
};
const PAIRS=[
 {id:'capybab',a:'capy',b:'bab',n:'온천 물대포',d:'뱁새가 온천물을 머금고 뜨겁게 쏴요',c:'#ffb36a',k:1.5},
 {id:'capycat',a:'capy',b:'cat',n:'푹신한 등받이',d:'만두가 카피바라 등에서 뛰어내리며 쿵! 둘 다 보호막도 생겨요',c:'#ffd23c',k:7},
 {id:'capyduck',a:'capy',b:'duck',n:'느긋한 물장구',d:'둘이 첨벙거려 양쪽으로 물결을 보내요',c:'#8ee0e8',k:3.4},
 {id:'babcat',a:'bab',b:'cat',n:'하늘 배달',d:'뱁새가 만두를 날라 적 한가운데에 떨어뜨려요',c:'#ff9a7a',k:7.5},
 {id:'babduck',a:'bab',b:'duck',n:'물풍선 놀이',d:'오리가 불고 뱁새가 던져요. 젖은 적은 느려져요',c:'#7fd4ff',k:2.1},
 {id:'catduck',a:'cat',b:'duck',n:'월척이다',d:'가장 큰 적을 낚아 끌고 와서 함께 때려요',c:'#c8f0a0',k:10},
];
const pair34On=()=>!!(S&&started&&!demo&&N&&!N.clear&&!over&&!Lesson.on&&!FU&&(TOWN>0||idx34()>=PAIR34.from||S.rich));
const ready34=f=>!inside(f)&&!f.ko&&!f.mv&&!f.fly&&!f.evo&&!(f.stun>0)&&!(f.away>0);
// 가까이 선 짝 찾기: 같은 층(거리, 옥상, 굴)이 아니어도 가까우면 돼요
function mate34(P){let o=null,v=1e9;for(const a of S.an)if(a.k==P.a&&ready34(a))for(const b of S.an)if(b.k==P.b&&ready34(b)){const p=pos(a),q=pos(b),d=Math.hypot(p.x-q.x,(p.y-q.y)*.7);if((p.dl||0)==(q.dl||0)&&(p.ty=='t')==(q.ty=='t')&&d<PAIR34.near&&d<v){v=d;o=[a,b]}}return o}
const foes34=(p,r)=>en.filter(e=>onMap(e)&&!e.out&&!e.bore&&(lane(e)=='t')==(p.ty=='t')&&Math.abs(e.x-p.x)<r&&(p.ty!='t'||sameL(e,p,'t')));
const link34=(a,b,c)=>{if(!window.BOT)zones.push({k:'link34',f:a,h:b,c,t:0,max:.7})};
const DO34={
 capybab(a,b,L,D,lv,P){const T0=L.sort((x,y)=>y.hp-x.hp).slice(0,5);Snd.play('foam');for(let i=0;i<5;i++)after([[i*.13,()=>{const e=T0[i%T0.length];if(!e||e.dead)return;Snd.play('fire',.1);const x=e.x,y=e.y-e.h*.4;puff(x,y,14,['#ffe0b0','#8ee0e8','#fff'],{v:300,r:16,k:'foam',g:-80});boom(x,y,130,D,{by:b,wet:2,burn:2,lv,c:'#ffb36a'})}]])},
 capycat(a,b,L,D,lv,P){const e=crowd5(L,200),x=e.x,y=lv=='t'?G+322:e.fly?e.y:G+8;for(const f of[a,b])f.shield=Math.max(f.shield||0,st(f).hp*.22);b.at=.5;after([[.3,()=>{shake=Math.max(shake,12);Snd.play('thump');ring(x,y-30,230,'#ffd23c',.4,20);puff(x,y-20,18,STARC,{v:420,r:15,k:'star'});boom(x,y-50,210,D,{by:b,smash:1,stun:1.2,lift:.8,lv})}]])},
 capyduck(a,b,L,D,lv,P){const p=pos(a);Snd.play('wave');Snd.play('splash');for(const s of[1,-1])if(L.some(e=>(e.x-p.x)*s>0))zones.push({k:'tide',water:1,x:p.x+s*60,y:p.y,s,t:0,max:1.5,hit:new Set(),d:D,lv,by:b})},
 babcat(a,b,L,D,lv,P){const e=crowd5(L,200),x=e.x,y=lv=='t'?G+322:e.fly?e.y:G+8;Snd.play('charge');b.away=Math.max(b.away||0,.6);if(!window.BOT)zones.push({k:'drop34',cat:b,x0:pos(b).x,y0:pos(b).y-hOf(b)*.5,x,y,t:0,max:.62});after([[.55,()=>{shake=Math.max(shake,16);Snd.play('thump');Snd.play('clink');ring(x,y-30,260,'#ff9a7a',.45,22);puff(x,y-20,22,STARC,{v:460,r:16,k:'star'});boom(x,y-50,240,D,{by:b,smash:1,stun:1.5,knock:40,lv})}]])},
 babduck(a,b,L,D,lv,P){for(let i=0;i<4;i++)after([[i*.17,()=>{const Q=L.filter(e=>!e.dead);if(!Q.length)return;const e=pick(Q),x=e.x,y=e.y-e.h*.4;Snd.play('splash',.08);puff(x,y,20,['#7fd4ff','#ffffff','#bff0ff'],{v:380,r:15,k:'foam'});ring(x,y,160,'#7fd4ff',.35,14);boom(x,y,165,D,{by:b,wet:4,cold:1,slow:.5,slowT:3,lv,c:'#7fd4ff'})}]])},
 catduck(a,b,L,D,lv,P){const e=L.filter(e=>!ENEMY[e.k].fix&&e.k!='boss').sort((x,y)=>y.hp-x.hp)[0]||L[0],p=pos(a);if(!window.BOT)zones.push({k:'line34',f:b,e,t:0,max:.6});Snd.play('soda');after([...[0,.1,.2,.3].map(t=>[t,()=>{if(e.dead||ENEMY[e.k].fix||e.k=='boss')return;const d=p.x+(e.x>p.x?150:-150)-e.x;if(Math.abs(d)>40)e.x+=clamp(d*.35,-170,170);e.stun=Math.max(e.stun||0,.4)}]),[.45,()=>{if(e.dead)return;shake=Math.max(shake,10);Snd.play('slap');puff(e.x,e.y-e.h*.5,14,STARC,{v:340,r:14,k:'star'});hurt(e,D,{by:a,smash:1,stun:1.6,c:'#c8f0a0'})}]])},
};
let pr34={cd:{},gap:4};
function pairFire(P,m){const[a,b]=m,p=pos(a),L=foes34(p,900);if(!L.length)return false;const g34=1+PAIR34.grow*(Math.min(6,pts(a))+Math.min(6,pts(b))),D=(st(a).dmg/(st(a).cd||1)+st(b).dmg/(st(b).cd||1))*.5*P.k*g34,lv=p.ty=='t'?'t':'g';link34(a,b,P.c);a.proud=b.proud=.9;DO34[P.id](a,b,L,D,lv,P);
 S.st.pair=(S.st.pair||0)+1;if(window.BOT){(S.hp34=S.hp34||{})[P.id]=(S.hp34[P.id]||0)+1;return true}
 const t0=getTrip(),got=(t0.pair||{})[P.id];if(!got&&!S.rich){trip=t0;(trip.pair=trip.pair||{})[P.id]=1;setTrip(trip)}const x=(p.x+pos(b).x)/2,y=Math.min(p.y-hOf(a),pos(b).y-hOf(b))-40;if(got||S.rich&&S.found['p34'+P.id])say(x,y,P.n+'!',{c:P.c,size:38,t:1.3,vy:-24});else{S.found['p34'+P.id]=1;slowmo=Math.max(slowmo,.6);Snd.play('evolve');banner(P.n+'!','새 짝 기술! '+P.d,{t:2.8})}return true}
{const o=stepRooms;stepRooms=function(dt){o(dt);if(!pair34On())return;for(const k in pr34.cd)pr34.cd[k]-=dt;if((pr34.gap-=dt)>0)return;pr34.gap=.4;if(!en.some(e=>!e.dead))return;
 const Q=PAIRS.filter(P=>!(pr34.cd[P.id]>0)).sort((x,y)=>(pr34.cd[x.id]||0)-(pr34.cd[y.id]||0));for(const P of Q){const m=mate34(P);if(!m)continue;if(pairFire(P,m)){pr34.cd[P.id]=PAIR34.cd;pr34.gap=PAIR34.gap;break}}}}
{const o=begin;begin=function(s,...a){pr34={cd:{},gap:4};o(s,...a)}}
// ---------- 보이는 것 ----------
{const o=drawTripWorld;drawTripWorld=function(){o();if(window.BOT)return;for(const z of zones){const u=clamp(z.t/z.max,0,1);
 if(z.k=='link34'){if(!S.an.includes(z.f)||!S.an.includes(z.h))continue;const p=pos(z.f),q=pos(z.h),y0=p.y-hOf(z.f)*.55,y1=q.y-hOf(z.h)*.55,_=0;g.save();FX39.F.pair([p.x,y0],[q.x,y1],u,z.c);g.restore()}
 if(z.k=='line34'&&S.an.includes(z.f)){const p=pos(z.f),y0=p.y-hOf(z.f)*.7;g.save();g.lineCap='round';g.globalAlpha=Math.min(1,(1-u)*3);for(const[w,c]of[[9,INK],[4,'#fff6dc']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(p.x,y0);g.quadraticCurveTo((p.x+z.e.x)/2,y0-120*(1-u),z.e.x,z.e.y-z.e.h*.6);g.stroke()}g.restore()}
 if(z.k=='drop34'&&S.an.includes(z.cat)){const L=look(z.cat.k,z.cat.t),b=L.bb||bbox(L),x=lerp(z.x0,z.x,u),y=lerp(z.y0,z.y-70,u)-Math.sin(u*3.14)*330,h=hOf(z.cat),k=h/b[3];g.save();g.translate(x,y);g.rotate((z.x>z.x0?1:-1)*u*6.28);g.scale(k,k);g.drawImage(L.c,b[0],b[1],b[2],b[3],-b[2]/2,-b[3]/2,b[2],b[3]);g.restore()}}}}
// ---------- 도감: 조합 도감 맨 위에 짝 기술 여섯 칸 ----------
{const o=book;book=function(back){o(back);const t=getTrip().pair||{},B=$('#dlg .bx .book');if(!B)return;const n=PAIRS.filter(P=>t[P.id]).length;B.insertAdjacentHTML('beforebegin',`<h3 class="h34">짝 기술 ${n} / ${PAIRS.length}</h3><p class="p34">서로 다른 두 친구를 가까이 세우면 나와요</p><div class="pr34">${PAIRS.map(P=>`<div class="${t[P.id]?'':'no'}"><canvas width="150" height="150" data-q="${P.a}"></canvas><canvas width="150" height="150" data-q="${P.b}"></canvas><b>${t[P.id]?P.n:'???'}</b><small>${t[P.id]?P.d:FRIENDS[P.a].name+gwa(FRIENDS[P.a].name)+' '+FRIENDS[P.b].name}</small></div>`).join('')}</div><h3 class="h34">술 조합</h3>`);for(const c of document.querySelectorAll('.pr34 canvas')){thumb(c,c.dataset.q,[0,0,0])}if(PH)slideAll()}}
// 컴퓨터 화면에서 조합 도감이 화면보다 길어 닫기가 안 보이던 것: 가운데만 따로 넘겨 봐요
{const o=book;book=function(...a){o(...a);const B=$('#dlg .bx .book');if(!B||document.querySelector('.ph')||B.parentNode.className=='bk47')return;const x=B.parentNode,w=document.createElement('div'),K=[...x.children].slice(1,-1);w.className='bk47';x.insertBefore(w,K[0]);w.append(...K);w.addEventListener('wheel',e=>e.stopPropagation(),{passive:true})}}
