// 단골 부탁 카드: 시간을 버틸 때마다 셋 중 하나. 손해는 없어요. 글과 숫자는 cards_data.js, 모양은 cards.css에 있어요.
// S.req[카드]=몇 번 골랐는지, S.rr=남은 다시 뽑기, S.cs=카드가 벌어 준 것
for(const k in REQS){REQS[k].old=1;delete REQS[k].star}Object.assign(REQS,CARDS);
ASKAT.splice(0,9,...CARDAT);
const cl=k=>(S&&S.req[k])|0,cv2=k=>CARDS[k].v,cpow=k=>cl(k)?cv2(k)**cl(k):1;
// game.js와 trip.js가 부르는 두 곳 (art/patch_cards.py가 끼워 넣어요)
const priceK=()=>cpow('g_free'),wallC=()=>cpow('g_wall');
// ---------- 능력치 ----------
const r_reqSt=reqSt;reqSt=function(f,s,P){s=r_reqSt(f,s,P);const k=f.k,q=S.req;
 if(k=='bab'){if(cl('b_n')){s.n+=cl('b_n');s.spr=.045}s.cd/=cpow('b_cd')}
 if(k=='capy'){s.hp*=cpow('c_hp');const n=cl('c_sl');if(n){s.dmg*=cpow('c_sl');s.range*=1+.2*n}s.thorn=s.hp*cv2('c_th')*cl('c_th')}
 if(k=='cat'){s.range*=cpow('m_r');s.more=cl('m_n');s.crit=Math.min(1,s.crit+cv2('m_cr')*cl('m_cr'))}
 if(k=='duck'){s.more=cl('d_n');s.splash*=cpow('d_sp');s.dmg*=1+.2*cl('d_sp');s.freeze=Math.min(1,s.freeze+cv2('d_ic')*cl('d_ic'))}
 if(k=='ele'){s.dmg*=cpow('e_dm');s.splash*=1+.15*cl('e_dm')}
 if(k=='fla'){s.range*=cpow('f_r');s.cd/=cpow('f_cd')}
 if(k=='axo'){if(cl('a_n')){s.n+=cl('a_n');s.spr=.06}s.dmg*=cpow('a_dm');s.splash=(s.splash||(cl('a_dm')?50:0))*(1+.15*cl('a_dm'))}
 if(P.ty=='u'&&q.g_roof){s.dmg*=cpow('g_roof');if(s.range)s.range*=1+.15*cl('g_roof')}
 if(P.ty=='s'&&q.g_st){s.dmg*=cpow('g_st');s.hp*=cpow('g_st')}
 if(q.g_fam&&nOf(k)>2)s.dmg*=cv2('g_fam');if(q.g_solo&&f.t.includes(3))s.dmg*=cv2('g_solo');s.hits=1+(s.more||0);return s};
