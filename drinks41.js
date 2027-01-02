// 술 아홉 가지(v41). 선반 셋(wine, beer, whiskey)에 오늘 들고 갈 술을 하나씩 골라 올려요. 게임의 나머지는 선반 이름만 알면 돼요.
// 값을 고칠 때는 D41만 보면 돼요. town: 그 동네에 닿아야 열려요(0 골목, 1 항구, 2 하늘, 3 땅속). g: 술을 담그는 식물, fav: 이 술을 가장 좋아하는 손님 번호
const D41={
 wine:{s:'wine',town:0,g:'grape',n:'와인',who:'포도',d:'물결이 적을 밀고 적셔요',f:'',fav:[4,7]},
 rum:{s:'wine',town:1,g:'cane',n:'럼',full:'사탕수수 럼',who:'나룻배와 사탕수수 선장',price:28,time:4.5,c:'#a4d65a',d:'달콤한 물결에 발이 달라붙어요. 끈적한 적은 오렌지를 더 떨궈요',f:'오래 가요',fav:[9]},
 ins:{s:'wine',town:3,g:'gins',n:'인삼주',who:'인삼 광부',price:30,time:5,c:'#f2cf6a',d:'물결이 지나간 자리의 친구들이 기운을 되찾아요',f:'몸도 나아요',fav:[1,12]},
 beer:{s:'beer',town:0,g:'barley',n:'맥주',who:'보리',d:'거품이 터져 기절시켜요',f:'',fav:[0,6]},
 mak:{s:'beer',town:2,g:'rice',n:'막걸리',who:'벼 연날리기꾼',price:22,time:3.8,c:'#fff3dc',d:'뽀얀 구름이 넓게 깔려서 적이 느릿느릿해져요',f:'모두에게 방패를 줘요',fav:[3,11]},
 chk:{s:'beer',town:3,g:'kud',n:'칡술',who:'칡 거미',price:22,time:3.8,c:'#b57ae0',d:'칡덩굴이 적을 한곳에 끌어모아 묶어요',f:'단단해져요',fav:[8]},
 whiskey:{s:'whiskey',town:0,g:'barley',n:'위스키',who:'보리와 참나무',d:'바닥이 오래 불타요. 나무에 강해요',f:'',fav:[]},
 bour:{s:'whiskey',town:1,g:'corn',n:'버번',full:'옥수수 버번',who:'옥수수 포병',price:56,time:8,c:'#ff8a3a',d:'뜨거운 팝콘이 사방으로 튀며 펑펑 터져요',f:'더 세져요',fav:[2]},
 teq:{s:'whiskey',town:2,g:'aga',n:'데킬라',who:'용설란 헬기',price:56,time:8,c:'#6fe0d2',d:'가장 튼튼한 적을 번쩍! 비가 와도 약해지지 않아요',f:'짧고 굵게 세져요',fav:[5,10]}};
const SL41=['wine','beer','whiskey'],K41=Object.keys(D41),G41={grape:'포도',barley:'보리',cane:'사탕수수',corn:'옥수수',rice:'벼',aga:'용설란',gins:'인삼',kud:'칡',wood:'나무'};
// 제 재료를 떨구는 식물. 오늘 그 술을 들고 왔을 때만 떨구고, 하나씩 더 떨궈요
const OWN41={cane:'cane',boat:'cane',corn:'corn',cornb:'corn',rice:'rice',aga:'aga',sin:'gins',kud:'kud'};
const B41={fav:1.4,ta:.05,sweet:.5,
 rum:{dmg:55,knock:30,slow:.28,t:6},ins:{dmg:38,heal:.35,r:620},mak:{r:330,dmg:70,stun:1.1,t:4.5,slow:.45},chk:{r:250,dmg:85,bind:2.9,pull:.62},
 bour:{r:170,dmg:120,n:8,each:70,er:120,span:1.5},teq:{r:330,big:520,dmg:120,fear:1.6}};
