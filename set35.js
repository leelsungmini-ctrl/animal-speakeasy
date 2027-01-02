// 설정과 저장 지키기 (v35): 소리 크기, 저절로 다가가는 화면, 기록 한 벌 더 두기와 파일로 받기.
const SETK='animal-speakeasy-set',BAKK='animal-speakeasy-bak';
let set35v=null;const set35=()=>{if(!set35v){set35v={s:.8,m:.8,cam:1};try{Object.assign(set35v,JSON.parse(localStorage.getItem(SETK))||{})}catch(e){}}return set35v};
const saveSet35=()=>{try{localStorage.setItem(SETK,JSON.stringify(set35()))}catch(e){}};
function vol35(){const q=set35();Snd.vol('sfx',q.s);Snd.vol('mus',q.m);muted=q.s<=0;const m=q.s<=0&&q.m<=0;icon('#bm',m?'mute':'snd','소리와 설정')}
{const s=document.createElement('div');s.id='set35';s.hidden=true;$('#dlg').before(s);
 const draw=()=>{const q=set35();s.innerHTML=`<b>소리와 화면</b><label>효과음<input type="range" min="0" max="100" value="${Math.round(q.s*100)}" data-v="s" aria-label="효과음 크기"></label><label>음악<input type="range" min="0" max="100" value="${Math.round(q.m*100)}" data-v="m" aria-label="음악 크기"></label><button data-c>${q.cam?'싸움에 다가가는 화면 켜짐':'싸움에 다가가는 화면 꺼짐'}</button>${window.Pad&&Pad.pad?`<button data-p>${q.vib===0?'패드 진동 꺼짐':'패드 진동 켜짐'}</button>`:''}<button data-k>기록 지키기</button><button data-x class="red">닫기</button>`;
  for(const e of s.querySelectorAll('input')){e.oninput=()=>{q[e.dataset.v]=e.value/100;vol35()};e.onchange=()=>{saveSet35();if(e.dataset.v=='s')Snd.play('coin')}}
  s.querySelector('[data-c]').onclick=()=>{q.cam=q.cam?0:1;saveSet35();Snd.play('pick');if(!q.cam&&base35)homeCam();draw()};const pb=s.querySelector('[data-p]');if(pb)pb.onclick=()=>{q.vib=q.vib===0?1:0;saveSet35();Snd.play('pick');draw()};s.querySelector('[data-x]').onclick=()=>show(0);s.querySelector('[data-k]').onclick=()=>{show(0);keepUI35()}};
 let was=false;const show=v=>{if(v){Snd.init();was=started&&!paused&&!over&&$('#dlg').hidden;if(was)pause();draw();s.classList.toggle('mid',!started)}else if(!s.hidden&&was&&paused){pause();was=false}s.hidden=!v};window.openSet35=show;
 $('#bm').onclick=e=>{e.stopPropagation();e.target.blur();show(s.hidden)};
 for(const n of['pointerdown','pointerup','click','wheel'])s.addEventListener(n,e=>e.stopPropagation());
 addEventListener('keydown',e=>{if(e.key=='Escape'&&!s.hidden){e.stopImmediatePropagation();show(0)}},true);vol35()}
// ---------- 저장 지키기 ----------