const r_jobs=reqJobs;reqJobs=function(j){r_jobs(j);j.price*=cpow('g_price');j.thr*=cpow('g_dr')};
const r_toast=addToast;addToast=function(v){r_toast(v*cpow('g_to'))};
const r_cheers=cheers;cheers=function(){const r=r_cheers();if(r&&S.req.g_mend)S.wall=Math.min(wallMax(),S.wall+wallMax()*cv2('g_mend'));return r};
const r_up=upCost;upCost=(f,p)=>{const m=S.req.master;if(!m)return r_up(f,p);S.req.master=0;const v=r_up(f,p);S.req.master=m;return v};
const r_fit=fitOf;fitOf=function(f){const n=f.k=='capy'?cl('c_hp'):0;return r_fit(f)*(n&&/[su]/.test(pos(f).ty)?1+.09*n:1)};
// ---------- 공격한 순간: 한 번 더, 전부 때리기, 회오리 ----------
const laneC=p=>p.ty=='t'?'t':'g';
function again(f){const s=st(f),p=pos(f),lv=laneC(p);
 if(f.k=='duck'&&s.more){const L=en.filter(e=>reach(p,e,s.range)).sort((a,b)=>Math.abs(a.x-CX)-Math.abs(b.x-CX)),z=zones.at(-1),used=z&&z.k=='jet'?[z.tx]:[];let n=s.more;for(const e of L){if(!n)break;if(used.some(x=>Math.abs(x-e.x)<s.splash*.8))continue;used.push(e.x);n--;const tx=e.x,ty=e.y-e.h*.4;zones.push({k:'jet',x:p.x+(Math.sign(tx-p.x)||1)*70,y:p.y-82,tx,ty,t:0,max:.3,w:s.splash,big:f.t[0]});for(const q of near(tx,ty,s.splash,lv))hurt(q,s.dmg,{cold:1,slow:s.slow,slowT:s.slowT,knock:s.knock,by:f,c:'#bff0ff',ice:Math.random()<s.freeze?1.6:0})}
  // 다른 적이 없으면 같은 곳을 더 세게
  if(n&&used.length&&L[0])for(const q of near(used[0],L[0].y-L[0].h*.4,s.splash,lv))hurt(q,s.dmg*.5*n,{by:f,cold:1,c:'#bff0ff'})}
 if(f.k=='cat'&&S.req.m_L&&(f.cN=(f.cN||0)+1)%cv2('m_L')==0){const L=en.filter(e=>reach(p,e,s.range)).slice(0,14);if(L.length>1){Snd.play('punch');Snd.play('combo');ring(p.x,p.y-80,s.range*.7,'#ffd23c',.4,18);say(p.x,p.y-hOf(f)-60,'다다다다!',{c:'#ffd23c',size:46,t:1});shake=Math.max(shake,8);for(const e of L){zones.push({k:'paw',x:p.x+f.face*50,y:p.y-80,tx:e.x,ty:e.y-e.h*.5,t:0,max:.32,big:Math.max(1,f.t[0])});hurt(e,s.dmg*(Math.random()<s.crit?3:1),{smash:1,by:f,stun:Math.max(.4,s.stun),knock:20})}}}
 if(f.k=='fla'&&S.req.f_L&&(f.cN=(f.cN||0)+1)%cv2('f_L')==0){Snd.play('wave');for(const d of[1,-1])zones.push({k:'spin',x:p.x,y:p.y,s:d,t:0,max:1.3,hit:new Set(),d:(s.dmg+(s.heat||0))*2.2,by:f,lv})}}
const r_step=stepA;stepA=function(f,dt){const c0=f.cd,on=N&&!f.ko&&!f.mv&&!inside(f);
 if(on&&f.k=='capy'&&f.hurt>.12&&S.req.c_th&&!(f.thT>T)){f.thT=T+.55;const s=st(f),p=pos(f),r=170+30*cl('c_th');ring(p.x,p.y-60,r,'#ffb46a',.3,14);puff(p.x,p.y-90,9,['#fff','#d8fff0','#ffd8a0'],{v:300,r:17,k:'foam',g:-40});for(const e of near(p.x,p.y-60,r+bodyOf(f)-62,laneC(p)))hurt(e,s.thorn,{by:f,knock:14,c:'#ffd0a0'})}
 if(on&&f.k=='ele'&&f.stun<=0&&(S.req.e_ta||S.req.e_L))sip(f,dt);
 r_step(f,dt);if(on&&f.cd>c0+.02&&S.an.includes(f))again(f)};
