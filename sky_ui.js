// 하늘 동네 그리기와 단추: 밤하늘, 풍선 배, 기울기, 빛, 악당의 밧줄과 낙하산, 키(기우뚱) 단추, 첫 화면 단추.
// ---------- 기울기: 배와 그 위의 모든 것을 함께 돌려 그려요. 누르는 자리도 같이 돌아요 ----------
const tiltA=()=>SK()&&sky&&S&&S.an?(sky.th*.55+sky.roll*.72)*Math.PI/180:0,PVX=()=>CX,PVY=()=>G-260;
function tiltG(){const a=tiltA();if(!a)return;const x=PVX(),y=PVY();g.translate(x,y);g.rotate(a);g.translate(-x,-y)}
const u_toW=toW,u_toS=toS;const rotP=(p,a)=>{const x=p.x-PVX(),y=p.y-PVY(),c=Math.cos(a),s=Math.sin(a);return{x:PVX()+x*c-y*s,y:PVY()+x*s+y*c}};
toW=(x,y)=>{const p=u_toW(x,y),a=tiltA();return a?rotP(p,-a):p};toS=(x,y)=>{const a=tiltA();if(!a)return u_toS(x,y);const p=rotP({x,y},a);return u_toS(p.x,p.y)};
const u_zoom=zoom;zoom=function(m,x=W/2,y=H/2){const a=toW,b=toS;toW=u_toW;toS=u_toS;try{u_zoom(m,x,y)}finally{toW=a;toS=b}};
// ---------- 하늘 ----------
function tile(n,y,s,sc,a=1){const m=ART[n],i=IMG[n];if(!i)return;const w=m[2]*s,h=m[3]*s,o=((sc%(2*w))+2*w)%(2*w);g.save();g.globalAlpha=a;for(let k=0,x=-o;x<W;k++,x+=w-1){if(x+w<0)continue;if(k%2){g.save();g.translate(x+w,0);g.scale(-1,1);g.drawImage(i,0,y,w,h);g.restore()}else g.drawImage(i,x,y,w,h)}g.restore()}
const CLD=[...Array(9)].map((_,i)=>[(i*733)%4200,(i*397)%1000/1000,.35+((i*5)%7)/9,i%3]);
const u_sky=drawSky;drawSky=function(){if(!SK())return u_sky();const im0=IMG.ssky,z=cam.z;g.fillStyle='#141238';g.fillRect(0,0,W,H);
 if(im0){const s=Math.max(W/2600,H/1160)*1.14,x=W/2-(cam.x-CX)*z*.05,y=H/2-(cam.y-1000)*z*.05;g.drawImage(im0,x-1300*s,y-580*s,2600*s,1160*s)}
 const drift=REDUCE?0:T*(9+(sky&&sky.gust&&sky.gust.t>1.6?60*sky.gust.s:0)),cs=Math.max(.62,W/2600);tile('ssea1',H*.8-(cam.y-1000)*z*.28,cs,cam.x*z*.12+drift*.5,.95);
 for(const[bx,by,d,k]of CLD){const s=(.35+d*.75)*Math.max(.5,z*1.5),w=1200*s,span=W+w*2,x=((bx-cam.x*z*d*.5-T*(12+d*26))%span+span)%span-w,m='scl'+k,y=H*(.02+by*.86)-(cam.y-1000)*z*d*.45;if(IMG[m]){g.globalAlpha=.32+d*.3;g.drawImage(IMG[m],x,y,ART[m][2]*s,ART[m][3]*s)}}g.globalAlpha=1;
 tile('ssea2',H/2+(G+760-cam.y)*z*.9,cs*1.25,cam.x*z*.55+drift*1.6)};
