// 처음 하는 사람: 게임 소개 네 장과, 한 번에 하나씩 배우는 첫 밤. 글은 easy_data.js의 INTRO와 LTEXT에 있어요.
// S.les = 지금 배우는 차례(저장됨). 첫 밤이 아니면 없음, 다 배우면 99. 배우는 동안에는 아직 안 배운 화면을 숨기고, 쉬는 시간은 저절로 끝나지 않아요.
// ---------- 게임 소개 ----------
const Intro={open:false};{
 stage.insertAdjacentHTML('beforeend','<div id="intro" hidden><canvas></canvas><p></p><button class="nx red"></button><button class="sk">건너뛰기</button><i></i></div>');
 const E=$('#intro'),C=E.querySelector('canvas'),x=C.getContext('2d');let n=0,t=0,l=0,done=null;
 const img=(k,X,Y,s,o={})=>{const i=IMG[k],m=ART[k];if(!i)return;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.globalAlpha=o.a??1;x.drawImage(i,-m[2]*s/2,-m[3]*s*(o.c?.5:1),m[2]*s,m[3]*s);x.restore()};
 const pop=d=>{const u=clamp((t-d)/.35,0,1);return u<=0?0:u<1?1+Math.sin(u*3.14)*.18-(1-u)*(1-u):1};
 const who=(k,X,Y,s,o={})=>{const q=pop(o.d||0);if(q)warp(x,look(k,[0,0,0]),X,Y,s*q,{flip:o.flip,lean:.03*Math.sin(t*(o.v||3)+X),sy:1+.02*Math.sin(t*5+X),n:14})};
 const bad=(k,X,Y,s,o={})=>{const q=pop(o.d||0);if(q)warp(x,spl(k),X-Math.max(0,1-t)*0,Y-Math.abs(Math.sin(t*6+X))*16,s*q,{flip:o.flip,lean:.06*Math.sin(t*6+X),n:14})};
 const room=(k,s,Y)=>{const i=IMG[k];if(!i)return;const w=RW*s,h=FH*s;x.save();x.fillStyle=INK;x.beginPath();x.roundRect(W/2-w/2-12,Y-h-12,w+24,h+24,18);x.fill();x.drawImage(i,W/2-w/2,Y-h,w,h);x.restore()};
 const bg=c=>{const s=IMG.sky,h=IMG.hills;x.fillStyle='#17102b';x.fillRect(0,0,W,H);if(s){const k=Math.max(W/2600,H/1160)*1.05;x.drawImage(s,W/2-1300*k,H*.8-1160*k,2600*k,1160*k)}if(h){const k=W/2600*1.1;x.drawImage(h,W/2-1300*k,H*.74-700*k*.8,2600*k,700*k)}x.fillStyle='#2a1a26';x.fillRect(0,H*.72,W,H);x.fillStyle='#46344a';x.fillRect(0,H*.72,W,12);if(c){x.fillStyle=c;x.fillRect(0,0,W,H)}};
 const SC=[()=>{const k=H/900,Y=H*.72;bg();room('r_bar',1.62*k,Y);who('capy',W/2-190*k,Y+16*k,.3*k,{d:.3});who('cat',W/2+20*k,Y+16*k,.27*k,{d:.55});const q=pop(.9);if(q)img('man1',W/2+250*k,Y+14*k,320*k*q/ART.man1[3])},
  ()=>{const k=H/900,Y=H*.72;bg();room('r_brew',1.62*k,Y);[['grape','wine',-250],['barley','beer',250]].forEach(([a,b,X],i)=>{const u=(t*.55+i*.5)%1.6,v=clamp(u/.7,0,1);if(u<.8)img('i_'+a,W/2+X*k*(1-v)*1.5,Y-(150+260*Math.sin(v*3.14))*k,1.1*k*(1-v*.4),{c:1,r:v*4});const q=pop(.7+i*.5);if(q)img('i_'+b,W/2+X*k,Y+30*k,2.1*k*q)})},
  ()=>{const k=H/900,Y=H*.76;bg('#7a122455');bad('oak',W/2+330*k,Y,.5*k,{d:.5});bad('grape',W/2-20*k,Y+20*k,.36*k,{d:.2});bad('barley',W/2-330*k,Y+26*k,.33*k,{d:0});bad('barley',W/2-500*k,Y+10*k,.28*k,{d:.7});if(t>1)for(const[X,h]of[[-330,420],[-20,470],[330,640]])txtX('!',W/2+(X+70)*k,Y-h*k*.85,90*k)},
  ()=>{const k=H/900,Y=H*.76;bg();room('r_bar',1.1*k,H*.72);who('bab',W/2+60*k,Y-FH*1.1*k-8*k,.24*k,{d:.2});who('capy',W/2+390*k,Y+14*k,.28*k,{d:.4});who('cat',W/2-370*k,Y+14*k,.26*k,{d:.6,flip:true});bad('grape',W/2+640*k,Y+20*k,.25*k,{d:.9});bad('barley',W/2-610*k,Y+20*k,.24*k,{d:1,flip:true})}];
 const txtX=(s,X,Y,z)=>{x.font=z+'px Sign';x.textAlign='center';x.lineJoin='round';x.lineWidth=z*.25;x.strokeStyle=INK;x.strokeText(s,X,Y);x.fillStyle='#ff6a4a';x.fillText(s,X,Y)};
 const set2=()=>{t=0;E.querySelector('p').innerHTML=INTRO[n];E.querySelector('.nx').textContent=n<3?'다음':'시작하기';E.querySelector('i').innerHTML=INTRO.map((_,i)=>`<u class="${i<=n?'on':''}"></u>`).join('')};
 const loop2=q=>{if(!Intro.open)return;t+=Math.min(.05,(q-l)/1000||0);l=q;const w=Math.round(W*K),h=Math.round(H*K);if(C.width!=w||C.height!=h){C.width=w;C.height=h}x.setTransform(K,0,0,K,0,0);SC[n]();requestAnimationFrame(loop2)};
 Intro.end=()=>{Intro.open=false;E.hidden=true;const f=done;done=null;if(f)f()};Intro.next=()=>{Snd.play('pick');if(++n>3)return Intro.end();set2()};
 Intro.play=f=>{done=f;n=0;Intro.open=true;E.hidden=false;set2();l=performance.now();requestAnimationFrame(loop2)};
 E.onclick=e=>{e.stopPropagation();if(e.target.closest('.sk'))Intro.end();else if(t>.25)Intro.next()};
}
// ---------- 첫 밤 배우기 ----------
$('#dock').insertAdjacentHTML('beforebegin','<div id="lesson" hidden><canvas width="240" height="240"></canvas><b></b><span></span><em></em><button>혼자 할래요</button></div>');$('#hud').insertAdjacentHTML('beforeend','<div id="hand" hidden><svg viewBox="0 0 64 76"><path d="M20 34V11q0-6 6-6t6 6v18q8-3 12 1q7-1 9 4q7 1 7 9v9q0 20-21 20q-13 0-19-10L7 46q-3-6 2-9q5-2 11 5z" fill="#fff6dc" stroke="#17110c" stroke-width="5" stroke-linejoin="round"/></svg></div>');
const restNow=()=>!!(N&&N.clear>0),fightNow=()=>!!(N&&!N.clear),seenE=k=>en.filter(e=>{if(e.dead||k&&e.k!=k)return false;const x=toS(e.x,e.y).x;return x>60+IL&&x<W-40-IR});
const elAt=q=>{const e=typeof q=='string'?$(q):q;if(!e)return null;const r=e.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,X=ROT?cy:cx,Y=ROT?innerWidth-cx:cy;return[(X-OXY[0])/SC,(Y-OXY[1])/SC]},wAt=(x,y)=>{const p=toS(x,y);return[p.x,p.y]},slotAt=id=>SM[id]?wAt(SM[id].x,SM[id].y-20):null;
const freeS=(ty,side)=>SL.filter(s=>s.ty==ty&&(!side||s.side==side)&&!at(s.id)&&vis(s.x,-40)).sort((a,b)=>Math.abs(a.x-CX)-Math.abs(b.x-CX))[0];
const need=c=>{const m=Math.ceil(c-S.coins);if(m>0){S.coins+=m;say(CX,G-420,`단골의 용돈 +${m}`,{c:'#ffd23c',size:48,t:2.2})}};
const look3=(x,y,z)=>{const q=PH?.86:1;Object.assign(cam,{tx:x,ty:y,tz:z*q})};
// 싸우는 동안에는 오른쪽 거리를, 배우는 동안에는 술집을 보여 줘요
const camHome=()=>Object.assign(cam,{tx:CX+(PH?130:170),ty:1250,tz:PH?.57:.68}),camR=()=>{const z=PH?.57:.68;Object.assign(cam,{tx:Math.max(CX+(PH?130:170),SM['s:1:1'].x-W*.16/z),ty:1250,tz:z})};
let L0=null; // 지금 차례의 상태 {st, live, sold, thrown, cheered}
const goHand=()=>[elAt('#go')],LES=[
 {id:'bab',pic:['a','bab'],use:'place',shop:['bab'],only:s=>s.ty=='u',onlyT:'옥상에 놓아 보세요',hand:()=>{const s=freeS('u');return[elAt('.fc[data-k=bab]'),s&&slotAt(s.id)]},start:()=>need(price('bab')),done:()=>S.an.some(f=>f.k=='bab'),bot:()=>place('bab',freeS('u').id)},
 {id:'open',pic:['a','cat'],go:1,hand:goHand,done:()=>!!N,bot:()=>callNext()},
 {id:'watch',pic:['i','barley'],enter:camR,done:restNow,wait:1},
 {id:'serve',pic:['i','man0'],use:'serve',when:restNow,start(){camHome();const id=seatIds()[0];S.guests={[id]:{m:0,want:'beer',in:0,out:0,pat:999,max:999,n:0,fx:0}};S.stock.beer=Math.max(1,S.stock.beer);L0.g=id;L0.sold=S.st.sold;Snd.play('pop')},hand:()=>{const p=gpos(L0.g);return[wAt(p.x,p.y-90)]},done:()=>S.st.sold>L0.sold,bot:()=>serveClick(L0.g)},
 {id:'capy',pic:['a','capy'],use:'place',shop:['capy'],only:s=>s.ty=='s'&&s.side>0,onlyT:'오른쪽 거리에 놓아 보세요',start(){need(price('capy'));L0.n=nOf('capy')},hand:()=>{const s=freeS('s',1);return[elAt('.fc[data-k=capy]'),s&&slotAt(s.id)]},done:()=>nOf('capy')>L0.n,bot:()=>place('capy',freeS('s',1).id)},
 {id:'next1',pic:['i','grape'],go:1,hand:goHand,done:fightNow,bot:()=>callNext()},
 {id:'toss',enter:camR,pic:['i','i_beer'],use:'throw',when:()=>fightNow()&&seenE().length&&(N.t>5||!N.q.length),skip:restNow,hold:1,start(){S.stock.beer=Math.max(1,S.stock.beer)},hand:()=>[elAt('.dr[data-d=beer]')],done:()=>L0.thrown,bot:()=>tapDrink('beer')},
 {id:'evo',pic:['i','star'],use:'evolve',when:restNow,start(){camHome();sel=null;panel();L0.e=S.st.evo;const f=S.an.find(f=>f.k=='bab')||S.an.find(f=>!inside(f));L0.f=f;need(Math.min(...[0,1,2].filter(i=>!canUp(f,i)).map(i=>upCost(f,i)))+10)},d2:()=>sel&&sel.f,hand:()=>{if(sel&&sel.f){const b=[...document.querySelectorAll('#panel [data-p]')].find(b=>!b.disabled);return[b&&elAt(b)]}const p=pos(L0.f);return[wAt(p.x,p.y-60)]},done:()=>S.st.evo>L0.e,bot:()=>{if(!sel){sel={f:L0.f};panel();return}const b=[...document.querySelectorAll('#panel [data-p]')].filter(b=>!b.disabled);b.length&&b[Math.random()*b.length|0].click();sel=null;panel()}},
 {id:'left',pic:['i','barley'],use:'place',shop:['capy','bab','cat'],only:s=>s.ty=='s'&&s.side<0,onlyT:'왼쪽 거리에 놓아 보세요',start(){sel=null;panel();need(price('capy'));{const z=PH?.56:.68;look3(SM['s:-1:0'].x+(W/2-560)/z,1275,PH?z/.86:z)}},hand:()=>{const s=freeS('s',-1),c=['capy','cat','bab'].find(k=>S.coins>=price(k));return[elAt(`.fc[data-k=${c||'bab'}]`),s&&slotAt(s.id)]},done:()=>S.an.some(f=>pos(f).ty=='s'&&pos(f).side<0),bot:()=>place(['capy','cat','bab'].find(k=>S.coins>=price(k)),freeS('s',-1).id)},
 {id:'next2',pic:['a','capy'],go:1,hand:goHand,done:fightNow,bot:()=>callNext()},
 {id:'build',pic:['i','sign'],use:'build',when:restNow,start(){sel=null;panel();L0.b=S.built;need(ROOMC[S.built]);S.ing.wood=Math.max(S.ing.wood,ROOMW[S.built]);look3(CX+100,1275,.66)},d2:()=>sel&&sel.lot,hand:()=>{if(sel&&sel.lot)return[elAt('#panel [data-r]')];const[c,f]=lots().find(q=>q[1]==1&&colX(q[0])>CX)||lots()[0];return[wAt(colX(c)+RW/2,topY(f)+FH*.62)]},done:()=>S.built>L0.b,bot:()=>{if(!sel){sel={lot:lots().find(q=>q[1]==1&&colX(q[0])>CX)||lots()[0]};panel();return}document.querySelector('#panel [data-r]')?.click()}},
 {id:'next3',pic:['i','grape'],go:1,hand:goHand,done:fightNow,bot:()=>callNext()},
 {id:'toast',pic:['i','i_beer'],use:'toast',when:()=>fightNow()&&N.t>5&&(seenE().length>2||!N.q.length&&seenE().length)&&fighting().some(f=>!f.drink),skip:restNow,hold:1,start(){S.toast=1},hand:()=>{const p=elAt('#toast');return[p&&[p[0]-20,p[1]]]},done:()=>L0.cheered,bot:()=>cheers()},
];
const OPEN={shop:0,hour:1,tray:3,fix:5,ing:6,friend:7,sys:8,fore:8,room:10,toast:12}; // 몇 번째 차례부터 보이는지
const Lesson=window.Lesson={get on(){return Intro.open||!!(S&&started&&S.les!=null&&S.les<LES.length)},get hold(){return !!(this.on&&!Intro.open&&L0&&L0.live&&LES[S.les].hold)},
 hides(k){k=k=='lots'?'room':k;return started&&S&&S.les!=null&&S.les<(OPEN[k]??0)},
 want(){if(Intro.open)return'intro';const s=LES[S.les];return L0&&L0.live?(s.wait?'wait':s.id):fightNow()&&S.les>4?null:'wait'},uses(){const s=!Intro.open&&LES[S.les];return s&&s.use?[s.use]:[]},bot(){Intro.open?Intro.next():LES[S.les].bot()},
 step(){if(Intro.open||!started||!S||S.les==null||over||paused)return;S.due=0;if(S.les>=LES.length)return;if(S.les<12)S.toast=0;if(!L0||L0.n0!=S.les){L0={n0:S.les};LES[S.les].enter?.()}if(restNow())N.clear=Math.max(N.clear,GAP);const s=LES[S.les];
  if(!L0.live){if(s.skip&&s.skip())return this.go();if(s.when&&!s.when())return;L0.live=1;if(s.start)s.start();show3(s);ui()}else if(s.done())this.go()},
 go(){S.les++;L0=null;$('#lesson').hidden=$('#hand').hidden=true;if(S.les>=7)S.coach=9;if(S.les>=LES.length)this.end();ui()},
 end(){S.les=99;S.coach=9;L0=null;$('#lesson').hidden=$('#hand').hidden=true;banner('이제 혼자서도 잘해요!','해가 뜰 때까지 술집을 지켜 주세요',{t:3});if(!S.rich&&!fightNow())save();ui()}};