// 온천 대폭발
const r_ko=ko;ko=function(f){if(f.k=='capy'&&S.req.c_L&&!(f.save>T)){f.save=T+cv2('c_L');const s=st(f),p=pos(f);f.hp=s.hp;f.shield=Math.max(f.shield,s.hp*.3);Snd.play('foam');Snd.play('evolve');shake=24;slowmo=Math.max(slowmo,.35);flash(p.x,p.y-60,760,'#ffd890',.6);ring(p.x,p.y-60,460,'#fff3cf',.55,30);puff(p.x,p.y-80,40,['#fff','#d8fff0','#ffd8a0'],{v:620,r:28,k:'foam',t:1.2});say(p.x,p.y-hOf(f)-50,'온천 대폭발!',{c:'#ffd23c',size:54,t:1.8});for(const e of near(p.x,p.y-60,460,laneC(p)))hurt(e,s.hp*.5+90*mul()**.62,{by:f,stun:1.8,lift:1,knock:110});return}r_ko(f)};
// 코끼리
function sip(f,dt){const n=cl('e_ta'),K=['wine','beer','whiskey'];f.tank=f.tank||[];if(n&&!N.clear&&(f.sipT=(f.sipT??cv2('e_ta')[n-1])-dt)<=0){f.sipT=cv2('e_ta')[n-1];if(f.tank.length<3){const k=K.find(k=>!f.tank.includes(k))||'beer',p=pos(f);f.tank.push(k);say(p.x,p.y-hOf(f)-40,`한 모금 (${f.tank.length})`,{c:DRINKS[k].c,size:30,t:1})}}if(S.req.e_L&&f.tank.length&&best(pos(f),1050)){f.tank=[];blast(f,K,.5)}}
// ---------- 날아가는 것: 튕기기, 작은 방울 (game.js의 update가 맞힐 때마다 불러요) ----------
function onShot(p,e){const f=p.by;if(!f||!f.k||shots.length>260)return;
 if(f.k=='bab'&&(p.k=='cork'||p.k=='phoenix')){if(p.bo==null)p.bo=cl('b_bo');if(p.bo<1)return;const x=e.x,y=e.y-e.h*.5,L=en.filter(q=>!q.dead&&!p.hit.has(q)&&(q.route=='t')==(e.route=='t')&&Math.hypot(q.x-x,q.y-q.h*.5-y)<520).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x)).slice(0,S.req.b_L?2:1);
  for(const q of L){const a=Math.atan2(q.y-q.h*.5-y,q.x-x),v=1500;shots.push({...p,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,rot:a,t:0,p:0,bo:p.bo-1,hit:new Set([...p.hit]),dead:0,splash:p.splash*.8,d:p.d*.85})}if(L.length)ring(x,y,34,'#ffe9a8',.18,6);p.bo=0}
 if(f.k=='axo'&&p.k=='bub'&&!p.mini&&S.req.a_L){const x=e.x,y=e.y-e.h*.5,L=en.filter(q=>!q.dead&&q!==e&&(q.route=='t')==(e.route=='t')&&Math.hypot(q.x-x,q.y-y)<560);for(let i=0;i<3;i++){const q=L[i%Math.max(1,L.length)],a=q?Math.atan2(q.y-q.h*.5-y,q.x-x)+rnd(-.12,.12):rnd(-2.9,-.2);shots.push({...p,mini:1,x,y,vx:Math.cos(a)*760,vy:Math.sin(a)*760,rot:a,t:0,p:0,hit:new Set([e]),dead:0,r:Math.max(9,p.r*.65),d:p.d*.3,splash:p.splash*.5})}p.mini=1}}
// ---------- 맞고 쓰러질 때 ----------
const r_hurt=hurt;hurt=function(e,d,o={}){if(e.dead)return;if(S.req.g_big&&isBig(e))d*=cpow('g_big');if(S.req.g_fire&&o.by&&FRIENDS[o.by.k]&&!o.fire&&!o.q&&!o.burn&&!(e.burn>.4)&&Math.random()<cv2('g_fire')*cl('g_fire'))o={...o,burn:2.2};r_hurt(e,d,o)};
const r_kill=kill;kill=function(e,by,o){const x=e.x,y=e.y,h=e.h,hot=e.burn>0||o&&o.fire,ice=e.ice>0,arm=e.armAt;r_kill(e,by,o);if(!e.dead||arm||demo||!N)return;const lv=e.route=='t'?'t':'g',q=S.req;
 if(q.g_kill){const c=cv2('g_kill')*cl('g_kill');S.coins+=c;S.cs=S.cs||{};S.cs.g_kill=(S.cs.g_kill||0)+c;drops.push({i:'coin',x,y:y-h/2,vx:rnd(-160,160),vy:rnd(-460,-260),fy:y,t:0,d:rnd(.4,.8)})}
 const fw=q.g_L2&&hot;if(fw||q.g_pop&&Math.random()<cv2('g_pop')*cl('g_pop')){const r=fw?210:150,D=(fw?1.8:1)*(34*mul()**.62+Math.min(e.max*.12,260*mul()**.6));Snd.play('foam',.08);shake=Math.max(shake,fw?9:5);ring(x,y-h/2,r,fw?'#ff7a3c':'#ffd23c',.32,fw?22:14);puff(x,y-h/2,fw?20:11,fw?['#ff5a8a','#ffd23c','#8adcff','#ff8a1e']:FIRE,{v:fw?460:320,r:fw?14:16,k:fw?'star':undefined,g:fw?200:-60});flash(x,y-h/2,r*2,'#ffb050',.22);for(const z of near(x,y-40,r,lv))if(z!==e)hurt(z,D,fw?{fire:1,burn:1.6,c:'#ffb03c'}:{c:'#ffd890',knock:10})}
 if(q.d_L&&ice){ring(x,y-h/2,230,'#a8ecff',.4,18);puff(x,y-h/2,14,['#d8fbff','#a8ecff','#fff'],{v:380,r:12,k:'shard'});Snd.play('freeze',.2);for(const z of near(x,y-40,230,lv))if(z!==e&&!(z.ice>.4))hurt(z,16*mul()**.62,{cold:1,ice:1.8,by:by&&by.k?by:null})}};
