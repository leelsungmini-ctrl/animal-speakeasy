// 땅속의 새 동물 둘. 두더지는 어둠을 아랑곳 않고 먼 적의 발밑에서 솟고, 등불 박쥐는 굴을 밝히며 소리로 여럿을 때려요. 글과 값은 deep_data.js에 있어요.
Object.assign(NEWST,{
 mol:(a,b,c,hi)=>({hp:165+[0,30,70,150][a],dmg:25*[1,1.55,2.5,5.6][a]*(cl('m_dm')?1.5**cl('m_dm'):1),cd:[1.75,1.6,1.45,1.15][b],range:600+[0,170,360,760][b]+hi*.5,hitn:[2,3,5,7][b]+cl('m_n'),burn:[0,1.6,2.2,2.8][c],aoe:[0,0,150,215][c],pierce:0,splash:0}),
 bat:(a,b,c,hi)=>({hp:120,dmg:11.5*[1,1.55,2.45,5.3][b]*(cl('b_dm')?1.5**cl('b_dm'):1),cd:[1.15,1.1,1,.85][b],range:400+[0,40,90,150][b]+hi*.7,light:620+[0,130,280,460][a]+160*cl('b_li'),mark:[0,.12,.28,.5][a],daze:[0,0,.2,.38][b],heal:[0,.12,.22,.36][c],pierce:0,splash:0}),
});
const sameL=(e,p,lv)=>DP()?dlo(e)==lvlAt(p.y-20):lane(e)==lv,ground=e=>onMap(e)&&!e.bore&&!e.out&&!e.fly&&!e.air&&!e.hang&&!(e.dig>0);
// 두더지는 불빛이 없어도 찾아요
const digE=(p,r,lv,by)=>{let b=null,bv=-1e9;for(const e of en){if(!ground(e)||!sameL(e,p,lv)||Math.abs(e.x-p.x)>r+e.w)continue;const v=by?by(e):-Math.abs(e.x-CX);if(v>bv){bv=v;b=e}}return b};
const nearG=(x,y,r,p,lv)=>en.filter(e=>!e.dead&&!e.bore&&sameL(e,p,lv)&&Math.abs(e.x-x)<r+e.w*.6&&(DP()||Math.abs(e.y-y)<r+e.h));
function molePop(f,s,p,e,lv,B,P){const w=B&&!B.rest&&B.k,x0=e.x;hid(f,'dv',{t:0,max:.95,x:x0,y:e.y});Snd.play('wall',.12);after([[.38,()=>{const x=e.dead?x0:e.x,y=e.y;if(f.dv)f.dv.x=x;const L=nearG(x,y,70+s.hitn*16,p,lv).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x)).slice(0,s.hitn),big=w?1.55*(P||1):1;Snd.play('punch',.06);shake=Math.max(shake,5);puff(x,y,14,['#6b5a72','#8a6a4a','#c9a878'],{v:360,r:14,k:'shard',g:900});
  for(const q of L)hurt(q,s.dmg*big,{by:f,smash:1,knock:18,...(isBig(q)?{}:{lift:w=='beer'?1.7:.55,stun:w=='beer'?1.7:.55}),...(s.burn||w=='whiskey'?{fire:1,burn:s.burn||2}:{}),...(w=='wine'?{wet:4.5}:{})});
  if(s.aoe){ring(x,y-40,s.aoe,'#ff9a3c',.35,16);puff(x,y-40,12,FIRE,{v:380,r:17});Snd.play('burst',.12);for(const q of nearG(x,y,s.aoe,p,lv))if(!L.includes(q))hurt(q,s.dmg*.5,{by:f,fire:1,burn:1})}
  if(w=='wine'){zones.push({k:'rain',x,y:y-10,t:0,max:.32});for(const q of nearG(x,y,190,p,lv)){q.wet=Math.max(q.wet,4);q.slow=Math.min(q.slow||1,.55);q.slowT=Math.max(q.slowT,1.6)}}
  if(w=='whiskey'&&lv!='t')zones.push({k:'fire',x,y:(DP()?dfl(lvlAt(p.y)):G)+10,r:115,t:0,max:2.6,tick:0,m:M6()*.5,ex:{},lv:null});
  if(cl('m_L'))after([[.22,()=>{puff(x,y-200,12,['#6b5a72','#4d4058'],{v:160,r:22,k:'shard',g:1500});Snd.play('wall',.1);for(const q of nearG(x,y,125,p,lv))hurt(q,s.dmg*.8,{by:f,smash:1,stun:.5})}]])}]])}
