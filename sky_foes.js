// 하늘의 악당 일곱과 조롱박 비행선. 저마다 다르게 움직이고, 저마다 막는 법이 달라요. 숫자는 sky_data.js의 ENEMY에 있어요.
const outsA=e=>S.an.filter(f=>!inside(f)&&!f.ko&&!f.mv);
// 민들레 낙하병: 앞줄을 넘어 하늘에서 바로 내려와요. 불이 닿으면 솜털이 타서 뚝 떨어져요
SPAWN2.dan=(side)=>{const e=k_spawn('dan',side,0);e.fly=1;e.drp=1;e.x=CX+side*(NC*RW/2+rnd(150,980));e.y=G-rnd(1250,1500);e.g1=G+rnd(4,34);e.vs=rnd(135,175);return e};
FOES.dan=(e,dt)=>{if(!e.drp)return false;if(tick(e,dt)&&e.dead)return true;e.ph+=dt*2;const b=e.burn>0;if(b&&!e.nochute){e.nochute=1;puff(e.x,e.y-e.h-60,18,FIRE,{v:300,r:15,g:-90});Snd.play('fire',.2)}
 e.vs=b||e.nochute?e.vs+1300*dt:e.vs;e.y+=e.vs*dt*(e.stun>0?.4:1)*(e.nochute?1:e.slow);e.x+=Math.sin(e.ph*1.4)*(e.nochute?0:46)*dt;if(e.y>=e.g1){e.y=e.g1;e.drp=0;e.fly=0;puff(e.x,e.y,8,['#fff','#f4f0e0'],{v:170,r:9});Snd.play('drop',.1);if(pastTip(e))plunge(e,e.burnBy);else if(e.nochute)hurt(e,e.max*.55,{by:e.burnBy,smash:1,stun:1})}return true};
// 벼 연날리기꾼: 앞에서 높이 떠서 총알을 막고, 가끔 내리꽂아요. 젖으면 못 날아요
SPAWN2.rice=(side)=>{const e=k_spawn('rice',side,0);e.fly=1;e.x=side>0?WW+80:-80;e.y=G-rnd(420,560);e.hv=rnd(235,300);e.vc=rnd(1.6,3);e.off=rnd(130,300);return e};
FOES.rice=(e,dt)=>{if(tick(e,dt))return true;e.ph+=dt*2;const s=e.side;
 if(e.wet>0&&e.fly){e.fly=0;e.act=null;S.st.kite=(S.st.kite||0)+1;say(e.x,e.y-e.h-20,'젖었다!',{c:'#f0a0b8',size:36,t:1.1});Snd.play('drop')}
 if(!e.fly){const y=G+18;if(e.y<y)e.y=Math.min(y,e.y+620*dt);else if(e.wet<=0){e.fly=1;e.vc=2}return true}
 const L=outsA().filter(f=>pos(f).side==s&&['s','x','k'].includes(pos(f).ty)).sort((a,b)=>(pos(b).x-pos(a).x)*s),f=L[0],A=e.act;
 if(A){if(A.k!='dive'){e.act=null;return true}A.t+=dt;const u=A.t/1.1,q=Math.sin(Math.min(1,u)*Math.PI);e.x=lerp(A.x,A.f?pos(A.f).x+s*50:wallX(e),q);e.y=lerp(A.y,(A.f?pos(A.f).y:G)-20,q);if(u>.5&&!A.hit){A.hit=1;shake=Math.max(shake,5);Snd.play('punch');if(A.f&&S.an.includes(A.f))hitF(A.f,ENEMY.rice.dmg*1.5*hard());else hitWall(e,ENEMY.rice.dmg)}if(u>=1){e.act=null;e.vc=ENEMY.rice.cd}return true}
 const tx=(f?pos(f).x:wallX(e))+s*e.off,d=tx-e.x;e.x+=clamp(d*1.2,-e.sp*2.4,e.sp*2.4)*dt*e.slow;e.y+=(G-e.hv+Math.sin(e.ph)*16-e.y)*Math.min(1,dt*1.4);if(e.fear>0){e.x+=s*120*dt;return true}
 e.vc-=dt*e.slow;if(e.vc<=0&&Math.abs(d)<160)act(e,'dive',0,{x:e.x,y:e.y,f});return true};
