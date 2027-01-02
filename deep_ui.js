// 땅속 동네 그리기와 단추: 바위, 판 굴, 불빛, 어둠 속의 눈, 막힌 굴의 팻말, 악당의 몸짓, 새 동물의 기술, 발파 단추, 첫 화면 단추.
// ---------- 바위와 굴 (굴을 팔 때만 다시 그려 두고 그 그림을 써요) ----------
const RKX=-1700,RKY=-420;
function bakeRock(){const k=PH?.42:.55,w=WW+3400,h=2760,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const x=c.getContext('2d'),R=IMG.dt_rock,B=IMG.dt_back;x.scale(k,k);x.translate(-RKX,-RKY);
 if(R)for(let i=0;i<6;i++)for(let j=0;j<3;j++)x.drawImage(R,RKX+i*1398,RKY+j*998,1400,1000);
 x.globalCompositeOperation='multiply';x.fillStyle='#6f6488';x.fillRect(RKX,RKY,w,h);x.globalCompositeOperation='source-over';
 for(const l of DLV)for(const s of[1,-1]){if(!isOpen(l,s))continue;const a=wallD(s),y0=dcl(l),y1=dfl(l),n=28,L=3584/n,P=()=>{x.beginPath();x.moveTo(a-s*30,y1+34);x.lineTo(a-s*30,y0+6);for(let i=0;i<=n;i++){const X=a+s*i*L,q=Math.sin(i*2.1+l*3+s)*11+Math.sin(i*5.3+s*2)*7;x.quadraticCurveTo(X-s*L*.5,y0+q-14,X,y0+q)}x.lineTo(a+s*3644,y1+40);for(let i=n;i>=0;i--){const X=a+s*i*L;x.quadraticCurveTo(X+s*L*.5,y1+42+Math.sin(i*3.7+l)*4,X,y1+34)}x.closePath()};
  x.save();x.lineJoin='round';P();x.lineWidth=46;x.strokeStyle='#241a2e';x.stroke();P();x.lineWidth=26;x.strokeStyle='#7d6a8c';x.stroke();P();x.lineWidth=15;x.strokeStyle=INK;x.stroke();P();x.clip();
  const H=y1+60-y0+30,q=H/900,W0=1600*q;if(B)for(let i=0;i*W0<3700;i++){x.save();x.translate(a+s*(i*W0),y0-26);if(i%2){x.translate(s*W0,0);x.scale(-1,1)}x.drawImage(B,s>0?0:-W0,0,W0+1,H);x.restore()}
  x.globalCompositeOperation='lighter';x.fillStyle='#1c1420';x.fillRect(RKX,y0-20,w,y1-y0+80);x.globalCompositeOperation='source-over';const g1=x.createLinearGradient(0,y0-10,0,y0+90);g1.addColorStop(0,'#0c0814d0');g1.addColorStop(1,'#0c081400');x.fillStyle=g1;x.fillRect(RKX,y0-20,w,120);
  // 바닥
  const g2=x.createLinearGradient(0,y1+2,0,y1+50);g2.addColorStop(0,'#7a5a4c');g2.addColorStop(1,'#3a2830');x.fillStyle=g2;x.beginPath();x.moveTo(a-s*40,y1+70);x.lineTo(a-s*40,y1+4);for(let i=0;i<=n*2;i++)x.lineTo(a+s*i*L/2,y1+4+Math.sin(i*1.9+l)*3);x.lineTo(a+s*3644,y1+70);x.closePath();x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke();x.restore()}
 // 술집이 매달린 수직굴
 const t=TOPY-560,b=G+392;x.fillStyle='#17101f';x.fillRect(LX-34,t,RX()-LX+68,b-t);x.fillStyle='#2c2036';for(let y=t;y<b;y+=74){x.fillRect(LX-20,y+4,RX()-LX+40,64)}x.strokeStyle='#1c1426';x.lineWidth=5;for(let y=t,i=0;y<b;y+=74,i++)for(let X=LX+60+(i%2)*170;X<RX();X+=340){x.beginPath();x.moveTo(X,y+6);x.lineTo(X,y+66);x.stroke()}
 const g3=x.createLinearGradient(LX,0,RX(),0);g3.addColorStop(0,'#0c0814b0');g3.addColorStop(.2,'#0c081400');g3.addColorStop(.8,'#0c081400');g3.addColorStop(1,'#0c0814b0');x.fillStyle=g3;x.fillRect(LX-34,t,RX()-LX+68,b-t);
 return c}