const BASE41={};for(const k of SL41)BASE41[k]={...DRINKS[k]};
let sel41={wine:'wine',beer:'beer',whiskey:'whiskey'};
const cur41=s=>sel41[s]||s,same41=()=>SL41.every(s=>cur41(s)==s),nm41=k=>D41[k].n;
// 열린 술: 가 본 동네까지
const far41=()=>{const t=getTrip(),L=[t.run?t.run.night:0,...Object.keys(t.star||{}).map(Number)];return Math.max(0,...L.map(n=>hoodI(n)||0))};
const open41=()=>{const h=window.ALL41?3:far41();return K41.filter(k=>window.open43?open43(k):D41[k].town<=h)};
const pic41=k=>SOFT41&&IMG['s_'+k]?'s_'+k:'i_'+k;
let SOFT41=!!window.SOFT;
// ---------- 오늘의 선반을 게임에 얹기: 이름, 값, 재료, 그림, 색 ----------
const IMG0={},SPR0={},ART0={};let dom41='';
const pal41={rum:['#2c5212','#86c23e','#c8ee84','#f4ffdc'],ins:['#8a5a10','#f0bc3c','#ffe48c','#fffbe6'],mak:['#8a7a5c','#e6dac0','#f8f0e0','#ffffff'],chk:['#3a1858','#8a48c0','#c08af0','#f2e0ff']};
const WINE0=[...WINE],FOAM0=[...FOAM],QW0=[...FX39.Q.wine],QB0=[...FX39.Q.beer],put41=(a,b)=>{a.splice(0,a.length,...b)};
function swap41(to,from){for(const[n,f]of[[to,from],['gl_'+to.slice(2),null]]){if(!(n in IMG0)){if(!IMG[n])continue;IMG0[n]=IMG[n];SPR0[n]=SPR[n];ART0[n]=[...ART[n]]}
  if(f){const b=f==n;if(!b&&!IMG[f])continue;IMG[n]=b?IMG0[n]:IMG[f];SPR[n]=b?SPR0[n]:SPR[f];ART[n]=b?[...ART0[n]]:[...ART[f]]}
  else if(from==to){IMG[n]=IMG0[n];SPR[n]=SPR0[n];ART[n]=[...ART0[n]]}
  else if(IMG[from]){const a=ART[from],z=188/a[3];IMG[n]=IMG[from];SPR[n]=SPR[from];ART[n]=[500-a[2]*z/2,764-a[3]*z,a[2]*z,a[3]*z]}}}
function apply41(q){sel41={wine:'wine',beer:'beer',whiskey:'whiskey'};for(const s of SL41)if(q&&D41[q[s]]&&D41[q[s]].s==s)sel41[s]=q[s];
 for(const s of SL41){const k=sel41[s],D=D41[k];Object.assign(DRINKS[s],BASE41[s],k==s?{}:{name:D.full||D.n,price:D.price,time:D.time,c:D.c,d:'던지면 '+D.d,ing:s=='whiskey'?{[D.g]:2,wood:1}:{[D.g]:2}});swap41('i_'+s,pic41(k))}
 for(const k in ING)delete ING[k];const need=[...new Set([...SL41.map(s=>D41[sel41[s]].g),'wood'])];
 for(const k in G41)Object.defineProperty(ING,k,{value:G41[k],writable:true,configurable:true,enumerable:false});for(const k of need){delete ING[k];ING[k]=G41[k]}
 put41(WINE,pal41[sel41.wine]?pal41[sel41.wine].slice(0,3).reverse():WINE0);put41(FX39.Q.wine,pal41[sel41.wine]||QW0);put41(FOAM,sel41.beer=='chk'?['#c08af0','#e6ccff','#fff']:FOAM0);put41(FX39.Q.beer,pal41[sel41.beer]||QB0);
 if(typeof Pour!='undefined'&&Pour.skin)Pour.skin(Object.fromEntries(SL41.map(s=>[s,{n:nm41(sel41[s]),c:SOFT41?SOFTC[sel41[s]]:LIQ41[sel41[s]]}])));
 words41();dom41='';hud41()}
// 오늘의 부탁과 카드 글도 고른 술 이름을 따라요
const W0_41=new Map;function words41(){const R=[['와인','wine'],['맥주','beer'],['위스키','whiskey']],f=t=>R.reduce((v,[w,s])=>cur41(s)==s?v:v.replace(new RegExp(w+'(을|를|은|는|이|가)?(?![가-힣])','g'),(m,j)=>jo41(nm41(cur41(s)),j)),t);
 for(const o of[REQS.beer,REQS.wine,CARDS.beer]){if(!o)continue;if(!W0_41.has(o))W0_41.set(o,{...o});const b=W0_41.get(o);for(const k of['name','up','dn','big','d'])if(typeof b[k]=='string')o[k]=f(b[k])}}
