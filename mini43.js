// 술마다 다른 미니게임 여덟 가지 (v43). 맥주는 pour.js의 거품 맞추기 그대로예요.
// 한 번에 10초쯤. 별 셋이면 그 잔을 세 배로 팔고, 그날 밤 던질 같은 술 세 잔이 특급이 돼요. 세기와 시간은 아래 MINI만 고치면 돼요.
const MINI={mult:[1,1.25,2,3],cups:3,pow:1.45,
 wine:{time:13,need:5.6,lo:5.2,hi:8.6,spill:10.4},
 whiskey:{time:13,n:6,spin:1.35,hit:.3},
 bour:{time:11,n:24,burnt:.24,half:98,speed:1500},
 rum:{n:20,iv:[.58,.4],ok:[.1,.19]},
 mak:{time:11,fast:2.5,need:7.5,fizz:.5},
 teq:{turn:8.4,half:46,wob:190},
 ins:{time:15,n:3,half:46,swing:[2.1,2.6,3.1]},
 chk:{n:8,iv:[.5,.34],ok:[.1,.2]}};
const MINI43=(()=>{const K=Pour.kit,{im,txt,puff,ring,sign,star,ink,glass,hint,Au,LIQ,A,CY,YB,INK}=K,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,t)=>a+(b-a)*t,R=(a,b)=>a+Math.random()*(b-a),TAU=6.2832;let g;
// 1300x1400 틀의 그림: (ox,oy)가 (x,y)에 오게
const M=(n,x,y,s,o={})=>im(n,x,y,s,{ox:500,oy:500,...o});
const C3=['#ff9a7a','#fff3cf','#ffd23c'];
const shade=(x,y,rx,ry=12)=>{g.save();g.globalAlpha=.35;g.fillStyle=INK;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.restore()};
const gst=(q,x,d=0)=>{const n='man'+q.guest;im(n,x,CY-350-d,.5,{ox:500,oy:A[n]?A[n][1]:0,rot:Math.sin(K.T*1.6)*.012})};
const prog=(u,c)=>{g.beginPath();g.roundRect(500,CY+118,600,24,12);ink(g,8);g.fillStyle='#3a1a18';g.fill();if(u>.02){g.beginPath();g.roundRect(502,CY+120,596*cl(u),20,10);g.fillStyle=c;g.fill()}};
const time=(s)=>{const x=1508,y=CY+116,u=cl(s);g.beginPath();g.arc(x,y,26,0,7);ink(g,9);g.fillStyle='#f4e6c0';g.fill();g.beginPath();g.moveTo(x,y);g.arc(x,y,21,-1.571,-1.571+TAU*u);g.closePath();g.fillStyle=u>.3?'#7fc060':'#ff5a30';g.fill()};
// 둥근 눈금판
function dial(x,y,r,v,a,b,ok){g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r,0,7);ink(g,15);g.fillStyle='#cf9a35';g.fill();g.beginPath();g.arc(0,0,r*.84,0,7);ink(g,8);g.fillStyle='#fff3cf';g.fill();const an=v=>2.35+cl(v)*4.71;g.lineCap='butt';g.lineWidth=r*.19;for(const[c,p,q]of[['#e0c89a',0,1],['#e8441a',Math.min(1,b+.16),1],[ok?'#7fc060':'#5f9a4a',a,b]]){g.strokeStyle=c;g.beginPath();g.arc(0,0,r*.65,an(p),an(q));g.stroke()}g.rotate(an(v));g.beginPath();g.moveTo(-r*.15,-r*.05);g.lineTo(r*.72,0);g.lineTo(-r*.15,r*.05);g.closePath();ink(g,7);g.fillStyle='#b02c34';g.fill();g.beginPath();g.arc(0,0,r*.1,0,7);ink(g,6);g.fillStyle='#55595a';g.fill();g.restore()}
// 박자 고리: 작아져서 안쪽 고리에 닿을 때 누르기
function beat(x,y,u,r=54){const on=u<.16&&u>-.16;g.save();g.beginPath();g.arc(x,y,r,0,7);ink(g,15);g.strokeStyle=on?'#ffd23c':'#fff3cf';g.lineWidth=8;g.stroke();if(u>0&&u<1){g.globalAlpha=1-u*.55;g.beginPath();g.arc(x,y,r+u*120,0,7);ink(g,13);g.strokeStyle='#ffd23c';g.lineWidth=7;g.stroke()}g.restore()}
const key=(x,y,s,on)=>{g.save();g.translate(x,y+(on?5:0));g.beginPath();g.roundRect(-34,-30,68,60,14);ink(g,10);g.fillStyle=on?'#ffd23c':'#fff3cf';g.fill();g.fillStyle=INK;g.beginPath();const d=s<0?-1:1;g.moveTo(14*d,0);g.lineTo(-10*d,-15);g.lineTo(-10*d,15);g.fill();g.restore()};
const grade=(x,y,s,w,z)=>{sign(w[s],x,y,C3[s],z||(s==2?78:56));Au.play(['meh','good','ding'][s])};
const follow=(q,dt,v)=>{const ax=q.ax||0;if(ax){q.tx=cl((q.tx??q.px)+ax*v*.95*dt,80,1520)}const t=q.tx??q.px,d=t-q.px;q.vx=cl(d*16,-v,v);q.px=cl(q.px+q.vx*dt,80,1520)};
const G={
 // ---------- 와인: 잔 돌리기 ----------
 wine:{help:'잔 둘레를 둥글게 돌려 향을 깨우세요. 너무 빠르면 넘쳐요',
  init(q){Object.assign(q,{w:0,ph:0,ar:0,sp:0,cd:0,an:null,turn:0,liq:.5})},
  move(q,x,y){const a=Math.atan2(y-300,x-800);if(q.an!=null&&Math.hypot(x-800,y-300)>40){let d=a-q.an;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)<1.6)q.turn+=d}q.an=a},
  step(q,dt){const m=MINI.wine,raw=Math.abs(q.turn)/dt;q.turn=0;if(q.hold)q.w+=(7.4-q.w*.35)*dt;else if(raw>.5){q.w+=(Math.min(raw,14)-q.w)*Math.min(1,dt*4)}else q.w=Math.max(0,q.w-dt*(q.w>4?3.2:2.2));
   q.ph+=q.w*dt;q.cd-=dt;const ok=q.w>m.lo&&q.w<m.hi;q.ok=ok;if(ok){const b=Math.floor(q.ar*6);q.ar=Math.min(1,q.ar+dt/m.need);if(Math.floor(q.ar*6)>b)Au.play('good')}
   if(q.w>m.spill&&q.cd<=0){q.cd=.9;q.sp++;q.liq=Math.max(.16,q.liq-.07);K.quake(9);Au.play('over');sign('앗, 넘쳐요!',800,130,C3[0],64);puff(800+Math.cos(q.ph)*90,270,16,LIQ[q.d],{up:1,v:380,r:13,k:'ink'});q.w*=.72}
   Au.set(.35+q.w*.03,q.w>1?Math.min(.3,q.w*.035):0,0,0);return q.ar>=1||q.tt>m.time},
  score:q=>q.ar-q.sp*.13,
  draw(q){const c=LIQ[q.d];gst(q,1270-q.ar*70);im('counter',0,CY);const ox=Math.cos(q.ph)*Math.min(30,q.w*3.6),oy=Math.sin(q.ph)*Math.min(7,q.w),a=Math.min(.42,q.w*.042);shade(800+ox,YB+4,86);
   // 피어오르는 향
   for(let i=0;i<7;i++){const u=(K.T*.22+i/7)%1,on=cl(q.ar*7-i+.6);if(!on)continue;const x=800+(i-3)*34+Math.sin(u*7+i)*46,y=255-u*210;g.save();g.globalAlpha=on*Math.sin(u*3.14)*.9;g.lineCap='round';for(const[w,k]of[[15,INK],[8,['#ff9ab0','#d8a0ff','#ffd27a'][i%3]]]){g.lineWidth=w;g.strokeStyle=k;g.beginPath();g.moveTo(x-20,y+44);g.bezierCurveTo(x+34,y+22,x-34,y-10,x+16,y-34);g.bezierCurveTo(x+34,y-46,x+30,y-66,x+12,y-58);g.stroke()}g.restore()}
   glass(g,'bowl',800+ox,YB+oy,{liq:q.liq+Math.sin(q.ph*2)*.01,top:q.liq,slosh:Math.cos(q.ph+.5)*a,wob:cl(q.w/9),rot:Math.cos(q.ph)*-.025*cl(q.w/6)},1.34);
   dial(330,300,128,q.w/14,MINI.wine.lo/14,MINI.wine.hi/14,q.ok);g.save();g.translate(800,300);g.globalAlpha=q.w<3?.5+.3*Math.sin(K.T*5):.16;g.lineCap='round';for(const[w,k]of[[19,INK],[9,'#ffd23c']]){g.lineWidth=w;g.strokeStyle=k;g.beginPath();g.arc(0,0,222,K.T*3,K.T*3+1.25);g.stroke();g.beginPath();g.arc(0,0,222,K.T*3+3.14,K.T*3+4.39);g.stroke()}g.restore();prog(q.ar,c[0])}},
 // ---------- 위스키: 얼음 깎기 ----------
 whiskey:{help:'튀어나온 곳이 끌 앞에 왔을 때 눌러 깎으세요',
  init(q){const n=MINI.whiskey.n;q.B=Array.from({length:n},(_,i)=>({a:i/n*TAU+R(-.24,.24),h:R(44,60),w:R(.26,.34),n:0}));q.D=[];q.a=0;q.sw=0;q.fly=[]},
  rad(q,t){let r=136;for(const b of q.B){const d=Math.atan2(Math.sin(t-b.a),Math.cos(t-b.a));r+=b.h*Math.exp(-d*d/(b.w*b.w))}for(const b of q.D){const d=Math.atan2(Math.sin(t-b.a),Math.cos(t-b.a));r-=b.h*Math.exp(-d*d/.02)}return r+Math.sin(t*9)*2},
  press(q){if(q.sw>.12)return;q.sw=.26;const t=-q.a,x=800+G.whiskey.rad(q,t),y=300;let m=null,md=9;for(const b of q.B){const d=Math.abs(Math.atan2(Math.sin(t-b.a),Math.cos(t-b.a)));if(b.h>6&&d<md){md=d;m=b}}
   if(m&&md<MINI.whiskey.hit){const two=md<MINI.whiskey.hit*.5;m.h=two?0:m.h*.3;if(!two&&m.h<16)m.h=0;m.ok=m.h?1:2;grade(1010,140,two?2:1,['','깡','까앙!']);Au.play('stop');puff(x,y,two?20:11,['#eefaff','#cfe8f0','#ffffff'],{v:two?520:340,r:15,k:'shard'});K.quake(two?8:4);if(two)K.stop(.05)}
   else{q.D.push({a:t,h:20});grade(1010,140,0,['움푹!','','']);Au.play('crash');puff(x,y,6,['#eefaff','#cfe8f0'],{v:240,r:10,k:'shard'});K.quake(5)}},
  step(q,dt){const m=MINI.whiskey;q.a+=dt*(m.spin+q.tt*.05);q.sw=Math.max(0,q.sw-dt);return q.B.every(b=>b.h<8)||q.tt>m.time},
  score:q=>1-(q.B.reduce((a,b)=>a+(b.h>=8?(b.h>30?1:.45):0),0)+q.D.length*.55)/MINI.whiskey.n,
  draw(q){gst(q,1400);im('counter',0,CY);// 밑에서 기다리는 잔
   glass(g,'rocks',800,YB+18,{liq:.34,top:.34,ice:0},1.05);const P=(k)=>{g.beginPath();for(let i=0;i<90;i++){const t=i/90*TAU,r=G.whiskey.rad(q,t)*k;g[i?'lineTo':'moveTo'](Math.cos(t+q.a)*r,Math.sin(t+q.a)*r)}g.closePath()};
   g.save();g.translate(800,300);P(1);ink(g,17);const f=g.createRadialGradient(-50,-60,10,0,0,190);f.addColorStop(0,'#ffffff');f.addColorStop(.55,'#dff2f6');f.addColorStop(1,'#8fc0d0');g.fillStyle=f;g.fill();g.save();P(1);g.clip();g.strokeStyle='#ffffff';g.lineWidth=7;g.lineCap='round';g.globalAlpha=.8;for(const[a,b,c]of[[.3,60,104],[2.1,40,96],[3.4,66,118],[5,30,88]]){g.beginPath();g.moveTo(Math.cos(a+q.a)*b,Math.sin(a+q.a)*b);g.lineTo(Math.cos(a+q.a+.22)*c,Math.sin(a+q.a+.22)*c);g.stroke()}g.globalAlpha=.22;g.fillStyle='#1c4a60';g.beginPath();g.ellipse(50,70,190,150,.7,0,7);g.rect(-400,-400,800,800);g.fill('evenodd');g.restore();
   g.setLineDash([16,14]);g.beginPath();g.arc(0,0,138,0,7);g.strokeStyle='#3c9fdd';g.globalAlpha=.6;g.lineWidth=5;g.stroke();g.restore();
   g.save();g.beginPath();g.ellipse(-62+800,234,38,20,-.7,0,7);g.fillStyle='#fff';g.fill();g.restore();
   const r=G.whiskey.rad(q,-q.a),hit=q.sw>0?Math.sin(q.sw/.26*3.14)*-16:12,near=q.B.some(b=>b.h>6&&Math.abs(Math.atan2(Math.sin(-q.a-b.a),Math.cos(-q.a-b.a)))<MINI.whiskey.hit);M('x_chis',800+r+6+hit,300,.36,{oy:1010,rot:1.571});M('x_mall',1262+r-136+hit*.4,324,.36,{oy:1060,rot:q.sw>0?lp(-.5,.06,Math.sin(q.sw/.26*3.14)):.34,ox:500});
   if(near){g.save();g.translate(800+r+30,212);star(0,0,24,'#ffd23c',K.T*3);g.restore()}prog(q.B.filter(b=>b.h<8).length/q.B.length,'#a8d8ea')}},
 // ---------- 버번: 튀어 오르는 팝콘 받기 ----------
 bour:{help:'통을 좌우로 움직여 팝콘을 받으세요. 까맣게 탄 것은 피하세요',
  init(q){const m=MINI.bour;q.px=800;q.L=[];q.got=0;q.bad=0;q.all=0;q.heap=[];let t=.7;for(let i=0;i<m.n;i++){const b=i>2&&Math.random()<m.burnt;if(!b)q.all++;q.L.push({t,b,d:lp(1.5,1.1,i/m.n),x0:800+R(-120,120),tx:i?cl(q.L[i-1].tx+R(220,560)*(Math.random()<.5?-1:1),300,1300):R(600,1000),h:R(90,150),r:R(0,6),vr:R(-7,7)});t+=(m.time-1.9)/m.n*lp(1.15,.85,i/m.n)}},
  move(q,x){q.tx=x},press(q,x){if(x!=null)q.tx=x},
  step(q,dt){const m=MINI.bour;follow(q,dt,m.speed);for(const p of q.L){if(p.end||q.tt<p.t)continue;if(!p.on){p.on=1;q.pop=.16;Au.play(p.b?'stop':'squish',2);puff(p.x0,214,p.b?5:4,p.b?['#5a5048','#8a8078']:['#fff4cf','#ffd070'],{up:1,v:200,r:8,k:p.b?'steam':'ink',gy:p.b?-60:600})}const u=(q.tt-p.t)/p.d;if(u>=1){p.end=1;if(Math.abs(p.tx-q.px)<m.half){if(p.b){q.bad++;q.sq=.2;K.quake(8);Au.play('meh');sign('앗, 탄 것!',q.px,300,C3[0],56);puff(q.px,420,10,['#3a2a20','#6a5a50'],{up:1,v:240,r:16,k:'steam',gy:-80})}else{q.got++;q.sq=.2;q.heap.push([R(-60,60),R(0,6),R(.85,1.1)]);Au.play('good');if(q.got%5==0)sign(q.got+'개!',q.px,300,C3[2],58)}}else if(!p.b){p.miss=1;puff(p.tx,YB-10,5,['#fff4cf','#ffd070'],{up:1,v:180,r:8})}}}
   q.sq=Math.max(0,(q.sq||0)-dt);q.pop=Math.max(0,(q.pop||0)-dt);return q.tt>m.time&&q.L.every(p=>p.end)},
  score:q=>q.got/q.all*1.06-q.bad*.1,
  draw(q){const pc=(x,y,s,r,b)=>M(b?'x_popb':'x_pop',x,y,s,{rot:r});for(const s of[-1,1]){g.fillStyle=INK;g.fillRect(800+s*190-9,296,18,CY-290)}g.beginPath();g.roundRect(580,292,440,22,9);ink(g,9);g.fillStyle='#4a5058';g.fill();for(let i=0;i<7;i++){const h=38+Math.sin(K.T*14+i*2)*10,x=800+(i-3)*40;for(const[c,z]of[[INK,1.28],['#ff6a1e',1],['#ffd23c',.55]]){g.fillStyle=c;g.beginPath();g.moveTo(x-17*z,298);g.quadraticCurveTo(x-20*z,298-h*.5*z,x,298-h*z);g.quadraticCurveTo(x+20*z,298-h*.5*z,x+17*z,298);g.fill()}}
   const j=q.pop>0?-8*Math.sin(q.pop/.16*3.14):Math.sin(K.T*30)*1.4;M('m_pan',810,64+j,.37,{oy:0});for(let i=0;i<12;i++){const a=i*2.4;M(i%3?'x_ker':'x_pop',800+Math.sin(a)*120,246+j+Math.cos(a)*14-Math.abs(Math.sin(K.T*9+i))*9,i%3?.09:.1,{rot:a})}M('m_panF',810,64+j,.37,{oy:0});
   im('counter',0,CY);shade(q.px,YB+14,96);const t=q.sq>0?1+Math.sin(q.sq/.2*3.14)*.08:1,lean=cl(q.vx/5200,-.16,.16);g.save();g.translate(q.px,YB+10);g.rotate(lean);g.scale(t,2-t);M('x_bukB',0,0,.29,{oy:1000});const n=q.heap.length;q.heap.slice(-26).forEach(([x,r,s],i)=>pc(x*(1-i/60),-206+20-Math.min(n,26)*1.1+((i*37)%5)*6,.135*s,r));M('x_bukF',0,0,.29,{oy:1000});g.restore();
   for(const p of q.L){if(q.tt<p.t||p.end)continue;const u=(q.tt-p.t)/p.d,x=lp(p.x0,p.tx,u),y0=214,y1=392,y=lp(y0,y1,u)-Math.sin(u*3.14)*p.h*1.15-Math.sin(u*3.14)*(1-u)*40;if(u>.3){g.save();g.globalAlpha=.3*u;g.fillStyle=INK;g.beginPath();g.ellipse(p.tx,YB+14,34*u,8*u,0,0,7);g.fill();g.restore()}pc(x,y,.155,p.r+p.vr*u,p.b)}
   txt(q.got+' / '+q.all,q.px,YB-52,40,'#fff3cf');time(1-q.tt/(MINI.bour.time+1))}},
 // ---------- 럼: 사탕수수 짜기 ----------
 rum:{help:'왼쪽과 오른쪽을 번갈아, 고리가 딱 맞을 때 누르세요',
  init(q){const m=MINI.rum;q.b=[];let t=1.3;for(let i=0;i<m.n;i++){q.b.push({t,s:i%2?1:-1});t+=lp(m.iv[0],m.iv[1],i/m.n)}q.i=0;q.sum=0;q.an=[0,0];q.sq=0;q.ju=0;q.turn=0;q.jam=0},
  press(q,x,y,k){const s=k||(x==null?(q.b[q.i]||{}).s:x<800?-1:1),b=q.b[q.i];if(!b)return;q.an[s>0?1:0]=.2;const e=Math.abs(q.tt-b.t),m=MINI.rum;if(q.tt<b.t-.3)return;q.i++;const ok=s==b.s?(e<m.ok[0]?2:e<m.ok[1]?1:0):0;q.sum+=ok/2;q.ju+=[0,.5,1][ok];q.sq=ok?.24:0;if(ok){Au.play('squish',ok);puff(912,446,ok*6,LIQ[q.d],{up:1,v:240+ok*90,r:11,k:'ink'});if(ok==2)sign('콸콸!',800+s*400,150,C3[2],60)}else{q.jam=.3;K.quake(7);Au.play('stop');sign(s==b.s?'덜컥':'반대쪽!',800+s*400,150,C3[0],54)}},
  step(q,dt){const b=q.b[q.i];if(b&&q.tt>b.t+MINI.rum.ok[1]+.04){q.i++;q.jam=.3;sign('놓쳤다',800+b.s*400,150,C3[0],46);Au.play('meh')}q.an=q.an.map(v=>Math.max(0,v-dt));q.sq=Math.max(0,q.sq-dt);q.jam=Math.max(0,q.jam-dt);q.turn+=dt*(q.sq>0?9:.5);Au.set(.3+q.ju/30,q.sq>0?.7:0,0,0);return q.i>=q.b.length&&q.tt>q.b.at(-1).t+.5},
  score:q=>q.sum/MINI.rum.n*1.04,
  draw(q){gst(q,1440);im('counter',0,CY);const X=800,j=q.jam>0?Math.sin(K.T*60)*5:0,fed=q.ju*11;g.save();g.beginPath();g.rect(0,0,1600,190);g.clip();for(const d of[-34,30])M('x_cane',X+d+j,-330+fed+(d>0?16:0),.5,{oy:0,rot:d*.0012});g.restore();
   shade(X,YB+4,210);M('x_presB',X+j,YB+6,.48,{oy:980});
   for(const[y,d]of[[262,1],[352,-1]]){g.save();g.translate(X+j,y);M('x_roll',0,0,.44);g.restore();const o=(q.turn*40*d)%36;g.save();g.beginPath();g.rect(X-126,y-40,252,80);g.clip();g.globalAlpha=.5;g.fillStyle='#fff';for(let i=-4;i<5;i++)g.fillRect(X+i*36-3,y-34+((o+36)%36)*1.8,5,10);g.restore()}
   if(q.sq>0){g.save();g.globalAlpha=q.sq*4;g.fillStyle=LIQ[q.d][0];for(let i=-3;i<4;i++){g.beginPath();g.ellipse(X+i*34,307,15,10+q.sq*30,0,0,7);ink(g,5);g.fill()}g.restore()}
   M('x_spout',X+96,448,.3,{ox:400,oy:500});glass(g,'rocks',1012,YB+8,{liq:cl(q.ju/MINI.rum.n*.92),top:cl(q.ju/MINI.rum.n*.92),ice:0,wob:q.sq*4},.72,q.d);if(q.sq>0){const yl=YB-8-cl(q.ju/MINI.rum.n*.9)*108;g.beginPath();g.moveTo(1006,494);g.lineTo(1006,yl);g.lineTo(1022,yl);g.lineTo(1022,494);ink(g,8);g.fillStyle=LIQ[q.d][0];g.fill()}
   const b=q.b[q.i];for(const s of[-1,1]){const x=X+s*236,y=306,a=q.an[s>0?1:0],due=b&&b.s==s;g.beginPath();g.moveTo(X+s*150,y-11);g.lineTo(x,y-11);g.lineTo(x,y+11);g.lineTo(X+s*150,y+11);ink(g,9);g.fillStyle='#8f989c';g.fill();M('x_arm',x,y,.4,{rot:s*(.35+Math.sin(a/.2*3.14)*1.05)});M('x_gear',x,y,.3,{rot:s*q.turn});const bx=X+s*400;if(due)beat(bx,300,(b.t-q.tt)/.55);key(bx,300,s,a>0)}prog(q.i/q.b.length,LIQ[q.d][0])}},
 // ---------- 막걸리: 살살 섞기 ----------
 mak:{help:'병을 천천히 좌우로 기울여 섞으세요. 급하면 부글부글해요',
  init(q){Object.assign(q,{a:0,v:0,ta:0,mix:0,fz:0,bub:Array.from({length:26},()=>[R(-1,1),Math.random(),R(3,8)])})},
  move(q,x){if(q.hold||q.tch!==0)q.ta=cl((x-800)/330,-1,1)*2.3},press(q,x){if(x!=null)G.mak.move(q,x)},
  step(q,dt){const m=MINI.mak;if(q.ax)q.ta=q.stick?q.ax*2.3:cl(q.ta+q.ax*2*dt,-2.3,2.3);const v=(q.ta-q.a)*9;q.v=lp(q.v,v,Math.min(1,dt*12));q.a+=q.v*dt;const s=Math.abs(q.v);if(s>.25&&s<m.fast){q.mix=Math.min(1,q.mix+s*dt/m.need);q.ok=1}else q.ok=0;if(s>m.fast)q.fz=Math.min(1,q.fz+(s-m.fast)*m.fizz*dt);else q.fz=Math.max(0,q.fz-dt*.035);if(s>m.fast&&(q.cd=(q.cd||0)-dt)<0){q.cd=.7;sign(['부글','부글부글','살살!'][Math.random()*3|0],800+Math.sin(q.a)*230,120,C3[0],48);Au.play('boing')}for(const b of q.bub){b[1]+=dt*(.2+q.fz);if(b[1]>1){b[1]=0;b[0]=R(-1,1)}}Au.set(.3,cl(s*.12,0,.35),q.fz*.6,0);return q.mix>=1||q.tt>m.time},
  end(q){const k=q.fz>.55?0:q.fz>.25?1:2;q.cap=1;K.quake([18,8,4][k]);Au.play(k==2?'cork':'burst');sign(['푸화악!','칙!','뽕!'][k],800,150,C3[k],[96,70,84][k]);puff(800,90,[50,18,8][k],['#fffaf0','#fbf0d2','#ffffff'],{up:1,v:[820,420,260][k],r:[22,15,11][k],k:'ink',t:1.3})},
  score:q=>q.mix-Math.max(0,q.fz-.22)*.95,
  draw(q){gst(q,1400,q.cap&&q.fz>.55?-20:0);im('counter',0,CY);const s=.46,x=800,y=310,done=q.cap;const a=done?q.a*Math.max(0,1-q.t*6):q.a;shade(x,YB+4,120+Math.abs(Math.sin(a))*120);const W=G.mak.path=G.mak.path||new Path2D('M420 -20L414 130C400 260 250 300 240 470L230 1060Q240 1140 330 1146H670Q760 1140 770 1060L760 470C750 300 600 260 586 130L580 -20Z'),tr=()=>{g.translate(x,y);g.rotate(a);g.scale(s,s);g.translate(-500,-600)};
   g.save();tr();g.fillStyle='#e8f4ea';g.globalAlpha=.35;g.fill(W);g.globalAlpha=1;g.clip(W);g.translate(500,600);g.rotate(-a);// 여기부터는 늘 수평
   const hw=900,lv=lp(-250,-60,Math.abs(Math.sin(a)))-0,sl=q.v*.09,up=Math.cos(a);const ly=lp(60,-250,cl((up+1)/2));const L=(y,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(-hw,y-hw*sl*.25);for(let i=-8;i<=8;i++)g.lineTo(i*hw/8,y+i*hw/8*sl*.25+Math.sin(i+K.T*6)*cl(Math.abs(q.v))*7);g.lineTo(hw,900);g.lineTo(-hw,900);g.closePath();g.fill()};
   const m=q.mix,mx=(c,d)=>`rgb(${c.map((v,i)=>lp(v,d[i],m)|0)})`;L(ly,mx([214,204,150],[250,243,222]));g.globalAlpha=.55;L(ly+14,'#fffdf0');g.globalAlpha=1;L(ly+34,mx([206,194,138],[248,240,216]));
   if(m<1){const by=lp(545,300,Math.abs(Math.sin(a)));g.fillStyle='#fffaf0';g.globalAlpha=1-m*.9;g.beginPath();for(let i=-4;i<=4;i++){const X=i*90+Math.sin(a)*40,r=lp(150,60,m)*(1-Math.abs(i)*.07);g.moveTo(X+r,by);g.ellipse(X,by+Math.sin(K.T*2+i)*8,r,r*.8,0,0,7)}g.fill();g.globalAlpha=cl(Math.abs(q.v)*.5)*(1-m)*.9;g.strokeStyle='#fffaf0';g.lineWidth=26;g.lineCap='round';for(let i=0;i<5;i++){const u=(K.T*.5+i*.2)%1;g.beginPath();g.arc(Math.sin(i*2.1)*130,lp(by-60,ly+90,u),50,i,i+3.6);g.stroke()}}
   g.globalAlpha=.85;for(const b of q.bub.slice(0,4+q.fz*22)){g.fillStyle='#ffffff';g.strokeStyle='#b8a878';g.lineWidth=4;g.beginPath();g.arc(b[0]*240,lp(520,ly+10,b[1]),b[2]*(1+q.fz),0,7);g.fill();g.stroke()}g.restore();
   g.save();tr();if(!done){const j=q.fz*Math.sin(K.T*50)*9;M('x_cap',500+j,-20-q.fz*26,1+q.fz*.05,{oy:400})}M('x_makF',500,500,1);g.restore();if(done){const u=q.t;M('x_cap',800+u*260,120-u*700+u*u*900,s,{oy:330,rot:u*9})}
   dial(300,300,118,Math.abs(q.v)/5,.05,MINI.mak.fast/5,q.ok);if(!done){for(const s of[-1,1])key(x+s*330,300,s,Math.sign(q.ta)==s&&Math.abs(q.ta)>1)}prog(q.mix,'#fff3cf')}},
 // ---------- 데킬라: 소금 두르기 ----------
 teq:{help:'흔들리는 잔을 따라가며 소금을 끊기지 않게 뿌리세요',
  init(q){Object.assign(q,{px:800,off:0,r:0,S:Array(72).fill(0),li:0,lt:0,gr:[]})},
  move(q,x){q.tx=x},press(q,x){if(q.li==1){const e=Math.abs(Math.sin(q.lt*3.1));q.lo=e<.16?2:e<.42?1:0;q.li=2;q.lx=Math.sin(q.lt*3.1);q.lt=0;grade(800,130,q.lo,['삐딱','톡','톡!'])}else if(x!=null)q.tx=x},
  step(q,dt){const m=MINI.teq;q.lt+=dt;if(!q.li){follow(q,dt,1700);const k=cl(q.tt/2);q.off=(Math.sin(q.tt*1.55)*.62+Math.sin(q.tt*2.9+1)*.38)*m.wob*k;if(q.tt>.7){q.r+=TAU*dt/m.turn;const on=Math.abs(q.px-800-q.off)<m.half;q.on=on;const i=Math.floor(q.r/TAU*72);if(on)for(let j=Math.max(0,i-1);j<=i&&j<72;j++)q.S[j]=1;if((q.gt=(q.gt||0)-dt)<0){q.gt=.02;q.gr.push({x:q.px+R(-16,16),y:196,v:120,on})}if(on&&(q.nt=(q.nt||0)-dt)<0){q.nt=.13;Au.play('tick')}}if(q.r>=TAU){q.li=1;q.lt=0;q.off0=q.off;Au.play('good')}}else q.off=lp(q.off,0,Math.min(1,dt*6));
   for(const p of q.gr){p.v+=900*dt;p.y+=p.v*dt}q.gr=q.gr.filter(p=>p.y<(p.on?275:CY+50));if(q.li==1&&q.lt>4.2)G.teq.press(q);return q.li==2&&q.lt>.55},
  score:q=>q.S.reduce((a,b)=>a+b,0)/72*.84+[.0,.1,.2][q.lo??0],
  draw(q){gst(q,1400);im('counter',0,CY);const X=800+q.off,s=.385,Y=YB+6-1080*s,ry=50,cy=Y+200*s+2,rx=172;shade(X,YB+6,120);M('x_marg',X,Y,s,{oy:0});
   g.save();g.translate(X,cy);g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);ink(g,20);g.strokeStyle='#e8f6f2';g.lineWidth=10;g.stroke();g.beginPath();g.ellipse(0,0,rx-8,ry-6,0,0,7);g.fillStyle=LIQ[q.d][0];g.globalAlpha=.55;g.fill();g.globalAlpha=1;
   const L=[];for(let i=0;i<72;i++){if(!q.S[i])continue;const t=1.571+q.r-(i+.5)/72*TAU;L.push([Math.cos(t)*rx,Math.sin(t)*ry,i])}L.sort((a,b)=>a[1]-b[1]);for(const[k,c]of[[11,INK],[7.5,'#ffffff']]){g.fillStyle=c;for(const[x,y,i]of L){g.beginPath();g.arc(x,y+Math.sin(i*5)*3,k+Math.sin(i*3.3)*2,0,7);g.fill()}}g.restore();
   if(!q.li){for(const p of q.gr){g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,4.5,0,7);g.fill()}g.save();g.globalAlpha=.5;g.setLineDash([12,12]);g.strokeStyle=q.on?'#ffd23c':'#fff3cf';g.lineWidth=6;g.beginPath();g.moveTo(q.px,210);g.lineTo(q.px,cy+ry);g.stroke();g.restore();const j=q.tt>.7?Math.sin(K.T*46)*7:0;M('x_salt',q.px,128+j,.19,{rot:3.14+Math.sin(K.T*23)*.06,oy:560});}
   else{const lx=X+(q.li==1?Math.sin(q.lt*3.1):q.lx*Math.max(.0,1))*150,ly=q.li==1?118:lp(118,cy-ry-18,cl(q.lt*6));if(q.li==1){g.save();g.globalAlpha=.6;g.fillStyle='#ffd23c';g.beginPath();g.moveTo(X-22,cy-ry-30);g.lineTo(X+22,cy-ry-30);g.lineTo(X,cy-ry-2);g.closePath();ink(g,9);g.fill();g.restore()}M('x_limeW',lx,ly,.22,{oy:560,rot:(lx-X)*.004});if(q.li==1)hint('라임이 한가운데 왔을 때 누르세요')}prog(q.r/TAU,'#ffffff')}},
 // ---------- 인삼주: 집게로 인삼 내리기 ----------
 ins:{help:'집게가 병 입구 바로 위에 왔을 때 눌러 떨어뜨리세요',
  init(q){Object.assign(q,{n:0,miss:0,ph:0,jx:800,fall:null,wt:.3,splash:0,out:[]})},
  press(q){if(q.fall||q.wt>0||q.n>=MINI.ins.n)return;q.fall={x:q.cx,y:0,v:60,a:q.an||0};Au.play('grab')},
  step(q,dt){const m=MINI.ins;q.wt-=dt;q.splash=Math.max(0,q.splash-dt);q.ph+=dt*m.swing[Math.min(q.n,2)];q.cx=q.fall?q.cx:800+Math.sin(q.ph)*330;q.an=q.fall?q.an:Math.cos(q.ph)*-.16;q.jx=800+(q.n>1?Math.sin(q.tt*.9)*70:0);for(const o of q.out){o.v+=1500*dt;o.y+=o.v*dt;o.x+=o.vx*dt;o.a+=o.va*dt}q.out=q.out.filter(o=>o.y<800);
   const f=q.fall;if(f){f.v+=2600*dt;f.y+=f.v*dt;if(!f.in&&f.y>128){const e=f.x-q.jx;if(Math.abs(e)<m.half){f.in=1;f.e=e;q.two=Math.abs(e)<m.half*.5;Au.play('grab')}else{q.miss++;q.fall=null;q.wt=.45;K.quake(8);Au.play(Math.abs(e)<150?'thump':'meh');sign(Math.abs(e)<150?'콩!':'어이쿠',f.x,190,C3[0],62);q.out.push({x:f.x,y:f.y,v:-420,vx:Math.sign(e)*360,a:f.a,va:Math.sign(e)*6});if(Math.abs(e)<150)puff(f.x,250,8,['#f2e0b4','#fff'],{v:240,r:10})}}if(q.fall&&f.in&&f.y>255){q.fall=null;q.n++;q.wt=.35;q.splash=.5;grade(q.jx+190,190,q.two?2:1,['','퐁당','쏙!']);Au.play('drip');puff(q.jx,240,14,['#f0bc48','#fff0b8'],{up:1,v:330,r:12,k:'ink'})}}
   return q.n>=m.n&&q.wt<0||q.tt>m.time||q.miss>4&&!q.fall&&q.wt<0},
  score:q=>q.n/MINI.ins.n-q.miss*.17,
  draw(q){gst(q,1420);g.beginPath();g.rect(380,24,840,20);ink(g,10);g.fillStyle='#8a4a24';g.fill();im('counter',0,CY);const s=.36,Y=YB+6-1150*s,x=q.jx;shade(x,YB+6,150);M('m_jarB',x,Y,s,{oy:0});for(let i=0;i<q.n;i++)M('m_gins',x+(i-1)*64,YB-112+Math.sin(K.T*2+i)*5,.2,{oy:620,rot:(i-1)*.2+Math.sin(K.T*1.5+i)*.05});const f=q.fall,gx=f?(f.in?lp(f.x,x,.7):f.x):q.cx,gy=f?f.y:0;
   if(f)M('m_ginsO',gx,118+gy,.2,{oy:560,sx:f.in?.72:1,sy:f.in?1.15:1,rot:f.a*.5});
   M('m_jarF',x,Y,s,{oy:0});for(const o of q.out)M('m_ginsO',o.x,118+o.y,.2,{oy:560,rot:o.a});
   if(!f&&q.n<MINI.ins.n&&q.st=='play'){const ok=Math.abs(q.cx-x)<MINI.ins.half;g.save();g.globalAlpha=.6;g.setLineDash([12,12]);g.strokeStyle=ok?'#ffd23c':'#fff3cf';g.lineWidth=6;g.beginPath();g.moveTo(q.cx,180);g.lineTo(q.cx,Y+34);g.stroke();g.restore();if(q.wt<.2)M('m_gins',q.cx,118,.2,{oy:560,rot:q.an})}
   M('x_claw',q.cx,62,.24,{oy:230,rot:f?0:q.an*.6,sx:f?1.2:1});for(let i=0;i<MINI.ins.n;i++)M('m_gins',150+i*92,CY+96,.085,{oy:600,alpha:i<q.n?1:.28});time(1-q.tt/MINI.ins.time)}},
 // ---------- 칡술: 영차! ----------
 chk:{help:'하나, 둘, 영차! 고리가 딱 맞을 때 누르면 친구가 하나씩 늘어요',
  init(q){const m=MINI.chk;q.b=[];let t=.7;for(let i=0;i<m.n;i++){const v=lp(m.iv[0],m.iv[1],i/(m.n-1));q.b.push({t0:t,v,t:t+v*2});t+=v*2+.62}q.i=0;q.sum=0;q.pl=0;q.up=0;q.fr=1;q.say=-1;q.fly=0;q.slip=0;q.C=G.chk.pals()},
  pals(){return['capy','duck','cat','bab','fla','ele','axo','mol'].filter(k=>{try{return !!ANIMALS[k]||1}catch(e){return 1}}).map(k=>{const c=document.createElement('canvas');c.width=c.height=240;try{thumb(c,k,[0,0,0])}catch(e){return null}return c}).filter(Boolean)},
  press(q){const b=q.b[q.i];if(!b||q.tt<b.t-b.v*.75)return;const e=Math.abs(q.tt-b.t),m=MINI.chk,s=e<m.ok[0]?2:e<m.ok[1]?1:0;q.i++;q.sum+=s/2;if(s){q.pl=.4;q.fr=Math.min(q.C.length,q.fr+(s==2||q.i%2?1:0));Au.play('thump');puff(1120,CY-20,8+s*6,['#6a4a2a','#8a6438','#5a8a34'],{up:1,v:280+s*90,r:12});K.quake(4+s*3)}else q.slip=.5;grade(620,120,s,['미끄덩','영차','영차!'])},
  step(q,dt){const b=q.b[q.i];if(b){const n=q.i*3+(q.tt>b.t0?1:0)+(q.tt>b.t0+b.v?1:0);if(n!=q.say&&q.tt>b.t0){q.say=n;q.cnt={s:q.tt>b.t0+b.v?'둘':'하나',t:0};Au.play('lever')}if(q.tt>b.t+MINI.chk.ok[1]+.03){q.i++;q.slip=.5;grade(620,120,0,['엇박자','',''])}}if(q.cnt)q.cnt.t+=dt;q.pl=Math.max(0,q.pl-dt);q.slip=Math.max(0,q.slip-dt);q.up+=(q.sum/MINI.chk.n-q.up)*Math.min(1,dt*7);return q.i>=q.b.length&&q.tt>q.b.at(-1).t+.55},
  end(q){q.won=q.sum/MINI.chk.n>.45;if(q.won){K.quake(18);Au.play('burst');sign('쑤욱!',1040,110,C3[2],100);puff(1120,CY,40,['#6a4a2a','#8a6438','#5a8a34','#ffd23c'],{up:1,v:720,r:18,t:1.2})}else sign('쿨쿨...',1120,130,C3[1],60)},
  score:q=>q.sum/MINI.chk.n*1.03,
  draw(q){const u=q.won?cl(q.t*3):0,p=q.pl>0?Math.sin(q.pl/.4*3.14):0,kx=1130-u*40,ky=CY-44-q.up*60-p*16-u*150;im('counter',0,CY);shade(1130,YB+14,170,16);
   // 커다란 화분 속의 칡
   g.save();g.beginPath();g.rect(700,0,900,YB-76+(u?400:0));g.clip();M(q.won?'m_kup':q.pl>0||q.i>5?'m_khalf':'m_kzz',kx+p*-10,ky,.33,{oy:640,rot:p*-.06+(u?Math.sin(q.t*14)*.06:0)});g.restore();im('tub',1130,YB+28,.66,{ox:300,oy:270});
   // 덩굴 밧줄과 친구들
   const n=q.fr,lean=q.slip>0?.22:-.1-p*.22,hx=880,hy=CY+6;g.lineCap='round';const ex=kx-110,ey=ky-30,x0=Math.max(90,hx-40-(n-1)*100);if(!u)for(const[c,w]of[[INK,25],['#4f8a34',15],['#9fd05a',5]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0-50-p*14,hy+26+(q.slip>0?16:0));g.quadraticCurveTo((x0+hx)/2,hy+14+(q.slip>0?30:-p*6),hx,hy-4);g.quadraticCurveTo((hx+ex)/2,(hy+ey)/2+(p?0:26),ex,ey);g.stroke()}
   for(let i=n-1;i>=0;i--){const c=q.C[i],x=hx-50-i*100-p*18+(u?Math.sin(q.t*9+i)*6-60*u:0),y=YB+26-(u?Math.abs(Math.sin(q.t*8+i*.7))*34:0);if(!c)continue;shade(x,YB+24,50,9);g.save();g.translate(x,y);g.rotate(u?0:lean+Math.sin(K.T*3+i)*.02);g.scale(1,1-p*.05);g.drawImage(c,-82,-164,164,164);g.restore()}
   const b=q.b[q.i];if(b&&q.st=='play'){beat(1130,ky-190>80?ky-190:150,(b.t-q.tt)/b.v,46);if(q.cnt&&q.cnt.t<.4)txt(q.cnt.s,620,150,76,'#fff3cf',{sc:Math.min(1,.6+q.cnt.t*5)})}prog(q.i/q.b.length,'#8fc85a')}}};
