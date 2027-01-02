// 커진 진화: 그림 크기, 자리 간격, 진화 가격, 필살 공격과 단추. 가장 마지막에 읽어요.
// ---------- 크기 ----------
const topPath=t=>t.indexOf(Math.max(...t)),stage4=f=>f.t.includes(3);
const uname5=k=>window.FIVE5&&FIVE5(k)||ULT[k].name;const artOf=(k,t)=>{if(t[0]==3&&t[1]==3&&t[2]==3&&IMG['evo_'+k+'_5'])return{id:'evo_'+k+'_5',b:FIVEART[k]};const n=Math.max(...t),A=EVOART[k];if(!n||!A)return null;const p=topPath(t),id=`evo_${k}_${'abc'[p]}${n}`;return IMG[id]?{id,b:A[p][n-1]}:null};
const e_look=look;look=function(k,t){const A=artOf(k,t);if(!A)return e_look(k,t);const j=jobKey(k,t),key='E'+A.id+j;if(cache[key])return cache[key];const i=IMG[A.id],c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);
 if(j){x.globalCompositeOperation='color';x.globalAlpha=.5;x.fillStyle=JOBS[k].col;x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(i,0,0)}
 return cache[key]={c,w:white(c),ax:c.width*clamp(A.b[2]??.5,.38,.62),ay:c.height-2,sc:A.b[0]/c.width/(FRIENDS[k].s*1.12)}};
// 그림에서 실제로 칠해진 네모
function bbox(L){if(!L.bb){const w=L.c.width,h=L.c.height,d=L.c.getContext('2d').getImageData(0,0,w,h).data;let a=w,b=0,e=h,f=0;for(let y=0;y<h;y+=3)for(let q=0;q<w;q+=3)if(d[(y*w+q)*4+3]>40){a=Math.min(a,q);b=Math.max(b,q);e=Math.min(e,y);f=Math.max(f,y)}L.bb=[a-3,e-3,b-a+6,f-e+6]}return L.bb}
const boxC={};
// 거리에 섰을 때의 크기 {w, h, g: 옛 그림을 키우는 배율}
function sizeOf(k,t){const key=k+t.join('');if(boxC[key])return boxC[key];const A=artOf(k,t);if(A)return boxC[key]={w:A.b[0],h:A.b[1],g:1};const s=FRIENDS[k].s*1.12,L=e_look(k,t),b=bbox(L),w=b[2]*L.sc*s,h=b[3]*L.sc*s,n=Math.max(...t);if(!n)return boxC[key]={w,h,g:1};
 const o=sizeOf(k,[0,0,0]);let g=GROW[n]*Math.sqrt(o.w*o.h/(w*h));g=Math.min(g,GROWMAX[0]/w,GROWMAX[1]/h);return boxC[key]={w:w*g,h:h*g,g}}