// ---------- 풍선 배 ----------
const line2=(P,w,c)=>{g.lineCap='round';g.lineJoin='round';for(const[k,q]of[[w+7,INK],[w,c]]){g.lineWidth=k;g.strokeStyle=q;g.beginPath();P.forEach((p,i)=>i?p.length>2?g.quadraticCurveTo(...p):g.lineTo(...p):g.moveTo(...p));g.stroke()}};
function wing(s){const i=IMG.s_wing,m=ART.s_wing;if(!i)return;g.save();g.translate(s>0?RX():LX,G+30);g.scale(s,1);const k=SKY.WL/(m[0]+m[2]-24);g.drawImage(i,m[0]*k,m[1]*1.12,m[2]*k,m[3]*1.12);g.restore()}
function skyShip(){const my=mastY(),dy=deckY(),sw=Math.sin(T*.8)*3;
 // 풍선과 배를 잇는 밧줄 (낮은 칸은 더 길게)
 for(let c=0;c<NC;c++){const t=colTop(c),y=t?topY(t)-40:G+30;for(const dx of[40,RW-40]){const x=colX(c)+dx;line2([[x,y+6],[CX+(x-CX)*.98,my-90]],7,'#d8b878')}}
 for(const s of[-1,1])line2([[CX+s*600,my-170],[CX+s*(NC*RW/2+430),my+260,tipX(s)-s*90,G+24]],7,'#d8b878');
 im('s_blimp',CX,my+sw*.4,BZ);im('s_top',CX,dy,BZ);if(IMG.s_helm)im('s_helm',CX,dy-74,.27,{rot:sky?sky.wheel:0});
 for(const s of SL)if(s.ty=='t'&&vis(s.x))im('s_bask',s.x,s.y,1,{rot:Math.sin(T*1.2+s.x)*.02});for(const s of[-1,1])wing(s);im('s_keel',CX,G+316,1.72);
 for(const s of[-1,1])for(const x of[250,760])im('s_lan',(s>0?RX():LX)+s*x,G+4,.8,{flip:s<0});
 if(wreck){const w=wreck,q=1-Math.min(1,w.t/3.4);im('g_body',w.x-w.s*w.t*40,w.y+w.t*w.t*130,ENEMY.g_body.s,{flip:w.s<0,rot:-w.s*w.t*.16,alpha:Math.min(1,q*3)});if(Math.random()<.8)parts.push({x:w.x+rnd(-200,200),y:w.y+w.t*w.t*130-rnd(100,400),vx:rnd(-60,60),vy:-160,g:-60,life:0,max:.8,r:rnd(14,30),c:pick(['#6a6474','#4a4454','#ff8a1e']),k:'foam'})}}
const u_ground=harborGround;harborGround=function(E){SK()?skyShip():u_ground(E)};
const u_build=drawBuilding;drawBuilding=function(){if(SK())tiltG();u_build()};
const u_frame=drawFrame;drawFrame=function(){if(!SK())return u_frame();const c=COLS;COLS=[];try{u_frame()}finally{COLS=c}const x=LX-SKY.WL*.5;drawSign(x-90,G-190)};
// 앞쪽 난간과 바구니 앞면: 친구들 위에 덮어 그려요 (빛을 곱하기 바로 전)
function skyFront(){g.save();g.translate(W/2,H/2);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);tiltG();for(const s of SL)if(s.ty=='t'&&vis(s.x))im('s_baskF',s.x,s.y,1,{rot:Math.sin(T*1.2+s.x)*.02});im('s_topF',CX,deckY()+16,BZ);
 for(const e of en)if(!e.dead&&e.k=='g_claw')0;g.restore()}