const dw_sky=drawSky;drawSky=function(){if(!DP())return dw_sky();g.fillStyle='#120c1a';g.fillRect(0,0,W,H)};
const beamX=[430,960,1490,2020],sinQ=(a,b)=>Math.sin(T*a+b);
function deepGround(){if(!rockC&&IMG.dt_rock)rockC=bakeRock();if(rockC)g.drawImage(rockC,RKX,RKY,WW+3400,2760);
 const nl=(NIGHTS[S.night].rules||[]).includes('out')&&!S.endless;
 for(const[l,s]of openT()){const a=wallD(s),y=dfl(l),H=y-dcl(l);for(let i=0;i<6;i++){const x=a+s*(i*400+200)-200;if(vis(x+200,500))im('dt_rail',x,y+13,1)}
  for(const d of beamX){const x=a+s*d;if(vis(x)){const k=H/318;g.save();g.translate(x,y+10);g.scale(1.02,k);im('dt_beam',0,0,1);g.restore()}}
  if(!l&&!nl)for(const d of[210,520])im('dt_lan',a+s*d,dcl(0)+214+0*sinQ(1.4,d),.62,{rot:sinQ(1.3,d)*.05});
  const b=l&&buryOf(l,s),x=a+s*FXD;if(b){const f={flip:s<0};if(b=='gem')for(const[d,z]of[[0,1],[-620,.62],[520,.7]])im('dt_gem',x+s*d,y+8,z,f);else im(BURY[b].pic,x,y+(b=='spr'?18:12),b=='spr'?1.15:1.05,f);
   if(!paused&&vis(x)){if(b=='gas'&&Math.random()<.1)parts.push({x:x+rnd(-60,60),y:y-60,vx:rnd(-14,14),vy:-70,g:0,life:0,max:1.8,r:rnd(16,30),c:'#c8f040',k:'steam'});if(b=='shr'&&Math.random()<.06)parts.push({x:x+rnd(-160,160),y:y-rnd(60,200),vx:rnd(-20,20),vy:-24,g:0,life:0,max:2,r:rnd(3,6),c:'#9ff0d8',k:'flame'});if(b=='mag'&&Math.random()<.12)parts.push({x:x+rnd(-110,110),y:y-20,vx:rnd(-40,40),vy:-rnd(120,240),g:260,life:0,max:1.1,r:rnd(5,11),c:pick(FIRE),k:'flame'})}}
  if(l<0&&(NIGHTS[S.night].rules||[]).includes('flood')&&!S.endless){g.save();g.globalAlpha=.62;g.fillStyle='#4a8ad0';const x0=s>0?a:a-2600;g.beginPath();g.moveTo(x0,y+60);for(let i=0;i<=26;i++)g.lineTo(x0+i*100,y-26+Math.sin(T*2+i*.9)*6);g.lineTo(x0+2600,y+60);g.fill();g.strokeStyle='#cfe8ff';g.lineWidth=5;g.beginPath();for(let i=0;i<=26;i++)g[i?'lineTo':'moveTo'](x0+i*100,y-26+Math.sin(T*2+i*.9)*6);g.stroke();g.restore()}}
 // 수직굴의 옆 기둥과 도르래
 for(const s of[1,-1])for(let y=TOPY-300;y<G+340;y+=296)im('dt_side',(s>0?RX():LX)+s*16,y+298,1);
 let mt=1;for(let c=0;c<NC;c++)mt=Math.max(mt,colTop(c));const c=NC-1,rt=topY(colTop(c)||1)-44;for(const x of[-60,60]){g.lineCap='round';for(const[w,q]of[[13,INK],[6,'#a8b0b8']]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(colX(c)+280+x*.28,rt-380);g.lineTo(colX(c)+280+x*.5,TOPY-700);g.stroke()}}
 im('dt_top',colX(c)+280,rt+2,.4)}
