// 친구 피드백 2: 넓은 시야와 컴퓨터 화면, 나무, 예고판, 낮은 핸드폰의 자리 짓기 배우기.
// 옛 함수를 감싸요. news.js 바로 앞에 불러와요. 숫자는 FB만 고치면 돼요. 옛 파일을 고친 곳은 art/patch_feedback.py에 적혀 있어요.
const FB={
 see:[3050,3700],      // 컴퓨터에서 처음 보이는 거리의 너비 [골목, 항구]. 예전에는 2222, 2909
 zoom:[[.52,.68],[.43,.6]], // 그때 확대의 가장 작은 값과 큰 값
 phone:.9,             // 핸드폰은 예전보다 이만큼 멀리서 봐요
 wmax:2560,            // 옆으로 긴 화면에서 무대가 넓어지는 끝 (세로는 늘 900)
 keep:3,               // 위스키가 손대지 않고 남겨 두는 나무
 every:12,low:10,      // 나무가 low개보다 적을 때, 이만큼 쓰러뜨리도록 안 나오면 하나 줘요
 hard:[1,1.3,1.5,1.05,1.5,1.75],   // 밤마다 적의 힘 (나무가 넉넉해진 만큼 다시 맞춘 값)
};
// ---------- 넓은 화면 ----------
const PC=()=>!PH&&!TOUCH,SHOPW=196;
const fb_view=view;view=function(a,b){fb_view(a,b);if(!PH){W=Math.round(clamp(a/b*900,1600,FB.wmax));H=900;SC=Math.min(a/W,b/H)}stage.classList.toggle('pc',!PH);stage.classList.toggle('wide',!PH&&W>1700)};
const HOMEZ=()=>PH?(TOWN?.55:.72)*CZ()*(LOW?1:FB.phone):clamp(W/FB.see[TOWN],...FB.zoom[TOWN]);
// 손으로 맞춘 확대는 다음 시간, 다음 밤에도 그대로예요
const VK='animal-speakeasy-view',getV=()=>{try{return clamp(+localStorage.getItem(VK)||1,.5,2.2)}catch(e){return 1}},setV=v=>{try{localStorage.setItem(VK,v.toFixed(3))}catch(e){}};
function homeCam(now){const z=clamp(HOMEZ()*getV(),ZMIN,1.5),x=CX+(TOWN?200:0)+(PH?60:SHOPW/2/z),y=PH?1290:G-150/z*.72;Object.assign(cam,{tz:z,tx:x,ty:y});if(now)Object.assign(cam,{z,x,y})}
const fb_begin=begin;begin=function(...a){fb_begin(...a);if(!demo&&!window.BOT)homeCam(1)};
let zmT=0;zoom=function(m,x=W/2,y=H/2){const a=toW(x,y);cam.tz=clamp(cam.tz*m,ZMIN,1.5);const z=cam.tz;cam.tx=a.x-(x-W/2)/z;cam.ty=a.y-(y-H/2)/z;if(started&&!demo&&!Lesson.on&&!SpotL.on){clearTimeout(zmT);zmT=setTimeout(()=>{if(started&&!wide)setV(cam.tz/HOMEZ())},600)}};
// 거리 끝이 오른쪽 찬장에 가리지 않게, 카메라가 찬장 너비만큼 더 가요
camStep=function(dt){const hw=W/2/cam.tz,hh=H/2/cam.tz,pr=PH||!started||demo?0:SHOPW/cam.tz;cam.tx=clamp(cam.tx,Math.min(hw,(WW+pr)/2),Math.max(WW+pr-hw,(WW+pr)/2));cam.ty=clamp(cam.ty,Math.min(hh+TOPY-60/cam.tz,WH/2),Math.max(WH+110/cam.tz-hh,WH/2));const q=Math.min(1,dt*9);cam.x+=(cam.tx-cam.x)*q;cam.y+=(cam.ty-cam.y)*q;cam.z+=(cam.tz-cam.z)*q;for(const[k,x,y]of[['a',-1,0],['d',1,0],['w',0,-1],['s',0,1],['ArrowLeft',-1,0],['ArrowRight',1,0],['ArrowUp',0,-1],['ArrowDown',0,1],['ㅁ',-1,0],['ㅇ',1,0],['ㅈ',0,-1],['ㄴ',0,1]])if(keys[k]){cam.tx+=x*900*dt/cam.z;cam.ty+=y*900*dt/cam.z}};
const fb_drawRain=drawRain;drawRain=function(){fb_drawRain();for(let x=1760;x<W;x+=1760){g.save();g.translate(x,0);fb_drawRain();g.restore()}};
// 1600x900에 맞춰 그린 문 닫은 뒤의 장면은 가운데에 둬요
const fb_after=drawAfter;drawAfter=function(dt){if(PH||W<=1600)return fb_after(dt);const w=W,ox=(w-1600)/2,st0=g.setTransform.bind(g);st0(1,0,0,1,0,0);g.drawImage(IMG.aft,0,(cv.height-cv.width*.562)/2,cv.width,cv.width*.562);g.fillStyle='#0c0a18c8';g.fillRect(0,0,cv.width,cv.height);W=1600;g.setTransform=()=>st0(K,0,0,K,K*ox,0);g.save();try{g.setTransform();g.beginPath();g.rect(0,0,1600,900);g.clip();fb_after(dt)}finally{g.restore();W=w;delete g.setTransform}};
// ---------- 나무 ----------
// 위스키 한 번에 나무 하나 대신 두 번에 하나를 쓰고, 마지막 몇 개는 남겨 둬요 (방, 자리, 고치기에 쓰게)
const fb_brew=stepBrew;stepBrew=function(dt){const I=S.ing,hide=Math.min(I.wood,FB.keep),old=S.brew.slice(),cr=S.wcr?1:0;I.wood+=cr-hide;fb_brew(dt);const n=S.brew.filter((b,i)=>b&&b.k=='whiskey'&&b!==old[i]).length;if(n){S.wcr=(n-cr)%2?1:0;I.wood+=hide+((n-cr)>>1)}else I.wood+=hide-cr};
// 나무가 한참 안 나오면 하나는 꼭 나와요
const fb_kill=kill;kill=function(e,by,o){const a=drops.length;fb_kill(e,by,o);if(demo||!e.dead||!N)return;if(drops.slice(a).some(d=>d.i=='wood'))S.wk=0;else if((S.wk=(S.wk||0)+1)>=FB.every&&S.ing.wood<FB.low){S.wk=0;drops.push({i:'wood',x:e.x,y:e.y-e.h/2,vx:rnd(-60,60),vy:-320,fy:e.y,t:0,d:.7})}};
// 털보 나무꾼은 술값에 나무도 하나 얹어 줘요
GUESTS[2].eff+='. 나무도 하나 두고 가요';
const fb_served=served;served=function(id,k,pm){const q=S.guests[id],ok=q&&!q.out&&q.m==2;fb_served(id,k,pm);if(ok){S.ing.wood++;const p=gpos(id);say(p.x,p.y-276,'나무 +1',{c:'#ffc98a',size:32,t:1.4})}};
// ---------- 난이도 ----------
const fb_heat=heatMul;heatMul=()=>fb_heat()*(S&&!S.rich&&!S.endless&&!easy()?FB.hard[S.night]??1:1);
// ---------- 예고판 ----------
// 대왕은 그림 이름이 없어서 깨진 그림과 눌린 글이 나왔어요
Object.defineProperty(SPR,'boss',{get:()=>SPR.king2||SPR.oak,enumerable:false,configurable:true});
// 판이 화면을 덮지 않게, 양옆 자리를 뺀 너비에 맞춰 줄여요
let foreQ='';function foreFit(){const F=$('#fore');if(F.hidden||!F.children.length)return;const key=foreK+W+F.className+F.offsetWidth;if(key==foreQ)return;const l=PH?330:350,r=PH?190:210,room=W-IL-IR-l-r,k=Math.min(1,room/F.offsetWidth);foreQ=key;F.style.setProperty('--fs',Math.max(.6,k).toFixed(3));F.style.left=IL+l+room/2+'px'}
// ---------- 배우기 ----------
const homeSoon=()=>{if(started&&!demo&&!window.BOT)homeCam()};
{const a=Lesson.end;Lesson.end=function(){a.call(Lesson);homeSoon()};const b=SpotL.end;SpotL.end=()=>{const p=SpotL.prac;b();if(!p)homeSoon()}}
// 핸드폰: 멀리서 볼 때도 친구를 손가락으로 집을 수 있게 넓게 받아요
const fb_hitA=hitA;hitA=(x,y)=>{const f=fb_hitA(x,y);if(f||!PH||pickM)return f;let b=null,bd=52/cam.z;for(const q of S.an){if(q.mv)continue;const p=pos(q),d=Math.hypot(p.x-x,(p.y-hOf(q)*.45-y)*.8);if(d<bd){bd=d;b=q}}return b};
// 배우기에서 올릴 친구 (spots_lesson.js의 rider와 같은 차례)
const fbRider=()=>{const r=f=>['bab','duck','axo','cat','fla','capy','ele'].indexOf(f.k)*2+(inside(f)?1:0);return S.an.filter(f=>!f.ko&&!f.mv&&!seatOf(f)&&!['x','k'].includes(pos(f).ty)).sort((a,b)=>r(a)-r(b))[0]};
const fb_update=update;update=function(dt){if(SpotL.on){if(!(sel&&sel.sp=='all'))SpotL.sc=0;
  // 낮은 화면에서는 친구와 망루가 너무 작았어요. 왼쪽 안내판과 오른쪽 찬장 사이를 꽉 채우게 비춰요
  if(PH&&SpotL.i==3&&SpotL.id&&SpotL.fz!=SpotL.id){SpotL.fz=SpotL.id;const o=SM['x:'+SpotL.id],f=fbRider();if(f){const a=pos(f).x,l=IL+(LOW?500:600),r=W-IR-230,z=clamp((r-l)/(Math.abs(o.x-a)+20),ZMIN,.6);Object.assign(cam,{tz:z,tx:(o.x+a)/2+(W/2-(l+r)/2)/z,ty:G-230})}}if(SpotL.i<3)SpotL.fz=null}fb_update(dt)};
