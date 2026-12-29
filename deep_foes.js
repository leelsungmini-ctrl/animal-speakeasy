// 땅속의 악당 일곱과 대왕 무 굴착기. 저마다 다르게 움직이고, 저마다 막는 법이 달라요. 숫자는 deep_data.js의 ENEMY에 있어요.
const frontD=(e,r)=>S.an.filter(f=>{const p=pos(f);return!inside(f)&&!f.ko&&!f.mv&&p.side==e.side&&(p.dl||0)==dlo(e)&&p.ty!='k'&&(e.x-p.x)*e.side>-50&&(e.x-p.x)*e.side<r}).sort((a,b)=>(pos(b).x-pos(a).x)*e.side);
// 인삼 광부: 스스로 등불을 들고 와서 늘 보여요. 쓰러지면 등불을 떨어뜨려 잠깐 밝혀 줘요 (FOES 없이 kill에서)
// 우엉 굴착병: 막힌 굴을 뚫고 와요. 열린 굴에서는 드릴을 앞세우고 걸어요 (굴 뚫기는 deep.js)
// 독버섯: 어둠 속에서 자라요. 클수록 세고, 쓰러질 때 졸음 포자를 뿜어요
FOES3.mush=e=>{e.gr=0;e.s0=e.s;e.h0=e.h;e.w0=e.w;e.m0=e.max};
FOES.mush=(e,dt)=>{if(e.gr==null)FOES3.mush(e);if(e.gr<1&&!e.li&&e.burn<=0&&e.ice<=0){const g0=e.gr;e.gr=Math.min(1,e.gr+dt/(e.wet>0?6:9.5));const k=1+e.gr*.65;e.s=e.s0*k;e.h=e.h0*k;e.w=e.w0*k;const m=e.m0*(1+e.gr*1.1);e.hp+=m-e.max;e.max=m;if((g0*3|0)!=(e.gr*3|0)){ring(e.x,e.y-e.h/2,e.h*.8,'#e08ad0',.35,8);if(e.gr>=1)talk(e,'다 컸다!')}}return false};
function spore(e){if((e.gr||0)<.35)return;const r=170+e.gr*90;ring(e.x,e.y-50,r,'#e08ad0',.6,16);puff(e.x,e.y-60,26,['#e08ad0','#b8e83a','#fbe0f4'],{v:300,r:20,k:'foam',g:-10,t:1.3});for(const f of S.an){const p=pos(f);if(!inside(f)&&!f.ko&&!f.mv&&(p.dl||0)==dlo(e)&&Math.abs(p.x-e.x)<r){f.stun=Math.max(f.stun||0,.8+e.gr);say(p.x,p.y-hOf(f)-20,'쿨쿨',{c:'#e8b0e0',size:34,t:1.2})}}}
// 땅콩 탱크: 껍데기가 있는 동안은 거의 안 아파요. 세게 치거나 발파하면 금이 가고, 깨지면 알맹이가 뛰어나와요
FOES3.nut=e=>{e.sh=3;e.shd=0};
function crack(e,n){if(!e.sh)return;e.sh=Math.max(0,e.sh-n);e.shd=0;Snd.play(e.sh?'hit':'cans');puff(e.x,e.y-e.h*.55,e.sh?8:26,KCOL.nut,{v:e.sh?240:480,r:e.sh?11:17,k:'shard',t:1});if(e.sh){say(e.x,e.y-e.h-26,'쩍!',{c:'#ffe2a0',size:38,t:.9});return}shake=Math.max(shake,12);say(e.x,e.y-e.h-30,'깨졌다!',{c:'#ffe25a',size:54,t:1.2});ring(e.x,e.y-e.h/2,170,'#ffe2a0',.35,16);S.st.nut=(S.st.nut||0)+1;e.sp*=1.35;e.stun=Math.max(e.stun,1.1)}
// 칡 거미: 천장으로 앞줄을 넘어와 맨 뒤의 친구를 덩굴로 묶어요. 불이 닿으면 떨어져요
FOES3.kud=e=>{e.ceil=1;e.vc=1;e.y1=e.y;e.y=dcl(dlo(e))+e.h*.9+26};
FOES.kud=(e,dt)=>{if(!e.ceil)return false;if(e.burn>0||e.lift>0&&e.stun>0){e.ceil=0;e.act=null;e.y=e.y1;e.stun=Math.max(e.stun,1.7);S.st.kud=(S.st.kud||0)+1;say(e.x,e.y-e.h-30,'뚝!',{c:'#ffb03c',size:46,t:1.1});Snd.play('drop');shake=Math.max(shake,7);puff(e.x,e.y,12,['#8a6a42','#5f8a3a'],{v:260,r:12});hurt(e,e.max*.22,{by:e.burnBy,smash:1});return true}
 if(tick(e,dt))return true;e.ph+=dt*3;const s=e.side,top=dcl(dlo(e))+e.h*.9+26,L=frontD(e,9999).concat(S.an.filter(f=>{const p=pos(f);return!inside(f)&&!f.ko&&!f.mv&&p.side==s&&(p.dl||0)==dlo(e)&&p.ty!='k'&&(e.x-p.x)*s<=-50})),t=L.filter(f=>!(f.vine>0)).sort((a,b)=>(pos(a).x-pos(b).x)*s)[0],A=e.act;
 if(e.fear>0){e.x+=s*110*dt;return true}
 if(A&&A.k=='tie'){A.t+=dt;const f=A.f;if(!S.an.includes(f)||f.ko||f.mv){e.act=null;return true}const d=Math.min(1,A.t/.45);e.y=lerp(top,Math.max(top,pos(f).y-hOf(f)*.7),A.t<1.6?d:Math.max(0,1-(A.t-1.6)/.6));if(A.t>.45&&!A.hit){A.hit=1;hitF(f,ENEMY.kud.dmg*hard());f.stun=Math.max(f.stun||0,2.3);hid(f,'vine',2.3);talk(e,'잡았다!');Snd.play('roots')}if(A.t>2.2){e.act=null;e.vc=ENEMY.kud.cd;e.y=top}return true}
 e.y+=(top+Math.sin(e.ph*2)*5-e.y)*Math.min(1,dt*6);const tx=t?pos(t).x+s*6:wallD(s)+s*50,d=e.x-tx;if(Math.abs(d)>16){e.x-=Math.sign(d)*Math.min(Math.abs(d),e.sp*1.5*e.slow*(outD(e.x,s)>1100?1.8:1)*dt);return true}
 if((e.vc-=dt*e.slow)<=0){if(t)act(e,'tie',0,{f:t});else{e.vc=1.4;e.at=.28;hitWall(e,11)}}return true};