const dw_ground=harborGround;harborGround=function(E){DP()?deepGround():dw_ground(E)};
// ---------- 막힌 굴의 팻말 ----------
const dw_lots=drawLots;drawLots=function(){dw_lots();if(!DP()||!started||demo||Lesson.on)return;if(drag&&drag.on||pickM)return;const[c,w]=digCost(),ok=S.coins>=c&&S.ing.wood>=w;for(const[l,s]of closedT()){const p=plugAt(l,s),x=p.x,y=p.y;if(!vis(x))continue;const b=BURY[buryOf(l,s)],h=Math.abs(ptr.wx-x)<190&&ptr.wy<y+30&&ptr.wy>y-300&&!TOUCH;
  im('dt_plug',x,y+22,h?.98:.92);g.save();g.translate(x,y-(l<0?128:150));g.rotate(s*.02);const z=1.34+(ok?.04*Math.sin(T*3+l):0);g.scale(z,z);plk(g,ok?'plank':'plank2',-136,-48,272,94);
  if(b)im(b.pic,-84,30,.3);im('i_coin',2,-18,.2,{c:1});txt(won(c),62,-16,34,S.coins>=c?'#ffe27a':'#ff9a7a');im('i_wood',2,20,.2,{c:1});txt(w,54,22,32,S.ing.wood>=w?'#ffe2b8':'#ff9a7a');g.restore();txt('굴 파기',x,y-(l<0?216:242),50,ok?'#fff6dc':'#c8b8a8')}};
// ---------- 빛 ----------
const dw_light=light;light=function(){if(!DP())return dw_light();deepFront();lg.globalCompositeOperation='source-over';lg.globalAlpha=1;dim=lerp(dim,duo&&duo.t<duo.end-.6?1:0,.08);const all=DG&&DG.all>0?.55:0;lg.fillStyle=`rgb(${lerp(lerp(74,150,all),44,dim)|0},${lerp(lerp(66,142,all),36,dim)|0},${lerp(lerp(112,190,all),72,dim)|0})`;lg.fillRect(0,0,lm.width,lm.height);
 for(const k in S.rooms){const[c,f]=k.split(',').map(Number),a=toS(colX(c),topY(f)),b=toS(colX(c)+RW,topY(f)+FH);lg.fillStyle=dim>.02?'#5a4c50':f<0?'#75656a':'#84746f';lg.fillRect(a.x/4,a.y/4,(b.x-a.x)/4,(b.y-a.y)/4)}lg.globalCompositeOperation='lighter';
 for(const k in S.rooms){const[c,f]=k.split(',').map(Number),L=ROOMS[S.rooms[k]].light,x=colX(c),y=topY(f),fl=S.rooms[k]=='lounge'?1+.08*Math.sin(T*11):1;lamp(x+190,y+130,300*fl,L[0],L[1]*.9);lamp(x+430,y+130,240,L[0],L[1]*.6)}
 const fl=1+.02*Math.sin(T*9)+.015*Math.sin(T*23);for(const q of DG?DG.L:[]){lamp(q.x,q.y,q.r*1.22*fl,q.c,q.a);if(q.r>500)lamp(q.x,q.y,q.r*.8,q.c,q.a*.55)}
 lamp(CX,mastYd()-120,420,'#ffd8a0',.5);for(const l of lights)lamp(l.x,l.y,l.r,l.c,1-l.t/l.max);for(const m of mounts())if(S.guns[m.id])lamp(m.x,m.y,130,'#ffd0a0',.4);
 for(const[l,s]of closedT())lamp(plugAt(l,s).x,plugAt(l,s).y-120,260,'#c8b0a0',.6);
 lg.globalAlpha=1;g.save();g.globalCompositeOperation='multiply';g.imageSmoothingEnabled=true;g.drawImage(lm,0,0,lm.width,lm.height,0,0,W,H);g.globalCompositeOperation='lighter';g.globalAlpha=.1;g.drawImage(lm,0,0,lm.width,lm.height,0,0,W,H);g.restore()};
