// 화면 밀기와 동물 옮기기 (v25). 손가락으로 쓱 밀면 언제나 화면이 움직이고, 동물은 꾹 눌러서 들어 올린 다음에만 옮겨져요. 마우스는 예전처럼 바로 끌어요.
const GRAB={hold:.32,slip:9,ring:.1,undo:5}; // 꾹 누르는 초, 그동안 봐주는 손떨림(css px), 고리가 보이기 시작하는 초, 되돌릴 수 있는 초
let grabT=null,byHand=0;
stage.addEventListener('pointerdown',e=>{grabT=null;if(e.pointerType=='mouse'||!drag||!drag.f||touch.size>1)return;const d=drag;d.tap=d.f;d.f=null;d.pan=1;d.slip=1;grabT={d,t:performance.now(),x:e.clientX,y:e.clientY}});
const liftGo=()=>{const q=grabT;grabT=null;if(!q||drag!==q.d||q.d.on||!S.an.includes(q.d.tap)||q.d.tap.mv)return;const d=q.d;d.f=d.tap;d.pan=0;d.lift=1;d.x=ptr.x;d.y=ptr.y;cam.tx=cam.x;cam.ty=cam.y;if(N&&d.f.lock>0){no(`${Math.ceil(d.f.lock)}초 뒤에 옮길 수 있어요`);d.f=null;d.tap=null;d.pan=1;d.on=1;d.cx=cam.tx;d.cy=cam.ty;return}d.on=1;sel=null;panel();hov=null;try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}Snd.play('pick');const p=pos(d.f);ring(p.x,p.y-hOf(d.f)/2,150,'#ffe07a',.35,14)};
addEventListener('pointermove',e=>{const q=grabT;if(q&&Math.hypot(e.clientX-q.x,e.clientY-q.y)>GRAB.slip)grabT=null},true);
// 손가락을 떼면: 밀었으면 화면만, 가만히 눌렀다 떼면 고르기, 든 채로 제자리면 그대로 내려놓기
addEventListener('pointerup',()=>{grabT=null;const d=drag;if(!d)return;byHand=1;setTimeout(()=>byHand=0);if(d.tap&&!d.lift&&!d.on)d.f=d.tap;if(d.lift&&d.f&&Math.hypot(ptr.x-d.x,ptr.y-d.y)*SC<14)d.home=1},true);
const g25_upd=fx;fx=function(dt){if(grabT&&performance.now()-grabT.t>=GRAB.hold*1000)liftGo();
 // 든 채로 화면 끝에 대면 그쪽으로 천천히 넘어가요
 if(drag&&drag.on&&drag.lift&&drag.f){const e=80,v=ptr.x<IL+e?-1:ptr.x>W-IR-e?1:0;if(v){cam.tx+=v*700*dt;cam.x=cam.tx;const w=toW(ptr.x,ptr.y);ptr.wx=w.x;ptr.wy=w.y;hov=hitS(w.x,w.y)}}g25_upd(dt)};
const g25_zones=drawZones;drawZones=function(){g25_zones();const q=grabT;if(!q||!S.an.includes(q.d.tap))return;const u=((performance.now()-q.t)/1000-GRAB.ring)/(GRAB.hold-GRAB.ring);if(u<=0)return;const p=pos(q.d.tap),y=p.y-hOf(q.d.tap)-34,r=Math.max(24,16/(cam.z*SC));g.save();g.lineCap='round';g.lineWidth=r*.62;g.strokeStyle=INK;g.beginPath();g.arc(p.x,y,r,0,7);g.stroke();g.lineWidth=r*.36;g.strokeStyle='#ffd23c';g.beginPath();g.arc(p.x,y,r,-1.57,-1.57+6.28*Math.min(1,u));g.stroke();g.restore()};
// ---------- 되돌리기: 방금 옮긴 동물을 기다림 없이 제자리로 ----------
const UN=document.createElement('button');UN.id='undoB';UN.hidden=true;UN.innerHTML='<b>되돌리기</b><i></i>';$('#hud').append(UN);let un=null;
const g25_move=move;move=function(f,slot){if(!byHand)return g25_move(f,slot);const o=at(slot),a={f,o,fs:f.slot,os:slot,fl:f.lock||0,ol:o?o.lock||0:0};g25_move(f,slot);if(f.slot===slot&&f.slot!==a.fs){un={...a,t:performance.now()};UN.hidden=false;UN.style.setProperty('--t',GRAB.undo+'s');const i=UN.querySelector('i');i.style.animation='none';void i.offsetWidth;i.style.animation=''}};
UN.onclick=e=>{e.stopPropagation();UN.blur();const q=un;un=null;UN.hidden=true;if(!q||over||!S.an.includes(q.f)||q.f.slot!==q.os||q.f.ko||q.o&&(!S.an.includes(q.o)||q.o.slot!==q.fs)||!q.o&&at(q.fs))return no('이제는 못 되돌려요');q.f.lock=0;if(q.o)q.o.lock=0;g25_move(q.f,q.fs);q.f.lock=q.fl;if(q.o)q.o.lock=q.ol;q.f.enter=0;if(q.o)q.o.enter=0};
setInterval(()=>{if(un&&(performance.now()-un.t>GRAB.undo*1000||!S||!S.an.includes(un.f)||un.f.slot!==un.os)){un=null;UN.hidden=true}},250);