// 동전 벼락: 번 돈을 세어 100개마다
let coin0=null,coinN=0;const r_upd=update;update=function(dt){r_upd(dt);if(!S||!started||!S.req.g_L||!N||N.clear||paused||over){coin0=S?S.coins:null;return}if(coin0!=null&&S.coins>coin0)coinN+=S.coins-coin0;coin0=S.coins;if(coinN<cv2('g_L'))return;const L=en.filter(e=>!e.dead&&e.x>0&&e.x<WW);if(!L.length){coinN=Math.min(coinN,cv2('g_L'));return}coinN%=cv2('g_L');Snd.play('coin');Snd.play('chain');shake=Math.max(shake,8);
 for(let i=0;i<7;i++){const e=pick(L),x=e.x+rnd(-30,30),y=e.y-e.h*.4;for(let j=0;j<4;j++)drops.push({i:'coin',x:x+rnd(-40,40),y:y-rnd(240,420),vx:rnd(-30,30),vy:500,fy:e.y,t:0,d:rnd(.5,.9)});ring(x,y,110,'#ffd23c',.3,12);for(const q of near(x,y,115,e.route=='t'?'t':'g'))hurt(q,60*mul()**.62,{stun:.4,c:'#ffd23c'})}say(L[0].x,L[0].y-L[0].h-60,'동전 벼락!',{c:'#ffd23c',size:46,t:1.2})};
// ---------- 세 장 뽑기 ----------
const hasA=k=>S.an.some(f=>f.k==k);
const legOf=k=>Object.keys(CARDS).find(L=>CARDS[L].need&&CARDS[L].need.includes(k));
const openC=k=>{const c=CARDS[k];return cl(k)<c.max&&(c.star||0)<=starN()&&(!c.a||hasA(c.a))&&(!c.need||c.need.every(cl))&&!(k=='g_roof'&&!S.an.some(f=>pos(f).ty=='u'))&&!(k=='g_fire'&&raining())};
// 골고루: 동물은 한 번에 한 마리씩 돌아가며, 본 지 오래된 카드일수록 잘 나와요. 바로 앞에 나온 동물과 카드는 쉬어요.
// S.sh=지금까지 나온 석 장들 (밤이 바뀌어도 이어져요). 짝이 다 모인 전설만 예외로 꼭 나와요
const OLDC=8,shown=()=>S.sh||(S.sh=(trip.run&&trip.run.sh||[]).slice(-OLDC));
const ago=ok=>{const H=shown();for(let i=1;i<=H.length;i++)if(H[H.length-i].some(ok))return i;return OLDC+1}; // 1=바로 앞
const turn=(L,ok,w=()=>1)=>{const A=L.map(k=>ago(ok(k))),rest=A.some(a=>a>1),W=L.map((k,i)=>(rest&&A[i]<2?0:A[i]**2)*w(k));let r=Math.random()*W.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++)if(W[i]&&(r-=W[i])<0)return L[i]};
function deal(){const L=Object.keys(CARDS).filter(openC),out=[],put=k=>{if(k)out.push(k)},left=ok=>L.filter(k=>!CARDS[k].need&&!out.includes(k)&&ok(CARDS[k]));
 put(pick(L.filter(k=>CARDS[k].need)));
 const pet=()=>{const A=[...new Set(left(c=>c.a&&!out.some(q=>CARDS[q].a==c.a)).map(k=>CARDS[k].a))].filter(a=>ago(k=>CARDS[k].a==a)>1);if(!A.length)return;const a=turn(A,a=>k=>CARDS[k].a==a);put(turn(left(c=>c.a==a),k=>q=>q==k))};
 const bar=()=>put(turn(left(c=>!c.a),k=>q=>q==k,k=>k=='g_cash'?.45:CARDS[k].rare?.5:1));
 pet();if(out.length<3)bar();if(out.length<3&&Math.random()<.5)pet();while(out.length<3){const n=out.length;bar();if(out.length==n)break}
 while(out.length<3){const P=left(()=>1);if(!P.length)break;put(pick(P))}
 for(let i=out.length;--i>0;){const j=Math.random()*(i+1)|0;[out[i],out[j]]=[out[j],out[i]]}
 S.sh=[...shown(),[...out]].slice(-OLDC);if(trip.run)trip.run.sh=S.sh;return out}