// ---------- 컴퓨터 단축키 ----------
// N 다음 시간, R 고치기, X 빠르게. 나머지(1~3 술, 4~ 필살, 스페이스 멈춤, F 전체 보기, WASD 움직이기, 엔터 건배, B 담근 술)는 예전 그대로
addEventListener('keydown',e=>{if(!started||e.repeat||demo||over||e.ctrlKey||e.metaKey||e.altKey||!$('#dlg').hidden||/^(TEXTAREA|INPUT)$/.test(e.target.tagName||''))return;const k=e.key.toLowerCase(),on=q=>{const b=$(q);return b&&!b.hidden&&b.offsetParent&&!b.disabled};if(paused)return;if((k=='n'||k=='ㅜ')&&on('#go'))$('#go').click();if((k=='r'||k=='ㄱ')&&on('#fix'))fix();if((k=='x'||k=='ㅌ')&&on('#bs'))$('#bs').click()});
const KEYH=[['1 2 3','술 던지기'],['4 5 6','필살 공격'],['Enter','건배'],['R','벽 고치기'],['N','다음 시간'],['X','빠르게'],['F','전체 보기'],['W A S D','둘러보기'],['휠','확대']];
$('#hud').insertAdjacentHTML('beforeend',`<div id="keyH" hidden>${KEYH.map(([k,t])=>`<div>${k.split(' ').map(q=>`<kbd>${q}</kbd>`).join('')}<span>${t}</span></div>`).join('')}</div>`);
const fb_setup=setup;setup=function(){fb_setup();for(const b of document.querySelectorAll('.dr'))if(!b.querySelector('kbd'))b.insertAdjacentHTML('beforeend',`<kbd>${Object.keys(DRINKS).indexOf(b.dataset.d)+1}</kbd>`)};
const fb_ui=ui;ui=function(){fb_ui();if(!S||!started)return;foreFit();const h=!(PC()&&paused&&!over&&!demo&&$('#dlg').hidden);if($('#keyH').hidden!=h)$('#keyH').hidden=h};
// ---------- 전체 화면, 느린 컴퓨터 ----------
if(fsOK&&!TOUCH&&!$('#tF')){$('#title .sm').insertAdjacentHTML('beforeend','<button id="tF">전체 화면</button>');$('#tF').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}}}
let fq={t:0,n:0,s:0};function pacePC(t){const d=t-fq.t;fq.t=t;if(started&&!paused&&!document.hidden&&d<400){fq.s+=d;if(++fq.n>=40&&fq.s>2500){if(fq.s/fq.n>27&&QK>.6){QK=Math.max(.6,QK*.85);fit()}fq.n=fq.s=0}}requestAnimationFrame(pacePC)}if(!TOUCH)requestAnimationFrame(pacePC);
// 오른쪽 단추나 휠 단추로 끌면 어디서든 화면이 움직여요
let pan2=null;stage.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'||!e.button||!started||demo)return;e.stopImmediatePropagation();e.preventDefault();P(e);pan2={x:ptr.x,y:ptr.y,cx:cam.tx,cy:cam.ty}},true);
addEventListener('pointermove',e=>{if(!pan2)return;if(!(e.buttons&6)){pan2=null;return}P(e);cam.tx=pan2.cx-(ptr.x-pan2.x)/cam.z;cam.ty=pan2.cy-(ptr.y-pan2.y)/cam.z;cv.style.cursor='grabbing'},true);
addEventListener('pointerup',e=>{if(pan2){pan2=null;cv.style.cursor='';e.stopImmediatePropagation()}},true);
fit();