// ---------- 빛 ----------
const u_light=light;light=function(){if(!SK())return u_light();skyFront();lg.globalCompositeOperation='source-over';lg.globalAlpha=1;const st0=sky&&sky.bolt||N&&(NIGHTS[S.night].rules||[]).includes('storm');dim=lerp(dim,duo&&duo.t<duo.end-.6?1:0,.08);lg.fillStyle=dim>.02?`rgb(${lerp(170,62,dim)|0},${lerp(162,48,dim)|0},${lerp(218,98,dim)|0})`:st0?'#9a98c8':'#b4acdf';lg.fillRect(0,0,lm.width,lm.height);
 for(const k in S.rooms){const[c,f]=k.split(',').map(Number),x=colX(c),y=topY(f);lg.fillStyle=dim>.02?'#5a4c50':f<0?'#75656a':'#84746f';lg.beginPath();[[x,y],[x+RW,y],[x+RW,y+FH],[x,y+FH]].forEach((p,i)=>{const a=toS(...p);i?lg.lineTo(a.x/4,a.y/4):lg.moveTo(a.x/4,a.y/4)});lg.fill()}lg.globalCompositeOperation='lighter';
 for(const k in S.rooms){const[c,f]=k.split(',').map(Number),L=ROOMS[S.rooms[k]].light,x=colX(c),y=topY(f),fl=S.rooms[k]=='lounge'?1+.08*Math.sin(T*11):1;lamp(x+190,y+130,300*fl,L[0],L[1]*.9);lamp(x+430,y+130,240,L[0],L[1]*.6)}
 for(const s of[-1,1])for(const x of[250,760])lamp((s>0?RX():LX)+s*(x+105),G-140,330,'#ffc878',.8);for(const s of[-1,1])lamp((s>0?RX():LX)+s*300,G+220,330,'#ffb060',.45);lamp(CX,mastY()-200,480,'#ffd8a0',.42);
 for(const f of S.an)if(!inside(f)){const p=pos(f);lamp(p.x,p.y-70,175,'#ffe0b0',.55)}for(const l of lights)lamp(l.x,l.y,l.r,l.c,1-l.t/l.max);for(const m of mounts())if(S.guns[m.id])lamp(m.x,m.y,130,'#ffd0a0',.4);
 lg.globalAlpha=1;g.save();g.globalCompositeOperation='multiply';g.imageSmoothingEnabled=true;g.drawImage(lm,0,0,lm.width,lm.height,0,0,W,H);g.globalCompositeOperation='lighter';g.globalAlpha=.1;g.drawImage(lm,0,0,lm.width,lm.height,0,0,W,H);g.restore()};
const u_glow=glow;glow=function(){if(SK()){tiltG();if(sky&&sky.gust)drawGust()}u_glow();if(!SK())return;for(const s of[-1,1])for(const x of[250,760]){const X=(s>0?RX():LX)+s*(x+103);g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(X,G-150,0,X,G-150,120);q.addColorStop(0,'#ffb860');q.addColorStop(1,'#ffb86000');g.globalAlpha=.32;g.fillStyle=q;g.fillRect(X-120,G-270,240,240);g.restore()}
 if(sky&&sky.even&&started&&!demo&&N&&!N.clear){const a=.16+.05*Math.sin(T*3)+(sky.ring||0)*.4;g.save();g.globalAlpha=a;g.strokeStyle='#9ff0c8';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(tipX(-1),G+34);g.lineTo(tipX(1),G+34);g.stroke();g.restore()}};