// 호박 천하장사: 앞의 친구를 번쩍 들어 반대쪽 날개로 던져요. 들어 올리는 동안 기절시키면 끊겨요
FOES.pum=(e,dt)=>{e.vc=(e.vc??2.4)-dt;const A=e.act;if(A&&A.k=='toss'){if(acting(e,dt)&&e.act!==A){hid(A.f,'held',null);return true}if(!S.an.includes(A.f)||A.f.ko||A.f.mv){e.act=null;hid(A.f,'held',null);return true}A.f.stun=Math.max(A.f.stun||0,.15);hid(A.f,'held',{e,u:clamp(A.t/1.7,0,1)});if(A.t>=1.7){e.act=null;e.vc=9;hid(A.f,'held',null);tossF(e,A.f)}return true}
 if(e.vc>0||e.up||e.stun>0||e.fear>0)return false;const f=foes(e,e.w+70).find(f=>pos(f).ty=='s'&&!f.held);if(!f)return false;act(e,'toss',1,{f});talk(e,'으랏차차!');Snd.play('charge');return true};
function tossF(e,f){const a={...pos(f)},L=SLA.filter(s=>s.ty=='s'&&s.side!=e.side&&!at(s.id)),s=L.sort((p,q)=>Math.abs(p.x-CX)-Math.abs(q.x-CX))[0]||SLA.find(s=>s.ty=='u'&&!at(s.id));Snd.play('punch');Snd.play('whoomph');shake=Math.max(shake,14);if(!s){hitF(f,60*hard());return}const L2=pairs();f.slot=s.id;f.mv={x:a.x,y:a.y-90,t:-.35};f.lock=0;f.enter=0;f.fly=f.las=null;f.stun=.9;settle(L2,null);say(a.x,a.y-230,'휘익!',{c:'#ffb070',size:50,t:1.3});S.st.toss=(S.st.toss||0)+1;jobs()}
// 밤송이 형제: 밧줄로 묶인 둘이 날개 밑으로 와요. 하나가 쓰러지면 남은 하나가 화나서 빨라져요
SPAWN2.bur=(side)=>{const mk=(k,dx)=>{const e=k_spawn(k,side,0);e.air=0;e.route='t';e.climb=false;e.x=side>0?WW-250+dx:250-dx;e.y=G+322;return e},a=mk('bur0',0),b=mk('bur1',170);a.mate=b;b.mate=a;return a};
FOES.bur0=FOES.bur1=(e,dt)=>{if(e.mate&&e.mate.dead&&!e.mad){e.mad=1;e.sp*=1.75;talk(e,e.k=='bur0'?'동생아!!':'형!!');ring(e.x,e.y-50,110,'#ff7a3a',.4,12)}const over1=pastTip(e,0);if(over1){if(tick(e,dt))return true;e.ph+=dt*4;e.x-=e.side*e.sp*2.6*e.slow*dt;return true}return false};
// 용설란 헬기: 가장 무거운 친구 위에 떠서 라임 폭탄을 떨어뜨려요. 얼면 추락해요
SPAWN2.aga=(side)=>{const e=k_spawn('aga',side,0);e.fly=1;e.x=side>0?WW+100:-100;e.y=G-rnd(600,900);e.vc=2.4;return e};
FOES.aga=(e,dt)=>{if(e.crash){tick(e,dt);if(e.dead)return true;e.vy=(e.vy||0)+1100*dt;e.y+=e.vy*dt;e.x+=e.side*40*dt;if(pastTip(e)){if(e.y>G+400)drop1(e,e.burnBy);return true}if(e.y>=G+16){e.y=G+16;e.crash=0;e.gr=1;e.fly=0;e.stun=1.6;Snd.play('burst');shake=Math.max(shake,16);ring(e.x,G-20,220,'#a8ecff',.4,18);puff(e.x,G-30,30,['#6ab8a8','#e8f0d8','#ff9a3c'],{v:460,r:16,k:'shard'});hurt(e,e.max*.6,{});if(!e.dead)for(const q of near(e.x,G-30,220))if(q!==e)hurt(q,80*M6(),{knock:60})}return true}
 if(e.gr)return false;if(tick(e,dt))return true;e.ph+=dt*3;const L=outsA(),f=L.sort((a,b)=>heft(b)+hOf(b)*.004-heft(a)-hOf(a)*.004)[0];let tx,ty;if(f){const p=pos(f);tx=p.x+e.side*14;ty=p.y-hOf(f)-225;if(p.ty=='t'){tx=wallX(e)+e.side*200;ty=G-330}}else{tx=wallX(e)+e.side*70;ty=G-330}
 if(e.fear>0)tx+=e.side*500;const v=e.sp*1.6*e.slow,dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(v*dt,d);e.x+=dx/d*m;e.y+=dy/d*m;if(d<130&&(e.vc-=dt*e.slow)<=0){e.vc=ENEMY.aga.cd;const t=f&&pos(f).ty!='t'?f:null;eshots.push({k:'lime',e:{k:'aga',side:e.side},f:t,D:ENEMY.aga.dmg*hard()*(t?1:.7),sx:e.x,sy:e.y-30,x:e.x,y:e.y,tx:e.x,ty:t?pos(t).y-40:G-80,t:0,dur:.5,arc:0});e.at=.2;Snd.play('drop',.1)}return true};