// 벽이 많이 깨진 첫 순간에 한 번만 '고치기'를 알려 줘요
let tipF=null;const TIP={id:'fix',pic:['i','sign']},canFix=()=>S.wall<wallMax()*.7&&S.ing.wood>0&&S.coins>=15;
function tipStep(dt){if(!S||!started||S.les==null||Intro.open)return;const busy=over||S.les<LES.length&&L0&&L0.live;
 if(tipF){tipF.t+=dt;if(S.wall>tipF.w+20||tipF.t>14||busy||!canFix()){tipF=null;if(!busy||over)$('#lesson').hidden=$('#hand').hidden=true}else tipF.w=Math.min(tipF.w,S.wall);return}
 if(!S.tipFix&&S.les>=5&&!busy&&!cut&&!paused&&!bn&&canFix()){S.tipFix=1;tipF={t:0,w:S.wall};show3(TIP)}}
function show3(s){$('#lesson button').hidden=s==TIP;const t=LTEXT[s.id],E=$('#lesson'),c=E.querySelector('canvas'),x=c.getContext('2d');E.hidden=false;x.clearRect(0,0,240,240);if(s.pic[0]=='a')thumb(c,s.pic[1],[0,0,0]);else{const i=IMG[s.pic[1]];if(i){const k=Math.min(230/i.width,230/i.height);x.drawImage(i,120-i.width*k/2,240-i.height*k,i.width*k,i.height*k)}}E.querySelector('b').textContent=t.t;E.querySelector('span').innerHTML=t.s;E.querySelector('em').textContent=t.d;E.querySelector('em').hidden=!t.d;E.classList.remove('pop');void E.offsetWidth;E.classList.add('pop')}
$('#lesson button').onclick=()=>Lesson.end();
// 손가락: 누를 곳을 톡톡, 끌 곳은 여기서 저기까지
function handStep(){const E=$('#hand'),s=tipF&&S&&started?{hand:()=>[elAt('#fix')]}:Lesson.on&&!Intro.open&&L0&&L0.live&&LES[S.les];if(!s||!s.hand||drag&&drag.on||paused||over){E.hidden=true;return}const[a,b]=s.hand();if(!a||s.shop&&!b){E.hidden=true;return}E.hidden=false;const t=performance.now()/1000;let x,y,q=1;if(b){const u=(t%2)/2,v=clamp((u-.15)/.6,0,1),e=v*v*(3-2*v);x=lerp(a[0],b[0],e);y=lerp(a[1],b[1],e);q=u<.12||u>.8?1.15:.95;E.style.opacity=u>.92?0:1}else{[x,y]=a;q=1+.13*Math.sin(t*6);E.style.opacity=1}E.style.transform=`translate(${x-20}px,${y-6}px) scale(${q})`}
// ---------- 다른 파일의 함수를 감싸서, 아직 안 배운 것을 숨겨요 ----------
const l_update=update;update=function(dt){if(!window.BOT)Lesson.step();if(!window.BOT&&Lesson.hold)return;if(!window.BOT)tipStep(dt);l_update(dt)};
const l_render=render;render=function(){l_render();handStep()};
const l_ui=ui;ui=function(){l_ui();if(!S||!started)return;const H0=$('#hud'),on=Lesson.on,s=on&&!Intro.open&&LES[S.les];for(const k in OPEN)H0.classList.toggle('no-'+k,Lesson.hides(k));H0.classList.toggle('lesson',!!s);if(S.les!=null){$('#tubB').hidden=true;for(const d of $('#fore').children)if(d.textContent[0]=='★')d.hidden=true}
 if(s){if(!(s.go&&L0&&L0.live))$('#go').hidden=true;const L=L0&&L0.live&&s.shop;H0.classList.toggle('no-shop',!L&&S.les<9);if(L)for(const e of document.querySelectorAll('.fc'))e.hidden=!L.includes(e.dataset.k);if(L0&&L0.live&&LTEXT[s.id].d2)set($('#lesson em'),LTEXT[s.id][s.d2()?'d2':'d'])}
 $('#lesson').classList.toggle('away',!!sel&&PH||paused)};