// ---------- 카드에 쓰는 "전 ▶ 후" ----------
const bestA=k=>S.an.filter(f=>f.k==k).sort((a,b)=>inside(a)-inside(b)||pts(b)-pts(a))[0];
function delta(k){const c=CARDS[k];if(c.lv){const[a,u,b=0,m=1]=c.lv,n=cl(k);return[a.replace(/ \+$/,''),(n?n*m:0)+b+u,(n+1)*m+b+u]}if(c.need)return[CARDS[c.need[0]].name,'+',CARDS[c.need[1]].name];if(c.sec){const n=cl(k);return[c.sec,n?c.v[n-1]+'초':'없음',c.v[n]+'초']}if(c.mul){const n=cl(k),q=v=>Math.round(v*10)/10+'배';return[c.mul,q(c.v**n),q(c.v**(n+1))]}if(!c.st)return null;const[a,s,u='']=c.st,f=c.a&&bestA(c.a);
 const val=()=>{if(s=='wall')return wallMax();if(s=='price'){jobs();return Math.round(DRINKS.whiskey.price*J.price)}const v=st(f)[s];return u=='%'?Math.round(v*100):s=='cd'?Math.round(10/v)/10:Math.round(v)};
 const x=val();S.req[k]=cl(k)+1;const y=val();if(!--S.req[k])delete S.req[k];if(s=='price')jobs();return[a,won2(x)+u,won2(y)+u]}
const won2=v=>v>=1000?won(v):String(v);
const bigOf=k=>k=='g_cash'?`오렌지 +${CASH(S.hour)}`:CARDS[k].big;
// ---------- 고르는 화면 ----------
let pickT=0;
function askReq(){let o=S.offer;if(!o||o.some(k=>!CARDS[k]))o=S.offer=deal();if(!o.length){S.offer=null;S.due=0;return}save();if(window.BOT){takeReq(window.REQPICK?window.REQPICK(o):pick(o));return}paused=true;sel=held=drag=null;panel();Snd.play(o.some(k=>CARDS[k].need)?'win':'heart');cardUI(o)}
function cardUI(o){const rr=S.rr??1,used=[],who=m=>{while(used.includes(m))m=(m+4)%9;used.push(m);return m};pickT=performance.now()+450;
 box(`<h1>단골의 부탁</h1><div class="cds">${o.map((k,i)=>{const c=CARDS[k],n=cl(k),D=delta(k),g=legOf(k),mate=g&&!cl(g)&&!n&&CARDS[g].need.some(q=>q!=k&&cl(q));return`<button data-r="${k}" class="${c.need?'leg':c.rare?'rare':''}" style="--i:${i}"><u>${c.need?'전설':n?`${n+1}단계`:c.a?FRIENDS[c.a].name:'술집'}</u><i class="art">${c.a?'<canvas width="300" height="260"></canvas>':`<img class="it" src="${src(c.pic)}" alt="">`}<img class="who2" src="${src('man'+who(c.m))}" alt=""></i><b>${c.name}</b><strong>${bigOf(k)}</strong><span>${c.d}</span>${D?`<em>${c.need?D.join(' '):`${D[0]} ${D[1]} <s>▶</s> <b>${D[2]}</b>`}</em>`:''}${mate?`<q>★ 고르면 다음은 전설!</q>`:''}</button>`}).join('')}</div>`,[[`다시 뽑기 (${rr}번 남음)`,()=>{if(!(S.rr??1)||performance.now()<pickT)return;S.rr=(S.rr??1)-1;S.offer=deal();save();Snd.play('pick');cardUI(S.offer)}],[`대신 오렌지 ${SKIP(S.hour)}개`,()=>{if(performance.now()>pickT)takeReq(null)}]]);
 const B=$('#dlg .bx');B.classList.add('cardbx');const b=B.querySelectorAll(':scope>div:last-child button');b[0].className='';b[0].disabled=!rr;
 for(const e of document.querySelectorAll('.cds button')){const c=CARDS[e.dataset.r],v=e.querySelector('canvas');if(v){const f=bestA(c.a);thumb(v,c.a,f?f.t:[0,0,0])}e.onclick=()=>{if(performance.now()<pickT||e.classList.contains('got'))return;pickT=1e15;Snd.play(c.need?'win':'evolve');e.classList.add('got');setTimeout(()=>{pickT=0;takeReq(e.dataset.r)},c.need?620:380)}}}