// 방과 땅굴은 천장이 낮아서 거기 맞춰 줄여요
function fitOf(f){const z=sizeOf(f.k,f.t),q=pos(f).ty,m=q=='r'?ROOMFIT:q=='t'?TUNFIT:null;return q=='s'?CROWD[pos(f).side]:m&&Math.max(...f.t)?Math.min(1,m[0]/z.w,m[1]/z.h):1}
const CROWD={1:1,'-1':1}; // 큰 친구로 꽉 찬 거리는 조금씩 작아져서 겹치지 않게 (가장 작아도 .8)
const growOf=f=>sizeOf(f.k,f.t).g*fitOf(f),wOf=f=>sizeOf(f.k,f.t).w*fitOf(f),hOf=f=>sizeOf(f.k,f.t).h*fitOf(f);
// 몸통 반 너비: 적이 멈추는 곳, 누르는 범위, 자리 간격에 써요
const bodyOf=f=>clamp(wOf(f)*.33,62,125);
const liftOf=f=>Math.max(0,hOf(f)-150); // 머리 위에 뜨는 표시를 올리는 높이
// ---------- 자리 간격: 서 있는 친구가 클수록 옆자리가 비켜요 ----------
const halfOf=f=>f?Math.max(72,(pos(f).ty=='s'?sizeOf(f.k,f.t).w:wOf(f))*.42):72;
function layout(dt){if(!S||!S.an)return;const by={};for(const f of S.an)by[f.slot]=f;const q=dt==null?1:Math.min(1,dt*7),go=(s,x,y)=>{if(s.x0==null){s.x0=s.x;s.y0=s.y}s.x+=(x-s.x)*q;if(y!=null)s.y+=(s.y0+y-s.y)*q};
 for(const ty of['s','t'])for(const s of[1,-1]){const L=SL.filter(q=>q.ty==ty&&q.side==s);if(!L.length)continue;const max=ty=='t'?(TOWN&&s>0?TUNMAX[1]:TUNMAX[0]):TOWN>1?STMAX[TOWN]:TOWN&&s>0?STMAX[1]:STMAX[0],B=s>0?RX():LX;let c=ty=='t'?20:38;const X=L.map(q=>{const h=halfOf(by[q.id]);c+=h;const x=c;c+=h;return x}),z0=Math.min(1,max/c),cr=ty=='s'?Math.max(.8,z0):1,z=z0;if(ty=='s')CROWD[s]+=(cr-CROWD[s])*q;
  // 그래도 좁으면 앞줄과 뒷줄로 번갈아 서요
  const row=ty=='s'&&z<.8;L.forEach((q,i)=>go(q,B+s*X[i]*z,row?(i%2?-16:12):0))}
 const V={};for(const q of SL)if(q.ty=='r'){const k=q.id.slice(0,-2);(V[k]=V[k]||[]).push(q)}for(const k in V){const[a,b]=V[k];if(!b)continue;const x=a.x0??a.x,X=b.x0??b.x,h=q=>by[q.id]?Math.max(62,wOf(by[q.id])*.4):40,g=Math.max(X-x,h(a)+h(b)),m=clamp((x+X)/2,colX(+k.split(':')[1].split(',')[0])+g/2+60,1e9);go(a,m-g/2);go(b,m+g/2)}
 const U={};for(const q of SL)if(q.ty=='u')(U[q.c]=U[q.c]||[]).push(q);for(const c in U){const[a,b]=U[c],g=clamp((halfOf(by[a.id])+halfOf(by[b.id]))/2,130,158),m=colX(+c)+280;go(a,m-g);go(b,m+g)}}
const e_reslot=reslot2;reslot2=()=>{e_reslot();layout()};
const e_update=update;update=function(dt){e_update(dt);if(!paused)layout(dt)};
// ---------- 누르는 범위 ----------
hitA=(x,y)=>{let b=null,bd=1e9;for(const f of S.an){const p=pos(f),d=Math.abs(p.x-x)/bodyOf(f);if(d<1&&y>p.y-hOf(f)-14&&y<p.y+24&&d<bd){bd=d;b=f}}return b};
// ---------- 가격 ----------
const n4=()=>S.an.filter(stage4).length,ultOf=f=>ULT[f.k]&&f.t[ULT[f.k].p]==3?ULT[f.k]:null;
upCost=(f,p)=>{const n=f.t[p],c=EVOCOST[f.k][p][n]*(S.req.master?1.25:1);return n==2?Math.round(c*(1+step4()*n4())/10)*10:Math.round(c/5)*5};
// 다음 밤의 적 힘은 낸 돈이 아니라 자란 만큼 세져요. 4단이 비싸졌다고 적까지 세지지 않게 예전 값(UPC)으로 쳐요
const grownOf=f=>f.t.reduce((a,n)=>a+UPC.slice(0,n).reduce((x,y)=>x+y,0),0)*(FRIENDS[f.k].cost/90)**.5;
// ---------- 필살 공격 ----------
const MU=()=>mul()**.62;
const inNight=()=>!!(N&&!N.clear&&!over&&!demo);
const onMap=e=>!e.dead&&!e.fall&&e.x>-20&&e.x<WW+20&&(!TOWN||e.k!='boat');
// 그 친구가 지금 쓰면 맞을 적의 수
function ultAim0(f){const p=pos(f),lv=p.ty=='t'?'t':'g',L=en.filter(e=>onMap(e)&&seen(e,p)&&(f.k=='ele'||lane(e)==lv)),R=L.filter(e=>e.x>p.x),Q=L.filter(e=>e.x<=p.x),v=a=>a.reduce((s,e)=>s+1+(isBig(e)?4:0),0);
 if(['duck','cat','capy'].includes(f.k))return{n:L.length,v:v(L),s:v(R)>=v(Q)?1:-1};const s=v(R)>=v(Q)?1:-1;return{n:(s>0?R:Q).length,v:v(s>0?R:Q),s}}