const o_stepA=stepA;stepA=function(f,dt){if(f.vine>0)f.vine-=dt;o_stepA(f,dt)};
// 순무 볼링공: 몸을 말아 굴러와 앞줄을 줄줄이 쓰러뜨려요. 덩치 큰 친구나 방패에 부딪히면 튕겨 나가 적을 쳐요
const bounceF=f=>f.k=='capy'||f.k=='ele'||f.shield>25||stage4(f);
FOES3.tur=e=>{e.vc=.5};
FOES.tur=(e,dt)=>{const s=e.side,R=e.roll;if(!R){e.vc=(e.vc??.5)-dt*e.slow;if(e.stun>0||e.fear>0||e.vc>0)return false;const f=frontD(e,860)[0],w=outD(e.x,s)<820;if(!f&&!w||rubOf(e))return false;if(tick(e,dt))return true;e.wu=(e.wu||0)+dt;e.ph+=dt*8;if(e.wu>.75){e.wu=0;e.roll={t:0,d:-1,v:640,hit:new Set()};talk(e,'스트라이크!');Snd.play('charge')}return true}
 tick(e,dt);if(e.dead)return true;R.t+=dt;e.spin=(e.spin||0)+R.d*s*dt*R.v/62;if(e.ice>0){e.roll=null;e.vc=4;return true}if(R.d<0&&e.kb){e.kb=0;return backRoll(e),true}
 e.x+=s*R.d*R.v*dt;if(Math.random()<.5)parts.push({x:e.x,y:e.y-8,vx:rnd(-60,60),vy:-rnd(20,90),g:200,life:0,max:.4,r:rnd(6,12),c:'#8a7a90',k:'foam'});
 if(R.d<0){for(const f of S.an){const p=pos(f);if(inside(f)||f.ko||f.mv||p.side!=s||(p.dl||0)!=dlo(e)||p.ty=='k'||R.hit.has(f)||Math.abs(p.x-e.x)>bodyOf(f)+34)continue;R.hit.add(f);if(bounceF(f)){f.at=.28;f.shield=Math.max(0,f.shield-25);hitF(f,ENEMY.tur.dmg*.35*hard());return backRoll(e,f),true}hitF(f,ENEMY.tur.dmg*hard());f.stun=Math.max(f.stun||0,.7);Snd.play('punch');shake=Math.max(shake,8);puff(p.x,p.y-60,9,STARC,{v:320,r:12,k:'star'});R.v*=.86}
  if(outD(e.x,s)<e.w*.7){hitWall(e,20);e.x=wallD(s)+s*e.w*.8;e.roll=null;e.vc=5.5;e.stun=1.3}}
 else{for(const q of inT(dlo(e),s))if(q!==e&&!R.hit.has(q)&&Math.abs(q.x-e.x)<q.w+50){R.hit.add(q);hurt(q,95*M6(),{knock:140,stun:.8,smash:1,by:R.by});Snd.play('punch',.08);puff(q.x,q.y-50,8,STARC,{v:360,r:13,k:'star'})}R.v-=420*dt;if(R.v<90||outD(e.x,s)>1500){e.roll=null;e.vc=5;e.stun=Math.max(e.stun,1.6)}}return true};