function drawGust(){const w=sky.gust,go=w.t>1.6,a=go?Math.min(1,(4.2-w.t)*1.2):.35+.3*Math.sin(w.t*12);g.save();g.lineCap='round';g.strokeStyle='#eef8ff';for(let i=0;i<26;i++){const v=.6+((i*7)%10)/12,L=go?260*v:90,x=CX+((((i*617+w.s*T*(go?1500:260)*v)%5200)+5200)%5200)-2600,y=G-60-((i*283)%1150);if(!vis(x))continue;g.globalAlpha=a*(.25+.4*v);g.lineWidth=3+v*5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w.s*L*.5,y-12,x+w.s*L,y+(i%3-1)*10);g.stroke()}g.restore()}
// ---------- 악당의 밧줄, 낙하산, 날개 ----------
function leaf(x,y,s,ph,sd){g.save();g.translate(x,y);g.rotate(Math.sin(ph)*.12);g.scale(s,s);g.lineCap='round';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(const d of[-78,-30,34,80]){g.moveTo(0,150);g.lineTo(d,18-Math.abs(d)*.05)}g.stroke();const q=g.createLinearGradient(0,-60,0,34);q.addColorStop(0,'#a4c456');q.addColorStop(1,'#4f7a2c');g.fillStyle=q;g.lineWidth=9;g.beginPath();g.moveTo(-124,26);g.quadraticCurveTo(-96,-66,4,-70);g.quadraticCurveTo(98,-64,126,30);g.quadraticCurveTo(84,6,44,26);g.quadraticCurveTo(4,2,-40,26);g.quadraticCurveTo(-82,6,-124,26);g.closePath();g.stroke();g.fill();g.strokeStyle='#dcec9a';g.lineWidth=4.5;g.globalAlpha=.75;g.beginPath();g.moveTo(-112,18);g.quadraticCurveTo(-84,-50,4,-60);g.stroke();g.globalAlpha=1;g.strokeStyle='#355a20';g.lineWidth=5;g.beginPath();g.moveTo(4,-66);g.lineTo(2,12);for(const d of[-1,1]){g.moveTo(3,-46);g.quadraticCurveTo(d*46,-34,d*62,12);g.moveTo(3,-58);g.quadraticCurveTo(d*78,-44,d*100,16)}g.stroke();g.strokeStyle=INK;g.lineWidth=5.3;g.beginPath();g.moveTo(4,-68);g.quadraticCurveTo(10,-86,24,-90);g.stroke();g.restore()}
const u_drawE=drawE;drawE=function(e){if(!SK())return u_drawE(e);const k=e.k,x=e.x,y=e.y,s=e.side;if(e.out)return;if(!vis(x,600))return;
 if(GP[k]||k=='g_claw')return drawShipPart(e);
 if((e.air||e.drp)&&!e.nochute){const z=clamp(e.h/118,.75,2);if(k!='dan')leaf(x,y-e.h-120*z,z,e.ph,s)}
 if(e.chute&&T-e.chute<1.1&&k!='dan'){const u=(T-e.chute)/1.1;g.save();g.globalAlpha=1-u;leaf(x+s*u*170,y-e.h-120+u*90,1-u*.3,e.ph+u*3,s);g.restore()}
 if(k=='bur0'&&e.mate&&!e.mate.dead)line2([[x,y-60],[(x+e.mate.x)/2,y-20+Math.abs(x-e.mate.x)*.12,e.mate.x,e.mate.y-60]],7,'#d8b878');
 let yy=0;if((k=='bur0'||k=='bur1')){yy=-Math.abs(Math.sin(e.ph*1.1))*46;if(!pastTip(e))line2([[x,y+yy-e.h*.9],[x-s*16,G+58]],6,'#c8a060')}
 if(k=='gin')line2([[x-s*4,y-e.h+16],[tipX(s)-s*30,G+30]],9,'#d8b878');
 const fl0=e.fly;if(e.air||yy)e.fly=1;const Y0=e.y;e.y+=yy;let rot=0;if(k=='rice'&&e.fly){g.save();g.translate(x,y);g.rotate(Math.sin(e.ph)*.07+(e.act?-s*.5:0));g.translate(-x,-y);rot=1}if(k=='dan'){if(e.drp&&!e.nochute){g.save();dan25(e);rot=1}else danOff(e)}if(e.crash||e.nochute&&(e.air||e.drp)){g.save();g.translate(x,y-e.h/2);g.rotate(T*(e.crash?7:3)*s);g.translate(-x,-y+e.h/2);rot=1}
 u_drawE(e);if(k=='aga'&&!e.gr){const a=T*(e.crash?6:38);g.save();g.translate(x,e.y-e.h*1.0);g.scale(Math.cos(a)*.9+.1*Math.sign(Math.cos(a)),1);im('aga_r',0,0,e.s*1.25,{c:1});g.restore()}
 if(rot)g.restore();e.y=Y0;e.fly=fl0};