const canUlt=f=>!inside(f)&&!f.ko&&!f.mv&&!f.fly&&f.stun<=0&&!(f.away>0);
function ultFire(k){if(!inNight()||paused)return false;const all=S.an.filter(f=>f.k==k&&ultOf(f));if(!all.length)return false;const U=ULT[k],rd=all.filter(f=>(f.u||0)>=1);
 if(!rd.length){no(`${Math.ceil((1-Math.max(...all.map(f=>f.u||0)))*U.cd)}초 뒤에 쓸 수 있어요`);return false}
 const ok=rd.filter(canUlt);if(!ok.length){no(rd.every(inside)?'술집 밖에 있어야 쓸 수 있어요':'지금은 움직일 수 없어요');return false}
 const L=ok.map(f=>[f,ultAim(f)]).sort((a,b)=>b[1].v-a[1].v);if(!L[0][1].n){no(en.some(e=>onMap(e))?'적이 더 가까이 오면 쓸 수 있어요':'적이 보이면 쓸 수 있어요');return false}
 const[f,A]=L[0],p=pos(f),lv=p.ty=='t'?'t':'g';f.u=0;f.at=.45;f.face=A.s;S.st.ult=(S.st.ult||0)+1;slowmo=Math.max(slowmo,.22);shake=Math.max(shake,12);if(five(f)&&window.ultSnd)ultSnd(k);else{Snd.play('charge');Snd.play('combo')}banner(uname5(k)+'!','',{f,t:1.15});ring(p.x,p.y-hOf(f)/2,330,'#ffe07a',.5,24);flash(p.x,p.y-80,600,'#ffe9a0',.45);puff(p.x,p.y-40,18,STARC,{v:460,r:17,k:'star'});
 holdA(f,A.s,HOLD[k]||.5);ULTDO[k](f,st(f),p,lv,A.s,MU());ui();return true}