const LIQ41={rum:['#8fc84a','#4c7a1c','#d6f59a'],ins:['#e6b23c','#8a5a10','#ffe69a'],mak:['#f4ead4','#b8a884','#ffffff'],chk:['#7a3fa8','#3a1858','#c99af0'],bour:['#c4601c','#5e2408','#ffb060'],teq:['#7fdcd0','#2c8a82','#dcfff8']};
function hud41(){if(!$('#ing'))return;const key=JSON.stringify(sel41)+SOFT41;if(dom41==key)return;dom41=key;const L=Object.keys(ING);$('#ing').classList.toggle('i4',L.length>3);$('#ing').innerHTML=L.map(k=>`<div><img src="${src('i_'+k)}" alt="${ING[k]}"><span class="out" id="n_${k}"></span></div>`).join('');
 for(const b of document.querySelectorAll('.dr')){b.querySelector('img').src=src('i_'+b.dataset.d);b.setAttribute('aria-label',DRINKS[b.dataset.d].name)}}
document.head.insertAdjacentHTML('beforeend','<style>#ing.i4{width:384px}.ph #ing.i4{width:346px}.dr img{object-fit:contain;max-width:128px}</style>');
// ---------- 재료: 한 선반의 재료가 바뀌면 오는 것도 바뀌어요 ----------
const grain41=()=>[...new Set([D41[cur41('beer')].g,D41[cur41('whiskey')].g])],few41=L=>L.slice().sort((a,b)=>(S.ing[a]||0)-(S.ing[b]||0))[0];
function norm41(){if(!S||same41())return;const I=S.ing,W=D41[cur41('wine')].g,L=grain41();for(const k of[W,...L])I[k]=I[k]||0;if(W!='grape'&&I.grape>0){I[W]+=I.grape;I.grape=0}
 if(!L.includes('barley'))while(I.barley>0){I.barley--;I[few41(L)]++}if(L.length>1)for(let i=0;i<40;i++){const a=few41(L),b=L.find(k=>k!=a);if(I[b]-I[a]<4)break;I[b]--;I[a]++}}