function sonar(f,s,p,e,lv,o={}){const d=Math.sign(e.x-p.x)||1,r=s.range+(o.r||0);zones.push({k:'sonar',x:p.x+d*46,y:p.y-hOf(f)*.55,s:d,r,t:0,max:.5,c:o.c||'#ffe9a0'});let sum=0;const go=m=>{for(const q of en.slice()){if(q.dead||!reach(p,q,r)||(q.x-p.x)*d<-60)continue;const h=q.hp;hurt(q,s.dmg*m,{by:f,c:'#ffe9a0',...(Math.random()<s.daze&&!isBig(q)?{stun:.9}:{}),...o.x});sum+=Math.max(0,h-Math.max(0,q.hp));if(s.mark&&!q.dead){q.mk=T+3;q.mkv=s.mark}}
  if(s.heal&&sum>0){const H=Math.min(60*mul()**.4,sum*s.heal),L=S.an.filter(q=>!inside(q)&&!q.ko&&Math.hypot(pos(q).x-p.x,pos(q).y-p.y)<(s.heal>.2?460:300)&&q.hp<(q.max||999)-1).sort((a,b)=>a.hp/a.max-b.hp/b.max);for(const q of s.heal>.2?L:L.slice(0,1)){q.hp=Math.min(q.max,q.hp+H);if(Math.random()<.5)puff(pos(q).x,pos(q).y-90,3,['#ff9ab0','#ffd0dc'],{v:70,r:8,g:-90})}}};go(1);if(cl('b_L'))after([[.3,()=>{sum=0;zones.push({k:'sonar',x:p.x+d*r,y:p.y-90,s:-d,r:r*.9,t:0,max:.5,c:'#a8d8ff'});go(.8)}]])}