const after=(ev,o={})=>{zones.push({k:'none',t:0,max:Math.max(...ev.map(e=>e[0]))+.1,ev:ev.map(([t,f])=>({t,f})),...o})};
const ULTDO={
 capy(f,s,p,lv,_,m){Snd.play('wave');Snd.play('foam');for(const d of[1,-1])zones.push({k:'tide',x:p.x,y:p.y,s:d,t:0,max:1.9,hit:new Set(),d:(150+s.dmg*2.6)*m,lv,by:f})},
 bab(f,s,p,lv,d,m){f.away=1.5;Snd.play('soda');const D=(75+s.dmg*2.6)*m;zones.push({k:'flyby',x:p.x,y:p.y-60,s:d,t:0,max:1.5,f,lv});const L=en.filter(e=>onMap(e)&&lane(e)==lv&&(e.x-p.x)*d>-60).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x));
  after([...Array(9)].map((_,i)=>[.25+i*.12,()=>{const q=L.length&&L[Math.floor(i/9*L.length)],x=q&&!q.dead?q.x:p.x+d*(160+i*130),y=lv=='t'?G+322:G+8;shots.push({k:'magnum',x,y:y-600,sx:x-d*160,sy:y-(lv=='t'?190:640),tx:x,ty:y,t:0,dur:.3});after([[.3,()=>{ring(x,y-30,190,'#fff0b8',.35,16);puff(x,y-30,16,FOAM,{v:380,r:19,k:'foam'});flash(x,y-50,380,'#ffe28a',.25);zones.push({k:'cham',x,y,lv,t:0,max:.62});Snd.play('burst',.05);shake=Math.max(shake,9);boom(x,y-40,175,D,{by:f,knock:30,stun:.4,lv})}]])}]))},
 duck(f,s,p,lv,_,m){Snd.play('freeze');zones.push({k:'winter',t:0,max:2.6});after([[.18,()=>{for(const e of en.slice())if(onMap(e)&&lane(e)==lv){hurt(e,(60+s.dmg*2.4)*m,{cold:1,ice:3,slow:.35,slowT:5,by:f,c:'#a8ecff'});puff(e.x,e.y-e.h/2,5,['#d8fbff','#a8ecff','#fff'],{v:200,r:10,k:'shard'})}Snd.play('glass')}]])},
 cat(f,s,p,lv,_,m){const hit=new Set(),one=()=>{const L=en.filter(e=>onMap(e)&&lane(e)==lv&&seen(e,p));if(!L.length)return;const e=L.sort((a,b)=>(b.hp*(hit.has(b)?.6:1)+near(b.x,b.y-40,200,lv).length*40*m)-(a.hp*(hit.has(a)?.6:1)+near(a.x,a.y-40,200,lv).length*40*m))[0];hit.add(e);const x=e.x,y=e.fly?e.y:lv=='t'?G+322:G+8;zones.push({k:'press',x,y,t:0,max:.75,h:lv=='t'?230:900});after([[.2,()=>{shake=Math.max(shake,20);hitstop=Math.max(hitstop,.03);Snd.play('thump');Snd.play('punch');ring(x,y-20,240,'#ffe0c0',.4,20);puff(x,y-10,20,['#e8d8b0','#fff'],{v:430,r:16,k:'foam',g:120});boom(x,y-50,205,(170+s.dmg*.55)*m,{smash:1,stun:1.6,by:f,lv})}]])};after([[.05,one],[.55,one],[1.05,one]])},
 ele(f,s,p,lv,d,m){f.hop={t:0,max:.75};after([[.72,()=>{shake=34;hitstop=.06;Snd.play('wall');Snd.play('thump');Snd.play('roots');for(const y of[G+10,G+330])zones.push({k:'crack',x:p.x,y,s:d,t:0,max:.9});ring(p.x,p.y-20,420,'#e8c890',.5,26);puff(p.x,p.y,34,['#8a7a6a','#bda88a','#e8d8b0'],{v:560,r:19,vy:-140,g:500});for(const e of en.slice())if(onMap(e)&&(e.x-p.x)*d>-140&&(e.x-p.x)*d<1250)hurt(e,(140+s.dmg*2.4)*m,{smash:1,lift:1.3,stun:2,knock:40,by:f})}]])},
 fla(f,s,p,lv,d,m){Snd.play('wave');Snd.play('whoomph');zones.push({k:'twist',x:p.x+d*60,y:p.y,s:d,t:0,max:3.6,tick:0,d:(30+s.dmg*.75)*m,by:f,lv})},
 axo(f,s,p,lv,d,m){Snd.play('fire');zones.push({k:'breath',x:p.x+d*bodyOf(f),y:p.y-hOf(f)*.55,y0:p.y,s:d,t:0,max:1.9,tick:0,d:(24+s.dmg*.7)*m,by:f,lv})}};
