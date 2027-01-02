// 술 따르기를 다시 (v28). 싸우는 동안에는 절대 끼어들지 않아요. 쉬는 때에만, 하룻밤에 많아야 두 번, 원할 때만 눌러서 해요.
const POUR28={hours:[2,5],from:1,pay:2.5}; // 몇 시간째 쉬는 때에 뜨는지, 몇째 밤부터(0=첫째 밤), 술값에 곱하는 덤
{let ready=null,box=null,last=0,cur=null,keepK=0;
const KD={beer:'맥주',wine:'와인',whiskey:'위스키'};
const load28=()=>ready||(ready=new Promise((ok,no)=>{const go=()=>Pour.init({parent:stage,toLocal:at28}).then(()=>{box=$('#pour');size();ok()});if(window.POUR_ART)return go();const s=document.createElement('script');s.src='p/pour_art.js'+(window.VER?'?v='+VER:'');s.onload=()=>{s.remove();if(!window.POUR_ART)return no();const m=document.createElement('script');m.src='p/mini_art.js'+(window.VER?'?v='+VER:'');m.onload=()=>{m.remove();go()};m.onerror=()=>{m.remove();go()};document.head.append(m)};s.onerror=()=>{s.remove();ready=null;no()};document.head.append(s)}));
const sc=()=>Math.min((W-IL-IR)/1600,(H-(PH?0:120))/650),at28=e=>{P(e);const z=sc();return[(ptr.x-W/2)/z+800,(ptr.y-(H-650*z)/2)/z]};
function size(){if(!box)return;const z=sc();box.style.transform=`translateX(-50%) scale(${z})`;box.style.bottom=(H-650*z)/2+'px';Pour.fit(clamp(z*SC*(window.devicePixelRatio||1),.7,1.4))}
const o_fit=fit;fit=function(){o_fit();size()};
// 쉬는 때에 뜨는 작은 단추
const B=document.createElement('button');B.id='pourB';B.className='tl26 rdy';B.hidden=true;B.setAttribute('aria-label','손님에게 직접 술 따라 주기');B.innerHTML='<img alt=""><b>따르기</b>';$('#hud').append(B);
const pickG=()=>Object.keys(S.guests).find(i=>{const q=S.guests[i];return!q.out&&!q.wait&&q.m!=5&&q.m!=6&&q.in>=1&&S.stock[q.want]>0});
const due=()=>!window.BOT&&S&&started&&!demo&&!S.rich&&!over&&N&&N.clear>8&&!Lesson.on&&!SpotL.on&&farOf(S.night)>=POUR28.from&&POUR28.hours.includes(S.hour)&&S.pourH!==S.hour;
const o_ui=ui;ui=function(){o_ui();if(window.BOT)return;const d=due();if(d)load28().catch(()=>{});let id=d&&window.POUR_ART&&box?pickG():null;const on=!!id&&!Pour.active&&!sel&&!paused;if(B.hidden==on)B.hidden=!on;if(on){const w=S.guests[id].want,m=B.querySelector('img');if(m.dataset.k!=w){m.dataset.k=w;m.src=src('i_'+w)}cur=id}};
B.onclick=e=>{e.stopPropagation();B.blur();if(cur&&S.guests[cur]&&S.guests[cur].want)start(cur)};
function start(id){const q=S.guests[id],k=q.want;if(q.out||q.wait||S.stock[k]<1)return;S.pourH=S.hour;S.stock[k]--;q.wait=1;sel=held=drag=null;panel();B.hidden=true;Snd.init();Snd.play('heart');Pour.mute(muted);document.body.classList.add('pour28');
 const base=Math.round(DRINKS[k].price*J.price*POUR28.pay),done=(m,r)=>{document.body.classList.remove('pour28');const w=S.guests[id];if(w&&!over){w.wait=0;served(id,k,POUR28.pay*m)}if(r&&(r.pour==2&&r.slide==2||r.stars==3)){if(w&&!over){S.prem[k]=(S.prem[k]||0)+MINI.cups;const p=gpos(id);say(p.x,p.y-250,`특급 ${DRINKS[k].name} ${MINI.cups}잔!`,{c:'#ffd23c',size:36,t:2.4})}addToast(.35);if(!free28()){trip=getTrip();gx();const f=S.an.find(f=>inside(f))||S.an[0];if(f){const v=Math.round(poolOf(farOf(S.night))*.5);trip.gx.xp[f.k]=(trip.gx.xp[f.k]||0)+v;trip.gx.tot[f.k]=(trip.gx.tot[f.k]||0)+v;trip.gx.sum+=v;setTrip(trip);const p=pos(f);say(p.x,p.y-190,`완벽한 한 잔! 경험 +${v}`,{c:'#ffe07a',size:32,t:2.2})}}}ui()};
 const nk=cur41(k),mini=window.MINI_ART&&MINI[nk];Pour[mini?'mini':'order']({drink:mini?nk:k,shelf:k,guest:q.m,base,skipText:'그냥 줄래요',onSkip:()=>done(1/POUR28.pay),onDone:r=>done(r.mult,r)});last=performance.now()}
// 맛보기에서 연습
window.miniTry=(k,done)=>{load28().then(()=>{document.body.classList.add('pour28');Pour.mute(muted);last=performance.now();const sk=D41[k].s;Pour.skin({...Object.fromEntries(SL41.map(s=>[s,{n:nm41(sel41[s]),c:LIQ41[sel41[s]]}])),[sk]:{n:nm41(k),c:SOFT41?SOFTC[k]:LIQ41[k]}});window.MT43=1;const end=r=>{window.MT43=0;document.body.classList.remove('pour28');dom41='';apply41({...sel41});done&&done(r)};MINI[k]&&window.MINI_ART?Pour.mini({drink:k,shelf:D41[k].s,guest:D41[k].fav[0]??0,skipText:'그만하기',onSkip:()=>end(null),onDone:end}):Pour.order({drink:D41[k].s,guest:D41[k].fav[0]??0,base:0,skipText:'그만하기',onSkip:()=>end(null),onDone:r=>end({...r,stars:r.pour==2&&r.slide==2?3:r.pour>0?2:1})})}).catch(()=>{no('그림을 받지 못했어요');done&&done(null)})};
window.pourTry=()=>{load28().then(()=>{document.body.classList.add('pour28');Pour.mute(muted);const one=()=>Pour.order({drink:pick(Object.keys(DRINKS)),base:10,skipText:'그만하기',onSkip:()=>{document.body.classList.remove('pour28')},onDone:one});one()}).catch(()=>no('그림을 받지 못했어요'))};
// 따르는 동안 밤은 멈춰 있고, 뒤의 거리는 다시 그리지 않아요
const o_upd=update;update=function(dt){if(Pour.active)return;o_upd(dt)};
const o_render=render;render=function(){if(!Pour.active)return o_render();const t=performance.now(),d=Math.min(.05,(t-last)/1000||0);last=t;if(!paused||window.MT43)Pour.step(d);Pour.draw()};
const o_lose=lose;lose=function(){if(Pour.active)Pour.close();document.body.classList.remove('pour28');o_lose()};
for(const[n,on]of[['keydown',true],['keyup',false]])addEventListener(n,e=>{if(!Pour.active)return;e.stopImmediatePropagation();if(Pour.press(e.key,on))e.preventDefault()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Pour.active)Pour.sound.silence()})}
