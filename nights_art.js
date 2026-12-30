// 일곱 밤의 그림: 거리의 물건, 공사 가로막이, 순찰차, 수배 전단, 바람, 밀물, 졸음, 하늘. 그림 파일은 art/props.js가 그려요 (n_로 시작).
const inn=(x,y,k)=>{const u=clamp(x,0,1);return u*u*(3-2*u)};
const streetX=s=>s>0?RX()+110+(NS-1)*145:LX-110-(NS-1)*145; // 거리 자리의 바깥 끝
// ---------- 거리의 물건 ----------
const LIFTY=76,crateOn=f=>PR[f.slot]=='crates'&&!f.mv;
function propBack(id,k){const p=SM[id];if(!p||!vis(p.x,400))return;const x=p.x,s=p.side,y=G+18;
 if(k=='crates'){shadow(x,y+2,112,.35);im('n_crates',x,y)}
 if(k=='hole')im('n_hole',x,G+18);
 if(k=='fire'){const X=x+s*72;shadow(X,y-2,86,.3);im('n_fire',X,y-4);for(let i=0;i<5;i++)flame(X+(i-2)*19,y-20,(58+22*Math.sin(i*2.1+1)+12*Math.sin(T*9+i*1.9))*(1-Math.abs(i-2)*.16));lights.push({x:X,y:y-60,r:430+20*Math.sin(T*8),c:'#ff8a2a',t:0,max:.03});if(!paused&&Math.random()<.06)parts.push({x:X+rnd(-26,26),y:y-90,vx:rnd(-20,20),vy:rnd(-150,-90),g:-20,life:0,max:rnd(.6,1.1),r:rnd(3,6),c:pick(['#ffd23c','#ff8a2a']),k:'flame'})}
 if(k=='hyd'){const X=x-s*74;shadow(X,y,60,.35);g.save();g.translate(X,y);g.scale(s*.92,.92);g.fillStyle='#4a88a8';g.globalAlpha=.75;g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.ellipse(96,6,150,15,0,0,7);g.stroke();g.fill();g.globalAlpha=.8;g.strokeStyle='#d8f6ff';g.lineWidth=3;g.beginPath();g.ellipse(110,5,70+8*Math.sin(T*6),6,0,.4,2.4);g.stroke();g.restore();im('n_hyd',X,y,.92,{flip:s<0})}}