function stepUlt(dt){for(const z of zones){
 if(z.k=='tide'){z.x+=z.s*dt*780;for(const e of en)if(!e.dead&&!z.hit.has(e)&&lane(e)==z.lv&&Math.abs(e.x-z.x)<130&&(TOWN!=3||(e.dl||0)==lvlAt(z.y-20))&&e.k!='boat'){z.hit.add(e);hurt(e,z.d,{knock:z.s==e.side?230:30,stun:1,slow:.5,slowT:4,brew:1,by:z.by,c:'#ffe88a'})}if(Math.random()<.8)puff(z.x-z.s*40,z.y-120,2,FOAM,{v:220,r:18,k:'foam'})}
 if(z.k=='twist'){z.x+=z.s*dt*(z.t<.5?120:330);z.tick-=dt;const L=near(z.x,z.y-120,330,z.lv).filter(e=>e.k!='boat');for(const e of L)if(!isBig(e)&&!ENEMY[e.k].fix&&!e.up)e.x+=clamp(z.x-e.x,-1,1)*Math.min(Math.abs(z.x-e.x),430*dt);if(z.tick<=0){z.tick=.3;for(const e of near(z.x,z.y-90,200,z.lv))hurt(e,z.d,{lift:.8,stun:.45,slow:.4,slowT:1,by:z.by,c:'#ffc0dc'})}}
 if(z.k=='breath'){z.tick-=dt;const r=Math.min(1,z.t/.35)*1250;for(let i=0;i<3;i++){const u=Math.random();parts.push({x:z.x+z.s*u*r,y:lerp(z.y,z.y0-60,u)+rnd(-1,1)*(20+u*90),vx:z.s*rnd(200,520),vy:rnd(-70,40),g:-120,life:0,max:rnd(.25,.5),r:rnd(12,20)+u*26,c:pick(FIRE),k:'flame'})}if(z.tick<=0){z.tick=.2;flash(z.x+z.s*r*.5,z.y,700,'#ff8a1e',.25);Snd.play('fire',.15);for(const e of en.slice())if(onMap(e)&&lane(e)==z.lv&&(e.x-z.x)*z.s>-70&&(e.x-z.x)*z.s<r&&Math.abs(e.y-z.y0)<(z.y0<G-50?1300:420))hurt(e,z.d,{fire:1,burn:2,by:z.by,c:'#ffb03c'})}}}
 for(const f of S.an){if(f.away>0)f.away-=dt;if(f.hop&&(f.hop.t+=dt)>=f.hop.max)f.hop=null}}