const bak35=()=>{try{return JSON.parse(localStorage.getItem(BAKK))||[]}catch(e){return[]}};
const okTrip=v=>{try{const t=JSON.parse(v);return!!t&&typeof t=='object'&&!!(t.star||t.run)}catch(e){return false}};
// 밤이 끝날 때마다 한 벌 더. 날마다 하나씩, 세 날 치만 둬요
function keepBak35(){try{const v={};for(const k of KEYS){const q=localStorage.getItem(k);if(q)v[k]=q}if(!okTrip(v[TRIP]))return;const L=bak35().filter(b=>b.d!=today());L.unshift({d:today(),t:Date.now(),n:Object.keys(JSON.parse(v[TRIP]).star||{}).length,v});let n=3;while(n){try{localStorage.setItem(BAKK,JSON.stringify(L.slice(0,n)));break}catch(e){n--}}}catch(e){}}
let asked35=false;const persist35=()=>{if(asked35||window.BOT)return;asked35=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}};
for(const w of[1,0]){const f=w?nightWon:lose,g2=function(...a){const r=f(...a);if(!window.BOT&&S&&!S.rich)setTimeout(keepBak35,60);persist35();return r};if(w)nightWon=g2;else lose=g2}
const putBack=o=>{for(const k of KEYS)k in o?localStorage.setItem(k,o[k]):localStorage.removeItem(k);location.reload()};
// 파일로 받기. claude.ai 시험판 안에서는 그쪽 저장 창을 쓰고, 그 밖에는 브라우저 내려받기 ('ok' 받음, 'no' 안 받겠다고 함, 'x' 못 받는 곳)
const DL35=window.claude&&claude.use?claude.use('downloads').catch(()=>null):null;
async function saveAs35(blob,name){if(DL35){const d=await Promise.race([DL35,new Promise(r=>setTimeout(r,4000,null))]);if(!d)return'x';try{await d.save({filename:name,data:blob});return'ok'}catch(e){return e&&(e.code=='declined'||e.code=='rate_limited')?'no':'x'}}
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);return'ok'}
async function fileSave35(say2){try{const t=await packSave();if(!t)return say2('아직 저장된 기록이 없어요');const z=await saveAs35(new Blob([t],{type:'text/plain'}),`동물비밀술집_${today()}.txt`);if(z!='ok')return say2(z=='no'?'파일을 받지 않았어요':'여기서는 파일을 못 받아요. "글자로 옮기기"를 써 주세요');trip=getTrip();trip.kept35=Date.now();setTrip(trip);say2('파일로 받았어요. 새 기기에서 "파일 불러오기"로 열어요')}catch(e){say2('파일을 만들지 못했어요. "글자로 옮기기"를 써 주세요')}}
function keepUI35(){const L=bak35();box(`<h1>기록 지키기</h1><p id="kpT">기록은 이 브라우저에만 있어요. 가끔 파일로 받아 두면 안전해요</p><div class="kp35"><button data-a="save" class="red">파일로 받기</button><button data-a="open">파일 불러오기</button><button data-a="text">글자로 옮기기</button></div>${L.length?`<h2>날마다 남겨 둔 기록</h2><div class="kp35">${L.map((b,i)=>`<button data-b="${i}">${b.d}<small>이긴 밤 ${b.n}개</small></button>`).join('')}</div>`:''}<input type="file" id="kpF" accept=".txt,text/plain" hidden>`,[['닫기',closeD]],0);
 const say2=t=>{const e=$('#kpT');if(e)e.textContent=t};let sure=null;const D=$('#dlg');D.querySelector('[data-a=save]').onclick=()=>fileSave35(say2);D.querySelector('[data-a=text]').onclick=moveUI;D.querySelector('[data-a=open]').onclick=()=>$('#kpF').click();
 $('#kpF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const o=await openSave(await f.text());if(KEYS.some(k=>localStorage.getItem(k))&&sure!=f.name+f.size){sure=f.name+f.size;return say2('여기에 있던 기록은 지워져요. 같은 파일을 한 번 더 고르면 바꿔요')}putBack(o)}catch(x){say2('기록 파일이 아니거나 망가졌어요')}};
 for(const b of D.querySelectorAll('[data-b]'))b.onclick=()=>{const i=+b.dataset.b;if(sure!='b'+i){sure='b'+i;return say2(`${L[i].d} 기록으로 돌아가요. 지금 기록은 사라져요. 한 번 더 누르면 바꿔요`)}putBack(L[i].v)}}
// 기록이 사라졌거나 깨졌는데 남겨 둔 것이 있으면 첫 화면에서 물어봐요
{const o=titleUI;let once=false;titleUI=function(){o();if(once||window.BOT)return;once=true;let v=null;try{v=localStorage.getItem(TRIP)}catch(e){}const L=bak35();if(L.length&&!okTrip(v)&&!window.RESET29)setTimeout(()=>{box(`<h1>기록을 찾았어요</h1><p>저장된 기록이 사라졌는데, ${L[0].d}에 남겨 둔 것이 있어요</p>`,[['되살리기',()=>putBack(L[0].v)],['처음부터 할래요',closeD]],0)},400)}}
// 한 동네를 다 지키면 파일로 받아 두라고 한 번 알려 줘요
{const o=nightWon;nightWon=function(){const n=S.night,solo=S.solo;o();if(window.BOT||solo||S.rich||!lastOf(n))return;const w=$('#dlg .bx>div:last-child');if(!w||w.querySelector('#kp35b'))return;const b=document.createElement('button');b.id='kp35b';b.textContent='기록 파일로 받아 두기';b.onclick=()=>fileSave35(t=>{b.textContent=t.split('.')[0]});w.append(b)}}
// ---------- 예고판: 그림을 다 받기 전에 그린 빈칸을 다시 채워요 ----------
{const o=window.onAllArt;window.onAllArt=function(){o&&o();foreK='';ubKey='';if(started&&S)ui()}}
const lesn35=()=>!!Lesson.on||S.les!=null&&S.les<LES.length; // 첫 밤 배우기를 하는 중