function backRoll(e,f){const R=e.roll;R.d=1;R.v=900;R.by=f;R.hit=new Set();S.st.roll=(S.st.roll||0)+1;chain('roll',e);Snd.play('slap');shake=Math.max(shake,14);hitstop=.05;hurt(e,60*M6(),{by:f})}
// 고추 폭약병: 심지에 불을 붙이고 뛰어와 터져요. 멀리서 잡으면 둘레의 적이 함께 날아가요. 젖거나 얼면 안 터져요
FOES.chi=(e,dt)=>{if(e.stun>0||e.fear>0)return false;const s=e.side,f=frontD(e,e.w+90).find(f=>(e.x-pos(f).x)*s<bodyOf(f)+e.w+14);if(!f&&outD(e.x,s)>e.w+20)return false;if(tick(e,dt))return true;e.fz=(e.fz??.5)-dt;e.ph+=dt*14;if(e.fz<=0){e.bm=1;chiBoom(e,1);e.dead=true;if(outD(e.x,s)<e.w+60)hitWall(e,20)}return true};
function chiBoom(e,foe){Snd.play('burst');shake=Math.max(shake,13);ring(e.x,e.y-50,210,'#ff8a1e',.4,22);flash(e.x,e.y-50,620,'#ff8a1e',.4);puff(e.x,e.y-50,30,KCOL.chi,{v:520,r:20});if(foe)for(const f of S.an){const p=pos(f);if(!inside(f)&&!f.ko&&!f.mv&&(p.dl||0)==dlo(e)&&Math.abs(p.x-e.x)<180)hitF(f,ENEMY.chi.dmg*hard())}
 else for(const q of near(e.x,e.y-50,215))if(q!==e){const hp=q.dead;hurt(q,78*M6(),{fire:1,burn:1,knock:70});if(!hp&&q.dead)S.st.chi=(S.st.chi||0)+1}}
// ---------- 맞을 때와 쓰러질 때 ----------
const o_hurt=hurt;hurt=function(e,d,o={}){if(!DP()||e.dead||e.bore)return o_hurt(e,d,o);const k=e.k;
 if(k=='mush'&&o.fire)d*=2;if(k=='kud'&&o.fire)d*=1.4;
 if(k=='nut'&&e.sh>0){const hit=o.blast?3:o.smash?(d>e.max*.05?1:.5):0;e.shd=(e.shd||0)+d;if(hit>=1||e.shd>e.max*.36)crack(e,Math.max(1,hit));else if(hit&&Math.random()<.34)crack(e,1);if(e.sh>0)d*=.34}
 if(k=='tur'&&e.roll&&e.roll.d<0){if((o.knock||0)>=110)e.kb=1;o={...o,knock:0,stun:0,lift:0}}
 if(DPART[k]&&N&&N.db){if(k=='d_body'&&!N.db.bare)d*=.4;if(N.db.dig>0)return}
 o_hurt(e,d,o)};