const e_stepRooms=stepRooms;stepRooms=function(dt){e_stepRooms(dt);if(over||!N)return;stepUlt(dt);if(N.clear)return;for(const f of S.an){const U=ultOf(f);if(!U)continue;const o=f.u??.5;f.u=Math.min(1,o+dt/U.cd);if(o<1&&f.u>=1&&!inside(f)&&!window.BOT){const p=pos(f);ring(p.x,p.y-hOf(f)/2,200,'#ffe07a',.5,14);Snd.play('heart');if(!S.found.ult){S.found.ult=1;bn={a:'필살 공격이 찼어요! 술 오른쪽 단추를 누르세요',b:'',t:0,max:3.4,sm:1}}}}};
const e_evolve=evolve;evolve=function(f,p){const o=f.t[p],c=f.paid;e_evolve(f,p);f.ep=(f.ep||0)+f.paid-c;if(f.t[p]==3&&o==2&&ultOf(f))f.u=1};
// 자동 플레이용
window.ultBot=ok=>{if(!ok||!inNight())return 0;let n=0;for(const k in ULT){const f=S.an.find(f=>f.k==k&&ultOf(f)&&(f.u||0)>=1&&canUlt(f));if(f&&ultAim(f).v>=5&&ultFire(k))n++}return n};
// ---------- 필살 공격 그리기 ----------
const e_drawZones=drawZones;drawZones=function(){e_drawZones();for(const z of zones){const u=z.t/z.max;g.save();
 if(z.k=='tide'){const h=(z.lv=='t'?.72:1.25)*(z.water?.72:1)*Math.min(1,z.t*5);g.globalAlpha=Math.min(1,(1-u)*3.5);g.translate(z.x,z.y+14);g.scale(z.s*h,h);
  g.beginPath();g.moveTo(-420,0);g.quadraticCurveTo(-240,-30,-150,-130);g.quadraticCurveTo(-90,-262,60,-262);g.quadraticCurveTo(170,-250,176,-150);g.quadraticCurveTo(130,-196,84,-168);g.quadraticCurveTo(40,-120,130,0);g.closePath();g.lineWidth=7.9;g.lineJoin='round';g.strokeStyle=INK;g.stroke();const q=g.createLinearGradient(0,-262,0,0);q.addColorStop(0,z.water?'#a6ecfa':'#ffd65a');q.addColorStop(1,z.water?'#3f9fc4':'#d98a14');g.fillStyle=q;g.fill();
  g.strokeStyle=z.water?'#e2fbff':'#ffe9a0';g.lineWidth=9;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();g.moveTo(-250+i*62,-20-i*6);g.quadraticCurveTo(-120+i*44,-70-i*10,-70+i*44,-150-i*18);g.stroke()}
  for(const[r,c]of[[8,INK],[0,'#fff8e4']])for(let i=0;i<9;i++){const a=i/8,x=-150+a*330,y=-150-Math.sin(a*2.6+.35)*122+(a>.8?(a-.8)*260:0)+Math.sin(T*16+i)*5;g.fillStyle=c;g.beginPath();g.arc(x,y,30+(i%3)*7+r,0,7);g.fill()}}
 if(z.k=='flyby'){const L=look(z.f.k,z.f.t),s=FRIENDS.bab.s*1.12*growOf(z.f),up=z.lv=='t'?60:560,x=u<.75?z.x+z.s*(u/.75)*1500:z.x-z.s*(1-u)/.25*500,y=u<.75?z.y-Math.sin(Math.min(1,u/.3)*1.57)*up:z.y-(1-u)/.25*up;for(let i=0;i<2;i++)parts.push({x:x-z.s*110,y:y+rnd(-14,14),vx:-z.s*160,vy:rnd(-30,60),g:0,life:0,max:.6,r:rnd(12,24),c:pick(FOAM),k:'foam'});warp(g,L,x,y+60,s,{flip:u<.75?z.s<0:z.s<0,rot:z.s*(u<.2?-.5:u<.75?.12:.3)})}
 if(z.k=='press'){const q=u<.27?(u/.27)**2:u<.6?1:1-(u-.6)/.4,y=z.y-z.h*(1-q)-54,s=2.5*(z.h<400?.62:1);g.globalAlpha=Math.min(1,z.t*12);g.lineCap='butt';for(const[w,c]of[[196,INK],[172,'#e9e2d6'],[60,'#fffaf0']]){g.lineWidth=w*s/2.5;g.strokeStyle=c;g.beginPath();g.moveTo(z.x-(w<100?40*s/2.5:0),y-40*s);g.lineTo(z.x-(w<100?40*s/2.5:0),y-(z.h<400?230:1500));g.stroke()}g.translate(z.x,y);g.rotate(1.57);im('paw',0,0,s*(u>.27&&u<.4?1.08:1),{c:1})}
 if(z.k=='crack'){g.globalAlpha=1-u;g.translate(z.x,z.y);g.scale(z.s,1);const R=1250*Math.min(1,u*3.2);for(const[w,c]of[[22,INK],[11,'#ffcf6a']]){g.strokeStyle=c;g.lineWidth=w*(1-u*.5);g.lineJoin='round';g.beginPath();g.moveTo(-90,0);for(let x=0;x<R;x+=70)g.lineTo(x,(x/70%2?-1:1)*(10+x%130*.12));g.stroke()}for(let x=120;x<R;x+=170){const h=(60+x%90)*Math.sin(Math.min(1,u*2.4)*3.14);if(h>4){g.fillStyle='#9a7a56';g.strokeStyle=INK;g.lineWidth=4.6;g.beginPath();g.moveTo(x-34,8);g.lineTo(x-12,-h);g.lineTo(x+14,-h*.7);g.lineTo(x+38,8);g.closePath();g.stroke();g.fill()}}}
 if(z.k=='twist'){const a=Math.min(1,z.t*4,(1-u)*5),k=z.lv=='t'?.62:1.15;g.globalAlpha=a;g.translate(z.x,z.y+8);g.scale(k*a,k*a);for(let i=0;i<11;i++){const w=34+i*17,o=Math.sin(T*13+i*.7)*(8+i*2.4),y=-14-i*37;g.lineWidth=25;g.strokeStyle=INK;g.beginPath();g.ellipse(o,y,w,17+i,0,0,7);g.stroke();g.lineWidth=15;g.strokeStyle=i%3==0?'#fff0f6':i%3==1?'#ffa8cc':'#ee5f98';g.stroke()}for(let i=0;i<7;i++){const b=T*7+i*.9,w=80+i*24;g.fillStyle=i%2?'#ffd0e4':'#f06a9c';g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.ellipse(Math.cos(b)*w,-50-i*52+Math.sin(b)*22,18,7,b,0,7);g.stroke();g.fill()}}
 if(z.k=='breath'){const r=Math.min(1,z.t/.35)*1250,a=Math.min(1,(1-u)*5);g.globalAlpha=a;g.translate(z.x,z.y);g.rotate(z.s*Math.atan2(z.y0-70-z.y,1250));g.scale(z.s,1);for(const[k,c]of[[1.12,INK],[1,'#e8441a'],[.72,'#ff9a1e'],[.4,'#fff0a0']]){const w=135*k*a+Math.sin(T*34+k*9)*7,R=r*(k>1?1.01:.7+.3*k);g.fillStyle=c;g.beginPath();g.moveTo(-10,0);g.bezierCurveTo(R*.3,-26*k-10,R*.62,-w*1.05,R*.93,-w*.8);g.quadraticCurveTo(R*1.07,-w*.3,R*.96,0);g.quadraticCurveTo(R*1.09,w*.4,R*.9,w*.85);g.bezierCurveTo(R*.6,w,R*.3,26*k+10,-10,0);g.fill()}}
 g.restore();if(z.k=='winter')WIN=Math.min(1,z.t*5,(1-u)*3)}};