// 생강 등반대: 날개 끝에 밧줄로 매달려 그쪽을 끌어내리고, 보리를 끌어올려요
SPAWN2.gin=(side)=>{const e=k_spawn('gin',side,0);e.fly=1;e.hang=1;e.x=tipX(side)+side*26;e.y=G+1150;e.vc=3.4;return e};
FOES.gin=(e,dt)=>{if(tick(e,dt))return true;e.ph+=dt*2;const y=G+232;if(e.y>y){e.y=Math.max(y,e.y-e.sp*4.2*dt*e.slow);return true}e.x=tipX(e.side)+e.side*(26+Math.sin(e.ph*.8)*12);if(e.fear>0||(e.vc-=dt*e.slow)>0)return true;e.vc=ENEMY.gin.cd;e.at=.28;const q=k_spawn(S.hour>4&&Math.random()<.3?'grape':'barley',e.side,0);q.air=0;q.x=tipX(e.side)-e.side*rnd(70,130);q.y=G+rnd(4,30);q.jp={t:0,x:e.x,y:e.y-80};talk(e,'영차!');Snd.play('drop',.1);return true};
// 매실 먹구름: 가장 높은 친구에게 벼락을 떨어뜨려요. 불이 닿으면 구름이 말라요
SPAWN2.plu=(side)=>{const e=k_spawn('plu',side,0);e.fly=1;e.x=side>0?WW+160:-160;e.y=G-820;e.vc=3;return e};
FOES.plu=(e,dt)=>{const A=e.act;if(tick(e,dt)){if(A&&!e.dead){e.act=null;e.vc=2.5;say(e.x,e.y-e.h-30,'끊었다!',{c:'#b8ffb0',size:36,t:1.1})}return true}e.ph+=dt*1.6;const f=A?A.f:tallest();let tx=wallX(e)+e.side*230,ty=G-520;if(f&&S.an.includes(f)){const p=pos(f);tx=p.x+(A?0:e.side*60);ty=p.y-hOf(f)-(p.ty=='u'?300:380)}if(e.fear>0)tx+=e.side*500;const v=e.sp*1.5*e.slow*(A?.3:1),dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy)||1,m=Math.min(v*dt,d);e.x+=dx/d*m;e.y+=dy/d*m;
 if(A){A.t+=dt;if(A.t>=1.7){e.act=null;e.vc=ENEMY.plu.cd;e.at=.28;if(S.an.includes(f)&&!f.ko&&!inside(f))strike(f,ENEMY.plu.dmg*hard()*.8)}return true}if((e.vc-=dt*e.slow)<=0&&f&&d<240){act(e,'bolt',1,{f});Snd.play('charge',.3);talk(e,'우르릉!')}return true};
const f_hurt=hurt;hurt=function(e,d,o={}){if(!SK()||e.dead)return f_hurt(e,d,o);const k=e.k;
 if(o.fire){if(k=='plu')d*=1.8;if(k=='gin'||k=='rice')d*=1.5}if(k=='g_body'&&N.gs&&!N.gs.bare)d*=.35;if(k=='g_claw')d*=1;
 f_hurt(e,d,o);if(k=='aga'&&!e.dead&&!e.crash&&!e.gr&&(e.ice>0||o.ice)){e.crash=1;e.vy=0;e.act=null;S.st.heli=(S.st.heli||0)+1;say(e.x,e.y-e.h-30,'얼었다!',{c:'#a8ecff',size:44,t:1.2});Snd.play('freeze')}};
