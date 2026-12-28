// 핸드폰과 친구들에게 나눠 주기: 핸드폰 배치, 긴 창 밀기, 처음 하는 사람의 첫 화면, 느린 기기 도우미. 가장 마지막에 읽어요.
// 화면 크기(PH, W, H)는 game.js의 view가 정하고, 모양은 phone.css에 있어요. 컴퓨터(마우스) 화면은 바뀌지 않아요.
const CZ=()=>PH?(TOWN?.8:.66)*(LOW?.86:1):1; // 핸드폰은 화면이 낮아서 거리를 조금 더 멀리서 비춰요
const p_town=setTown;setTown=function(t){p_town(t);if(PH)ZMIN*=.76};
const p_begin=begin;begin=function(...a){p_begin(...a);if(PH){cam.tz*=CZ();cam.z*=CZ();cam.ty=1290;cam.y=1290}};
// 찬장: 핸드폰에서는 줄여서 보여 줘요
const p_over=overCup;overCup=function(){if(!PH)return p_over();const s=$('#shop');return ptr.x>W-IR-CUPW*(LOW?.68:.84)&&ptr.y>70&&ptr.y<70+s.offsetHeight*(LOW?.64:.8)};
// 술 따르기: 화면 높이에 맞춰 줄이고, 누른 자리도 같은 만큼 바꿔 읽어요
function phoneFit(){if(PH){const k=Math.min((H-96)/650,W/1420);PB=[(W-1600*k)/2,H-650*k,k]}else PB=[0,250,1];$('#pour').style.transform=PH?`translate(${PB[0]}px,${PB[1]}px) scale(${PB[2]})`:'';drag2=null;slideAll()}
const p_fit=fit;fit=function(){const was=PH;p_fit();phoneFit();if(S&&started&&was!=PH)setTown(TOWN);turnUI()};removeEventListener('resize',p_fit);addEventListener('resize',()=>fit());
// ---------- 화면보다 긴 창은 손가락(또는 휠)으로 밀어요 ----------
let drag2=null,ate=0;const more=document.createElement('div');more.id='more';more.innerHTML='아래에 더 있어요 ▼';more.hidden=true;stage.append(more);
const LONG=['#dlg:not([hidden]) .bx','#menu:not([hidden]) .bx','#aft:not([hidden]) .nb','#panel:not([hidden])'],longOf=()=>{for(const q of LONG){const e=$(q);if(e)return e}return null};
const topOf=e=>{let y=0;for(let q=e;q&&q!==stage;q=q.offsetParent)y+=q.offsetTop;return y},room=e=>Math.min(0,H-26-(topOf(e)+e.offsetHeight+(e.id=='panel'&&e.querySelector('.sl')&&e.querySelector('.sl').offsetHeight?70:0)));
function slide(e,y){y=clamp(y,room(e),0);e.scY=y;e.style.translate=y?`0 ${y}px`:'';if(e.id=='panel'){const x=e.querySelector('.x');if(x)x.style.translate=y?`0 ${-y}px`:''}hint(e)}
function hint(e){const m=e?room(e):0;setMore(!e||!PH||m>-30||(e.scY||0)<m+60)}
function setMore(h){if(more.hidden!=h)more.hidden=h}
function slideAll(){const e=longOf();if(e)slide(e,e.scY||0);else setMore(true)}
stage.addEventListener('pointerdown',e=>{ate=0;if(!PH)return;const b=longOf();if(!b||!(b.contains(e.target)||e.target.id=='dlg'||e.target.id=='menu'||e.target.id=='aft')||room(b)>-4)return;P(e);drag2={b,y:ptr.y,s:b.scY||0,on:0,v:0,id:e.pointerId,ly:ptr.y,t:e.timeStamp}},true);
addEventListener('pointermove',e=>{const d=drag2;if(!d||e.pointerId!=d.id)return;P(e);const q=ptr.y-d.y;if(!d.on&&Math.abs(q)>14)d.on=1;if(d.on){d.v=lerp(d.v,(ptr.y-d.ly)/Math.max(1,e.timeStamp-d.t),.5);slide(d.b,d.s+q)}d.ly=ptr.y;d.t=e.timeStamp},true);
const end2=e=>{const d=drag2;drag2=null;if(!d||!d.on)return;ate=performance.now();let v=d.v*(e.timeStamp-d.t<60?1:0),t=performance.now();const go=n=>{if(drag2||!d.b.isConnected||Math.abs(v)<.03)return;const q=Math.min(40,n-t);t=n;slide(d.b,(d.b.scY||0)+v*q);v*=Math.exp(-q/220);requestAnimationFrame(go)};requestAnimationFrame(go)};
addEventListener('pointerup',end2,true);addEventListener('pointercancel',end2,true);
stage.addEventListener('click',e=>{if(ate&&performance.now()-ate<350){e.stopPropagation();e.preventDefault()}},true); // 밀다가 단추가 눌리지 않게
new MutationObserver(L=>{if(!PH||!L.some(m=>/^(dlg|menu|aft|panel)$/.test(m.target.id)))return;for(const m of L)if(m.type=='childList'&&m.target.id=='panel'&&m.target.dataset.k!=pk){m.target.dataset.k=pk;m.target.scY=0;m.target.style.translate=''}slideAll()}).observe(stage,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
// ---------- 문 닫은 뒤의 장면은 1600x900 그림이라 핸드폰에서는 아래쪽에 맞춰 줄여요 ----------
const p_after=drawAfter;drawAfter=function(dt){if(!PH)return p_after(dt);const s=Math.min(W/1600,H/900*1.25),st0=g.setTransform.bind(g);g.setTransform(1,0,0,1,0,0);g.fillStyle='#0c0a18';g.fillRect(0,0,cv.width,cv.height);const w=W,h=H;W=1600;H=900;g.setTransform=()=>st0(K*s,0,0,K*s,K*(w-1600*s)/2,K*(h-900*s));try{p_after(dt)}finally{W=w;H=h;delete g.setTransform}};
// ---------- 처음 하는 사람의 첫 화면: 아직 안 해 본 것은 첫 밤을 시작한 뒤에 보여 줘요 ----------
const TT0=[...document.querySelectorAll('#title button')],byT=t=>TT0.find(b=>b.textContent.includes(t)),TASTE=[['tU','필살 공격','4단까지 자란 동물 일곱의 필살 공격을 바로 눌러 봐요'],['tS','대표 조합','카피바라와 만두가 함께 쓰는 조합을 구경해요']].map(([id,a,b])=>[$('#'+id),a,b]).concat([[$('#tE'),'처음 배우기','게임 소개와 첫 밤을 처음부터 차근차근 해 봐요'],[$('#tL'),'골목 구경','오렌지를 넉넉히 받고 골목 술집을 마음껏 꾸며요'],[byT('항구 구경하기'),'항구 구경','오렌지를 넉넉히 받고 항구 술집을 마음껏 꾸며요']]);
for(const[b]of TASTE)b.classList.add('gone');
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tT">맛보기</button>');$('#tT').onclick=()=>{Snd.init();trip=getTrip();const L=TASTE.filter((_,i)=>i<4||trip.harbor);box(`<h1>맛보기</h1><p>연습이에요. 저장된 밤은 그대로 있어요</p><div class="taste">${L.map(([,a,b],i)=>`<button data-t="${i}">${a}<small>${b}</small></button>`).join('')}</div>`,[['첫 화면으로',closeD],['기록 옮기기',moveUI]],0);for(const e of document.querySelectorAll('.taste button'))e.onclick=()=>{closeD();L[+e.dataset.t][0].onclick()}};
const p_title=titleUI;titleUI=function(){p_title();const t=getTrip(),none=!t.run&&!t.harbor&&!Object.keys(t.star||{}).length;for(const id of['tH','tM','tG'])$('#'+id).hidden=none;$('#title .post #tR').hidden=none;if(none)$('#title p').textContent='동물 바텐더와 함께 화난 식물에게서 술집을 지켜요';$('#title').classList.toggle('new',none)};
// 끝난 구경에서 돌아오기: 멈춤 화면에 첫 화면으로 가는 단추
const p_ui=ui;ui=function(){p_ui();const b=$('#homeB');if(b)b.hidden=!(started&&paused&&!over&&$('#dlg').hidden)};
$('#hud').insertAdjacentHTML('beforeend','<button id="homeB" hidden>첫 화면으로</button>');$('#homeB').onclick=()=>{if(S.demo||demo)return;if(!S.rich)save();sel=null;panel();paused=false;bn=null;Object.assign(cam,{tz:.62*CZ(),tx:2230,ty:930});toTitle()};
// ---------- 기록 옮기기: 이 주소에 저장된 것을 글자로 복사해서 다른 주소나 다른 기기에 붙여 넣어요 ----------
const KEYS=[SAVE,SAVE+'-solo',TRIP,'animal-speakeasy-pour'],zip=async(b,C)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new C('gzip'))).arrayBuffer());
async function packSave(){const o={};for(const k of KEYS){const v=localStorage.getItem(k);if(v)o[k]=v}if(!Object.keys(o).length)return'';const b=await zip(new TextEncoder().encode(JSON.stringify(o)),CompressionStream);let t='';for(const c of b)t+=String.fromCharCode(c);return'BAR1.'+btoa(t)}
async function openSave(t){const m=t.replace(/\s/g,'').match(/BAR1\.([A-Za-z0-9+/=]+)/);if(!m)throw 0;const o=JSON.parse(new TextDecoder().decode(await zip(Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0)),DecompressionStream))),r={};for(const k of KEYS)if(typeof o[k]=='string'){const v=JSON.parse(o[k]);if(!v||typeof v!='object')throw 0;r[k]=o[k]}if(!Object.keys(r).length)throw 0;return r}
function moveUI(){box('<h1>기록 옮기기</h1><p id="mvT">하던 게임에서 복사하고, 새로 할 게임에서 붙여 넣어요</p><textarea id="mvX" placeholder="복사한 기록을 여기에 붙여 넣기" autocomplete="off" spellcheck="false"></textarea>',[['기록 복사',copy,1],['붙여 넣은 기록 쓰기',paste],['닫기',closeD]],0);const say2=t=>{const e=$('#mvT');if(e)e.textContent=t};let sure=null;
 async function copy(){try{const t=await packSave();if(!t)return say2('아직 저장된 기록이 없어요');const x=$('#mvX');x.value=t;try{await navigator.clipboard.writeText(t);say2('복사했어요. 새로 할 게임의 이 화면에 붙여 넣으세요')}catch(e){x.focus();x.select();say2('아래 글자를 모두 복사해 주세요')}}catch(e){say2('이 브라우저에서는 복사하지 못했어요')}}
 async function paste(){const X=$('#mvX');if(!X.value.trim())try{X.value=await navigator.clipboard.readText()}catch(e){return say2('위의 칸을 길게 눌러 기록을 붙여 넣어 주세요')}const x=X.value;try{const o=await openSave(x);if(KEYS.some(k=>localStorage.getItem(k))&&sure!=x){sure=x;return say2('여기에 있던 기록은 지워져요. 한 번 더 누르면 바꿔요')}for(const k of KEYS)k in o?localStorage.setItem(k,o[k]):localStorage.removeItem(k);location.reload()}catch(e){say2('기록을 읽지 못했어요. 처음부터 끝까지 복사했는지 봐 주세요')}}}