function propFront(id,k){const p=SM[id];if(!p||!vis(p.x,400))return;const x=p.x,s=p.side,y=G+18;
 if(k=='hole')im('n_holeF',x,G+18);
 if(k=='hyd'){const X=x-s*74;g.save();g.translate(X,y);g.scale(s*.92,.92);g.lineCap='round';for(const[w,c]of[[34,INK],[24,'#6cc8e4'],[10,'#eafcff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(48,-61);g.quadraticCurveTo(100+5*Math.sin(T*7),-104-7*Math.sin(T*9),146,-2);g.stroke()}g.fillStyle='#eafcff';g.strokeStyle=INK;g.lineWidth=4;for(let i=0;i<5;i++){const u=(T*1.7+i*.2)%1,a=1.9+i*.55;g.beginPath();g.arc(146+Math.cos(a)*62*u*(i%2?1:-1),-6-70*Math.sin(u*3.14)*(.5+i%3*.2),8*(1-u*.4),0,7);g.stroke();g.fill()}g.restore()}}
const na_slots=drawSlots;drawSlots=function(){if(S&&started&&!demo){for(const id in PR)propBack(id,PR[id]);if(WD||NIGHTS[S.night].rules&&ruleOn('wind'))windSock();if(ruleOn('wanted'))posters()}na_slots();if(S&&started&&!demo)for(const id in PR)if(!at(id))propFront(id,PR[id])};
// 술통 더미에 선 친구는 그만큼 높이 보이고, 술병도 그 높이에서 날아가요
const upY=(f,fn)=>{const p=crateOn(f)&&SM[f.slot];if(!p)return fn();p.y-=LIFTY;try{return fn()}finally{p.y+=LIFTY}};
const na_stepA=stepA;stepA=function(f,dt){upY(f,()=>na_stepA(f,dt))};
const na_hit=hitA;hitA=(x,y)=>{const L=S.an.filter(crateOn).map(f=>SM[f.slot]);for(const p of L)p.y-=LIFTY;try{return na_hit(x,y)}finally{for(const p of L)p.y+=LIFTY}};
const na_drawA=drawA;drawA=function(f){upY(f,()=>{const d=f.lit||drowsy1(f),e=f.at;if(DRYS.includes(f.k)&&wetF(f)&&!f.mv){g.save();g.translate(Math.sin(T*46+f.ph)*3,0);na_drawA(f);g.restore()}else na_drawA(f);if(!f.mv&&!f.fly&&f.ko<=0&&started&&!demo)marks(f)});if(PR[f.slot]&&!f.mv)propFront(f.slot,PR[f.slot])};
// ---------- 머리 위 표시 ----------
const drowsy1=f=>RU.includes('sleepy')&&drowsy(f),wetF=f=>TD>.5&&pos(f).ty=='s'&&pos(f).side>0;
const headY=f=>pos(f).y-hOf(f)*1.02;
function marks(f){const p=pos(f),x=p.x,h=hOf(f);
 // 시치미: 신문으로 얼굴을 가려요
 if(f.lit){f.np=Math.min(1,(f.np||0)+.12);const u=f.np,z=Math.max(.8,Math.min(1.35,h/215));im('n_news',x+(f.face||1)*10,p.y-h*.56+(1-u)*50,z*(.6+.4*u),{rot:.03*Math.sin(T*1.6+f.ph)});if(Math.random()<.012)parts.push({k:'note',x:x+rnd(-30,30),y:p.y-h-10,vx:rnd(-20,20),vy:-50,g:0,life:0,max:1.5,r:14,c:'#fff0b0'})}else f.np=0;
 if(ruleOn('sleepy')&&p.ty!='r'){if(drowsy(f)){for(let i=0;i<3;i++){const u=(T*.4+i/3+f.ph)%1;txt('z',x+34+Math.sin(u*5)*12+u*34,p.y-h-6-u*90,26+u*26,'#c8d8ff',{a:Math.sin(u*3.14)})}}else if((f.aw||0)==RV.sleepy.at-1){const u=(T*.25+f.ph)%1;if(u<.45)bubble(x,p.y-h-34,'하암',26)}else if(f.fr){for(let i=0;i<2;i++){const a=T*1.8+i*3.14;im('star',x+Math.cos(a)*(h*.34+34),p.y-h*.62+Math.sin(a)*16,.075,{c:1,rot:a})}}}
 if(ruleOn('wanted')&&f.k==S.want){const y=(p.ty=='r'?p.y-Math.min(h,215):headY(f))-26+Math.sin(T*4)*4;if(p.ty=='r'){im('n_poster',x-46,p.y-12,.3,{rot:-.12})}else wantPic(x,y,.5,f.k)}
 if(wetF(f)&&SWIMS.includes(f.k)&&Math.random()<.05)parts.push({x:x+rnd(-60,60),y:p.y-rnd(20,60),vx:rnd(-60,60),vy:rnd(-220,-120),g:600,life:0,max:.7,r:rnd(6,10),c:'#a8ecff'})}
// ---------- 수배 전단 ----------
const WP={};function wantPic(x,y,z,k,rot=0){im('n_poster',x,y,z,{rot});if(!k)return;let c=WP[k];if(!c){c=WP[k]=document.createElement('canvas');c.width=c.height=230;thumb(c,k,[0,0,0])}g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(z,z);g.rotate(-.035);g.beginPath();g.rect(-56,-140,112,96);g.clip();g.drawImage(c,-66,-146,132,132);g.restore()}
function posters(){if(!S.want)return;const L=[...LAMPS].sort((a,b)=>Math.abs(a-CX)-Math.abs(b-CX)).slice(0,3);L.forEach((x,i)=>wantPic(x+4,G-96,.62,S.want,(i-1)*.05+.015*Math.sin(T*1.7+i)))}
// ---------- 공사 가로막이 ----------
let BU={1:0,'-1':0};function barricade(s){const on=S.blk==(s>0?'R':'L')&&ruleOn('block');BU[s]=clamp(BU[s]+(on?.03:-.04),0,1);const u=BU[s];if(!u)return;const x=streetX(s)+s*250,q=1-Math.exp(-u*5)*Math.cos(u*9),y=G+14-(1-inn(u))*620;shadow(x,G+16,220,.4*u);g.save();g.translate(x,y);g.scale(1.05,1.05*(u>.7?1-.05*Math.sin((u-.7)*21):1));im('n_bar',0,0);g.restore();if(on)for(const d of[-165,161]){const b=Math.sin(T*5+(d>0?3.14:0))>0;if(b)lights.push({x:x+d,y:G-205,r:260,c:'#ffa040',t:0,max:.03})}}
// ---------- 순찰차 ----------
const carOn=()=>S&&S.pat&&ruleOn('patrol');
const ROADY=()=>G-128; // 순찰차가 다니는 뒷길 높이. 거리에 선 친구들 머리 위로 차가 보여요
function backRoad(){const y=ROADY(),x0=-1800,x1=WW+1800,L=cam.x-W/2/cam.z-120,Q=cam.x+W/2/cam.z+120,a=Math.max(x0,L),b=Math.min(x1,Q);if(b<a)return;const q=g.createLinearGradient(0,y,0,G+10);q.addColorStop(0,'#57507a');q.addColorStop(1,'#3a3458');g.fillStyle=q;g.fillRect(a,y,b-a,G+14-y);g.lineWidth=5;g.strokeStyle=INK;for(let r=0;r<4;r++)for(let i=Math.floor((a-r%2*59)/118);i<=b/118;i++){const x=i*118+r%2*59,h=(((i*7+r*3)%5)+5)%5;rr(x+3,y+20+r*34,112,31,8);g.fillStyle=['#5e5684','#665e8c','#544c78','#5a5280','#625a88'][h];g.globalAlpha=.9;g.fill();g.globalAlpha=.65;g.stroke()}g.globalAlpha=1;rr(a-20,y-4,b-a+40,24,8);g.fillStyle='#8d84b0';g.fill();g.lineWidth=7;g.stroke();g.globalAlpha=.5;g.fillStyle='#fff';g.fillRect(a,y,b-a,4);g.globalAlpha=1}
function car(){const q=S.pat,d=q.to>0?1:-1;q.fx=q.fx==null?d:lerp(q.fx,(q.v||0)>30?d:q.fx>0?1:-1,.2);const mv=(q.v||0)>30?1:0,Y=ROADY(),y=Y+2+(mv?Math.sin(T*26)*1.6:0);shadow(q.x,Y+3,225,.45);g.save();g.translate(q.x,y);g.scale((q.fx>=0?1:-1)*Math.max(.25,Math.abs(q.fx)),1);im('n_car',0,0);
 for(const x of[-140,136]){g.save();g.translate(x,-28);g.rotate((q.x*q.fx)/35);g.strokeStyle=INK;g.lineWidth=3.4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-17,0);g.lineTo(17,0);g.stroke();g.rotate(1.047)}g.restore()}g.restore();
 if(q.off>0){for(let i=0;i<2;i++){const u=(T*.7+i*.5)%1;txt(i?'냠':'냠냠',q.x+70+u*30,Y-220-u*60,34,'#ffe9a8',{a:Math.sin(u*3.14)})}}
 else if(!paused&&N&&!N.clear){const b=Math.floor(T*3.4)%2;lights.push({x:q.x+(b?24:-24),y:Y-190,r:380,c:b?'#ff3a3a':'#4a7aff',t:0,max:.03})}}
function carBeam(){const q=S.pat;if(q.off>0||!N||N.clear)return;const R=RV.patrol.r,y0=ROADY()-176,d=q.fx>=0?1:-1;g.save();g.globalCompositeOperation='lighter';const c=g.createLinearGradient(0,y0,0,G+30);c.addColorStop(0,'#fff0b014');c.addColorStop(1,'#fff0b02c');g.fillStyle=c;g.beginPath();g.moveTo(q.x-14,y0);g.lineTo(q.x-R,G+26);g.lineTo(q.x+R,G+26);g.lineTo(q.x+14,y0);g.fill();g.globalAlpha=.14;g.fillStyle='#fff0b0';g.beginPath();g.ellipse(q.x,G+28,R,34,0,0,7);g.fill();g.restore();g.save();g.setLineDash([26,18]);g.lineDashOffset=-T*30;g.lineWidth=6;g.strokeStyle='#fff0b0cc';g.beginPath();g.ellipse(q.x,G+28,R,34,0,0,7);g.stroke();g.restore();lights.push({x:q.x,y:G-10,r:R*1.05,c:'#a89468',t:0,max:.03})}
const na_build=drawBuilding;drawBuilding=function(){if(started&&!demo){if(carOn()){backRoad();car()}}na_build();if(started&&!demo&&ruleOn('block'))for(const s of[1,-1])barricade(s)};
// ---------- 바람 ----------
let WS=0;function windSock(){WS=lerp(WS,WD||0,.06);const z=.95;for(const s of[-1,1]){const x=streetX(s)+s*150;if(!vis(x,400))continue;im('n_pole',x,G+16,z);const w=Math.abs(WS),dir=WS>=0?1:-1,a=(1-w)*1.25+.05*Math.sin(T*7+s);g.save();g.translate(x+dir*12,G+16-372*z);g.scale(dir*(1+.05*Math.sin(T*9)*w),1);g.rotate(a);im('n_wsock',0,0,z);g.restore()}}
const GU=[...Array(18)].map((_,i)=>({u:Math.random(),y:Math.random(),s:.7+Math.random()*.7,l:120+Math.random()*180}));let gT=0;
function gusts(dt){const w=WS;if(Math.abs(w)<.15)return;g.save();g.lineCap='round';for(const q of GU){q.u+=dt*w*.42*q.s;if(q.u>1.15)q.u-=1.3;if(q.u<-.15)q.u+=1.3;const x=q.u*W,y=(.08+q.y*.62)*H,l=q.l*Math.abs(w)*cam.z*1.3,d=w>0?1:-1,a=.5*Math.min(1,Math.abs(w)*1.2);for(const[lw,c]of[[9,INK],[4,'#e4f4ff']]){g.globalAlpha=lw>5?a*.35:a;g.lineWidth=lw*(.6+cam.z*.6);g.strokeStyle=c;g.beginPath();g.moveTo(x-d*l,y);g.quadraticCurveTo(x-d*l*.4,y-12*q.s,x,y);if(q.s>1)g.arc(x,y+d*0+11,11,-1.57,d>0?2:-5.1,d<0);g.stroke()}}g.restore();
 if(!paused&&Math.random()<Math.abs(w)*.5)parts.push({k:'shell',x:cam.x-(w>0?1:-1)*(W/2/cam.z+60),y:G-rnd(40,620),vx:(w>0?1:-1)*rnd(900,1500),vy:rnd(-90,60),g:120,life:0,max:2,r:rnd(8,13),a:rnd(6),va:rnd(-9,9),c:pick(['#7aa048','#c8a040','#a86a34','#f4e6c0'])})}
const na_rain=drawRain;
// ---------- 밀물 ----------
function flood(){if(TD<.02)return;const x0=RX()+26,x1=WW+1800,y0=G+30-RV.tide.rise*TD,L=22;const top=(o,a,b)=>{g.beginPath();g.moveTo(x0,y0+o);for(let x=x0;x<=x1;x+=L)g.lineTo(x,y0+o+Math.sin(x/62+T*a)*6+Math.sin(x/27-T*b)*2.6)};
 const q=g.createLinearGradient(0,y0,0,G+140);q.addColorStop(0,'#5aa8c8c0');q.addColorStop(.5,'#2f7296b8');q.addColorStop(1,'#1c4a6ad0');top(0,1.7,1.1);g.lineTo(x1,G+520);g.lineTo(x0,G+520);g.closePath();g.fillStyle=q;g.fill();g.lineJoin='round';top(0,1.7,1.1);g.lineWidth=9;g.strokeStyle=INK;g.globalAlpha=.55;g.stroke();top(4,1.7,1.1);g.lineWidth=5;g.strokeStyle='#e4fbff';g.globalAlpha=.9;g.stroke();g.globalAlpha=.45;g.lineWidth=4;for(let i=0;i<14;i++){const x=x0+60+((i*211+T*26)%(x1-x0-200)),y=y0+24+i%3*20;if(!vis(x))continue;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+30,y-8,x+62,y);g.stroke()}g.globalAlpha=1}
// 빛을 곱하기 전에 물을 얹어요
const world=fn=>{g.save();g.translate(W/2,H/2);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);try{fn()}finally{g.restore()}};
const na_light=light;light=function(){if(started&&!demo&&S&&TOWN&&TD>.02)world(flood);na_light()};
const na_glow=glow;glow=function(){na_glow();if(!started||demo||!S)return;if(carOn())carBeam();
 // 다음 시간에 물이 차면 부두에 물 높이 줄이 보여요
 if(ruleOn('tide')&&NH().tide&&TD<.98){const y=G+30-RV.tide.rise,x0=RX()+40;g.save();g.setLineDash([30,20]);g.lineDashOffset=T*30;g.lineWidth=7;g.strokeStyle='#a8ecff';g.globalAlpha=.55+.3*Math.sin(T*4);g.beginPath();g.moveTo(x0,y);g.lineTo(x0+1500,y);g.stroke();g.restore()}};
// ---------- 하늘 습격: 먼 하늘에도 열기구가 가득 ----------
const FAR=[...Array(15)].map((_,i)=>({x:(i*.618)%1,y:.06+(i*.377)%1*.5,s:.05+(i*.27)%1*.07,v:.004+(i*.13)%1*.006}));
const na_sky=drawSky;drawSky=function(){na_sky();if(!started||demo||!S||!ruleOn('sky')||!IMG.balloon)return;const q=tint('balloon'),h=(q.c||{}).height||1,n=6+Math.min(9,S.hour*1.6|0);for(const b of FAR.slice(0,n)){const x=((b.x+T*b.v-(cam.x-CX)*.00005)%1+1)%1*(W+240)-120,y=b.y*H*.8+Math.sin(T*.6+b.x*9)*6-(cam.y-1130)*cam.z*.1;g.save();g.globalAlpha=.75;warp(g,q,x,y+120,b.s*1.15,{rot:.04*Math.sin(T+b.x*7),n:4});g.restore()}};
// 열기구에 탄 적: 바구니에 진짜 탄 친구가 보여요
const na_drawE=drawE;drawE=function(e){na_drawE(e);if(e.k=='balloon'&&e.ride&&!e.dead&&e.y<topY(1)-40&&vis(e.x)&&IMG[e.ride]){const L=spl(e.ride),D=ENEMY[e.ride];if(D)warp(g,L,e.x+4,e.y-10,D.s*.62,{rot:.06*Math.sin(T*5+e.ph),flip:e.side<0,n:4})}};
// ---------- 그릴 때마다 ----------
let aT=0;const na_after=drawTripWorld;const na_banner=drawBanner;drawBanner=function(){const dt=Math.min(.05,Math.max(0,T-aT));aT=T;if(started&&!demo&&S&&!over&&ruleOn('wind'))gusts(paused?0:dt);na_banner()};
// ---------- 끌어다 놓을 때 물건 이름 ----------
const na_render=render;render=function(){const k=hov&&PR[hov.id],o=SPOT.s;if(k)SPOT.s=[PROPS[k].name,PROPS[k].d];try{na_render()}finally{SPOT.s=o}};