return{G,init(q){g=K.g;G[q.k].init(q)},
 step(q,dt){g=K.g;if(q.st=='play'){q.tt+=dt;if(G[q.k].step(q,dt)){const s=G[q.k].score(q);q.raw=s;q.stars=s>.8?3:s>.5?2:1;q.st='show';q.t=0;K.hideSkip();Au.silence();G[q.k].end&&G[q.k].end(q)}}else if(q.st=='show'){q.t+=dt;q.v=0;if(q.t>(G[q.k].end?1:.45)){q.st='done';q.t2=0;Au.play(q.stars==3?'great':'good');if(q.stars==3){K.quake(12);puff(800,300,40,['#ffd23c','#fff3cf','#ffb43a'],{v:700,r:20,k:'star',gy:500,t:1.3})}}}else{q.t+=dt;if((q.t2+=dt)>1.9){K.close();q.p.onDone&&q.p.onDone({drink:q.k,stars:q.stars,mult:MINI.mult[q.stars]})}}},
 draw(q){g=K.g;G[q.k].draw(q);if(q.st=='play'&&q.tt<3)hint(G[q.k].help);if(q.st=='done'){g.fillStyle='#17110c99';g.fillRect(0,0,1600,650);const n=nm41(q.k);txt(['','조금 서툴러도 맛은 좋아요','제법 잘 만들었어요','특급 '+n+'!'][q.stars],800,196,q.stars==3?96:64,q.stars==3?'#ffd23c':'#fff3cf',{sc:Math.min(1,q.t2*5)});for(let i=0;i<3;i++){const u=cl((q.t2-.15-i*.18)*5);if(u)star(660+i*140,330,56*u*(1+Math.sin(u*3.14)*.4),i<q.stars?'#ffd23c':'#6a5a4a',Math.sin(i*2)*.15)}if(q.t2>.75)txt(q.stars==3?`오늘 밤 던질 ${n} ${MINI.cups}잔이 더 세져요`:`값 ${MINI.mult[q.stars]}배`,800,452,42,'#fff3cf')}},
 down(q,x,y){if(q.st=='done'){if(q.t2>.8)q.t2=9;return}if(q.st!='play')return;q.stick=0;q.ax=0;if(q.k=='wine'){q.an=null;G.wine.move(q,x,y);return}q.hold=true;G[q.k].press&&G[q.k].press(q,x,y)},
 move(q,x,y){if(q.st=='play'&&G[q.k].move&&!q.stick)G[q.k].move(q,x,y)},
 key(q,k,on){const s=k=='ArrowLeft'?-1:k=='ArrowRight'?1:0;if(s){if(q.k=='rum'){if(on&&q.lk!==s){q.lk=s;if(q.st=='play')G.rum.press(q,null,null,s)}if(!on)q.lk=0}else{q.stick=0;q.ax=on?s:q.ax==s?0:q.ax}return true}if(k==' '||k=='Enter'){if(on&&!q.hk){q.hk=1;if(q.st=='done'){if(q.t2>.8)q.t2=9}else if(q.st=='play'){q.hold=true;G[q.k].press&&G[q.k].press(q)}}if(!on){q.hk=0;q.hold=false}return true}return true}}})();