const need41=k=>k in ING&&Object.keys(ING).includes(k);let kill41=null;
{const o=drop23;drop23=function(i){if(demo||i!='grape'&&i!='barley'||same41())return o(i);const e=kill41&&OWN41[kill41.k];if(e&&need41(e))return e;const I=S.ing,W=D41[cur41('wine')].g,L=grain41(),a=I[W]||0,b=L.reduce((v,k)=>v+(I[k]||0),0),r=i=='grape'?(a-b>WORK.swap?1:0):(b-a>WORK.swap?0:1);return r?few41(L):W}}
{const o=kill;kill=function(e,by,q){kill41=e;const sw=e.sw41>T;o(e,by,q);kill41=null;if(demo||!e.dead||!S)return;const own=OWN41[e.k];if(own&&need41(own)&&!same41())drops.push({i:own,x:e.x,y:e.y-e.h/2,vx:rnd(-90,90),vy:-360,fy:e.y,t:0,d:.7});
 if(sw){const c=Math.max(1,Math.round(ENEMY[e.k].coin*mul()**.22*B41.sweet));S.coins+=c;say(e.x,e.y-e.h-64,'달콤! +'+c,{c:'#c8f08a',size:28,t:1})}}}
{const o=loot;loot=function(e,by){o(e,by);const k=OWN41[e.k];if(k&&need41(k)&&!same41())for(let i=0;i<2;i++)drops.push({i:k,x:e.x,y:e.y-60,vx:rnd(-90,90),vy:-360,fy:Math.min(e.y,G),t:0,d:.7+i*.1})}}
{const o=update;update=function(dt){norm41();o(dt);norm41();if(S&&started)step41(dt)}}
// ---------- 밤을 열 때 ----------
{const o=begin;begin=function(s,...a){if(s){if(!s.sel41)s.sel41=window.SEL41||(demo?null:pend41)||null;if(s.sel41&&!window.BOT)s.sel41=Object.fromEntries(SL41.map(k=>[k,s.sel41[k]||k]));}pend41=null;apply41(s&&s.sel41);o(s,...a);if(S){S.sel41={...sel41};for(const k in ING)S.ing[k]=S.ing[k]||0;norm41();hud41();ui()}}}
let pend41=null;
{const o=toTitle;toTitle=function(...a){apply41(null);return o(...a)}}
// ---------- 오늘 들고 갈 술 고르기 ----------
const comes41=n=>{const L=new Set;for(const h of NIGHTS[n].hours)for(const w of h.w)L.add(String(w[0]).replace(/[23]$/,''));if(hoodI(n)==1)L.add('boat');return L};
function pick41(n,done){const O=open41(),t=getTrip(),c=comes41(n);let q={...{wine:'wine',beer:'beer',whiskey:'whiskey'},...(t.sel41||{})};for(const s of SL41)if(!O.includes(q[s]))q[s]=s;const fresh=O.filter(k=>k!=D41[k].s&&!(t.seen41||{})[k]);
 const own=k=>Object.keys(OWN41).some(e=>OWN41[e]==D41[k].g&&c.has(e)),guest=k=>D41[k].fav.filter(m=>GUESTS[m]&&(m<9||hoodI(n)==(m<11?2:3))).map(m=>GUESTS[m].name.replace(/^(.+) /,'')).join(', ');
 box(`<h1>오늘 들고 갈 술</h1><p>선반마다 하나씩, 세 가지를 고르세요</p><div class="sh41">${SL41.map((s,i)=>`<div><h3>${['적시는 술','거품 술','센 술'][i]}</h3>${K41.filter(k=>D41[k].s==s).map(k=>{const D=D41[k],ok=O.includes(k);return`<button data-k="${k}" class="${ok?'':'no'}" ${ok?'':'disabled'}><img data-p="${k}" alt=""><b>${ok?D.full||D.n:'???'}</b><span>${ok?D.d:lock43(k)}</span>${ok&&fresh.includes(k)?'<i>새 술</i>':''}${ok&&own(k)?`<em>오늘 ${D.who}${ga41(D.who)} 와요. 재료를 더 얻어요</em>`:''}${ok&&guest(k)?`<small>단골: ${guest(k)}</small>`:''}</button>`}).join('')}</div>`).join('')}</div>`,[['이대로 갈래요',()=>{const u=getTrip();u.sel41={...q};u.seen41=Object.assign(u.seen41||{},Object.fromEntries(O.map(k=>[k,1])));setTrip(u);trip=u;closeD();done({...q})}]]);$('#dlg .bx').classList.add('b41');
 for(const i of document.querySelectorAll('.sh41 img')){const k=i.dataset.p,p=pic41(k);i.src=SPR0[p]||src(p)}
 const mk=()=>{for(const b of document.querySelectorAll('.sh41 button'))b.classList.toggle('on',q[D41[b.dataset.k].s]==b.dataset.k)};for(const b of document.querySelectorAll('.sh41 button'))b.onclick=()=>{const k=b.dataset.k;if(!O.includes(k))return;q[D41[k].s]=k;Snd.play('clink');mk()};mk()}