let WIN=0;
const e_drawBanner=drawBanner;drawBanner=function(){if(WIN>0){g.save();const q=g.createRadialGradient(W/2,H/2,330,W/2,H/2,960);q.addColorStop(0,'#bfefff00');q.addColorStop(1,'#d8f8ff');g.globalAlpha=WIN*.75;g.fillStyle=q;g.fillRect(0,0,W,H);g.globalAlpha=WIN;g.fillStyle='#fff';for(let i=0;i<70;i++){const x=(i*233+T*(60+i%5*30))%(W+60)-30,y=(i*137+T*(120+i%7*36))%(H+40)-20;g.beginPath();g.arc(x,y,3+i%4*1.6,0,7);g.fill()}g.restore();WIN=0}
 e_drawBanner()};
const e_drawA=drawA;drawA=function(f){if(f.away>0)return;const h=f.hop;if(!h)return e_drawA(f);const u=h.t/h.max;g.save();g.translate(0,-(pos(f).ty=='t'?50:330)*Math.sin(Math.min(1,u)*3.14));e_drawA(f);g.restore()};
// ---------- 단추: 술과 건배 잔 사이. 같은 동물은 단추 하나로 묶고 준비된 수를 보여 줘요 ----------
const UB=document.createElement('div');UB.id='ults';$('#dock').append(UB);let ubKey='';
const ultKinds=()=>{const o=[];for(const f of S.an)if(ultOf(f)&&!o.includes(f.k))o.push(f.k);return Object.keys(ULT).filter(k=>o.includes(k))};
function ultUI(){const on=started&&S&&!demo&&!over&&N,L=on?ultKinds():[];UB.hidden=!L.length;const key=L.map(k=>k+(jobOn(k)?'j':'')+uname5(k)).join();if(key!=ubKey){ubKey=key;UB.innerHTML=L.map((k,i)=>`<button data-u="${k}" aria-label="${uname5(k)}"><canvas width="200" height="176"></canvas><u></u><em></em><b>${uname5(k)}</b><i></i><kbd>${i<6?i+4:''}</kbd></button>`).join('');for(const b of UB.children){const k=b.dataset.u,t=[0,0,0];t[ULT[k].p]=3;thumb(b.querySelector('canvas'),k,window.FIVE5&&FIVE5(k)?[3,3,3]:t);b.onclick=()=>{b.blur();ultFire(k)}}}
 for(const b of UB.children){const k=b.dataset.u,A=S.an.filter(f=>f.k==k&&ultOf(f)),r=A.filter(f=>(f.u||0)>=1&&!inside(f)&&!f.ko),m=Math.max(...A.map(f=>f.u||0)),out=A.some(f=>!inside(f)),rdy=r.length>0;b.classList.toggle('ready',rdy&&!!inNight());b.classList.toggle('wait',!rdy);b.querySelector('u').style.setProperty('--p',rdy?0:1-Math.min(1,m));set(b.querySelector('em'),rdy?'':!out?'안에 있음':m>=1?'쉬는 중':Math.ceil((1-m)*ULT[k].cd));set(b.querySelector('i'),A.length>1?`${r.length}/${A.length}`:'')}}
