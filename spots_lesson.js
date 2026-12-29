// 자리 짓기 배우기: 손가락을 따라 직접 짓고, 친구를 올리고, 고물을 달아 봐요. 글은 SLT, 차례는 SLS에 있어요.
// 자리 짓기가 열린 밤에 처음 쉬는 시간이 오면 저절로 나오고(한 번만, trip.spotL), 첫 화면의 공지와 맛보기에서는 연습 술집에서 해 볼 수 있어요.
const SLT={
 open:{t:'자리 짓기',s:'친구가 설 곳을<br>직접 지어 봐요',d:'자리 짓기 누르기'},
 pick:{t:'망루',s:'높아서 아주 멀리 쏴요.<br>첫 자리 값은 선물!',d:'망루 고르기'},
 site:{t:'어디에 지을까요?',s:'적이 오는 길에<br>지으면 좋아요',d:'빛나는 곳 누르기'},
 ride:{t:'망루가 비었어요',s:'친구를 올려 주면<br>여기서 싸워요',d:'친구를 꾹 눌러서 끌어 올리기'},
 junk:{t:'오늘의 고물',s:'자리에 달면 힘이 붙어요.<br>밤마다 새로 와요',d:'고물 하나 고르기',d2:'망루에 달기'},
 go:{t:'다 됐어요!',s:'새 자리가 얼마나<br>잘 싸우는지 볼까요?',d:'영업 시작 누르기'},
 watch:{t:'잘 보세요',s:'망루는 적을 먼저 보고<br>먼저 쏴요',d:''},
};
const SpotL={on:false,i:0,prac:false,id:null,n:0};{
 const E=$('#lesson'),B=E.querySelector('button'),old=B.onclick,own=()=>SpotL.id||(SpotL.id=Object.keys(SP()).find(i=>spK(i)=='tower')||Object.keys(SP())[0]),panelAll=()=>sel&&sel.sp=='all',spotAt=id=>{const o=SM['x:'+id];return o&&wAt(o.x,o.y-(spK(id)=='gon'?90:50))};
 const low=q=>{const p=elAt(q);return p&&[p[0],p[1]+34]}; // 이름을 가리지 않게 조금 아래를 눌러요
 // 올릴 친구: 멀리 쏘는 친구부터, 이미 밖에 있는 친구 가운데
 const rider=()=>{const L=S.an.filter(f=>!f.ko&&!f.mv&&!seatOf(f)&&pos(f).ty!='x'&&pos(f).ty!='k'),r=f=>['bab','duck','axo','cat','fla','capy','ele'].indexOf(f.k)*2+(inside(f)?1:0);return L.sort((a,b)=>r(a)-r(b))[0]};
 const gift=()=>{const[c,w]=BSPOT.tower.cost;need(c);S.ing.wood=Math.max(S.ing.wood,w)};
 const SLS=[
  {id:'open',pic:'bi_tower',start(){sel=null;panel();gift()},hand:()=>[elAt('#spotB')],done:panelAll},
  {id:'pick',pic:'bi_tower',back:()=>!panelAll()&&!pickM,hand:()=>[low('#panel [data-s=tower]')],done:()=>pickM&&!pickM.junk},
  {id:'site',pic:'bi_tower',back:()=>!pickM&&!own(),hand(){const L=ghosts(),id=L.find(i=>i.endsWith(':1'))||L[0];if(!id)return[];const q=geo(id);return[wAt(q.x,q.y-40)]},done:()=>!!own()},
  {id:'ride',who:1,start(){sel=null;panel();const o=SM['x:'+SpotL.id],f=rider();if(!f)return;const p=pos(f),x=(o.x+p.x)/2,z=clamp((W-(PH?900:940))/(Math.abs(o.x-p.x)+60),ZMIN,.6);bn=null;Object.assign(cam,{tx:x-(PH?190:200)/z,ty:G-330,tz:z})},hand(){const f=rider();return[f&&wAt(pos(f).x,pos(f).y-60),spotAt(SpotL.id)]},done:()=>!!at('x:'+SpotL.id)},
  {id:'junk',pic:'bi_p_horn',d2:()=>pickM&&pickM.junk,hand(){if(pickM&&pickM.junk)return[spotAt(SpotL.id)];if(!panelAll())return[elAt('#spotB')];const j=$('#panel [data-j]');if(j&&PH&&!SpotL.sc){SpotL.sc=1;slide($('#panel'),-9999)}return[low('#panel [data-j]')]},done:()=>S.junk&&S.junk.on},
  {id:'go',pic:'bi_tower',prac:1,start(){sel=null;panel()},hand:()=>[elAt('#go')],done:fightNow},
  {id:'watch',pic:'barley',prac:1,start(){const o=SM['x:'+SpotL.id];Object.assign(cam,{tx:o.x-o.side*140,ty:G-250,tz:PH?.62:.72})},hand:()=>[],done:restNow},
 ];
 const quiet=()=>!paused&&!over&&!cut&&!pickM&&!drag&&!sel&&$('#dlg').hidden&&!AF&&!Intro.open&&Load.st.all;
 const can=()=>spotsOn()&&!fightNow()&&!S.due&&!S.rich&&!S.solo&&!S.endless&&!Lesson.on&&!Object.keys(SP()).length&&S.an.length&&quiet()&&!(trip.spotL||getTrip().spotL);
 const show=s=>{const t=SLT[s.id];show3(s.who?{id:'fix',pic:['a',(rider()||S.an[0]).k]}:{id:'fix',pic:['i',s.pic]});E.querySelector('b').textContent=t.t;E.querySelector('span').innerHTML=t.s;const e=E.querySelector('em');e.textContent=t.d;e.hidden=!t.d;E.classList.add('spl');B.hidden=false;B.textContent=SpotL.prac?'그만하기':'나중에'};
 const go=i=>{SpotL.i=i;const s=SLS[i];if(!s||s.prac&&!SpotL.prac)return SpotL.end();if(s.start)s.start();show(s);ui()};
 const hide=()=>{E.hidden=true;E.classList.remove('spl');$('#hand').hidden=true;SpotL.on=false};
 const learned1=()=>{trip=getTrip();trip.spotL=1;setTrip(trip)};
 SpotL.start=prac=>{Object.assign(SpotL,{on:true,prac:!!prac,id:null,sc:0});S.tipFix=1;bn=null;go(0)};
 SpotL.end=()=>{hide();learned1();sel=null;panel();if(!SpotL.prac){banner('이제 마음대로 지어 보세요!','동네마다 셋까지. 허물면 돌려받아요',{t:3});if(!fightNow())save();return}
  paused=true;Snd.play('win');box('<h1>자리 짓기를 배웠어요!</h1><p>동네마다 셋까지 지을 수 있어요.<br>허물면 오렌지와 나무를 돌려받아요</p>',[['첫 화면으로',()=>{closeD();$('#homeB').onclick()}],['연습 더 하기',()=>{closeD();paused=false;ui()}]],0)};
 SpotL.stop=()=>{const p=SpotL.prac;if(pickM)stopPick();hide();learned1();if(p)$('#homeB').onclick();else{sel=null;panel();ui()}};
 B.onclick=()=>SpotL.on?SpotL.stop():old();
 SpotL.step=()=>{if(!started||!S||window.BOT)return;if(!SpotL.on){if(can())SpotL.start();return}if(paused||over)return;S.due=0;if(restNow())N.clear=Math.max(N.clear,GAP);const s=SLS[SpotL.i];if(!SpotL.prac&&fightNow()){hide();return}if(s.done())return go(SpotL.i+1);if(s.back&&s.back())return go(0);const t=SLT[s.id];if(t.d2){const v=s.d2()?t.d2:t.d;if(E.querySelector('em').textContent!=v)E.querySelector('em').textContent=v}};
 const sl_update=update;update=function(dt){SpotL.step();sl_update(dt)};
 // 손가락은 lesson.js의 것을 함께 써요
 const sl_hand=handStep;handStep=function(){if(!SpotL.on)return sl_hand();const H1=$('#hand'),s=SLS[SpotL.i],h=s&&!paused&&!over&&!(drag&&drag.on)?s.hand():[];if(!h[0]){H1.hidden=true;return}const[a,b]=h,t=performance.now()/1000;let x,y,q=1;H1.hidden=false;if(b){const u=(t%2)/2,v=clamp((u-.15)/.6,0,1),e=v*v*(3-2*v);x=lerp(a[0],b[0],e);y=lerp(a[1],b[1],e);q=u<.12||u>.8?1.15:.95;H1.style.opacity=u>.92?0:1}else{[x,y]=a;q=1+.13*Math.sin(t*6);H1.style.opacity=1}H1.style.transform=`translate(${x-20}px,${y-6}px) scale(${q})`};
 // 배우는 동안에는 증축 자리를 숨겨서 자리 짓기만 보이게 해요
 const sl_hides=Lesson.hides;Lesson.hides=k=>SpotL.on&&(k=='room'||k=='lots')||sl_hides.call(Lesson,k);
 const sl_ask=askReq;askReq=function(){if(SpotL.on){S.due=0;return}sl_ask()};
 const sl_begin=begin;begin=function(...a){if(SpotL.on)hide();sl_begin(...a)};
 const sl_title=toTitle;toTitle=function(){if(SpotL.on)hide();sl_title()};
 const sl_ui=ui;ui=function(){sl_ui();if(!S||!started)return;$('#hud').classList.toggle('spl',SpotL.on);if(SpotL.on){E.classList.toggle('away',paused);if(SLS[SpotL.i].id!='go')$('#go').hidden=true}};
 // 연습 술집: 저장된 밤은 건드리지 않아요
 SpotL.practice=()=>{const s=fresh();Object.assign(s,{rich:true,team:[...CORE],roster:[...CORE],coach:9,night:1,coins:900,rooms:{'1,1':'bar','1,-1':'brew','2,1':'lounge'},built:1});s.ing.wood=20;begin(s,{rich:1});S.an=[['capy','s:1:0',[0,2,0]],['cat','s:-1:0',[1,1,0]],['bab','u:2:0',[1,2,0]],['duck','r:1,1:0',[1,0,0]]].map(([k,p,t])=>Object.assign(mkA(k,p),{t,paid:FRIENDS[k].cost}));reslot();for(const f of S.an)f.hp=st(f).hp;jobs();S.wall=wallMax();S.tipFix=1;bn=null;Object.assign(cam,{tx:CX+200,x:CX+200,ty:1200,y:1200,tz:PH?.5:.58,z:PH?.5:.58});ui();panel();SpotL.start(1)};
}
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tQ" class="gone">자리 짓기 배우기</button>');$('#tQ').onclick=()=>{Snd.init();Load.need(SpotL.practice)()};
TASTE.unshift([$('#tQ'),'자리 짓기 배우기','망루를 짓고 친구를 올려 봐요. 1분이면 돼요']);