addEventListener('keydown',e=>{const L=document.querySelectorAll('#dlg:not([hidden]) .cds button');if(L.length&&!e.repeat&&L[+e.key-1]){e.stopImmediatePropagation();L[+e.key-1].click()}},true);
function takeReq(k){const u=S.wall/wallMax();const h=S.hour;S.offer=null;S.due=0;
 if(k){const c=CARDS[k];S.req[k]=cl(k)+1;const l=S.log[S.night]=S.log[S.night]||{team:S.team,req:[]};if(!l.req.includes(k))l.req.push(k);if(k=='g_cash')S.coins+=CASH(h);S.wall=k=='g_wall'?wallMax():u*wallMax();
  if(c.a==='capy')for(const f of S.an)if(f.k=='capy'&&!f.ko){f.hp=st(f).hp}
  for(const f of S.an){if(c.a&&f.k!=c.a||!c.a&&!/^g_(roof|st|fam|solo|fire|big)$/.test(k)||k=='g_roof'&&pos(f).ty!='u'||k=='g_st'&&pos(f).ty!='s')continue;const p=pos(f);ring(p.x,p.y-80,c.need?260:170,c.need?'#ffd23c':'#b8ffb0',.55,18);puff(p.x,p.y-90,c.need?26:12,STARC,{v:c.need?420:280,r:15,k:'star'});if(c.a)say(p.x,p.y-hOf(f)-50,c.big,{c:c.need?'#ffd23c':'#b8ffb0',size:c.need?48:38,t:2.2,vy:-22})}
  if(c.need){shake=18;for(const f of S.an)if(f.k==c.a){const p=pos(f);flash(p.x,p.y-80,620,'#ffe07a',.7)}}banner(c.name+(c.need?'!':''),bigOf(k),{t:c.need?3:2});Snd.play('combo')}
 else{const v=SKIP(h);S.coins+=v;if(!window.BOT)Snd.play('coin')}
 for(const id in S.guests)S.guests[id].want=wantOf(S.guests[id].want);jobs();save();if(!window.BOT){closeD();paused=false}ui();panel()}