const o_kill=kill;kill=function(e,by,o){const was=DP()&&!e.dead;o_kill(e,by,o);if(!was||!e.dead)return;const k=e.k;if(k=='sin'){DG.lan.push({x:e.x,y:e.y,l:dlo(e),t:6})}if(k=='mush'){if((e.gr||0)<1)S.st.mush=(S.st.mush||0)+1;spore(e)}
 if(k=='nut')for(const i of[-1,1]){const n=o_spawn('nut1',e.side);setLv(n,dlo(e));n.x=e.x+i*34;n.jp={t:0,x:e.x,y:e.y-e.h*.5};n.cd=.6;n.li=true}
 if(k=='chi'&&!e.bm){if(e.wet>0||e.ice>0||e.cold>0)say(e.x,e.y-e.h-20,'푸시식',{c:'#c8d8e8',size:32,t:1});else{e.bm=1;chiBoom(e,0)}}
 if(DPART[k])drillOff(e)};
const o_spawn=d_spawn;
// ---------- 대왕 무 굴착기 ----------
// N.db={side,l,x} 굴착기 전체의 자리. 드릴(앞), 몸통, 보일러(뒤)는 거기에 붙어 다녀요
// 드릴이 멀쩡하면 술집 쪽으로 밀고 들어오고, 보일러가 멀쩡하면 다른 굴로 옮겨 다녀요. 둘 다 부수면 몸통이 드러나요
const DPART={d_drill:[-252,-6],d_body:[0,0],d_tank:[205,-28]};
function callDrill(side){const q=N.db={side,l:0,x:side>0?WW+420:-420,t:0,cl:3,mv:26,bare:0,dig:0};Snd.mode('boss');Snd.play('start');Snd.play('roots');shake=24;banner('대왕 무 굴착기','드릴과 보일러를 부숴요',{t:3.2});if(!window.BOT){cam.tx=CX+side*760}let b;for(const k of['d_tank','d_body','d_drill']){const e=o_spawn(k,side,0);e.dl=0;e.sp=0;e.ph=0;if(k=='d_body')b=e}return b}
const DSTAND=760;
function drillStep(dt){const q=N.db;if(!q)return;q.t+=dt;const P=Object.fromEntries(en.filter(e=>DPART[e.k]&&!e.dead).map(e=>[e.k,e])),B=P.d_body;if(!B)return;const s=q.side;
 for(const k in P){const e=P[k],[a,b]=DPART[k];e.side=q.side;e.dl=q.l;e.route='g';e.x=q.x+q.side*a;e.y=dfl(q.l)+16+b;e.li=q.dig>0?false:e.li}
 if(q.dig>0){q.dig-=dt;shake=Math.max(shake,5);if(q.dig<=1.1&&!q.to0){q.to0=1;const[l,ns]=q.to;if(!isOpen(l,ns))digOpen(l,ns);q.l=l;q.side=ns;q.x=wallD(ns)+ns*1500;Snd.play('burst');shake=20;puff(q.x,dfl(l)-150,40,['#6b5a72','#4d4058','#c9b8a0'],{v:520,r:28,k:'shard',t:1.2});talk(B,'여기다!');banner(`${ns>0?'오른쪽':'왼쪽'} ${l?'윗굴':'굴'}이에요!`,'',{t:1.8})}if(q.dig<=0)q.to0=0;return}
 const f=frontD({side:s,x:q.x-s*200,dl:q.l},9999)[0],D=P.d_drill,st0=D?170:DSTAND,lim=f?outD(pos(f).x,s)+bodyOf(f)+395:st0+252,o=outD(q.x,s),R=DG.rub.find(r=>r.l==q.l&&r.s==s),blk=R&&o>R.d&&o-R.d<430;
 if(B.stun<=0&&!blk){const v=o>1150?200:D?34:-30;if(v>0&&o>lim)q.x-=s*Math.min(v*dt,o-lim);else if(v<0&&o<900)q.x-=s*v*dt}
 if(D&&D.stun<=0){D.cd-=dt;if(D.cd<=0&&(f&&o<=lim+20||!f&&o<=st0+270)){D.cd=ENEMY.d_drill.cd;D.at=.2;if(f){hitF(f,ENEMY.d_drill.dmg*hard());if(Math.random()<.3)f.stun=Math.max(f.stun||0,.3)}else hitWall(D,7);puff(D.x-s*110,D.y-120,5,['#ffe25a','#fff','#8a7a90'],{v:300,r:9,k:'shard'})}}
 // 반이 닳으면 반대쪽으로, 그 전에는 보일러가 있는 동안 굴을 바꿔요
 q.mv-=dt;const go=(l,ns,s1)=>{q.to=[l,ns];q.dig=2.6;q.to0=0;q.mv=24;Snd.play('charge');Snd.play('roots');banner('땅속으로 파고들어요!',s1||'',{t:1.8});puff(q.x,dfl(q.l)-120,30,['#6b5a72','#4d4058'],{v:440,r:26,k:'shard',t:1.1})};
 if(!q.sw&&B.hp<B.max*.5){q.sw=1;return go(0,-s)}if(P.d_tank&&P.d_tank.stun<=0&&q.mv<=0)return go(q.l?0:1,Math.random()<.5?s:-s);
 if(P.d_tank&&Math.random()<dt*5)parts.push({x:P.d_tank.x,y:P.d_tank.y-330,vx:rnd(-20,20),vy:-120,g:-20,life:0,max:1.2,r:rnd(14,30),c:'#6a6474',k:'steam'});
 if((q.cl-=dt)<=0){q.cl=P.d_tank?6.5:9;const L=['barley','barley','sin','chi','mush'];for(let i=0;i<2+(S.hour>7);i++){const e=o_spawn(pick(L),s,0);setLv(e,q.l);if(FOES3[e.k])FOES3[e.k](e);e.x=q.x-s*rnd(-60,160);e.jp={t:0,x:q.x,y:dfl(q.l)-200};e.li=true}talk(B,pick(['나가라, 싹들아!','파고 또 파라!']));B.at=.28}
 if((q.rk=(q.rk??11)-dt)<=0){q.rk=15;if(!DG.qk)DG.qk={l:pick([0,1].filter(l=>isOpen(l,-s))),s:-s,t:0}}}