const ga41=s=>(s.charCodeAt(s.length-1)-44032)%28>0?'이':'가';
const choose41=()=>!window.BOT&&open41().length>3;
{const o=go;go=function(team){const r=trip.run;if(!choose41()||!r)return o(team);pick41(r.night,q=>{trip=getTrip();pend41=q;o(team)})}}
{const o=goSolo;goSolo=function(n,...a){if(!choose41())return o(n,...a);pick41(n,q=>{pend41=q;o(n,...a)})}}
document.head.insertAdjacentHTML('beforeend',`<style>.sh41{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:4px 0 10px}#dlg .sh41 h3{margin:0 0 4px;font:400 30px/1.2 Sign;color:#ffe9b8;text-align:center;-webkit-text-stroke:5px #2a1608;paint-order:stroke fill}.sh41>div{display:flex;flex-direction:column;gap:9px}
#dlg .sh41 button{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:grid;grid-template-columns:92px 1fr;column-gap:12px;align-content:center;min-height:138px;padding:9px 14px 9px 10px;background:#fff6dc;border:4px solid #b98a4e;border-radius:18px;text-align:left;font-family:Body;color:#5a3418;word-break:keep-all;-webkit-text-stroke:0;text-shadow:none}#dlg .sh41 button *{-webkit-text-stroke:0;text-shadow:none}
#dlg .sh41 button:hover{filter:brightness(1.04)}#dlg .sh41 button:focus-visible{outline:5px solid #3c9fdd;outline-offset:2px}#dlg .sh41 button.on{background:#ffe08a;border-color:#3a7a24;box-shadow:0 0 0 4px #7fc04a}#dlg .sh41 button.no{cursor:default;background:#d9c7a2;border-color:#a58a60}
#dlg .sh41 img{grid-row:1/9;width:92px;height:104px;object-fit:contain;align-self:center;margin:0}#dlg .sh41 .no img{filter:brightness(0) opacity(.28)}.sh41 b{font:400 29px/1.2 Sign;color:#8a1f18}.sh41 span{font-size:22px;line-height:1.24}.sh41 em{font:normal 800 20px/1.24 Body;color:#2f7a1e;margin-top:3px}#dlg .sh41 small{display:block;font:800 20px/1.24 Body;color:#7a4a20;margin-top:2px}
.sh41 i{position:absolute;right:-8px;top:-11px;font:400 21px/1.2 Sign;color:#fff;background:#c4361e;border:3px solid #17110c;border-radius:12px;padding:2px 10px 4px}.ph .b41{width:1500px!important;max-width:none}.ph .b41>p{margin:0}.ph .b41 h1{margin:0}.ph .sh41{gap:12px;margin:0}.ph #dlg .sh41 button{min-height:118px;padding:5px 10px 5px 8px}.ph .sh41>div{gap:6px}</style>`);
// ---------- 던지기 ----------
function land41(p,m,ex){const k=cur41(p.d);if(k==p.d)return false;const{tx:x,ty:y,lv}=p,Q=B41[k],c=D41[k].c,L=r=>near(x,y-40,r,lv).filter(e=>!e.dead);
 if(k=='rum'||k=='ins'){Snd.play('wave');const mm=m*Q.dmg/55;for(const s of[1,-1])zones.push({k:'wave',x,y,s,t:0,max:S.req.wine?1.5:.8,hit:new Set(),m:mm,ex:{lv,...ex,c,...(k=='rum'?{knock:Q.knock,slow:Q.slow,slowT:Q.t,wet:0}:{wet:0})},k41:k});
  if(k=='ins'){let n=0;for(const f of S.an){if(f.ko||f.mv||inside(f))continue;const q=pos(f);if(Math.abs(q.x-x)>Q.r||(q.ty=='t')!=(lv=='t'))continue;const M=st(f).hp,v=Math.min(M-f.hp,M*Q.heal);f.hp+=v;n++;say(q.x,q.y-190,v>1?'+'+Math.round(v):'든든!',{c:'#ffe69a',size:32,t:1.3});puff(q.x,q.y-90,8,['#ffdd80','#fff8dc','#8fd05a'],{v:150,r:9,g:-120})}if(n)Snd.play('heart')}return true}
 if(k=='mak'){Snd.play('foam');ring(x,y-30,Q.r,'#fff8ea',.6,18);flash(x,y-60,460,'#fff3dc');puff(x,y-30,40,['#fffaf0','#f3ead6','#fff'],{v:620,r:34,t:1.3,g:20,k:'foam'});boom(x,y-40,Q.r,Q.dmg*m,{brew:1,stun:Q.stun,lift:.7,c:'#fff3dc',...ex});zones.push({k:'milk41',x,y,t:0,max:Q.t,lv,tk:0});return true}
 if(k=='chk'){Snd.play('foam');hitstop=.05;const V=L(Q.r+60);zones.push({k:'vine41',x,y,t:0,max:Q.bind+.3,L:V.map(e=>({e,x0:e.x})),lv,sd:Math.random()*9});ring(x,y-30,Q.r,'#b57ae0',.5,16);puff(x,y-20,26,['#8a48c0','#c08af0','#5f9f3a','#8fc85a'],{v:380,r:15,t:.9});for(const e of V){if(!isBig(e)&&!ENEMY[e.k].fix)e.x+=(x-e.x)*Q.pull;hurt(e,Q.dmg*m,{brew:1,stun:Q.bind,c:'#d9b0ff',...ex})}return true}
 if(k=='bour'){Snd.play('fire');ring(x,y-30,190,'#ffb03c',.4,16);puff(x,y,18,FIRE,{v:340,r:16,g:-120});boom(x,y-40,Q.r,Q.dmg*m,{fire:1,burn:2.5,c:'#ffb03c',...ex});zones.push({k:'pop41',x,y,t:0,max:Q.span+.5,lv,m,ex,L:Array.from({length:Q.n},(_,i)=>({a:.12+i*Q.span/Q.n*.8,d:.42,tx:x+(i%2?1:-1)*rnd(30,270),h:rnd(150,320),r:rnd(6)}))});return true}
 if(k=='teq'){Snd.play('charge');const V=L(Q.r),b=V.sort((a,b)=>b.hp-a.hp)[0];flash(x,y-80,760,'#dffff8');ring(x,y-40,Q.r,'#9ff0e4',.45,14);zones.push({k:'sun41',x:b?b.x:x,y:b?b.y-b.h*.5:y-60,e:b,t:0,max:.75});puff(x,y-30,22,['#ffffff','#dffff8','#b8e04a'],{v:460,r:10,t:.8,k:'shard'});for(const e of V)hurt(e,(e===b?Q.big:Q.dmg)*m,{c:e===b?'#fff6a0':'#9ff0e4',show:e===b,fear:isBig(e)?0:Q.fear,...ex});shake=Math.max(shake,b?14:8);return true}
 return false}