const l_panel=panel;panel=function(){if(sel&&S.les!=null&&(sel.f&&Lesson.hides('friend')||!sel.f&&Lesson.hides('room')))sel=null;l_panel()};
const l_lots=drawLots;drawLots=function(){if(!Lesson.hides('room'))l_lots()};const l_marks=drawRoomMarks;drawRoomMarks=function(){if(!Lesson.hides('room'))l_marks()};
const only3=slot=>{const s=Lesson.on&&!Intro.open&&L0&&L0.live&&LES[S.les];if(s&&s.only&&!s.only(SM[slot])){no(s.onlyT);return false}return true};
const l_place=place;place=function(k,slot){return only3(slot)&&l_place(k,slot)};const l_move=move;move=function(f,slot){if(only3(slot))l_move(f,slot)};
const l_throw=throwDrink;throwDrink=function(...a){l_throw(...a);if(L0)L0.thrown=1};const l_cheers=cheers;cheers=function(){const r=l_cheers();if(r&&L0)L0.cheered=1;return r};
const l_coach=coach;coach=function(n){if(S.les!=null&&!window.BOT){S.coach=S.les<7?3.5:9;$('#coach').hidden=true;return}l_coach(n)};
const l_guest=guestIn;guestIn=function(){if(S.les!=null&&S.les<5)return;l_guest()};const l_next=nextGuest;nextGuest=function(){return S.les!=null?Math.random()*3|0:l_next()};
const l_meet=meet;meet=function(m){if(!Lesson.on||window.BOT)l_meet(m)};
const l_gold=goldOrder;goldOrder=function(){if(S.les==null)l_gold()};const l_ask=askReq;askReq=function(){if(S.les!=null){S.due=0;return}l_ask()};
const l_begin=begin;begin=function(...a){L0=tipF=null;$('#lesson').hidden=$('#hand').hidden=true;l_begin(...a);if(help&&S&&S.night==0&&S.hour>0){S.wall=wallMax();S.coins+=120;S.ing.wood+=3;ui()}help=0};
const l_banner=banner;banner=function(a,b,o){if(S&&S.les!=null&&S.les<LES.length&&!cut&&!/완성|끊었/.test(a+b))return;l_banner(a,b,o)};
const l_pause=toTitle;toTitle=function(){L0=tipF=null;l_pause()};
const l_meet2=meet2;meet2=function(k){if(S.les==null)l_meet2(k)};
// ---------- 시작하는 곳 ----------
function firstNight(){L0=null;S.les=0;S.coach=3.5;S.found.cheer=1;bn=null;$('#coach').hidden=true;camHome();if(!S.rich)save();ui();panel()}
const l_newTrip=newTrip;newTrip=function(){trip=getTrip();if(trip.duck||window.BOT)return l_newTrip();Intro.play(()=>{l_newTrip();firstNight()})};
function learnAgain(){Intro.play(()=>{const s=fresh();s.rich=true;s.coach=9;begin(s,{rich:1});starters();jobs();S.wall=wallMax();firstNight()})}
const l_title=titleUI;titleUI=function(){l_title();const nw=$('#title').classList.contains('new');$('#tB').hidden=$('#tP').hidden=nw};
$('#tE').onclick=()=>{Snd.init();learnAgain()};
// 첫 밤에 진 사람: 질 때마다 적이 조금씩 약해져서, 같은 시간에 갇히지 않아요
const l_heat=heatMul;heatMul=()=>l_heat()*(S&&S.night==0&&!S.solo&&!S.rich&&!window.BOT?(S.les!=null&&S.hour>2?.88:1)*Math.max(.5,.78**((trip.run||{}).lose0||0)):1);
let help=0;const l_lose=lose;lose=function(){const was=over;l_lose();if(was||!over||S.night||S.solo||S.rich||window.BOT)return;trip=getTrip();if(!trip.run)return;trip.run.lose0=(trip.run.lose0||0)+1;setTrip(trip);const p=document.createElement('p');help=1;p.textContent='괜찮아요! 벽을 고쳐 두고 용돈도 드릴게요';$('#dlg .bx>div:last-child').before(p);if(S.les!=null)for(const b of document.querySelectorAll('#dlg button')){if(b.id=='aftB')b.remove();else if(/이 시간 다시/.test(b.textContent))b.className='red'}};