// ---------- 그림을 다 받기 전에 누른 단추 ----------
for(const b of document.querySelectorAll('#title button'))if(b.id!='tN'&&b.id!='tT'&&b.onclick)b.onclick=Load.need(b.onclick);
{const f=$('#tN').onclick;$('#tN').onclick=function(){return(getTrip().duck?Load.need(f):f).call(this)}}
const p_won=nightWon;nightWon=Load.need(p_won);
// 나머지 그림이 오면 임시로 그려 둔 것을 지우고 다시 그려요
window.onAllArt=()=>{for(const o of[cache,boxC,jc,spL,TT,WHT])for(const k in o)delete o[k];if(S){layout();for(const e of document.querySelectorAll('.fc'))thumb(e.querySelector('canvas'),e.dataset.k,[0,0,0]);if(sel)panel()}};
// ---------- 소리: 아이폰은 손을 뗄 때 켜져요 ----------
for(const t of['touchend','click'])addEventListener(t,()=>{if(Snd.state!='running')Snd.init()},true);
// ---------- 느린 기기에서는 그림을 조금 덜 또렷하게 그려서 부드럽게 ----------
let fps={t:0,n:0,s:0};function pace(t){const d=t-fps.t;fps.t=t;if(started&&!paused&&!document.hidden&&d<1000){fps.s+=d;if(++fps.n>=8&&fps.s>2500){const a=fps.s/fps.n;if(a>27&&QK>.56&&TOUCH){QK=Math.max(.55,QK*.82);fit()}fps.n=fps.s=0}}requestAnimationFrame(pace)}requestAnimationFrame(pace);
// ---------- 세로로 든 핸드폰: 눕히라는 안내를 똑바로 선 글씨로 먼저 보여 줘요 ----------
// 화면 세로 고정이 켜져 있으면 눕혀도 안 돌아가니, "이대로 하기"를 누르면 옆으로 누운 화면으로 해요. 고른 것은 이번에 연 동안만 기억해요
let sideOK=false,turnP=false;const IOS=/iPhone|iPod/.test(navigator.userAgent),fsOK=!IOS&&!!(document.fullscreenEnabled&&document.documentElement.requestFullscreen);
document.body.insertAdjacentHTML('beforeend',`<div id="turn" hidden><svg viewBox="0 0 240 225" aria-hidden="true"><g fill="none" stroke="#0a0612" stroke-width="7" stroke-linejoin="round"><rect x="28" y="22" width="74" height="138" rx="13" fill="#4a3a6a" stroke-dasharray="12 9" opacity=".75"/><g class="ph2"><rect x="88" y="98" width="142" height="78" rx="14" fill="#e8962a"/><rect x="103" y="108" width="112" height="58" rx="5" fill="#2b1f4d"/></g></g><g stroke-linecap="round" fill="none"><path d="M118 34c34-6 62 12 70 42" stroke="#0a0612" stroke-width="18"/><path d="M168 62l22 18 14-25" stroke="#0a0612" stroke-width="18" stroke-linejoin="round"/><path d="M118 34c34-6 62 12 70 42M168 62l22 18 14-25" stroke="#ffe27a" stroke-width="8" stroke-linejoin="round"/></g></svg><h2>핸드폰을 옆으로<br>눕혀 주세요</h2><p>눕혀도 화면이 안 돌아가면<br>핸드폰의 <b>화면 세로 고정</b>을 꺼 주세요</p>${fsOK&&!matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches?'<button class="fs">전체 화면으로 눕혀서 하기</button>':''}<button class="ok">이대로 하기</button><small>게임이 옆으로 누운 채로 나와요</small></div>`);
const goFull=async()=>{try{await document.documentElement.requestFullscreen({navigationUI:'hide'});await screen.orientation.lock('landscape')}catch(e){}};
function turnUI(){const e=$('#turn');if(!e)return;const on=ROT&&!sideOK;if(e.hidden==!on)return;e.hidden=!on;if(on){if(started&&!paused&&!over){paused=true;turnP=true;ui()}}else if(turnP){turnP=false;if(started){paused=false;ui()}}}
$('#turn .ok').onclick=()=>{sideOK=true;turnUI()};if($('#turn .fs'))$('#turn .fs').onclick=async()=>{await goFull();if(ROT){sideOK=true;turnUI()}};
// 아이폰은 전체 화면 단추가 안 돼서, 우리 주소(window.WEB)에서는 홈 화면에 추가하는 법을 보여 줘요
const ALONE=navigator.standalone||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches,howFull=()=>'<h2>꽉 찬 화면으로 하기</h2><ol><li>카카오톡에서 열었다면 먼저 <b>Safari로 열기</b></li><li>Safari의 <b>공유</b> 단추 누르기<br>(안 보이면 <b>⋯</b> 안에 있어요)</li><li><b>홈 화면에 추가</b> 누르기</li><li>홈 화면에 생긴 <b>술집 아이콘</b>으로 열기</li></ol>';
if(window.WEB&&IOS&&!ALONE){const f=()=>{const e=document.createElement('div');e.className='turnbox';e.innerHTML=howFull()+'<button>알겠어요</button>';e.querySelector('button').onclick=()=>e.remove();document.body.append(e)};$('#turn .ok').insertAdjacentHTML('beforebegin','<button class="how">꽉 찬 화면으로 하는 법</button>');$('#turn .how').onclick=f;$('#title .sm').insertAdjacentHTML('beforeend','<button id="tF">꽉 찬 화면</button>');$('#tF').onclick=f}
if(fsOK&&TOUCH&&!ALONE){$('#title .sm').insertAdjacentHTML('beforeend','<button id="tF">전체 화면</button>');$('#tF').onclick=()=>document.fullscreenElement?document.exitFullscreen():goFull()}
fit();