// 벼락이 떨어질 자리
const mark=(f,u)=>{if(!f||!S.an.includes(f))return;const p=pos(f),y=p.y-hOf(f)-20;g.save();g.globalAlpha=.55+.4*Math.sin(T*22);g.strokeStyle='#ffe25a';g.lineWidth=7;g.setLineDash([20,14]);g.beginPath();g.ellipse(p.x,p.y+2,40+70*(1-u),12+18*(1-u),0,0,7);g.stroke();g.setLineDash([]);g.fillStyle='#ffe25a';g.strokeStyle=INK;g.lineWidth=4.6;g.lineJoin='round';g.translate(p.x,y-34);g.beginPath();g.moveTo(8,-40);g.lineTo(-20,4);g.lineTo(-2,4);g.lineTo(-10,36);g.lineTo(22,-10);g.lineTo(4,-10);g.closePath();g.stroke();g.fill();g.restore()};
function drawShipPart(e){const s=e.side,x=e.x,y=e.y,S0=ENEMY[e.k].s,hit=e.hurt>0?1:0,o={flip:s<0};if(e.k=='g_prop'){const P=im;g.save();g.translate(x,y-20);g.rotate(T*(N&&N.gs&&N.gs.bare?2:15));im('g_prop',0,0,S0,{c:1});g.restore()}
 else if(e.k=='g_claw'){let X=x,Y=y;if(e.jp){const u=clamp(e.jp.t,0,1);X=lerp(e.jp.x,x,u);Y=lerp(e.jp.y,y,u)-Math.sin(u*3.14)*90}const H0=en.find(q=>q.k=='g_hook'&&!q.dead),hx=H0?H0.x+s*8:x+s*300,hy=H0?H0.y-200:y-60,n=Math.max(3,Math.hypot(hx-X,hy-Y)/34|0);for(let i=1;i<n;i++){const u=i/n,cx=lerp(X+s*60,hx,u),cy=lerp(Y-70,hy,u)+Math.sin(u*3.14)*34;g.save();g.translate(cx,cy);g.rotate(i%2?.2:1.4);g.lineWidth=7.9;g.strokeStyle=INK;g.beginPath();g.ellipse(0,0,15,9,0,0,7);g.stroke();g.lineWidth=6;g.strokeStyle='#a8b0b8';g.stroke();g.restore()}im('g_claw',X-s*0,Y-66,S0*1.1,{c:1,flip:s<0})}
 else if(e.k=='g_hook'){const q=N&&N.gs&&N.gs.aim>0;im('g_hook',x-s*20+(q?rnd(-4,4):0),y-318,S0,{flip:s<0})}
 else{const b=N&&N.gs&&N.gs.bare;const L=spl('g_body');warp(g,L,x,y,S0,{flip:s<0,rot:(b?.07:0)*s+Math.sin(T*.9)*.02,n:8});if(e.big>0)flashOver(L,x,y,S0,{flip:s<0,rot:0},.4)}
 e.big=(e.big||0)-1/60;if(hit&&e.k!='g_body'){g.save();g.globalAlpha=.35;g.globalCompositeOperation='lighter';g.fillStyle='#fff';g.beginPath();g.arc(x,y-60,70,0,7);g.fill();g.restore()}
 if(e.k=='g_claw'&&!e.jp){rr(x-60,y-150,120,14,7);g.fillStyle=INK;g.fill();rr(x-57,y-147,114*clamp(e.hp/e.max,0,1),8,4);g.fillStyle='#ff7a4a';g.fill();rr(x-60,y-134,120*clamp(e.life/15,0,1),6,3);g.fillStyle='#ffe07a';g.fill()}}