const mastYd=()=>{let t=1;for(let c=0;c<NC;c++)t=Math.max(t,colTop(c));return topY(t)};
const dw_glow=glow;glow=function(){dw_glow();if(!DP()||!DG)return;const gl=(x,y,r,c,a)=>{if(!vis(x))return;g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()};
 const nl=(NIGHTS[S.night].rules||[]).includes('out')&&!S.endless;if(!nl)for(const s of[1,-1])for(const d of[210,520])gl(wallD(s)+s*d,dcl(0)+130,120,'#ffb860',.32);for(const id in S.spots||{})if(spK(id)=='post'){const q=geo(id);gl(q.ax+q.side*100,q.ay-262,190,'#ffd070',.42)}for(const f of S.an)if(f.k=='bat'&&!inside(f)&&!f.ko&&!f.mv){const p=pos(f);gl(p.x+f.face*30,p.y-hOf(f)*.4,f.t[0]>1?200:130,'#ffd070',.3)}
 for(const[l,s]of openT()){const b=l&&buryOf(l,s);if(b=='gem')gl(wallD(s)+s*FXD,dfl(l)-110,230,'#7ad8f8',.22+.05*Math.sin(T*2));if(b=='mag')gl(wallD(s)+s*FXD,dfl(l)-20,230,'#ff6a20',.3+.06*Math.sin(T*3))}};