const f_kill=kill;kill=function(e,by,o){f_kill(e,by,o);if(!SK()||!e.dead)return;if(e.act&&e.act.f)hid(e.act.f,'held',null);if(e.k=='g_claw')clawOff(e);if(e.k=='g_hook'||e.k=='g_prop')partOff(e);if(e.k=='g_body')shipDown(e)};
// ---------- 조롱박 비행선 ----------
// N.gs={side,x,y,t,fly} 배 전체의 자리. 부품은 거기에 붙어 다녀요
const GP={g_body:[0,0],g_hook:[-250,4],g_prop:[390,-215]};
SPAWN2.gship=(side)=>{const gs=N.gs={side,x:side>0?WW+700:-700,y:G+60,t:0,cl:5,sd:4,gu:9,bare:0};Snd.mode('boss');Snd.play('start');shake=18;banner('조롱박 비행선','갈고리와 프로펠러를 부숴요',{t:3.2});if(!window.BOT){cam.tx=CX+side*900;cam.tz=Math.min(cam.tz,PH?.3:.4)}let b;for(const k of['g_prop','g_body','g_hook']){const e=k_spawn(k,side,0);e.air=0;e.sp=0;e.ph=0;e.fly=1;if(k=='g_body')b=e}return b};
const gsStand=()=>N.gs.side*(NC*RW/2+SKY.WL+470)+CX;
function gsStep(dt){const q=N.gs;if(!q)return;q.t+=dt;const B=en.find(e=>e.k=='g_body'&&!e.dead);if(!B)return;const tx=q.go?CX+q.side*2900:gsStand(),d=tx-q.x;q.x+=clamp(d*.9,-520,520)*dt;const ty=q.bare?G+90:G+20;q.y+=(ty+Math.sin(q.t*1.1)*24-q.y)*Math.min(1,dt*1.6);
 for(const e of en)if(GP[e.k]&&!e.dead){const[a,b]=GP[e.k];e.side=q.side;e.x=q.x+q.side*a;e.y=q.y+b}
 // 반대쪽으로 옮겨 가기: 절반이 닳으면 한 번
 if(!q.sw&&B.hp<B.max*.5){q.sw=1;q.go=1;for(const e of en)if(e.k=='g_claw')e.hp=0,kill(e,null,{});banner('비행선이 돌아가요!',q.side>0?'왼쪽 날개를 지켜요':'오른쪽 날개를 지켜요',{t:2.6});Snd.play('start')}
 if(q.go&&Math.abs(d)<120){q.go=0;q.side*=-1;q.x=CX+q.side*2900;q.cl=5}
 if(q.go||Math.abs(d)>260)return;const HK=en.find(e=>e.k=='g_hook'&&!e.dead),PR=en.find(e=>e.k=='g_prop'&&!e.dead),CLW=en.find(e=>e.k=='g_claw'&&!e.dead),s=q.side;
 if(HK&&HK.stun<=0&&!CLW&&(q.cl-=dt)<=0){if(!q.aim){q.aim=1.3;Snd.play('charge')}else if((q.aim-=dt)<=0){q.aim=0;q.cl=12;Snd.play('wall');flash(HK.x+s*8,HK.y-200,320,'#ffb050',.2);const e=k_spawn('g_claw',s,0);e.air=0;e.fly=0;e.x=tipX(s)-s*70;e.y=G+26;e.sp=0;e.ph=0;e.life=15;e.jp={t:0,x:HK.x+s*8,y:HK.y-200};e.brd=1.2;shake=Math.max(shake,14);S.st.hooked=S.st.hooked||0;say(e.x,G-190,'덥석!',{c:'#ff9a7a',size:48,t:1.2})}}
 if(CLW&&(CLW.brd-=dt)<=0&&HK){CLW.brd=1.7;const e=k_spawn(Math.random()<.25?'grape':'barley',s,0);e.air=0;e.x=CLW.x-s*rnd(30,90);e.y=G+rnd(4,30);e.jp={t:0,x:HK.x-s*120,y:HK.y-120}}
 if(PR&&PR.stun<=0&&(q.gu-=dt)<=0){q.gu=11;sky.gust=sky.gust||{t:.4,s:-s};}
 if((q.sd-=dt)<=0){q.sd=ENEMY.g_body.cd;const L=outsA().filter(f=>pos(f).ty!='t').sort((a,b)=>Math.abs(pos(a).x-q.x)-Math.abs(pos(b).x-q.x)).slice(0,5);for(let i=0;i<3;i++)if(L.length)shootE(B,'seed',pick(L),ENEMY.g_body.dmg*hard(),{arc:130,mx:.8,my:.35+i*.1})}
 if((q.dn=(q.dn??7)-dt)<=0){q.dn=8;for(let i=0;i<3;i++)SPAWN2.dan(i==2?-s:s)}}