// ---------- 정전기, 벼락, 바람 ----------
const jag=(a,b,n,w)=>{const P=[a];for(let i=1;i<n;i++){const u=i/n;P.push([lerp(a[0],b[0],u)+rnd(-w,w),lerp(a[1],b[1],u)+rnd(-w,w)*.8])}P.push(b);return P};
const poly=(P,L)=>{g.lineJoin='round';g.lineCap='round';for(const[w,c]of L){g.lineWidth=w;g.strokeStyle=c;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}};
const u_zones=drawZones;drawZones=function(){u_zones();for(const z of zones){const u=z.t/z.max;g.save();
 if(z.k=='zap')FX39.F.zap(z,u);
 if(z.k=='bolt'){g.globalAlpha=1-u*u;const P=jag([z.x+90,z.y-1250],[z.x,z.y],10,46);poly(P,[[34,INK],[22,'#ffe25a'],[9,'#fff']]);const q=P[4];poly(jag(q,[q[0]-150,q[1]+230],4,20),[[16,INK],[8,'#ffe25a']]);g.fillStyle='#fffbe0';g.beginPath();g.ellipse(z.x,z.y,90*(1-u),24*(1-u),0,0,7);g.fill()}
 if(z.k=='ferry')for(const e of z.L)if(!e.dead){const y=e.y-46;for(const[r,c]of[[7,INK],[0,'#f6f0ff']]){g.fillStyle=c;g.beginPath();for(const[dx,dy,q]of[[-48,8,24],[-18,-4,30],[20,-2,29],[50,9,22]]){g.moveTo(e.x+dx+q+r,y+dy);g.arc(e.x+dx,y+dy,q+r,0,7)}g.fill()}}
 if(z.k=='gale')FX39.F.gale(z,u);
 if(z.k=='comet'){const e=Math.min(1,u*1.15),x=z.x+z.s*(e*1650-120),L=look(z.f.k,z.f.t),s=FRIENDS.squ.s*1.12*growOf(z.f);for(let i=1;i<12;i++){g.globalAlpha=.5-i*.04;g.fillStyle=i%2?'#ffe25a':'#fff3cf';g.beginPath();g.arc(x-z.s*i*46,z.y-60+Math.sin(i+T*20)*8,62-i*4.6,0,7);g.fill()}g.globalAlpha=1;warp(g,L,x,z.y+40,s,{flip:z.s<0,rot:z.s*.35});for(let i=0;i<2;i++)parts.push({x:x-z.s*60,y:z.y-60+rnd(-50,50),vx:-z.s*rnd(100,300),vy:rnd(-80,80),g:0,life:0,max:.6,r:rnd(10,22),c:pick(STARC),k:'star'})}
 g.restore()}
 if(!SK())return;for(const e of en)if(!e.dead&&e.k=='plu'&&e.act&&e.act.k=='bolt')mark(e.act.f,clamp(e.act.t/1.7,0,1));if(sky.bolt)mark(sky.bolt.f,clamp(sky.bolt.t/1.7,0,1));
 for(const q of sky.star){g.save();for(let i=1;i<10;i++){g.globalAlpha=.5-i*.05;g.fillStyle=i%2?'#ffe25a':'#fff3cf';g.beginPath();g.arc(q.x-q.vx*i*.09,q.y-i*20,24-i*2,0,7);g.fill()}g.globalAlpha=1;im('star',q.x,q.y,.4*(1+.1*Math.sin(T*9)),{c:1,rot:T*3});g.strokeStyle='#fff';g.lineWidth=5;g.globalAlpha=.6+.3*Math.sin(T*8);g.setLineDash([14,12]);g.beginPath();g.arc(q.x,q.y,72,0,7);g.stroke();g.restore()}};