function step41(dt){for(const z of zones){if(z.k41=='rum')for(const e of z.hit)e.sw41=T+B41.rum.t;
  if(z.k=='milk41'&&(z.tk-=dt)<=0){z.tk=.3;for(const e of near(z.x,z.y-40,B41.mak.r,z.lv))if(!e.dead&&!isPart(e)){e.slow=Math.min(e.slow||1,B41.mak.slow);e.slowT=Math.max(e.slowT,.6)}}
  if(z.k=='pop41')for(const q of z.L){const u=z.t-q.a-q.d;if(u>=0&&!q.on){q.on=1;Snd.play('soda',.08);boom(q.tx,z.y-30,B41.bour.er,B41.bour.each*z.m,{lv:z.lv,fire:1,burn:1.5,c:'#ffd070',...z.ex});puff(q.tx,z.y-26,9,['#fff6d0','#ffd070','#ff8a1e'],{v:280,r:11,t:.5});ring(q.tx,z.y-26,B41.bour.er*.8,'#ffe08a',.22,9)}}}}
// 그림: 뽀얀 구름, 칡덩굴, 튀는 팝콘, 번쩍이는 소금 별
function vineOn41(e,x,y,u,sd,n=2){const h=Math.min(e.h*.8,190),w=Math.max(34,Math.min(e.w*1.1,92)),up=clamp(u*5,0,1),seg=(i,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();const y0=y-h*(i+.35)/n*up,d=i%2?1:-1;g.moveTo(x-w*d*.9,y0+16);g.quadraticCurveTo(x,y0+34,x+w*d*.9,y0-12);g.stroke()};g.lineCap='round';
 for(let i=0;i<n;i++){if(up<(i+.4)/n)continue;seg(i,'#1c2a10',13);seg(i,'#4f8a34',7.5);g.save();g.translate(0,-2);seg(i,'#9fd05a',2.4);g.restore();const d=i%2?1:-1,y0=y-h*(i+.35)/n*up;FX39.leaf?FX39.leaf(x+w*d*.8,y0-8,.62,d*.6+Math.sin(T*3+i)*.1):0;if(i==1&&n>1)for(let j=0;j<4;j++){g.fillStyle=j%2?'#a86ad8':'#d08af0';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.arc(x-w*.3+(j%2)*13,y0+2-j*9,9-j*1.2,0,7);g.fill();g.stroke()}}}
{const o=drawZones;drawZones=function(){o();for(const z of zones){if(!/41$/.test(z.k))continue;const u=z.t/z.max;g.save();
 if(z.k=='milk41'){const a=Math.min(1,z.t*4,(1-u)*4);for(const[c,s,dy]of[['#b9a98a',1.06,5],['#fdf6e6',1,0],['#ffffff',.62,-10]]){g.fillStyle=c;g.globalAlpha=a*(c=='#ffffff'?.55:.8);g.beginPath();for(let i=0;i<9;i++){const t=(i-4)/4,X=z.x+t*B41.mak.r*.86+Math.sin(T*.9+i)*9,R=(54-22*Math.abs(t))*s*(1+.07*Math.sin(T*1.7+i*2));g.moveTo(X+R*1.35,z.y-R*.32+dy);g.ellipse(X,z.y-R*.32+dy,R*1.35,R*.72,0,0,7)}g.fill()}}
 if(z.k=='vine41'){g.globalAlpha=Math.min(1,(1-u)*6);const V=z.L.filter(q=>!q.e.dead).sort((a,b)=>a.e.x-b.e.x);let lx=-1e9;for(const q of V){const near=q.e.x-lx<46;if(near)continue;lx=q.e.x;vineOn41(q.e,q.e.x,q.e.y,z.t,z.sd,V.length>5?1+(V.indexOf(q)%2):2)}}
 if(z.k=='pop41')for(const q of z.L){const v=(z.t-q.a)/q.d;if(v<0||v>1)continue;corn41(z.x+(q.tx-z.x)*v,z.y-20-Math.sin(v*Math.PI)*q.h,.7+v*.5,q.r+v*9)}
 if(z.k=='sun41'){const e=z.e&&!z.e.dead?z.e:null,x=e?e.x:z.x,y=e?e.y-e.h*.5:z.y,s=Math.sin(Math.min(1,u*1.6)*Math.PI*.5),a=clamp((1-u)*2.4,0,1);g.globalAlpha=a;g.translate(x,y);g.rotate(u*.5);for(const[c,k]of[[INK,1.1],['#6fe0d2',1],['#fffbe0',.62]]){g.fillStyle=c;g.beginPath();for(let i=0;i<16;i++){const r=(i%2?38:i%4?96:150)*k*s,t=i/16*6.2832;g[i?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r)}g.closePath();g.fill()}}
 g.restore()}}}