// 빛을 곱하기 전에 앞에 덮는 것: 광차의 앞면
function deepFront(){}
// ---------- 어둠 속의 눈 ----------
function eyes(e){const y=e.y-e.h*.62,b=(T*1.1+e.ph)%3.2<.14?.1:1,x=e.x-e.side*e.w*.12,w=clamp(e.w*.24,9,22);g.save();g.globalAlpha=.9;for(const d of[-1,1]){g.fillStyle='#ffe25a';g.beginPath();g.ellipse(x+d*w,y,w*.52,w*.62*b,d*.25,0,7);g.fill();if(b>.5){g.fillStyle=INK;g.beginPath();g.arc(x+d*w-e.side*2,y+1,w*.2,0,7);g.fill()}}g.restore()}
// ---------- 적 ----------
const dw_drawE=drawE;drawE=function(e){if(!DP())return dw_drawE(e);if(e.bore||!vis(e.x,500))return;const k=e.k,x=e.x,y=e.y,s=e.side;if(DPART[k])return drawDrill(e);
 if(k=='kud'&&e.ceil){g.save();{const a=dcl(dlo(e))+8,b=y-e.h*.55,P=[];for(let i=0;i<=10;i++)P.push([x+Math.sin(i*.9+T*2)*4,lerp(a,b,i/10)]);FX39.rope(P,13);FX39.leaf(x+5,lerp(a,b,.35),.4,1.1);FX39.leaf(x-5,lerp(a,b,.65),.36,-1.2,1)}g.translate(x,y-e.h*.5);const w=Math.sin(e.ph*3)*.05;g.rotate(w);g.scale(1,e.act?1:-1);g.translate(-x,-(y-e.h*.5));const f0=e.fly;e.fly=1;dw_drawE(e);e.fly=f0;g.restore();return}
 if(k=='tur'&&(e.roll||e.wu>0)){const r=e.roll,j=e.wu>0?Math.sin(T*50)*4:0;shadow(x,y+3,e.w*1.3);im('tur_r',x+j,y-58,e.s*1.05,{c:1,rot:(e.spin||0)+(e.wu>0?-s*e.wu*9:0)});if(r&&r.d>0)for(let i=0;i<3;i++)im('star',x-s*(40+i*34),y-60+Math.sin(T*20+i)*14,.09,{c:1,rot:T*6});if(e.hp<e.max){rr(x-44,y-e.h-16,88,10,5);g.fillStyle=INK;g.fill();rr(x-42,y-e.h-14,84*clamp(e.hp/e.max,0,1),6,3);g.fillStyle='#ff7a4a';g.fill()}return}
 dw_drawE(e);
 if(k=='nut'&&e.sh<3&&e.sh>=0){g.save();g.translate(x,y-e.h*.52);g.strokeStyle=INK;g.lineWidth=e.sh?6:9;g.lineJoin=g.lineCap='round';for(let i=0;i<3-e.sh;i++){g.beginPath();const a=[-50,24,-8][i],b=[-30,-12,34][i];g.moveTo(a,b-34);g.lineTo(a+16,b-10);g.lineTo(a-6,b+8);g.lineTo(a+12,b+36);g.stroke()}if(!e.sh){g.strokeStyle='#ffe2a0';g.lineWidth=4;g.beginPath();g.moveTo(-30,-50);g.lineTo(-14,-10);g.lineTo(-32,20);g.stroke()}g.restore()}
 if(k=='chi'){const q=.6+.4*Math.sin(T*30);g.save();g.globalCompositeOperation='lighter';g.fillStyle='#ffb42c';g.globalAlpha=.5*q;g.beginPath();g.arc(x+s*6,y-e.h*1.0,18+8*q,0,7);g.fill();g.restore();if(!paused&&Math.random()<.4)parts.push({x:x+s*6,y:y-e.h,vx:rnd(-60,60)+s*60,vy:-rnd(20,120),g:300,life:0,max:.4,r:rnd(4,8),c:pick(FIRE),k:'flame'})}
 if(e.mk>T){g.save();g.globalAlpha=.7;g.strokeStyle='#ffe25a';g.lineWidth=5;g.beginPath();g.arc(x,y-e.h-34,11,0,7);g.moveTo(x,y-e.h-52);g.lineTo(x,y-e.h-16);g.moveTo(x-18,y-e.h-34);g.lineTo(x+18,y-e.h-34);g.stroke();g.restore()}};
const line3=(P,w,c)=>{g.lineCap='round';g.lineJoin='round';for(const[k,q]of[[w+7,INK],[w,c]]){g.lineWidth=k;g.strokeStyle=q;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}};
function drawDrill(e){const q=N&&N.db;if(!q||q.dig>1.1)return;const s=e.side,up=q.dig>0?q.dig/1.1:0,x=e.x+(q.dig>0?rnd(-6,6):0)+s*up*260,y=e.y,S0=ENEMY[e.k].s,f={flip:s<0},hit=e.hurt>0;if(up>.95)return;
 if(e.k=='d_drill'){const j=Math.sin(T*46)*5;im('d_drill',x,y-150,S0,{c:1,flip:s<0,rot:Math.sin(T*30)*.012});g.save();g.translate(x+j,y);g.restore();if(e.at>0)for(let i=0;i<2;i++)im('star',x-s*rnd(110,150),y-rnd(90,200),.12,{c:1,rot:rnd(6)})}
 else if(e.k=='d_tank')im('d_tank',x,y-ART.d_tank[3]*S0/2,S0,{c:1,flip:s<0,rot:Math.sin(T*18)*.012});
 else{const L=spl('d_body');warp(g,L,x,y,S0,{flip:s<0,bend:.006,ph:T*3,sy:1+.012*Math.sin(T*22),rot:q.bare?Math.sin(T*9)*.03:0,n:8});if(e.big>0)flashOver(L,x,y,S0,{flip:s<0,rot:0},.4)}e.big=(e.big||0)-1/60;
 if(hit&&e.k!='d_body'){g.save();g.globalAlpha=.28;g.globalCompositeOperation='lighter';g.fillStyle='#fff';g.beginPath();g.arc(x,y-130,90,0,7);g.fill();g.restore()}}