const u_shots=drawShots;drawShots=function(){const L=eshots;eshots=L.filter(p=>p.k!='lime'&&p.k!='seed');u_shots();eshots=L;for(const p of L){if(p.k=='lime'){g.save();g.translate(p.x,p.y);g.rotate(p.t*7);FX39.SHOT.lime();g.restore()}if(p.k=='seed'){g.save();g.translate(p.x,p.y);g.rotate(p.t*13);g.fillStyle='#f4e6c0';g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(-17,0);g.quadraticCurveTo(-4,-15,17,-7);g.lineTo(17,7);g.quadraticCurveTo(-4,15,-17,0);g.stroke();g.fill();g.restore()}}};
// ---------- 풍선 자리, 프로펠러 자리 ----------
const u_back=spotBack;spotBack=function(id,o,gh){const k=spK(id);if(k!='bal'&&k!='prop')return u_back(id,o,gh);const q=gh?geo(id):o.geo,s=q.side,al=gh?{alpha:.72}:{};if(k=='bal'){const b=gh?0:Math.sin(T*1.3+q.ax)*5;line2([[q.ax-44,q.ay+34+b],[q.ax-60,G+16]],5,'#d8b878');line2([[q.ax+44,q.ay+34+b],[q.ax+60,G+16]],5,'#d8b878');im('b_bal',q.ax,q.ay+b,1,al)}else{im('b_prop',q.ax,q.ay+30,1,{...al,flip:s<0});g.save();g.translate(q.ax+s*196,q.ay-22);g.scale(.32*Math.cos(T*(gh?0:24))||.05,1);im('b_propB',0,0,.62,{c:1,...al});g.restore()}};
const u_front=spotFront;spotFront=function(id,o,gh){const k=spK(id);if(k=='bal'){const q=gh?geo(id):o.geo;im('b_balF',q.ax,q.ay+(gh?0:Math.sin(T*1.3+q.ax)*5),1)}u_front(id,o,gh)};
const u_lots=drawLots;drawLots=function(){u_lots();if(!SK()||!started)return};
// ---------- 키: 수평계이자 기우뚱 단추 ----------
$('#hud').insertAdjacentHTML('beforeend','<button id="helm" hidden aria-label="기우뚱"><i class="lv"><u></u></i><img alt=""><em></em></button>');
$('#helm').onclick=e=>{e.currentTarget.blur();helm()};
const u_ui=ui;ui=function(){u_ui();document.body.classList.toggle('sk',!!(S&&started&&SK()));if(SK()){const d=document.querySelector('.sps [data-s="lift"] small');if(d&&d.dataset.s!=1){d.dataset.s=1;d.textContent='갑판과 바구니 가운데 바쁜 곳으로 가요'}}const b=$('#helm'),on=!!(S&&started&&SK()&&!demo&&!over&&sky);if(b.hidden==on)b.hidden=!on;if(!on)return;const i=b.querySelector('img');if(!i.src&&SPR.s_helm)i.src=SPR.s_helm;const rd=!!(N&&!N.clear&&sky.cd<=0);b.classList.toggle('ready',rd);b.classList.toggle('prep',!N);b.classList.toggle('even',sky.even);set(b.querySelector('em'),N&&!N.clear&&sky.cd>0?Math.ceil(sky.cd):'')};
const u_render=render;render=function(){u_render();const b=$('#helm');if(!SK()||b.hidden||!sky)return;b.style.setProperty('--t',clamp(sky.th/SKY.max,-1,1).toFixed(3));b.style.setProperty('--w',sky.wheel.toFixed(3)+'rad')};
// 떨어지는 별은 화면 어디서나 빨리 눌러야 해서 누르는 순간에 받아요
stage.addEventListener('pointerdown',e=>{if(e.target!==cv||!started||!SK()||!sky||!sky.star.length||over||paused)return;P(e);const q=sky.star.find(q=>!q.hit&&Math.hypot(q.x-ptr.wx,q.y-ptr.wy)<Math.max(100,64/cam.z));if(q){grabStar(q);drag=null;e.stopImmediatePropagation()}},true);
// ---------- 저녁 창과 첫 화면 ----------
const u_rumor=rumor;rumor=function(){const t=getTrip(),r=t.run;if(r&&hoodI(r.night)==2&&!(r.log||[])[r.night]){const mine=r.roster.filter(k=>SKYP.includes(k));if(mine.length){r.log=r.log||[];const last=(r.log.filter(Boolean).pop()||{}).team||['capy','cat','bab','duck'];r.log[r.night]={team:[...new Set([...mine,...last])].slice(0,4),req:[]};setTrip(t)}}u_rumor()};
$('#tH').insertAdjacentHTML('afterend','<button id="tK">하늘 동네</button>');$('#tK').onclick=()=>{Snd.init();startTown(2)};
const tk=()=>{$('#tK').hidden=!(window.TRIAL||getTrip().sky||(getTrip().star||{})[5]||getTrip().wins)};tk();{const t0=toTitle;toTitle=function(){t0();tk()}}
// 구경 모드: 하늘을 바로 써 보기 (시험용)
function richSky(night=24,hour=2){const s=fresh();Object.assign(s,{team:['she','squ','capy','ele'],roster:[...CORE,...PETS,...SKYP],night,hour,rich:true,coins:9000,coach:9,sec:true,built:3,rooms:{'0,1':'lounge','1,1':'bar','1,-1':'brew','1,2':'onsen','0,2':'gym'},stock:{wine:5,beer:5,whiskey:5},ing:{grape:99,barley:99,wood:60,olive:0,pop:0}});begin(s,{rich:1});for(const[k,sl,t]of[['capy','s:1:0',[0,2,0]],['squ','s:1:2',[2,0,0]],['she','s:-1:0',[1,0,0]],['cat','s:-1:1',[0,1,0]],['bab','u:0:1',[2,0,0]],['duck','u:1:0',[0,1,0]],['axo','t:1:0',[0,0,0]],['capy','r:1,1:0',[0,0,0]]]){const f=mkA(k,sl);f.t=[...t];f.tank=[];S.an.push(f)}layout();for(const f of S.an)f.hp=st(f).hp;jobs();S.wall=wallMax();homeCam(1);ui()}
// 자리 짓기 배우기는 망루로 가르치니까, 망루가 없는 하늘과 땅속에서는 열지 않아요
{const st0=SpotL.start;SpotL.start=function(...a){if(TOWN>1)return;return st0.apply(SpotL,a)}}