Object.assign(NEWATK,{
 mol(f,s,p,lv,B,P){if(f.dv)return;const e=digE(p,s.range,lv,q=>nearG(q.x,q.y,110,p,lv).length*90+(isBig(q)?60:0)-Math.abs(q.x-p.x)*.05);if(!e)return;f.cd=s.cd;f.face=Math.sign(e.x-p.x)||1;molePop(f,s,p,e,lv,B,P)},
 bat(f,s,p,lv,B){const e=best(p,s.range);if(!e)return;f.cd=s.cd;f.at=.28;f.face=Math.sign(e.x-p.x)||1;Snd.play('soda',.06);sonar(f,s,p,e,lv,{})},
});
Object.assign(NEWFIN,{
 mol0(f,s,p,lv){const e=digE(p,900,lv,q=>q.hp);if(!e)return;f.sp=3.6;f.face=Math.sign(e.x-p.x)||1;const d=f.face;holdA(f,d,.9);Snd.play('charge',.2);zones.push({k:'plow',x:p.x,y:DP()?dfl(lvlAt(p.y-20)):p.y,s:d,t:0,max:1.05});after([...Array(8)].map((_,i)=>[.1+i*.1,()=>{const x=p.x+d*(110+i*105);puff(x,p.y,8,['#ffd23c','#8a6a4a','#c9a878'],{v:420,r:14,k:'shard',g:900});Snd.play('hit',.06);for(const q of nearG(x,p.y,70,p,lv))hurt(q,s.dmg*1.15,{by:f,smash:1,lift:isBig(q)?0:.5,stun:.4})}]))},
 mol1(f,s,p,lv){const n=en.filter(e=>ground(e)&&sameL(e,p,lv)&&e.side==p.side).length;if(n<3)return;f.sp=7;holdA(f,p.side||f.face,.9);trainGo(f,s,p,lv,p.side||f.face,s.dmg*3.2,.8)},
 mol2(f,s,p,lv){const e=digE(p,1300,lv);if(!e)return;f.sp=4.2;const d=Math.sign(e.x-p.x)||1;holdA(f,d,1);Snd.play('fire',.2);after([...Array(7)].map((_,i)=>[.15+i*.13,()=>{const x=p.x+d*(170+i*170);ring(x,p.y-50,150,'#ff9a3c',.35,18);puff(x,p.y-50,16,FIRE,{v:440,r:18});Snd.play('burst',.1);shake=Math.max(shake,7);for(const q of nearG(x,p.y,140,p,lv))hurt(q,s.dmg*1.5,{by:f,fire:1,burn:1.5,knock:40,smash:1})}]))},
 bat0(f,s,p,lv){const L=en.filter(e=>onMap(e)&&!e.bore&&!e.out).sort((a,b)=>b.hp-a.hp).slice(0,3);if(!L.length)return;f.sp=3.2;f.at=.3;Snd.play('heart',.2);L.forEach((e,i)=>after([[i*.12,()=>{if(e.dead)return;zones.push({k:'moon',x:e.x,y:e.y,t:0,max:.55});hurt(e,s.dmg*3.6,{by:f,stun:.5,c:'#fff3a0'});e.mk=T+4;e.mkv=s.mark}]]))},
 bat1(f,s,p,lv){const L=near(p.x,p.y-60,640,lv);if(!L.length)return;f.sp=4;f.at=.45;Snd.play('combo',.2);ring(p.x,p.y-90,640,'#ffc0ee',.7,18);for(let i=0;i<6;i++)parts.push({k:'note',x:p.x+rnd(-60,60),y:p.y-120,vx:rnd(-220,220),vy:-rnd(60,160),g:0,life:0,max:1.2,r:18,c:pick(['#ffd23c','#ffc0dc','#a8ecff'])});for(const e of L)hurt(e,s.dmg*2.6,{by:f,stun:1.1,knock:50})},
 bat2(f,s,p,lv){const L=near(p.x,p.y-60,620,lv).sort((a,b)=>b.hp-a.hp).slice(0,5);if(!L.length)return;f.sp=4.4;f.at=.45;Snd.play('gulp');zones.push({k:'drain',x:p.x,y:p.y-hOf(f)*.6,L,t:0,max:.9});after([[.4,()=>{for(const e of L)if(!e.dead)hurt(e,s.dmg*2.8,{by:f,slow:.45,slowT:2.5,c:'#ff9ab0'});for(const q of S.an)if(!inside(q)&&!q.ko&&Math.hypot(pos(q).x-p.x,pos(q).y-p.y)<700){q.hp=Math.min(q.max||999,q.hp+(24+(q.max||200)*.09));say(pos(q).x,pos(q).y-150,'+',{c:'#ffb0c4',size:34})}}]])},
});
// 지하철: 굴 한쪽을 쓸고 지나가요
function trainGo(f,s,p,lv,d,D,z){const y=DP()?dfl(lvlAt(p.y-20)):lv=='t'?G+322:G,hit=new Set();Snd.play('charge');Snd.play('roots');zones.push({k:'train',x:p.x,y,s:d,t:0,max:1.35,z:z||1});after([...Array(16)].map((_,i)=>[.08+i*.07,()=>{const x=p.x+d*(i*118);shake=Math.max(shake,z>.9?14:7);for(const e of en.slice())if(!e.dead&&!e.bore&&!e.out&&sameL(e,p,lv)&&!hit.has(e)&&Math.abs(e.x-x)<115){hit.add(e);hurt(e,D,{by:f,knock:isBig(e)?30:230,smash:1,stun:.7});puff(e.x,e.y-50,8,STARC,{v:420,r:14,k:'star'})}}]))}
// 표시된 적은 더 아파해요
const q_hurt=hurt;hurt=function(e,d,o={}){if(e.mk>T&&!e.dead)d*=1+(e.mkv||0);q_hurt(e,d,o)};
// 보름달 박쥐가 밖에 있으면 모든 굴이 환해요
const q_deep=deepStep;deepStep=function(dt){if(S.an.some(f=>f.k=='bat'&&f.t[0]==3&&!inside(f)&&!f.ko&&!f.mv))DG.all=Math.max(DG.all,.3);q_deep(dt)};
// 땅속으로 파고들었다가 솟는 모습, 박쥐의 날갯짓
const q_drawA=drawA;drawA=function(f){const a=f.dv,b=f.k=='bat'&&pos(f).ty!='r'&&!f.ko&&!f.mv;if(!a&&!b)return q_drawA(f);const p=pos(f);g.save();if(b){g.translate(0,-14-Math.sin(T*3.2+f.ph)*9);q_drawA(f);return g.restore()}
 const u=a.t,H=hOf(f)*1.12+16,hole=(x,y,z)=>{g.save();g.globalAlpha=z;g.fillStyle='#17110c';g.beginPath();g.ellipse(x,y+4,84,20,0,0,7);g.fill();g.fillStyle='#6a4a34';g.strokeStyle=INK;g.lineWidth=6;for(const[dx,r]of[[-74,20],[-42,26],[44,25],[76,18]]){g.beginPath();g.ellipse(x+dx,y+10,r,r*.6,0,0,7);g.stroke();g.fill()}g.restore()};let x=p.x,y=p.y,q=0;if(u<.26)q=u/.26;else if(u<.6){x=a.x;y=a.y;q=u<.38?1:u<.48?1-(u-.38)/.1*1.12:Math.max(0,(u-.54)/.06)}else{q=Math.max(0,1-(u-.62)/.2)}
 hole(x,y,Math.min(1,q*4+.4));g.beginPath();g.rect(x-500,y-900,1000,906);g.clip();g.translate(x-p.x,y-p.y+q*H);q_drawA(f);g.restore();if(u>.26&&u<.38){g.save();g.fillStyle='#6a4a34';g.strokeStyle=INK;g.lineWidth=6;const v=(u-.26)/.12,mx=lerp(p.x,a.x,v);g.beginPath();g.ellipse(mx,lerp(p.y,a.y,v)+4,56,24,0,3.14,6.28);g.closePath();g.stroke();g.fill();g.restore()}};