FOES.d_body=FOES.d_drill=FOES.d_tank=(e,dt)=>{tick(e,dt);if(!e.dead)e.ph+=dt;return true};
function drillOff(e){const q=N&&N.db;if(!q)return;if(e.k=='d_body')return drillDown(e);shake=20;hitstop=.08;Snd.play('wall');Snd.play('chain');ring(e.x,e.y-120,240,'#ffd23c',.4,20);puff(e.x,e.y-120,34,KCOL[e.k],{v:520,r:18,k:'shard',t:1.1});if(e.k=='d_tank'){S.st.tank=en.some(x=>x.k=='d_drill'&&!x.dead)?1:2}banner(ENEMY[e.k].name+' 파괴!',e.k=='d_drill'?'이제 못 밀고 들어와요':'이제 다른 굴로 못 도망가요');
 if(!en.some(x=>(x.k=='d_drill'||x.k=='d_tank')&&!x.dead)){q.bare=1;setTimeout(()=>banner('대왕 무가 드러났어요!','지금 실컷 때려요',{t:2.6}),900)}}
function drillDown(e){const q=N.db,x=q.x,y=dfl(q.l);hitstop=.2;slowmo=1.8;shake=30;Snd.play('win');Snd.play('foam');banner('대왕 무를 뽑아 버렸다!','땅속이 조용해졌어요',{t:3.4});for(const c of en)if(DPART[c.k]&&!c.dead)c.dead=true;for(let i=0;i<7;i++)setTimeout(()=>{const X=x+rnd(-260,260),Y=y-rnd(40,320);ring(X,Y,200,'#ff9a3c',.4,18);puff(X,Y,24,FIRE,{v:460,r:20});Snd.play('burst',.1)},i*160);N.db=null}
const o_arms=stepArms;stepArms=function(dt){o_arms(dt);if(DP()&&N)drillStep(dt)};
const o_arrows=arrows;arrows=function(){o_arrows();if(!DP()||!N||!started||!N.db)return;const bar=(x,w,v,s)=>{rr(x,150,w,26,13);g.fillStyle=INK;g.fill();rr(x+5,155,(w-10)*clamp(v,0,1),16,8);g.fillStyle='#e8441a';g.fill();txt(s,x+w/2,163,22)},x0=W/2-370;['d_drill','d_body','d_tank'].forEach((k,i)=>{const e=en.find(q=>q.k==k&&!q.dead);bar(x0+[0,215,535][i],[205,310,205][i],e?e.hp/e.max:0,ENEMY[k].name+(e?'':' 파괴'))})};