function corn41(x,y,s,r){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);const B=[[-11,2,12],[4,-10,13],[13,5,11],[0,10,11]];g.fillStyle=INK;g.beginPath();for(const[a,b,c]of B){g.moveTo(a+c+4,b);g.arc(a,b,c+4,0,7)}g.fill();g.fillStyle='#fff4cf';g.beginPath();for(const[a,b,c]of B){g.moveTo(a+c,b);g.arc(a,b,c,0,7)}g.fill();g.fillStyle='#e8a83a';g.beginPath();g.arc(1,1,5,0,7);g.fill();g.restore()}
// ---------- 먹이기: 짝 기술은 선반을 따르고, 술마다 덤이 있어요 ----------
const word41=(t,s)=>{const k=cur41(s);if(k==s)return t;const n=nm41(k);return s=='wine'?t.replace(/와인|포도주/g,n):s=='beer'?t.replace(/맥주/g,n):t.replace(/위스키/g,n)};
{const o=feedGo;feedGo=function(s,f){const k=cur41(s);if(k==s)return o(s,f);const C=COMBO[f.k],c=C[s];C[s]=[word41(c[0],s),word41(c[1],s)+'. '+nm41(k)+(ga41(nm41(k))=='이'?'이라 ':'라 ')+D41[k].f];try{o(s,f)}finally{C[s]=c}
 const B=f.buff,M=st(f).hp,sh=v=>v*mul()**.4;if(!B)return;if(k=='rum'){B.t*=1.35;B.max*=1.35}if(k=='ins'){f.hp=Math.min(M,f.hp+M*.6)}if(k=='mak')for(const q of fighting())q.shield=Math.max(q.shield||0,sh(70));if(k=='chk')f.shield=Math.max(f.shield||0,sh(240));if(k=='bour')B.pow*=1.2;if(k=='teq'){B.pow*=1.6;B.t*=.7;B.max*=.7}}}
// ---------- 손님마다 가장 좋아하는 술 ----------
const fav41=m=>K41.find(k=>D41[k].fav.includes(m)),favOn41=()=>S&&(!same41()||!window.BOT&&open41().length>3);
{const o=served;served=function(id,s,pm=1){const q=S.guests[id];if(q&&!q.out&&fav41(q.m)==cur41(s)&&favOn41()){pm*=B41.fav;const p=gpos(id);say(p.x,p.y-316,'제일 좋아하는 술!',{c:'#ff9ab0',size:30,t:1.5});for(let i=0;i<5;i++)parts.push({x:p.x+rnd(-30,30),y:p.y-150,vx:rnd(-50,50),vy:-rnd(80,170),g:-40,life:0,max:1,r:rnd(8,13),c:'#ff7a9a',k:'bubble'});if(window.addToast)addToast(B41.ta)}o(id,s,pm)}}
{const o=card;card=function(...a){const r=o(...a),m=typeof a[0]=='number'?a[0]:null,e=$('#gcard span');if(m!=null&&e&&favOn41()){const k=fav41(m);if(k&&open41().includes(k))e.insertAdjacentHTML('beforeend',`<em class="gf35 g40" style="color:#2f7a1e">제일 좋아하는 술: ${nm41(k)}</em>`)}return r}}