const q_stepA=stepA;stepA=function(f,dt){if(f.dv&&(f.dv.t+=dt)>=f.dv.max)f.dv=null;q_stepA(f,dt);if(f.k=='bat'&&f.t[1]==3)0};
// ---------- 술 ----------
const q_buffA=buffA;buffA=function(f,s,B,dt,p,P,lv){q_buffA(f,s,B,dt,p,P,lv);if(f.k!='bat'&&f.k!='mol')return;const m=M6(),go=n=>B.tick<=0&&(B.tick=n,true);
 if(f.k=='mol'){if(go(.95)&&!f.dv){const e=digE(p,s.range+200,lv,q=>nearG(q.x,q.y,120,p,lv).length+Math.random());if(e){f.cd=Math.max(f.cd,.5);f.face=Math.sign(e.x-p.x)||1;const s2={...s,dmg:s.dmg+22*m,hitn:s.hitn+1};molePop(f,s2,p,e,lv,B,P)}}return}
 if(B.k=='wine'&&go(.5)){const L=en.filter(e=>!e.dead&&!e.out&&reach(p,e,820));if(L.length){let c=pick(L);const hit=new Set(),Q=[[p.x,p.y-100]];for(let i=0;i<5&&c;i++){hit.add(c);Q.push([c.x,c.y-c.h*.5]);const w=c.wet>0;hurt(c,(15*m+s.dmg*.8)*P*(w?1.7:1),{by:f,wet:4,c:'#f0a0b8'});c=near(c.x,c.y-40,260,lv).filter(z=>!hit.has(z)&&!z.dead)[0]}zones.push({k:'zap',P:Q,t:0,max:.24})}}
 if(B.k=='beer'&&go(1)){const L=en.filter(e=>!e.dead&&!(e.lift>0)&&!isBig(e)&&reach(p,e,760)).slice(0,4);for(const e of L){hurt(e,(26*m+s.dmg)*P,{lift:1.9,stun:1.9,by:f});puff(e.x,e.y-40,8,FOAM,{v:140,r:17,k:'foam',g:-20})}if(L.length)Snd.play('yawn',.4)}
 if(B.k=='whiskey'&&go(.4)){const L=en.filter(e=>!e.dead&&!e.out&&reach(p,e,Math.min(900,s.light||620)));if(L.length)Snd.play('fire',.3);for(const e of L)hurt(e,(9*m+s.dmg*.3)*P,{fire:1,burn:1.4,by:f,c:'#ffb03c',q:1})}};