// 덩굴에 묶인 친구
const dw_drawA=drawA;drawA=function(f){dw_drawA(f);if(!(f.vine>0)||f.ko)return;g.save();FX39.F.bound(f);g.restore()};
// ---------- 새 동물의 기술과 굴의 일들 ----------
const dw_zones=drawZones;drawZones=function(){dw_zones();for(const z of zones){const u=z.t/z.max;g.save();
 if(z.k=='sonar')FX39.F.sonar(z,u);
 if(z.k=='plow')FX39.F.plow(z,u);
 if(z.k=='train')drawTrain(z,u);
 if(z.k=='moon'){g.globalAlpha=(1-u)*.85;g.globalCompositeOperation='lighter';const q=g.createLinearGradient(z.x,z.y-320,z.x,z.y);q.addColorStop(0,'#fff3a000');q.addColorStop(1,'#fff3a0');g.fillStyle=q;const w=70*(1-u*.6);g.beginPath();g.moveTo(z.x-w*.4,z.y-320);g.lineTo(z.x+w*.4,z.y-320);g.lineTo(z.x+w,z.y);g.lineTo(z.x-w,z.y);g.fill()}
 if(z.k=='drain'&&(z.L=z.L.filter(e=>!e.dead||u<=.6)).length)FX39.F.drain(z,u);
 g.restore()}
 if(!DP()||!DG)return;
 for(const q of DG.lan){g.save();g.globalAlpha=Math.min(1,q.t);im('dt_lan',q.x,q.y-34,.42,{rot:.3});g.restore()}
 for(const r of DG.rub){const x=wallD(r.s)+r.s*r.d,y=dfl(r.l),u=r.m-r.t,z=u<.25?u/.25:1,a=Math.min(1,r.t*2);g.save();g.globalAlpha=a;const H=(1-z)*-300;im('dt_rub',x+r.s*150,y+24+H*1.3,.62,{flip:1});im('dt_rub',x,y+20+H,1.22);im('dt_rub',x-r.s*150,y+26+H*.8,.55);g.restore()}
 for(const q of DG.gas){const a=Math.min(1,q.t*2,(22-q.t)),y=dfl(q.l)-100+Math.sin(q.t*1.3+q.ph)*14;g.save();for(const[o,c,m]of[[9,INK,.75],[0,'#b8e040',.8],[-14,'#e4f88a',.6]]){g.globalAlpha=a*m*.8;g.fillStyle=c;g.beginPath();for(const[dx,dy,r]of[[-54,10,34],[-16,-16,44],[34,-8,40],[66,14,26],[6,20,40]]){const R=Math.max(4,r+o+Math.sin(T*2+dx)*3);g.moveTo(q.x+dx+R,y+dy);g.arc(q.x+dx,y+dy,R,0,7)}g.fill()}g.restore()}
 if(DG.bl){const b=DG.bl,u=b.t/DEEP.blast.fuse;for(let i=0;i<4;i++){const x=wallD(b.s)+b.s*(260+i*380),y=dcl(b.l)+76;g.save();g.translate(x,y);g.rotate(Math.sin(T*40+i)*.05*u);for(const d of[-22,0,22]){rr(d-10,-36,20,70,5);g.fillStyle='#d2402f';g.strokeStyle=INK;g.lineWidth=4;g.stroke();g.fill()}rr(-36,-12,72,14,4);g.fillStyle='#e8c878';g.stroke();g.fill();g.restore();im('star',x,y-52,.16*(.7+.5*Math.random()),{c:1,rot:rnd(6)})}g.save();g.globalAlpha=.25+.25*Math.sin(b.t*30);g.fillStyle='#ff5a30';const a=wallD(b.s);g.fillRect(b.s>0?a:a-1640,dcl(b.l)+20,1640,dfl(b.l)-dcl(b.l));g.restore()}
 if(DG.qk){const k=DG.qk;for(let i=0;i<3;i++)if(!paused&&Math.random()<.5)parts.push({x:wallD(k.s)+k.s*rnd(60,1500),y:dcl(k.l)+30,vx:rnd(-20,20),vy:rnd(60,160),g:900,life:0,max:.7,r:rnd(7,16),c:pick(['#8a7a90','#6b5a72']),k:'shard',a:0,va:6})}
 if(!demo)for(const e of en){if(e.dead||!vis(e.x))continue;if(e.bore){const l=dlo(e);for(let i=0;i<2;i++){g.save();g.globalAlpha=.55+.4*Math.sin(T*14+i);g.strokeStyle='#ffb060';g.lineWidth=6;g.lineCap='round';g.beginPath();const x=e.x-e.side*70,y=dfl(l)-110+i*30;g.moveTo(x,y);g.lineTo(x-e.side*40,y-24+i*30);g.lineTo(x-e.side*64,y+(i?26:-6));g.stroke();g.restore()}eyes(e)}else if(e.li===false&&!DPART[e.k])eyes(e)}};