FOES.g_body=FOES.g_prop=FOES.g_hook=(e,dt)=>{tick(e,dt);if(!e.dead)e.ph+=dt;return true};
FOES.g_claw=(e,dt)=>{tick(e,dt);if(e.dead)return true;if((e.life-=dt)<=0){S.st.hooked=1;e.dead=true;puff(e.x,e.y-30,12,KCOL.g_claw,{v:240,r:10,k:'shard'})}return true};
function clawOff(e){Snd.play('chain');say(e.x,G-210,'떼어 냈다!',{c:'#b8ffb0',size:46,t:1.3})}
function partOff(e){shake=20;hitstop=.08;Snd.play('wall');Snd.play('chain');ring(e.x,e.y-90,230,'#ffd23c',.4,20);puff(e.x,e.y-90,34,KCOL[e.k],{v:520,r:18,k:'shard',t:1.1});banner(ENEMY[e.k].name+' 파괴!',e.k=='g_hook'?'이제 배를 못 끌어당겨요':'이제 바람을 못 일으켜요');if(e.k=='g_hook')for(const c of en)if(c.k=='g_claw'&&!c.dead)c.life=0;if(N.gs&&!en.some(q=>(q.k=='g_hook'||q.k=='g_prop')&&!q.dead)){N.gs.bare=1;setTimeout(()=>banner('비행선이 비틀거려요!','지금 실컷 때려요',{t:2.6}),900)}}
function shipDown(e){const q=N.gs;hitstop=.2;slowmo=1.8;shake=30;Snd.play('win');Snd.play('foam');banner('조롱박 비행선을 떨어뜨렸다!','하늘이 조용해졌어요',{t:3.4});for(const c of en)if(['g_hook','g_prop','g_claw'].includes(c.k)&&!c.dead)c.dead=true;for(let i=0;i<7;i++)setTimeout(()=>{const x=q.x+rnd(-260,260),y=q.y-rnd(40,360);ring(x,y,200,'#ff9a3c',.4,18);puff(x,y,24,FIRE,{v:460,r:20});Snd.play('burst',.1)},i*160);N.gs=null;wreck={x:q.x,y:q.y,s:q.side,t:0}}
let wreck=null;
const f_arms=stepArms;stepArms=function(dt){f_arms(dt);if(SK()&&N)gsStep(dt);if(wreck&&(wreck.t+=dt)>4)wreck=null};
const f_begin=begin;begin=function(...a){wreck=null;f_begin(...a)};
// 라임 폭탄과 박씨
const f_hidden=arrows;arrows=function(){f_hidden();if(!SK()||!N||!started)return;const B=en.find(e=>e.k=='g_body'&&!e.dead);if(!B)return;const bar=(x,w,v,s)=>{rr(x,150,w,26,13);g.fillStyle=INK;g.fill();rr(x+5,155,(w-10)*clamp(v,0,1),16,8);g.fillStyle='#e8441a';g.fill();txt(s,x+w/2,163,22)},x0=W/2-370;['g_hook','g_body','g_prop'].forEach((k,i)=>{const e=en.find(q=>q.k==k&&!q.dead);bar(x0+[0,215,535][i],[205,310,205][i],e?e.hp/e.max:0,ENEMY[k].name+(e?'':' 파괴'))})};