const q_ent=entrance;entrance=function(f){q_ent(f);const p=pos(f),s=st(f),m=mul()**.62*(isR('gym3a')?1.5:1),lv=p.ty=='t'?'t':'g';
 if(f.k=='mol')for(const e of en.filter(e=>ground(e)&&sameL(e,p,lv)).sort((a,b)=>b.hp-a.hp).slice(0,6)){puff(e.x,e.y,14,['#6b5a72','#8a6a4a'],{v:380,r:15,k:'shard',g:900});hurt(e,(140+s.dmg*2.6)*m,{by:f,smash:1,lift:isBig(e)?0:1.2,stun:1.3})}
 if(f.k=='bat'){if(DP())DG.all=6;ring(p.x,p.y-80,700,'#ffe9a0',.7,20);for(const e of near(p.x,p.y-50,760,lv))hurt(e,(100+s.dmg*4)*m,{by:f,stun:1.9})}};
// ---------- 술집 일 ----------
const q_req=reqJobs;reqJobs=function(j){for(const f of S.an){if(!inside(f)||f.ko||f.mv)continue;const[a,b,c]=f.t;if(f.k=='mol'){j.rate+=[0,.3,.6,1.3][b];j.tnt=(j.tnt||0)+[0,.35,.8,1.8][c]}if(f.k=='bat'){j.price+=.08+[0,.1,.2,.5][a];j.spd=Math.max(j.spd||0,[0,.07,.15,.32][b]);j.bs+=[0,.3,.7,1.8][c]}}q_req(j)};
const q_st=st;st=function(f,T3){const s=q_st(f,T3);if(!T3&&J.spd&&pos(f).ty!='r')s.cd/=1+J.spd;return s};
const q_work=workA;workA=function(f,s,dt,p){if(f.k!='mol'&&f.k!='bat')return q_work(f,s,dt,p);if(f.k=='bat'||!N||N.clear)return;
 f.wk=(f.wk??14)-dt;if(f.wk<=0){f.wk=34;S.ing.wood++;f.at=.3;say(p.x,p.y-150,'나무 +1',{c:'#ffc98a',size:28,t:1.2})}
 if(f.t[0]&&(f.sn=(f.sn??5)-dt)<=0){f.sn=[9,8,6,5][f.t[0]];const c=[0,5,9,26][f.t[0]];S.coins+=c;f.at=.3;say(p.x,p.y-150,'+'+c,{c:'#ffd23c',size:30,t:1.2});Snd.play('coin',.2)}};
// ---------- 필살 ----------
Object.assign(ULTDO,{
 mol(f,s,p,lv,d,m){f.away=.6;banner('막차 출발!','',{t:1});trainGo(f,s,p,lv,d,(150+s.dmg*2.8)*m,1)},
 bat(f,s,p,lv,_,m){Snd.play('yawn');Snd.play('combo');shake=24;if(DP())DG.all=6;for(let i=0;i<4;i++)after([[i*.16,()=>ring(p.x,p.y-80,1500,'#ffe9a0',.9,26)]]);after([[.3,()=>{for(const e of en.slice())if(onMap(e)&&!e.bore&&!e.out)hurt(e,(85+s.dmg*2.6)*m,{by:f,stun:2.6})}]])}});
// ---------- 보랏빛 캡슐 ----------
const q_award=award;award=function(n){let h=q_award(n);if(DEEPN.includes(n)&&(posOf(n)==0||posOf(n)==2)){trip.deepG=trip.deepG||{};if(!trip.deepG[n]&&deepLeft()>0){trip.deepG[n]=1;trip.caps.push('deep');const c='<i class="cap deep"></i><span>땅빛 캡슐: 새 동물</span>';h=h?h.replace('<div class="caps">','<div class="caps">'+c):`<div class="caps">${c}</div>`}}return h};
const q_coll=drawColl;drawColl=function(){q_coll();if(!trip.deep&&!pets().some(k=>DEEPP.includes(k)))return;const C=$('.coll');C.classList.add('more');C.insertAdjacentHTML('beforeend',DEEPP.map(k=>{const h=pets().includes(k);return`<div class="${h?'':'no'}"><canvas width="170" height="170" data-s="${k}"></canvas>${h?FRIENDS[k].name:'???'}<small>${h?FRIENDS[k].role:'땅속 동물'}</small></div>`}).join(''));for(const q of C.querySelectorAll('[data-s]'))thumb(q,q.dataset.s,[0,0,0])};
const q_open=openCap;openCap=function(back){if(trip.caps[0]!='deep')return q_open(back);const save0=PETS.splice(0,PETS.length,...DEEPP);trip.caps[0]='gold';try{q_open(back)}finally{PETS.splice(0,PETS.length,...save0)}};