function drawTrain(z,u){const x=z.x+z.s*(u*2050-260),y=z.y,k=z.z;g.save();g.translate(x,y);g.scale(z.s*k*1.05,k*1.05);const bx=(X,Y,w,h,r,c)=>{rr(X,Y,w,h,r);g.fillStyle=c;g.strokeStyle=INK;g.lineWidth=5.9;g.stroke();g.fill()};
 for(const o of[-560,-285,0]){const hd=!o;if(hd){g.beginPath();g.moveTo(o-130,-14);g.lineTo(o-130,-170);g.quadraticCurveTo(o-130,-188,o-110,-188);g.lineTo(o+70,-188);g.quadraticCurveTo(o+136,-176,o+146,-60);g.lineTo(o+146,-14);g.closePath();g.fillStyle='#e8a030';g.strokeStyle=INK;g.lineWidth=6.6;g.stroke();g.fill()}else bx(o-130,-188,262,174,18,'#e8a030');
  g.fillStyle='#8a4a1c';g.fillRect(o-126,-66,hd?266:254,20);for(const d of hd?[-84,-8]:[-84,-8,68]){bx(o+d-30,-158,60,66,10,'#fff0b8');g.fillStyle='#4a3226';g.beginPath();g.arc(o+d,-108,18,3.14,6.28);g.fill();for(const q of[-6,6]){g.fillStyle='#fff';g.beginPath();g.arc(o+d+q,-116,4.5,0,7);g.fill()}}
  for(const d of[-80,80]){g.fillStyle='#6a7078';g.strokeStyle=INK;g.lineWidth=5.3;g.beginPath();g.arc(o+d,-8,24,0,7);g.stroke();g.fill();g.fillStyle='#d8dce0';g.beginPath();g.arc(o+d,-8,8,0,7);g.fill()}}
 bx(94,-60,40,26,12,'#fff6c0');g.globalCompositeOperation='lighter';g.globalAlpha=.5;const q=g.createRadialGradient(130,-46,0,130,-46,420);q.addColorStop(0,'#ffe9a0');q.addColorStop(1,'#ffe9a000');g.fillStyle=q;g.beginPath();g.moveTo(130,-46);g.lineTo(540,-170);g.lineTo(540,40);g.fill();g.restore()}