const e_ui=ui;ui=function(){e_ui();if(S&&started)ultUI()};
addEventListener('keydown',e=>{const i=+e.key-4;if(i>=0&&started&&S&&!e.repeat&&!paused&&!over&&!demo&&$('#dlg').hidden){const k=ultKinds()[i];if(k)ultFire(k)}});
// ---------- 정보판 ----------
const e_panel=panel;panel=function(){e_panel();if(!sel||!sel.f)return;const f=sel.f,U=ULT[f.k],P=$('#panel'),c=n4();[...P.querySelectorAll('.path')].forEach((e,i)=>{const n=f.t[i],s=e.querySelector('button small');if(s){s.textContent=(n+2)+'단 진화';e.querySelector('button').classList.toggle('k4',upCost(f,i)>999)}if(U&&U.p==i){const d=document.createElement('div');d.className='ul';d.innerHTML=`<b>${n==3?'':'4단 '}필살</b> ${U.name}: ${U.d}`;e.querySelector('.ds').after(d)}if(n==2&&!canUp(f,i)&&c){const d=document.createElement('div');d.className='up4';d.textContent=`4단이 ${c}마리라 ${Math.round(c*step4()*100)}% 비싸요`;e.querySelector('.ds').after(d)}})};
// 떨어지는 샴페인 병
NEWSHOT.magnum=p=>{g.globalAlpha=1;g.rotate(p.t*9);g.strokeStyle=INK;g.lineWidth=5.3;g.lineJoin='round';g.fillStyle='#2f6a3a';g.beginPath();g.moveTo(-46,-20);g.lineTo(8,-20);g.quadraticCurveTo(24,-10,48,-9);g.lineTo(48,9);g.quadraticCurveTo(24,10,8,20);g.lineTo(-46,20);g.closePath();g.stroke();g.fill();g.fillStyle='#fff3cf';g.fillRect(-34,-15,28,30);g.fillStyle='#e8b43c';g.fillRect(38,-11,22,22)};
// 첫 화면에서 4단 일곱을 바로 써 보기
function ultTry(){const s=fresh();Object.assign(s,{team:[...CORE],roster:[...CORE,...PETS],night:2,hour:3,rich:true,coins:6000,coach:9,sec:true,built:3,rooms:{'0,1':'lounge','1,1':'bar','2,1':'gym','1,-1':'brew','1,2':'onsen'},stock:{wine:5,beer:5,whiskey:5},ing:{grape:30,barley:30,wood:30,olive:3,pop:0}});begin(s,{rich:1});S.an=[];for(const[k,sl]of[['capy','s:1:0'],['cat','s:1:1'],['axo','s:1:2'],['ele','s:-1:0'],['fla','s:-1:1'],['duck','s:-1:2'],['bab','u:2:1']]){const f=mkA(k,sl);f.t[ULT[k].p]=3;f.u=1;f.tank=[];f.face=sl.includes('-1')?-1:1;S.an.push(f)}for(const sl of['r:1,1:0','r:0,1:0'])S.an.push(mkA('capy',sl));layout();for(const f of S.an)f.hp=st(f).hp;jobs();S.wall=wallMax();Object.assign(cam,{x:CX+260,tx:CX+260,y:1130,ty:1130,z:.55,tz:.55});ui()}
$('#title .sm').insertAdjacentHTML('afterbegin','<button id="tU" class="red">필살 공격 해 보기</button>');$('#tU').onclick=()=>{Snd.init();ultTry()};
