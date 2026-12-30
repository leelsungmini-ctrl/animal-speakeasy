// 처음 만났을 때 한 번씩 알려 주기 (v27). 첫 밤 배우기가 끝난 뒤, 새로운 것이 쓸모 있어지는 바로 그때 손가락이 한 번 짚어 줘요.
// 게임은 멈추지 않아요. 그대로 따라 하거나, 닫거나, 시간이 지나면 사라져요. 배운 것은 trip.tips에 남아요. 글은 TIPS만 고치면 돼요.
const TIP27={gap:16,stay:15,again:2}; // 다음 알림까지 쉬는 초, 떠 있는 초, 못 해 봤을 때 다시 알려 주는 횟수
{const rest=()=>restNow()||!N&&S.an.length,fight=()=>fightNow(),mine=()=>S.an.filter(f=>!f.ko&&!f.mv),out=()=>mine().filter(f=>!inside(f)),
 onScr=p=>p&&p[0]>IL+40&&p[0]<W-IR-40&&p[1]>110&&p[1]<H-120,pt=f=>{const p=pos(f);return wAt(p.x,p.y-60)},free=ty=>SL.filter(s=>s.ty==ty&&!at(s.id)).map(s=>[s,slotAt(s.id)]).find(([,p])=>onScr(p));
 window.TIPS=[
  {id:'pan',t:'옆도 볼 수 있어요',s:'화면을 밀면 움직이고<br>두 손가락으로 줄이고 키워요',pc:'화면을 끌면 움직이고<br>휠을 굴리면 줄이고 키워요',d:'옆으로 밀어 보기',pic:['i','barley'],old:1,
   when:()=>fight()&&N.t>4&&en.length>2,start(m){m.x=cam.tx;m.z=cam.tz},hand:()=>[[W*.62,H*.42],[W*.4,H*.42]],done:m=>Math.abs(cam.tx-m.x)>160||Math.abs(cam.tz/m.z-1)>.12},
  {id:'ult',t:'필살기가 찼어요!',s:'4단까지 자란 친구는<br>큰 기술을 써요',d:'눌러서 터뜨리기',pic:()=>['a',(S.an.find(f=>ultOf(f))||S.an[0]).k],
   when:()=>fight()&&en.filter(onMap).length>3&&S.an.some(f=>ultOf(f)&&(f.u||0)>=1&&!inside(f)&&!f.ko),start(m){m.n=S.st.ult||0},hand:()=>[elAt($('#ultT').hidden||$('#hud').classList.contains('uo26')?'#ults .ready':'#ultT')],done:m=>(S.st.ult||0)>m.n},
  {id:'grab',t:'친구 옮기기',s:'꾹 누르면 들려요.<br>필요한 곳으로 옮겨요',pc:'끌어서 필요한 곳으로<br>옮길 수 있어요',d:'친구를 다른 자리에 놓기',pic:()=>['a',(out()[0]||S.an[0]).k],
   when:()=>rest()&&S.hour>=2&&out().some(f=>onScr(pt(f)))&&free('s'),start(m){m.s=new Map(S.an.map(f=>[f,f.slot]));m.f=out().find(f=>onScr(pt(f)))},hand(m){const s=free('s');return m.f&&S.an.includes(m.f)&&s?[pt(m.f),s[1]]:[]},done:m=>S.an.some(f=>m.s.has(f)&&m.s.get(f)!=f.slot)},
  {id:'in',t:'술집 안 친구',s:'손님에게 술을 날라 주고<br>돈을 벌어 와요',d:'',pic:()=>['a',S.an.find(inside).k],old:1,
   when:()=>rest()&&S.hour>=2&&S.an.some(f=>inside(f)&&onScr(pt(f))),start(m){m.f=S.an.find(f=>inside(f)&&onScr(pt(f)))},hand:m=>S.an.includes(m.f)?[pt(m.f)]:[],done:()=>false,stay:8},
  {id:'wall',t:'벽도 키울 수 있어요',s:'튼튼한 벽은<br>오래 버텨요',d:'벽 막대 누르기',pic:['i','sign'],
   when:()=>rest()&&S.hour>=2&&!(S.wl>0)&&wallNext()&&S.coins>=wallNext().c[0]&&S.ing.wood>=wallNext().c[1],hand:()=>[elAt('#wallB')],done:()=>sel&&sel.wall||S.wl>0},
  {id:'feed',t:'친구도 술을 마셔요',s:'술마다 다른<br>기술이 나와요',d:'술을 친구에게 끌어다 주기',pic:()=>['a',(out()[0]||S.an[0]).k],old:1,
   when:()=>fight()&&N.t>6&&en.filter(onMap).length>1&&Object.values(S.stock).some(n=>n>1)&&out().some(f=>!f.buff&&!f.drink&&onScr(pt(f))),start(m){m.k=Object.keys(S.stock).find(k=>S.stock[k]>1);m.f=out().find(f=>!f.buff&&!f.drink&&onScr(pt(f)))},hand:m=>m.f&&S.an.includes(m.f)?[elAt(`.dr[data-d=${m.k}]`),pt(m.f)]:[],done:()=>FED>0},
  {id:'flock',t:'같은 친구끼리 떼',s:'같은 친구가 늘 때마다<br>모두 10%씩 세져요',d:'',pic:()=>['a',S.team.find(k=>nOf(k)>1)||S.team[0]],old:1,
   when:()=>rest()&&S.team.some(k=>nOf(k)>1),hand:()=>[],done:()=>false,stay:7},
  {id:'gun',t:'벽에 무기 달기',s:'동그란 자리를 누르면<br>벽도 함께 싸워요',d:'무기 자리 누르기',pic:['i','sign'],old:1,
   when:()=>rest()&&armsOn()&&S.sec&&!Object.values(S.guns||{}).some(Boolean)&&S.coins>=150&&gunAt(),hand:()=>[gunAt()],done:()=>!!(sel&&sel.gun)},
 ];
 let FED=0;const f27=feed;feed=function(...a){FED++;return f27(...a)};
 const gunAt=()=>{for(const m of mounts().filter(m=>!S.guns[m.id])){const p=wAt(m.x+m.side*26,m.y);if(onScr(p))return p}return null};
 let cur=null,wait=6,seen=null;const E=$('#lesson'),B=E.querySelector('button'),old=B.onclick;
 const mem=()=>{if(seen)return seen;const t=getTrip();if(!t.tips){const n=Object.values(t.star||{}).filter(s=>s&&s[0]).length;t.tips={};if(n>1||(t.pets||[]).length)for(const q of TIPS)if(q.old)t.tips[q.id]=9}return seen=t.tips};
 const keep=(id,v)=>{const m=mem();m[id]=v;trip=getTrip();trip.tips=m;setTrip(trip)};
 window.tipsReset=()=>{seen={};trip=getTrip();trip.tips={};setTrip(trip)};
 const learnt=()=>S.les==null||S.les>=LES.length,quiet=()=>learnt()&&!paused&&!over&&!cut&&!drag&&!sel&&!pickM&&!bn&&!tipF&&!SpotL.on&&!Lesson.on&&!demo&&$('#dlg').hidden&&$('#menu').hidden&&!AF&&!S.due&&$('#gcard').hidden&&$('#vcard').hidden&&E.hidden&&!(typeof SHOW!='undefined'&&SHOW)&&!(typeof WATCH!='undefined'&&WATCH);
 const hide=()=>{E.hidden=true;E.classList.remove('t27');$('#hand').hidden=true;B.textContent='혼자 할래요';cur=null;wait=TIP27.gap};
 const show=q=>{const m={t:0};FED=0;if(q.start)q.start(m);cur={q,m};show3({id:'fix',pic:typeof q.pic=='function'?q.pic():q.pic});E.querySelector('b').textContent=q.t;E.querySelector('span').innerHTML=!PH&&!TOUCH&&q.pc||q.s;const d=E.querySelector('em');d.textContent=q.d;d.hidden=!q.d;B.hidden=false;B.textContent='알겠어요';E.classList.add('t27');Snd.play('pick')};
 const end=ok=>{const q=cur.q,n=mem()[q.id]||0;keep(q.id,ok||!q.d?9:n+1);hide()};
 B.onclick=()=>cur?end(1):old();
 const step=dt=>{if(!S||!started||window.BOT||S.endless)return;if(cur){const{q,m}=cur;m.t+=dt;if(over||Lesson.on||SpotL.on)return hide();if(q.done(m)){Snd.play('heart');return end(1)}if(m.t>(q.stay||TIP27.stay))end(0);return}
  if((wait-=dt)>0||S.rich&&!S.learn27||!quiet())return;wait=.5;const M=mem();for(const q of TIPS){const n=M[q.id]||0;if(n>=TIP27.again)continue;let ok=false;try{ok=q.when()}catch(e){}if(ok)return show(q)}};
 const u27=update;update=function(dt){u27(dt);if(!paused)step(dt)};
 const h27=handStep;handStep=function(){if(!cur)return h27();const H1=$('#hand'),h=!paused&&!over&&!(drag&&drag.on)&&!(sel&&cur.q.id!='ult')?cur.q.hand(cur.m):[];if(!h||!h[0]){H1.hidden=true;return}const[a,b]=h,t=performance.now()/1000;let x,y,k=1;H1.hidden=false;if(b){const u=(t%2)/2,v=clamp((u-.2)/.6,0,1),e=v*v*(3-2*v);x=lerp(a[0],b[0],e);y=lerp(a[1],b[1],e);k=u<.17||u>.85?1.15:.95;H1.style.opacity=u>.94?0:1}else{[x,y]=a;k=1+.13*Math.sin(t*6);H1.style.opacity=1}H1.style.transform=`translate(${x-20}px,${y-6}px) scale(${k})`};
 const t27=toTitle;toTitle=function(){if(cur)hide();t27()};const b27=begin;begin=function(...a){if(cur)hide();seen=null;wait=6;b27(...a)};
 const ui27=ui;ui=function(){ui27();if(cur)E.classList.toggle('away',!!sel&&PH||paused)};
 // ---------- 놀이 방법: 멈춤 화면과 맛보기에서 언제든 다시 봐요 ----------
 const HOW=[['a','capy','친구 놓기','찬장에서 끌어다 거리, 옥상, 방 안에 놓아요'],['a','cat','옮기기','꾹 눌러서 들고 다른 자리에 놓아요'],['i','man0','손님','머리 위에 뜬 술을 누르면 오렌지를 벌어요'],['i','i_beer','술','적에게 던지거나 친구에게 먹여요. 건배하면 모두 세져요'],['i','star','진화','친구를 누르고 한 길을 키워요. 4단은 필살기를 써요'],['i','sign','술집 넓히기','빈칸을 누르면 방이 늘고, 벽 막대를 누르면 벽이 커져요'],['a','bab','떼','같은 친구가 많을수록 모두 세져요'],['i','grape','약점','빌런 카드에 뜬 그림이 그 빌런의 약점이에요']];
 window.howUI=back=>{const P=paused;box(`<h1>놀이 방법</h1><div class="how27">${HOW.map((q,i)=>`<div><canvas width="200" height="200" data-i="${i}"></canvas><b>${q[2]}</b><span>${q[3]}</span></div>`).join('')}</div>`,[['닫기',()=>{closeD();if(back)back();if(started&&P){paused=true;ui()}}]],0);$('#dlg .bx').classList.add('wide','how27b');
  for(const c of document.querySelectorAll('.how27 canvas')){const q=HOW[+c.dataset.i];if(q[0]=='a')thumb(c,q[1],[0,0,0]);else{const i=IMG[q[1]];if(i){const k=Math.min(190/i.width,190/i.height);c.getContext('2d').drawImage(i,100-i.width*k/2,100-i.height*k/2,i.width*k,i.height*k)}}}};
 $('#homeB').insertAdjacentHTML('beforebegin','<button id="howB" hidden>놀이 방법</button>');$('#howB').onclick=()=>{Snd.play('pick');howUI()};
 const uh=ui;ui=function(){uh();const b=$('#howB');b.hidden=$('#contB').hidden};
 $('#title .sm').insertAdjacentHTML('beforeend','<button id="tHow" class="gone">놀이 방법</button>');$('#tHow').onclick=()=>{Snd.init();Load.need(()=>howUI())()};
 TASTE.unshift([$('#tHow'),'놀이 방법','여덟 가지를 그림으로 한눈에 봐요']);
 // 처음 배우기를 다시 하면 알림도 처음부터 다시 나와요
 const e27=$('#tE').onclick;$('#tE').onclick=function(){tipsReset();return e27.call(this)};
}