// ---------- 등불 자리와 광차 자리 ----------
const dw_back=spotBack;spotBack=function(id,o,gh){const k=spK(id);if(k!='post'&&k!='cart')return dw_back(id,o,gh);const q=gh?geo(id):o.geo,s=q.side,al=gh?{alpha:.72}:{};if(k=='post')im('dt_post',q.ax,q.ay+8,1,{...al,flip:s<0});else im('dt_cart',gh?q.ax:o.x,q.ay,1,{...al,flip:s>0})};
const dw_front=spotFront;spotFront=function(id,o,gh){const k=spK(id);if(k=='cart'){const q=gh?geo(id):o.geo;im('dt_cartF',gh?q.ax:o.x,q.ay+(o&&o.run?rnd(-3,3):0),1,{flip:q.side>0})}dw_front(id,o,gh)};
// ---------- 발파 단추 ----------
$('#hud').insertAdjacentHTML('beforeend','<button id="tnt" hidden aria-label="발파"><img alt=""><u></u><em></em></button>');$('#tnt').onclick=e=>{e.currentTarget.blur();blastGo()};
const dw_ui=ui;ui=function(){dw_ui();document.body.classList.toggle('dp',!!(S&&started&&DP()));if(DP()){const d=document.querySelector('.sps [data-s="lift"] small');if(d&&d.dataset.s!=1){d.dataset.s=1;d.textContent='세 층의 굴 가운데 바쁜 곳으로 가요'}}const b=$('#tnt'),on=!!(S&&started&&DP()&&!demo&&!over&&DG);if(b.hidden==on)b.hidden=!on;if(!on)return;const i=b.querySelector('img');if(!i.src&&SPR.dt_tnt)i.src=SPR.dt_tnt;const rd=!!(N&&!N.clear&&DG.cd<=0);b.classList.toggle('ready',rd);b.classList.toggle('push',!!DG.bl);set(b.querySelector('em'),N&&!N.clear&&DG.cd>0?Math.ceil(DG.cd):'')};
// ---------- 첫 화면과 구경 ----------
$('#tK').insertAdjacentHTML('afterend','<button id="tD">땅속 동네</button>');$('#tD').onclick=()=>{Snd.init();startTown(3)};
const tg=()=>{$('#tD').hidden=!(window.TRIAL||getTrip().deep||(getTrip().star||{})[26])};tg();{const t0=toTitle;toTitle=function(){t0();tg()}}
const dw_rumor=rumor;rumor=function(){const t=getTrip(),r=t.run;if(r&&hoodI(r.night)==3&&!(r.log||[])[r.night]){const mine=r.roster.filter(k=>DEEPP.includes(k));if(mine.length){r.log=r.log||[];const last=(r.log.filter(Boolean).pop()||{}).team||['capy','cat','bab','duck'];r.log[r.night]={team:[...new Set([...mine,...last])].slice(0,4),req:[]};setTrip(t)}}dw_rumor()};
function richDeep(night=33,hour=2,dig=1){const s=fresh();Object.assign(s,{team:['mol','bat','capy','ele'],roster:[...CORE,...PETS,...SKYP,...DEEPP],night,hour,rich:true,coins:9000,coach:9,sec:true,built:3,rooms:{'0,1':'lounge','1,1':'bar','1,-1':'brew','1,2':'onsen','0,2':'gym'},stock:{wine:5,beer:5,whiskey:5},ing:{grape:99,barley:99,wood:60,olive:0,pop:0},bury:{'1:1':'gem','1:-1':'shr','-1:1':'mag','-1:-1':'gas'},dug:dig?{'1:1':1,'-1:-1':1}:{}});begin(s,{rich:1});for(const[k,sl,t]of[['capy','s:1:0',[0,2,0]],['bat','s:1:1',[1,0,0]],['mol','s:1:2',[1,0,0]],['cat','s:-1:1',[0,1,0]],['capy','s:-1:0',[0,1,0]],['bat','h:1:1',[0,2,0]],['bab','h:1:0',[1,0,0]],['axo','t:-1:0',[0,0,0]],['duck','r:1,1:0',[0,0,0]]]){if(!SM[sl])continue;const f=mkA(k,sl);f.t=[...t];f.tank=[];S.an.push(f)}layout();for(const f of S.an)f.hp=st(f).hp;jobs();S.wall=wallMax();homeCam(1);ui()}