// ---------- 옛 저장에 남은 예전 부탁은 지워요 ----------
const r_begin=begin;begin=function(s,o){if(s&&s.req)for(const k in s.req)if(!CARDS[k])delete s.req[k];if(s&&s.offer&&s.offer.some(k=>!CARDS[k]))s.offer=null;coin0=null;coinN=0;r_begin(s,o)};
// ---------- 왼쪽 위에 모은 카드, 멈추면 이름까지 ----------
const cIc={};function cardIc(k){const c=CARDS[k],id=c.a?c.a:c.pic;if(cIc[id])return cIc[id];const v=document.createElement('canvas');v.width=v.height=104;if(c.a){if(!IMG[c.a+'_base']&&!IMG[c.a+'_body']&&!Load.st.all)return v;thumb(v,c.a,[0,0,0])}else{const i=IMG[c.pic];if(!i)return v;const q=Math.min(96/i.width,96/i.height);v.getContext('2d').drawImage(i,52-i.width*q/2,52-i.height*q/2,i.width*q,i.height*q)}return cIc[id]=v}
function drawReqs(){if(!started||demo||over)return;let L=Object.keys(S.req).filter(k=>CARDS[k]&&k!='g_cash');if(!L.length||!$('#gcard').hidden||!$('#lesson').hidden||!$('#coach').hidden)return;const wide=paused&&$('#dlg').hidden&&!sel,X=26+IL;
 const chip=(k,x,y,sz,n,leg)=>{const c=CARDS[k];g.save();g.beginPath();g.arc(x,y,sz/2,0,7);g.lineWidth=4.6;g.strokeStyle=INK;g.stroke();g.fillStyle=leg?'#ffb92c':c.a?'#ffe9bc':'#e8c890';g.fill();g.clip();g.drawImage(cardIc(k),x-sz*.46,y-sz*.44,sz*.92,sz*.92);g.restore();if(leg){const r=im2star();if(r)g.drawImage(r,x-sz*.62,y-sz*.66,sz*.5,sz*.5)}if(n>1)txt(n,x+sz*.38,y+sz*.3,PH?27:24,'#ffe07a')};
 if(wide){const st=Math.min(PH?56:64,(PH?H-300:470)/L.length),sz=st-12,Y=PH?250:222;L.forEach((k,i)=>{const c=CARDS[k],y=Y+i*st,x=X+sz/2;plk(g,'plankc',x-sz/2,y-sz/2-1,PH?410:440,sz+2);chip(k,x,y,sz,cl(k),!!c.need);g.font='24px Sign';const w=g.measureText(c.name).width;txt(c.name,x+sz*.72,y+1,24,'#8a1f14',{flat:1,al:'left'});txt(bigOf(k),x+sz*.72+w+14,y+1,19,'#2f6a1e',{flat:1,al:'left'})});return}
 // 싸우는 동안은 동물마다 하나로 모아 보여 줘요
 const G={};for(const k of L){const c=CARDS[k],id=c.a||k,q=G[id]=G[id]||{k,n:0,leg:0};q.n+=cl(k);if(c.need)q.leg=1}const sz=PH?42:52,rows=6;Object.values(G).forEach((q,i)=>PH?chip(q.k,X+sz/2+i%rows*(sz+10),252+(i/rows|0)*(sz+10),sz,q.n,q.leg):chip(q.k,X+sz/2+(i/rows|0)*(sz+12),222+i%rows*(sz+12),sz,q.n,q.leg))}
let starI=null;function im2star(){if(!starI){starI=new Image();starI.src='ui/star1.webp'}return starI.complete&&starI.width?starI:null}
// 시간 막대 끝에서 다음 부탁이 기다려요
$('#hour').insertAdjacentHTML('beforeend','<img id="nxC" alt="" hidden>');
const r_ui=ui;ui=function(){r_ui();const e=$('#nxC');if(!S||!started)return;const on=!demo&&N&&!N.clear&&S.les==null&&!S.rich&&!over&&(S.endless?(S.endless+1)%2==0:ASKAT.includes(S.hour+1)&&S.hour+1<HR().length);e.hidden=!on;if(on){const m='man'+(S.night*3+S.hour*2)%9;if(e.dataset.m!=m){e.dataset.m=m;e.src=src(m)}e.classList.toggle('near',en.length+N.q.length<6)}};
// ---------- 밤이 끝나면 오늘 모은 카드 ----------
const r_won=nightWon;nightWon=function(){const q={...S.req},cs=S.cs||{};r_won();if(window.BOT||S.rich)return;const L=Object.keys(q).filter(k=>CARDS[k]&&k!='g_cash'),B=$('#dlg .bx>div:last-child');if(!L.length||!B)return;const e=document.createElement('div');e.className='cdsum';e.innerHTML=L.map(k=>`<span class="${CARDS[k].need?'leg':''}">${CARDS[k].name}${q[k]>1?' '+q[k]:''}${cs[k]?` <b>+${won(cs[k])}</b>`:''}</span>`).join('');B.before(e)};
