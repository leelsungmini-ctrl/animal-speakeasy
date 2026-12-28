// 더 쉽고 단순하게: 단골 부탁(카드)과 자리 짓기를 밤마다 하나씩 열고, 편하게 하는 난이도를 고를 수 있어요.
// 여는 밤은 OPENAT, 여는 날 저녁의 글은 NEWS, 편하게의 세기는 EASE만 고치면 돼요.
const OPENAT={ask:1,spot:2}; // 0=첫째 밤, 1=둘째 밤, 2=셋째 밤, 3=항구 첫째 밤
const NEWS={ask:{t:'단골의 부탁',s:'한 시간 버틸 때마다 좋은 카드를 골라요',pic:'man3'},spot:{t:'자리 짓기',s:'친구가 설 곳을 직접 지어요',pic:'bi_tower'}};
const EASE={mul:[.7,.55,.55,.43,.55,.55],wall:.3,heal:.3}; // 편하게: 밤마다 적의 힘, 벽이 받는 피해, 한 시간을 버틸 때마다 고쳐지는 벽
// ---------- 밤마다 하나씩 열기 ----------
// 그 밤에 왔거나, 바로 앞 밤을 이긴 적이 있으면 열려요. 한 번 열리면 앞 밤을 다시 해도 열려 있어요
const opened=k=>{const n=OPENAT[k];return !S||!!S.rich||!!S.endless||S.night>=n||wonN(n-1)};
const ez_ask=askReq;askReq=function(){if(!opened('ask')){S.due=0;S.offer=null;return}ez_ask()};
const ez_row=starRow;starRow=function(n){const h=ez_row(n);if(n+1>=OPENAT.ask||wonN(OPENAT.ask-1))return h;return h.replace(/새 부탁 "[^"]*"(, )?/g,'').replace(/<p class="goal">별 \d+개! 이 열렸어요<\/p>/,'').replace(/, 이 열렸어요/,'이 열렸어요')};
const ez_rumor=rumor;rumor=function(){ez_rumor();const r=trip&&trip.run;if(!r||$('#dlg').hidden||wonN(r.night))return;const L=Object.keys(OPENAT).filter(k=>OPENAT[k]==r.night);if(!L.length)return;
 const g=$('#dlg .goal'),d=document.createElement('div');d.className='newS';d.innerHTML=L.map(k=>`<img src="${src(NEWS[k].pic)}" alt=""><b>오늘 열려요: ${NEWS[k].t}</b><span>${NEWS[k].s}</span>`).join('');g?g.replaceWith(d):$('#dlg .pickA').before(d)};
// ---------- 난이도 ----------
const easy=()=>!!(trip&&trip.easy&&S&&!S.rich&&!(S.heat>0)&&!S.day); // 소문 등급과 오늘의 밤은 늘 원래 세기
const easeN=()=>'난이도: '+((trip||{}).easy?'편하게':'보통');
const ez_heat=heatMul;heatMul=()=>ez_heat()*(easy()?EASE.mul[S.night]:1);
const ez_wall=hitWall;hitWall=function(e,D){if(!easy())return ez_wall(e,D);ez_wall(e,D*EASE.wall);if(e.route=='t'&&!e.dead&&(e.hitN=(e.hitN||0)+1)>0&&!S.an.some(f=>pos(f).ty=='t'&&pos(f).side==e.side&&!f.ko))popUp(e)};
// 편하게: 지키는 친구가 없는 땅굴로 온 적은 한 번 때린 뒤 거리로 올라와서, 거리의 친구들과 싸워요
function popUp(e){e.hitN=0;e.swim=0;e.climbP=0;e.act=null;e.route='g';e.x=ext(1)[e.side>0?1:0]+e.side*230;e.y=G+rnd(6,30);e.cd=1;puff(e.x,G+16,14,['#8a6352','#6e4e42','#c09070'],{v:260,r:13});ring(e.x,G,120,'#c09070',.4,14);Snd.play('pop')}
const ez_upd=update;update=function(dt){const f=N&&!N.clear;ez_upd(dt);if(f&&N&&N.clear>0&&!over&&easy()&&S.wall<wallMax()){S.wall=Math.min(wallMax(),S.wall+wallMax()*EASE.heal);ui()}};
function setEase(v){const a=heatMul();trip=getTrip();trip.easy=v?1:0;setTrip(trip);if(N&&!N.clear&&N.mul)N.mul*=heatMul()/a;easeUI()}
function easeUI(){$('#easeB').textContent=$('#tZ').textContent=easeN()}
// 두 장 가운데 하나 고르기. first=처음 하는 사람에게 묻는 때
function pickEase(done,first){const v=(trip||{}).easy;box(`<h1>${first?'어떻게 할까요?':'난이도'}</h1><div class="reqs ez"><button data-e="1" class="${!first&&v?'on':''}"><canvas width="220" height="220"></canvas>편하게<span>적이 약하게 오고<br>벽도 저절로 고쳐져요</span>${first?'<em>처음이라면 이걸로</em>':''}</button><button data-e="0" class="${!first&&!v?'on':''}"><canvas width="220" height="220"></canvas>보통<span>머리를 써서<br>막아야 해요</span></button></div><p>${first?'멈춤 단추에서 언제든 바꿀 수 있어요':'하던 기록은 그대로예요'}</p>`,first?[]:[['닫기',()=>{closeD();done&&done()}]]);
 const B=[...document.querySelectorAll('.ez button')];['capy','cat'].forEach((k,i)=>thumb(B[i].querySelector('canvas'),k,[0,0,0]));for(const b of B)b.onclick=()=>{Snd.play('pick');setEase(+b.dataset.e);closeD();done&&done()}}
newTrip=function(){trip=getTrip();if(trip.duck||window.BOT)return l_newTrip();Intro.play(()=>{const go2=()=>{l_newTrip();firstNight()};if(trip.easy!=null)return go2();$('#title').hidden=true;pickEase(go2,1)})};
$('#homeB').insertAdjacentHTML('afterend','<button id="easeB" hidden></button>');$('#easeB').onclick=()=>pickEase(()=>ui());
$('#tE').insertAdjacentHTML('afterend','<button id="tZ"></button>');$('#tZ').onclick=()=>{Snd.init();trip=getTrip();pickEase()};
const ez_ui=ui;ui=function(){ez_ui();if(!S)return;const H=$('#homeB').hidden||!S||S.rich||S.heat>0||!!S.day;if(!$('#contB').hidden&&bn&&bn.a=='멈췄어요')bn=null;if($('#easeB').hidden!=H){$('#easeB').hidden=H;easeUI()}};
const ez_title=titleUI;titleUI=function(){ez_title();$('#tC').classList.toggle('long',$('#tC').textContent.length>11);$('#tZ').hidden=$('#title').classList.contains('new');easeUI()};
// 진 뒤에 한 번 눌러 편하게 바꾸기
const ez_lose=lose;lose=function(){const was=over;ez_lose();if(was||!over||window.BOT||S.rich||S.endless||S.heat>0||S.day||(trip||{}).easy)return;const r=[...document.querySelectorAll('#dlg button')].find(b=>/이 시간 다시/.test(b.textContent));if(!r)return;const b=document.createElement('button');b.id='easyR';b.textContent='편하게 바꿔서 다시';b.onclick=()=>{setEase(1);r.click()};r.after(b)};
