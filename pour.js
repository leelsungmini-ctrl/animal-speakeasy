// 술 따르기 미니게임. 이 파일 하나와 pour_art.js(그림)만 있으면 돌아가요.
// 쓰는 쪽에서 매 장면 Pour.step(초)와 Pour.draw()를 부르고, 손님이 주문하면 Pour.order({...})를 불러요.
// 숫자는 거의 다 아래 POUR와 GLASS에 있어요.
const POUR={
  tap:.2,                  // 이보다 짧게 누른 건 실수로 보고 안 쳐요 (다 더해서)
  time:15,                 // 손님이 기다려 주는 초
  mult:[1,1.5,2],          // 따르기 등급(모자람/넘침, 좋아요, 딱!)마다 값 배수
  slideAdd:[0,.25,1],      // 서빙 등급마다 더하는 배수. 둘 다 딱이면 3배
  broke:.5,                // 잔을 떨어뜨리면 반값
  fill:{beer:2.5,wine:2.7,whiskey:3.2}, // 잔 하나를 채우는 데 걸리는 초
  beer:{ok:[.95,1.06],near:[.84,1.13]},  // 1이 잔 끝. 거품이 살짝 봉긋하면 딱
  wine:{at:[.44,.6],ok:.035,near:.1},
  whiskey:{at:[[.36,'싱글'],[.62,'더블']],ok:.032,near:.095},
  slide:{x0:620,pull:300,gain:3.3,mu:900,ok:32,near:95,end:1588,guest:[1010,1190,1370]},
};
// 잔. pr=[높이 0~1, 안쪽 반지름], bonus=값 덤, at=딱! 몇 번이면 얻는지
const PGLASS={
  mug:{name:'유리 머그',drink:'beer',H:215,pr:[[0,70],[.08,76],[1,84]],handle:1,at:0,bonus:0,d:'든든한 기본 잔'},
  pils:{name:'키다리 필스너',drink:'beer',H:262,pr:[[0,34],[.1,40],[.6,54],[1,66]],foot:1,at:2,bonus:.2,d:'위로 갈수록 넓어져요'},
  chip:{name:'이 빠진 머그컵',drink:'beer',H:185,pr:[[0,72],[1,82]],handle:1,opaque:1,at:9,bonus:.5,d:'속이 안 보여요. 소리로 맞춰요'},
  wine:{name:'와인잔',drink:'wine',H:172,stem:84,pr:[[0,5],[.1,42],[.36,76],[.7,70],[1,54]],at:0,bonus:0,d:'가운데가 불룩해요'},
  flute:{name:'샴페인 잔',drink:'wine',H:205,stem:66,pr:[[0,4],[.14,22],[.6,35],[1,29]],at:4,bonus:.2,d:'좁아서 금방 차올라요'},
  bowl:{name:'어항만 한 잔',drink:'wine',H:200,stem:58,pr:[[0,10],[.12,70],[.42,112],[.8,96],[1,76]],at:15,bonus:.5,d:'누가 이걸 다 마셔요?'},
  rocks:{name:'얼음공 잔',drink:'whiskey',H:150,pr:[[0,74],[1,88]],ice:1,floor:22,at:0,bonus:0,d:'커다란 얼음 하나'},
  glen:{name:'향 맡는 잔',drink:'whiskey',H:165,stem:40,pr:[[0,14],[.16,50],[.4,60],[.74,38],[1,44]],at:6,bonus:.2,d:'목이 잘록해요'},
  crystal:{name:'할아버지의 크리스털',drink:'whiskey',H:160,pr:[[0,62],[.5,86],[1,92]],cut:1,ice:1,floor:22,at:12,bonus:.5,d:'빛이 조각조각 부서져요'},
};
const Pour=(()=>{
const PW=1600,PH=650,CY=490,YB=552,INK='#17110c',SX=620;
const NAME={beer:'맥주',wine:'와인',whiskey:'위스키'};
const LIQ={beer:['#f0b22c','#b8690c','#ffe08a'],wine:['#8a1f3a','#4a0c1c','#cf5a78'],whiskey:['#d9821f','#7c3506','#ffc25a']};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cv,g,K=1,A={},T=0,o=null,parts=[],shake=0,freeze=0,pop=null,toLocal=e=>[0,0],box,skip,handDown=false,store={perf:0,eq:{beer:'mug',wine:'wine',whiskey:'rocks'},seen:{},best:0,prac:{}};
const KEY='animal-speakeasy-pour';
try{Object.assign(store,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const has=k=>store.perf>=PGLASS[k].at;
// ---------- 소리: 전부 코드로 만들어요 ----------
const Au=(()=>{let ac,out,noise,flow,on=true;
  function init(){if(ac){ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
    const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);out=ac.createGain();out.gain.value=on?.7:0;out.connect(cp);
    noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const env=(p,t,a,v,d)=>{p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(v,t+a);p.exponentialRampToValueAtTime(.0001,t+a+d)};
  function tone(f,d,{v=.2,type='sine',to=0,at=0,a=.004}={}){if(!ac)return;const t=ac.currentTime+at,x=ac.createOscillator(),q=ac.createGain();x.type=type;x.frequency.setValueAtTime(f,t);if(to)x.frequency.exponentialRampToValueAtTime(to,t+d);env(q.gain,t,a,v,d);x.connect(q).connect(out);x.start(t);x.stop(t+a+d+.05)}
  function hiss(d,{v=.2,f=2000,to=0,q=1,at=0,a=.004}={}){if(!ac)return;const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),k=ac.createGain();s.buffer=noise;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);env(k.gain,t,a,v,d);s.connect(b).connect(k).connect(out);s.start(t,Math.random());s.stop(t+a+d+.05)}
  // 이어지는 소리 셋: 물줄기(잔이 찰수록 높아짐), 거품, 미끄러짐
  function loop(){if(flow||!ac)return;const mk=(f,q,type='bandpass')=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),k=ac.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;k.gain.value=0;s.connect(b).connect(k).connect(out);s.start(0,Math.random());return{b,k}};flow={w:mk(500,9),w2:mk(1500,3),f:mk(5200,.6,'highpass'),s:mk(260,1.2)}}
  function set(level,amt,foam,slide){if(!ac)return;loop();const t=ac.currentTime,f=320*Math.pow(4.6,clamp(level,0,1.1));flow.w.b.frequency.setTargetAtTime(f,t,.03);flow.w2.b.frequency.setTargetAtTime(f*2.7,t,.03);flow.w.k.gain.setTargetAtTime(amt*1.5,t,.03);flow.w2.k.gain.setTargetAtTime(amt*.35,t,.03);flow.f.k.gain.setTargetAtTime(foam*.12,t,.08);flow.s.k.gain.setTargetAtTime(slide*.8,t,.02);flow.s.b.frequency.setTargetAtTime(180+slide*500,t,.03)}
  const N={
    lever(){tone(300,.05,{type:'square',v:.08,to:180});hiss(.05,{f:1800,v:.25,q:2})},
    cork(){tone(300,.1,{to:900,v:.4});hiss(.06,{f:2600,v:.3})},
    glug(l){tone(150+l*160,.09,{to:250+l*240,v:.28})},
    drip(){tone(rnd(700,1100),.05,{to:1700,v:.1})},
    grab(){tone(1900,.12,{v:.06});hiss(.05,{f:900,v:.2})},
    ding(){tone(2093,.7,{v:.2});tone(3136,.5,{v:.12,at:.02});tone(4186,.35,{v:.07,at:.04})},
    good(){tone(784,.18,{v:.16,type:'triangle'});tone(1047,.25,{v:.16,type:'triangle',at:.08})},
    meh(){tone(240,.2,{v:.2,type:'triangle',to:170})},
    over(){hiss(.5,{f:1400,to:400,v:.4,q:.8});tone(200,.3,{to:90,v:.3})},
    stop(){hiss(.09,{f:500,v:.5,q:1});tone(1700,.3,{v:.1});tone(120,.12,{to:70,v:.4})},
    great(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.55,{v:.17,type:'triangle',at:i*.055}));tone(65,.4,{v:.6,to:40});hiss(.5,{f:7000,v:.12,at:.2})},
    crash(){for(let i=0;i<9;i++)tone(rnd(1800,5200),rnd(.06,.3),{v:.12,at:i*.02,type:'triangle'});hiss(.25,{f:5000,v:.5});tone(110,.2,{to:50,v:.5})},
    gulp(){for(let i=0;i<4;i++)tone(180+i*25,.1,{to:105,v:.4,at:i*.15})},
    aah(){hiss(.5,{f:900,to:500,v:.18,q:3,a:.05})},
    coin(){for(let i=0;i<4;i++){tone(988,.08,{v:.12,type:'square',at:i*.07});tone(1319,.22,{v:.12,type:'square',at:i*.07+.05})}},
    squish(k){hiss(.2,{f:900+k*400,to:260,v:.55,q:1.4});tone(220+k*60,.14,{to:80,v:.45})},
    boing(){tone(240,.2,{to:560,v:.14})},
    thump(){tone(130,.16,{to:50,v:.7});hiss(.08,{f:700,v:.35})},
    burst(){hiss(.7,{f:4200,to:900,v:.45,q:.6});tone(90,.4,{to:40,v:.6})},
    tick(){tone(1200,.03,{v:.07,type:'square'})},
    unlock(){[659,784,988,1319,1568].forEach((f,i)=>tone(f,.6,{v:.15,at:i*.09,type:'triangle'}))},
  };
  return{init,set,play(n,k){if(ac&&on)N[n](k)},mute(m){on=!m;if(out)out.gain.value=on?.7:0},silence(){if(flow)set(0,0,0,0)}}})();
// ---------- 잔 모양 ----------
const tab={};
function shape(k){if(tab[k])return tab[k];const G=PGLASS[k],p=G.pr,n=60,hw=[],V=[0];
  const at=t=>{let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const g=j=>p[clamp(j,0,p.length-1)][1],u=clamp((t-p[i][0])/(p[i+1][0]-p[i][0]),0,1),a=g(i),b=g(i+1),m0=(b-g(i-1))/2,m1=(g(i+2)-a)/2,u2=u*u,u3=u2*u;return p.length<3?lerp(a,b,u):(2*u3-3*u2+1)*a+(u3-2*u2+u)*m0*.8+(3*u2-2*u3)*b+(u3-u2)*m1*.8};
  for(let i=0;i<=n;i++){hw.push(at(i/n));if(i)V.push(V[i-1]+(hw[i]**2+hw[i-1]**2)/2/n)}
  const V1=V[n],hwAt=t=>{t=clamp(t,0,1)*n;const i=Math.min(n-1,t|0);return lerp(hw[i],hw[i+1],t-i)};
  const level=v=>{if(v<=0)return 0;if(v>=V1)return 1+(v-V1)/hw[n]**2;let i=1;while(V[i]<v)i++;return(i-1+(v-V[i-1])/(V[i]-V[i-1]))/n};
  const vol=t=>{if(t>=1)return V1+(t-1)*hw[n]**2;t=clamp(t,0,1)*n;const i=Math.min(n-1,t|0);return lerp(V[i],V[i+1],t-i)};
  const line=(q,d,yb)=>{const fl=G.floor||13,y0=yb-(G.stem||0)-fl,wall=d?8:0;q.beginPath();for(let i=0;i<=n;i++)q[i?'lineTo':'moveTo'](-(hw[i]+wall),y0-i/n*G.H+(d&&!i?(G.stem?4:fl):0));for(let i=n;i>=0;i--)q.lineTo(hw[i]+wall,y0-i/n*G.H+(d&&!i?(G.stem?4:fl):0));q.closePath()};
  return tab[k]={G,hwAt,level,vol,V1,line,y:(t,yb)=>yb-(G.stem||0)-(G.floor||13)-t*G.H,top:hw[n]}}
const ink=(q,w)=>{q.strokeStyle=INK;q.lineJoin=q.lineCap='round';q.lineWidth=w;q.stroke()};
function streak(q,x,y0,y1,w,a=.85,bend=0){q.save();q.globalAlpha*=a;q.fillStyle='#fff';q.beginPath();q.moveTo(x,y0);q.quadraticCurveTo(x-w+bend,(y0+y1)/2,x+bend*.3,y1);q.quadraticCurveTo(x+w+bend,(y0+y1)/2,x,y0);q.fill();q.restore()}
// 잔 하나 그리기. s={liq 액체 높이, top 거품 끝 높이, slosh 기울기, ice}
function glass(q,k,x,yb,s={},sc=1,drink){const S=shape(k),G=S.G,C=LIQ[drink||G.drink];q.save();q.translate(x,yb);q.scale(sc,sc);if(s.rot)q.rotate(s.rot);const yb0=0,Y=t=>S.y(t,yb0),top=Y(1),sl=s.slosh||0;
  if(G.handle){const hx=S.top+2;const p=()=>{q.beginPath();q.moveTo(hx-6,-G.H*.82);q.bezierCurveTo(hx+82,-G.H*.92,hx+76,-G.H*.12,hx-12,-G.H*.22)};q.lineCap='round';p();ink(q,38);p();q.strokeStyle=G.opaque?'#dccfae':'#cfe6e0';q.lineWidth=20;q.stroke();p();q.strokeStyle='#fff';q.globalAlpha=.55;q.lineWidth=6;q.stroke();q.globalAlpha=1}
  if(G.stem){q.beginPath();q.moveTo(-9,-G.stem-6);q.quadraticCurveTo(-5,-G.stem*.4,-13,-8);q.lineTo(13,-8);q.quadraticCurveTo(5,-G.stem*.4,9,-G.stem-6);ink(q,13);q.fillStyle='#dcefe9';q.fill();q.beginPath();q.ellipse(0,-7,Math.min(66,S.hwAt(.5)*.72+14),10,0,0,7);ink(q,11);q.fillStyle='#d3e8e2';q.fill();q.beginPath();q.ellipse(-8,-9,24,3,0,0,7);q.fillStyle='#fff';q.fill()}
  // 유리 뒤쪽
  S.line(q,1,yb0);q.fillStyle=G.opaque?'#77663f':'#d9eee988';q.fill();
  if(!G.opaque){q.save();S.line(q,0,yb0);q.clip();
    if(s.top>0){const yl=Y(Math.min(1.02,s.liq)),w=130;const gr=q.createLinearGradient(-S.top,0,S.top,0);gr.addColorStop(0,C[2]);gr.addColorStop(.25,C[0]);gr.addColorStop(1,C[1]);
      const surf=()=>{q.moveTo(-w,yl-sl*w+2);for(let i=-6;i<=6;i++)q.lineTo(i*w/6,yl+sl*i*w/6+Math.sin(i*1.2+T*9)*(s.wob||0)*5)};
      q.beginPath();surf();q.lineTo(w,40);q.lineTo(-w,40);q.closePath();q.fillStyle=gr;q.fill();
      if(s.bub)for(const b of s.bub){const by=lerp(Y(0),yl,b[1]);q.beginPath();q.arc(b[0]*S.hwAt(b[1]*s.liq)*.86,by,b[2],0,7);q.fillStyle='#fff6c8cc';q.fill()}
      if(s.top>s.liq+.004){const yt=Y(Math.min(1.02,s.top));q.beginPath();surf();q.lineTo(w,yt+sl*w*.5);q.lineTo(-w,yt-sl*w*.5);q.closePath();const f=q.createLinearGradient(0,yt,0,yl);f.addColorStop(0,'#fffdf2');f.addColorStop(1,'#ecd9a6');q.fillStyle=f;q.fill();q.beginPath();surf();q.strokeStyle='#c98a2a88';q.lineWidth=4;q.stroke();
        for(let i=0;i<9;i++){const a=i*2.4,u=(i*.37+.13)%1;q.beginPath();q.arc(Math.sin(a)*S.top*.8,lerp(yt,yl,u),3+i%3*2,0,7);q.strokeStyle='#d8c08a';q.lineWidth=2;q.stroke()}
        if(s.top<1)for(let i=-3;i<=3;i++){q.beginPath();q.arc(i*S.top/3.2,yt+sl*i*20+4,S.top/5.4,3.14,0);q.fillStyle='#fffdf2';q.fill()}}
      else{q.beginPath();const hw=S.hwAt(s.liq);q.ellipse(0,yl,hw,Math.max(4,hw*.13),Math.atan(sl),0,7);q.fillStyle=C[2];q.fill()}}
    if(G.ice&&s.ice!==0){const r=Math.min(50,G.H*.34),by=Math.min(Y(0)-r,Y(s.liq||0)-r*.05);q.save();q.translate(sl*-18,by);q.rotate((s.liq||0)*.6+sl);const f=q.createRadialGradient(-r*.35,-r*.4,2,0,0,r);f.addColorStop(0,'#ffffff');f.addColorStop(.6,'#e6e2cc');f.addColorStop(1,(s.liq||0)>.05?'#d99a4c':'#9ec4c4');q.beginPath();q.arc(0,0,r,0,7);q.fillStyle=f;q.fill();q.strokeStyle='#5a4a3a';q.lineWidth=4;q.stroke();q.beginPath();q.moveTo(-r*.3,r*.2);q.lineTo(r*.05,r*.4);q.lineTo(r*.4,r*.1);q.strokeStyle='#fff';q.lineWidth=5;q.stroke();q.restore();if(s.liq>0){q.globalAlpha=.42;q.fillStyle=C[0];q.fillRect(-130,Y(s.liq)+6,260,200);q.globalAlpha=1}}
    // 오른쪽 그늘과 왼쪽 빛
    const sh=q.createLinearGradient(S.top*.2,0,S.top*1.1,0);sh.addColorStop(0,'#17110c00');sh.addColorStop(1,'#17110c55');q.fillStyle=sh;q.fillRect(-150,top-10,300,G.H+20);q.restore();
    if(G.cut){q.save();S.line(q,0,yb0);q.clip();q.strokeStyle='#fff';q.globalAlpha=.5;q.lineWidth=5;q.beginPath();for(let i=-5;i<6;i++){q.moveTo(i*32,Y(.62));q.lineTo(i*32+64,Y(-.05));q.moveTo(i*32,Y(.62));q.lineTo(i*32-64,Y(-.05))}q.moveTo(-120,Y(.62));q.lineTo(120,Y(.62));q.stroke();q.restore()}
    if(!G.stem&&!G.cut)for(const i of[-.5,0,.5])streak(q,i*S.hwAt(.1),Y(.32),Y(.02),5,.4);
  }else{// 속이 안 보이는 머그컵
    const f=q.createLinearGradient(-90,0,90,0);f.addColorStop(0,'#fffbe8');f.addColorStop(.35,'#dccfae');f.addColorStop(1,'#8d7a52');S.line(q,1,yb0);q.fillStyle=f;q.fill();q.beginPath();q.moveTo(8,top);q.lineTo(-8,top+36);q.lineTo(14,top+64);q.lineTo(0,top+98);ink(q,6);q.beginPath();q.ellipse(-6,-G.H*.4,27,25,0,0,7);q.fillStyle='#e8a01e';ink(q,7);q.fill();q.beginPath();q.moveTo(-4,-G.H*.4-25);q.quadraticCurveTo(12,-G.H*.4-50,30,-G.H*.4-36);q.quadraticCurveTo(16,-G.H*.4-20,-4,-G.H*.4-25);q.fillStyle='#5f9a2c';ink(q,5);q.fill()}
  // 먹선은 살짝 어긋나게 두 번
  S.line(q,1,yb0);ink(q,9);q.save();q.translate(2.5,3);S.line(q,1,yb0);ink(q,5.5);q.restore();
  q.beginPath();q.ellipse(0,top,S.top+6,Math.max(7,S.top*.13),0,0,7);q.fillStyle=G.opaque?'#5a4a2a':'#eefaf655';q.fill();
  if(!G.opaque&&s.top>.92&&s.top>s.liq+.004){q.fillStyle='#fff6dc';q.globalAlpha*=clamp((s.top-.92)/.06,0,1);q.fill();q.globalAlpha=1}
  if(G.opaque&&s.top>.8){q.save();q.clip();q.fillStyle=s.top>s.liq?'#fff6dc':C[0];q.fillRect(-100,lerp(top+14,top-14,clamp((s.top-.8)/.2,0,1)),200,60);q.restore()}
  q.beginPath();q.ellipse(0,top,S.top+6,Math.max(7,S.top*.13),0,0,7);ink(q,7);
  // 잔 위로 봉긋한 거품
  if(s.top>1){const h=(s.top-1)*G.H*1.5+8,r=S.top+4;const foam=s.top>s.liq+.004;q.beginPath();q.moveTo(-r,top+4);if(foam){const n=5;for(let i=0;i<n;i++){const a=-r+2*r*i/n,b=-r+2*r*(i+1)/n,m=(a+b)/2,hh=h*(1-(m/r)**2*.6);q.quadraticCurveTo(m,top-hh*2-Math.sin(T*4+i)*2,b,i==n-1?top+4:top-h*(1-(b/r)**2*.7)*.8)}}else q.quadraticCurveTo(0,top-h*2,r,top+4);q.quadraticCurveTo(0,top+S.top*.28,-r,top+4);ink(q,8);q.fillStyle=foam?'#fffaf0':C[0];q.fill()}
  if(s.drip)for(const d of s.drip){const L=Math.min(d[1],G.H*.8);q.beginPath();q.roundRect(d[0]-7,top,14,L,7);q.strokeStyle=INK;q.lineWidth=4;q.stroke();q.fillStyle=(drink||G.drink)=='beer'?'#fff6dc':C[0];q.fill()}
  if(!G.opaque){const h=S.hwAt(.72);streak(q,-h*.74,Y(.92),Y(.2),h*.13,.85,(S.hwAt(.45)-h)*-.9);streak(q,-h*.46,Y(.9),Y(.6),h*.07,.7)}else streak(q,-S.top*.74,Y(.9),Y(.15),9,.8);
  q.restore()}
// ---------- 공용 그리기 ----------
function im(n,x,y,s=1,p={}){const a=A[n];if(!a||!a.i)return;g.save();g.translate(x,y);if(p.rot)g.rotate(p.rot);g.scale(s*(p.sx||1)*(p.flip?-1:1),s*(p.sy||1));if(p.ox!=null)g.translate(-p.ox,-p.oy);if(p.alpha!=null)g.globalAlpha*=p.alpha;g.drawImage(a.i,a[0],a[1],a[2],a[3]);g.restore()}
function txt(s,x,y,z,c='#fff3cf',p={}){g.save();g.translate(x,y);if(p.rot)g.rotate(p.rot);if(p.sc)g.scale(p.sc,p.sc);if(p.a!=null)g.globalAlpha*=p.a;g.font=z+'px Sign,sans-serif';g.textAlign=p.al||'center';g.textBaseline='middle';if(!p.flat){g.lineJoin='round';g.lineWidth=z*.18;g.strokeStyle=INK;g.strokeText(s,0,0)}g.fillStyle=c;g.fillText(s,0,0);g.restore()}
function puff(x,y,n,c,p={}){for(let i=0;i<n;i++){const a=p.up?rnd(-2.6,-.5):rnd(0,6.28),v=rnd(.3,1)*(p.v||200);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gy:p.gy??700,r:rnd(.5,1)*(p.r||10),c:Array.isArray(c)?pick(c):c,t:0,m:rnd(.5,1)*(p.t||.8),k:p.k,a:rnd(0,6)})}}
function ring(x,y,r,c,w=14){parts.push({k:'ring',x,y,r,c,w,t:0,m:.45,vx:0,vy:0,gy:0})}
function sign(s,x,y,c,z=64){parts.push({k:'txt',s,x,y,c,z,t:0,m:1.15,vx:0,vy:-34,gy:0})}
function hint(s){if(!s)return;const y=52;g.font='30px Sign,sans-serif';const w=g.measureText(s).width+52;g.beginPath();g.roundRect(800-w/2,y-28,w,56,18);ink(g,10);g.fillStyle='#f4e6c0';g.fill();txt(s,800,y+2,30,INK,{flat:1})}
function star(x,y,r,c,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.57,q=i%2?r*.5:r;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath();ink(g,r*.32);g.fillStyle=c;g.fill();g.restore()}
// ---------- 주문: 따르기와 서빙 ----------
function order(p){const d=p.drink,k=p.glass||(has(store.eq[d])?store.eq[d]:Object.keys(PGLASS).find(q=>PGLASS[q].drink==d)),S=shape(k);let tgt,lab='';
  if(d=='beer')tgt=[...POUR.beer.ok,...POUR.beer.near];else{let m;if(d=='wine')m=rnd(...POUR.wine.at);else[m,lab]=pick(POUR.whiskey.at);const c=POUR[d];tgt=[m-c.ok,m+c.ok,m-c.near,m+c.near]}
  open({mode:'order',st:'in',t:0,p,d,k,S,tgt,lab,guest:p.guest??(Math.random()*3|0),gx:p.gx||pick(POUR.slide.guest),liq:0,foam:0,pend:0,flow:0,tilt:0,hold:false,ht:0,held:0,used:false,done:false,pg:null,left:POUR.time,max:POUR.time,x:SX,v:0,pull:0,slosh:0,sv:0,wob:0,bub:Array.from({length:14},()=>[rnd(-1,1),Math.random(),rnd(2,5)]),drip:[],puddle:0,joy:0})}
function open(q){o=q;parts=[];pop=null;freeze=0;handDown=false;box.hidden=false;skip.hidden=!(q.p&&q.p.onSkip);skip.textContent=q.mode=='order'?'동물에게 맡기기':'안 할래요';if(skip.hidden==false&&q.p.skipText)skip.textContent=q.p.skipText}
function close(){const q=o;o=null;box.hidden=true;Au.silence();return q}
const vol=q=>q.liq+q.foam,top=q=>q.S.level(vol(q));
function grade(q){const l=top(q),[a,b,c,d]=q.tgt;if(q.spilt)return[0,'넘쳤다!'];if(l>=a&&l<=b)return[2,'딱!'];if(l>=c&&l<=d)return[1,'좋아요'];return[0,l<c?'모자라요':'너무 많아요']}
function stepOrder(q,dt){q.t+=dt;const d=q.d,S=q.S;
  if(q.st=='in'){if(q.t>.35){q.st='pour';q.t=0}return}
  if(q.st=='pour'||q.st=='pull'){q.left-=dt;
    const on=q.hold&&q.st=='pour'&&!q.done;if(on){q.ht+=dt;q.held+=dt;q.used=true}else q.ht=0;const R=S.V1/POUR.fill[d];
    if(d=='beer')q.flow=clamp(q.flow+(on?dt/.22:-dt/.14),0,1);
    if(d=='wine'){q.tilt=clamp(q.tilt+(on?dt*1.5:-dt*2),0,1);q.flow=Math.max(0,(q.tilt-.35)/.65)**1.2}
    if(d=='whiskey'){q.tilt=clamp(q.tilt+(on?dt*5:-dt*6),0,1);q.sp=on?Math.min(2.1,(q.sp||.35)+dt*.8):.35;q.flow=q.tilt>.7?q.sp:0}
    const add=q.flow*R*dt;if(d=='beer'){const ff=.16+.4*Math.min(1,q.ht/1.5);q.liq+=add*(1-ff*.6);q.foam+=add*ff*.9;q.pend+=add*ff*.55;const s=q.pend*Math.min(1,dt*2.6);q.pend-=s;q.foam+=s;if(!on){const s2=q.foam*.09*dt;q.foam-=s2;q.liq+=s2*.3}}else q.liq+=add;
    q.wob=lerp(q.wob,q.flow,Math.min(1,dt*6));for(const b of q.bub){b[1]+=dt*(.25+b[2]*.07);if(b[1]>1){b[1]=0;b[0]=rnd(-1,1)}}
    const l=top(q),lim=d=='beer'?POUR.beer.near[1]:1.03;if(l>lim){const ex=vol(q)-S.vol(lim);if(d=='beer')q.foam=Math.max(0,q.foam-ex);else q.liq-=ex;if(!q.spilt){q.spilt=1;Au.play('over');shake=8;puff(q.x,S.y(1,YB),18,d=='beer'?['#fffaf0','#fbf0d2']:LIQ[d],{up:1,v:260,r:12,k:'ink'})}q.puddle=Math.min(1,q.puddle+dt*1.4);if(q.drip.length<5&&Math.random()<dt*9)q.drip.push([rnd(-S.top,S.top),8])}for(const e of q.drip)e[1]+=dt*170;
    // 딱 맞는 구간에 들어서는 순간 작게 알려 줘요
    const inz=l>=q.tgt[0]&&l<=q.tgt[1];if(inz&&!q.inz&&!S.G.opaque)Au.play('tick');q.inz=inz;
    if(d!='beer'&&q.flow>0&&(q.gl=(q.gl||0)-dt)<0){q.gl=.16/(.6+q.flow*.6);Au.play('glug',l)}
    Au.set(l,Math.min(1,q.flow)*.9,d=='beer'?Math.min(1,q.flow*.8+q.foam/S.V1):0,0);
    // 기회는 한 번. 손을 떼면 끝이고, 거품과 남은 방울이 다 내려온 뒤에 매겨요
    if(!q.done&&(!on&&q.held>=POUR.tap||q.puddle>.7))q.done=true;
    if(q.done&&q.pg==null&&q.flow<.04&&(d!='beer'||q.pend<S.V1*.012))judge(q);
    if(q.redo&&(q.redo-=dt)<=0){Object.assign(q,{redo:0,liq:0,foam:0,pend:0,flow:0,tilt:0,held:0,ht:0,used:false,done:false,pg:null,spilt:0,puddle:0,drip:[],hold:false,left:POUR.time});Au.play('grab')}
    if(q.left<=0){handOver(q);return}}
  if(q.st=='slide'){const a=POUR.slide.mu;q.v=Math.max(0,q.v-a*dt);q.x+=q.v*dt;Au.set(0,0,0,clamp(q.v/1400,0,1));q.sv+=(-q.slosh*130-q.sv*5+(q.v>0?3.2:0))*dt;q.slosh+=q.sv*dt;
    if(q.x>POUR.slide.end){q.st='fall';q.t=0;q.vy=0;return}
    if(q.v<=0){Au.set(0,0,0,0);const e=Math.abs(q.x-q.gx);q.sg=e<POUR.slide.ok?2:e<POUR.slide.near?1:0;Au.play('stop');q.sv-=2;q.st='end';q.t=0;finish(q)}return}
  if(q.st=='fall'){q.x+=q.v*dt+120*dt;q.vy+=1700*dt;q.fy=(q.fy||0)+q.vy*dt;q.fr=(q.fr||0)+dt*5;if(q.fy>190&&!q.br){q.br=1;Au.play('crash');shake=20;puff(Math.min(q.x,1570),600,26,['#e6fff8','#cfe6e0',LIQ[d][0]],{up:1,v:520,r:12,k:'shard'});q.sg=-1;q.st='end';q.t=0;finish(q)}return}
  if(q.st=='end'){q.sv+=(-q.slosh*130-q.sv*7)*dt;q.slosh+=q.sv*dt;if(q.sg>=0){if(q.t>.35){const u=clamp((q.t-.35)/.3,0,1);q.x=lerp(q.x,q.gx-20,u*.3);q.lift=u;if(!q.gu&&u>=1){q.gu=1;Au.play('gulp')}if(q.gu){const f=1-Math.min(1,dt*4.5);q.liq*=f;q.foam*=f}}if(q.t>1.15&&!q.ah){q.ah=1;Au.play('aah');Au.play('coin');q.joy=1;puff(q.gx,CY-20,8+q.m*8|0,['#ffd23c','#ffb43a'],{up:1,v:460,r:14,k:'coin',t:1.1})}}
    if(q.t>(q.sg<0?1.2:1.75)){const r={drink:d,pour:q.pg,slide:q.sg,mult:q.m,glass:q.k};close();q.p.onDone&&q.p.onDone(r)}}}
function handOver(q){close();q.p.onDone&&q.p.onDone({drink:q.d,auto:true,mult:1,pour:-1,slide:-1,glass:q.k})}
// 술마다 처음 따르는 한 잔은 연습 잔이라, 딱이 아니면 한 번 더 따라요
function judge(q){const[n,s]=grade(q),y=q.S.y(1,YB)-60;q.pg=n;if(n<2&&!store.prac[q.d]){store.prac[q.d]=1;save();q.redo=1.5;sign('연습 잔이에요',q.x+90,y-50,'#fff3cf',66);sign(s+' 이번엔 진짜!',q.x+90,y+30,'#ff9a7a',46);Au.play('meh');return}store.prac[q.d]=1;save();
  sign(s,q.x+60,y,['#ff9a7a','#fff3cf','#ffd23c'][n],n==2?96:62);
  if(n==2){Au.play('ding');freeze=.09;ring(q.x,y+80,190,'#ffd23c',18);puff(q.x,y+80,14,['#ffd23c','#fff3cf'],{v:420,r:15,k:'star',gy:300});shake=6;const b=store.perf;store.perf++;save();const nk=Object.keys(PGLASS).find(k=>PGLASS[k].at>b&&PGLASS[k].at<=store.perf);if(nk){q.unlock=nk;store.eq[PGLASS[nk].drink]=nk;save()}}else Au.play(n?'good':'meh')}
function launch(q){q.v=Math.sqrt(2*POUR.slide.mu*Math.max(60,q.pull*POUR.slide.gain));skip.hidden=true;q.st='slide';q.t=0;q.sv=-3;q.flow=0}
function finish(q){const b=PGLASS[q.k].bonus;q.m=q.sg<0?POUR.broke:POUR.mult[q.pg]+POUR.slideAdd[q.sg]+b;const both=q.pg==2&&q.sg==2;if(q.sg<0){sign('와장창!',1440,CY-120,'#a8ecff',80)}else{sign(['에구, 멀다','좋아요','착!'][q.sg],q.x,CY-190,['#ff9a7a','#fff3cf','#ffd23c'][q.sg],q.sg==2?92:58);if(q.sg==2){ring(q.x,YB,170,'#ffd23c');freeze=.08}if(both){Au.play('great');shake=14;puff(q.x,CY-80,34,['#ffd23c','#fff3cf','#ffb43a'],{v:640,r:20,k:'star',gy:500,t:1.2})}}
  pop={s:both?'완벽한 한 잔!':'',v:'값 '+(Math.round(q.m*100)/100)+'배'+(q.p.base?`  +${Math.round(q.p.base*q.m)}`:''),t:0,c:both?'#ffd23c':'#fff3cf',nk:q.unlock};if(q.unlock)setTimeout(()=>Au.play('unlock'),500)}
function guestAt(q){const n='man'+q.guest,s=.5,u=q.st=='in'?clamp(q.t/.35,0,1):1,b=q.joy?Math.abs(Math.sin(q.t*11))*20:0,k=q.lift||0;im(n,q.gx+(1-u)*300,CY-350-b+(q.sg==0&&q.st=='end'?8:0),s,{ox:500,oy:A[n]?A[n][1]:0,rot:Math.sin(T*1.6)*.01-(k&&!q.joy?.06:0)})}
function drawOrder(q){const S=q.S,d=q.d,gx=q.gx;const u=q.st=='in'?clamp(q.t/.35,0,1):1;
  guestAt(q);im('capy',165,CY+190+Math.sin(T*1.8)*3,.42,{ox:690,oy:1226,sy:1+Math.sin(T*1.8)*.008});im('counter',0,CY);
  // 손님 앞 받침: 딱 구간과 좋아요 구간
  g.save();g.globalAlpha=.32;g.fillStyle='#7a2230';g.beginPath();g.ellipse(gx,YB+2,POUR.slide.near+36,30,0,0,7);g.fill();g.globalAlpha=1;g.beginPath();g.ellipse(gx,YB+2,POUR.slide.ok+34,20,0,0,7);ink(g,8);g.fillStyle='#e0b045';g.fill();g.beginPath();g.ellipse(gx,YB+1,POUR.slide.ok+16,12,0,0,7);g.strokeStyle='#7a2230';g.lineWidth=5;g.stroke();g.restore();
  // 주문 말풍선: 이만큼 따라 달라는 본보기
  if(q.st=='in'||q.st=='pour'||q.st=='pull'){const bx=gx+(gx>1250?-205:205),by=150;g.save();g.translate(bx,by);g.scale(u,u);g.beginPath();g.ellipse(0,0,100,112,0,0,7);ink(g,12);g.fillStyle='#fff7e0';g.fill();const f=q.left/q.max;g.beginPath();g.ellipse(0,0,91,103,0,-1.57,-1.57+6.283*f);g.strokeStyle=f>.35?'#7fc060':'#ff5a30';g.lineWidth=11;g.lineCap='butt';g.stroke();const m=(q.tgt[0]+q.tgt[1])/2,sc=(d=='whiskey'?108:132)/(S.G.H+(S.G.stem||0)+20);glass(g,q.k,S.G.handle?-10:0,d=='whiskey'?72:70,{liq:d=='beer'?.8:m,top:m,ice:1},sc);if(q.lab)txt(q.lab,0,-68,30,INK,{flat:1});g.restore()}
  if(q.puddle){g.save();g.globalAlpha=.8;g.fillStyle=LIQ[d][0];g.beginPath();g.ellipse(SX,YB+6,70+q.puddle*90,16+q.puddle*8,0,0,7);g.fill();g.restore()}
  // 따르는 도구
  const y0=245,flow=Math.min(1.5,q.flow),yl=S.y(Math.min(1,q.S.level(q.liq)),YB);const pour=(x,y,c)=>{if(flow<.02)return;const w=(d=='beer'?20:d=='wine'?14:11)*Math.sqrt(flow),b=S.G.opaque?S.y(1,YB)+6:yl;g.beginPath();g.moveTo(x-w/2,y);g.quadraticCurveTo(SX-w*.35,y+30,SX-w*.4+Math.sin(T*40)*1.5,b);g.lineTo(SX+w*.4+Math.sin(T*37)*1.5,b);g.quadraticCurveTo(SX+w*.5,y+30,x+w/2,y);ink(g,7);g.fillStyle=c[0];g.fill();g.beginPath();g.moveTo(SX-w*.1,y+24);g.lineTo(SX-w*.1,b);g.strokeStyle=c[2];g.lineWidth=w*.25;g.stroke()};
  const sl=q.st=='pull'?-q.pull:0,gl=q.x+sl;const bot=()=>{if(d=='beer')return;const wine=d=='wine',a=lerp(wine?.75:.85,wine?1.98:2.05,q.tilt),nx=SX-lerp(120,22,q.tilt),ny=lerp(200,wine?232:226,q.tilt);if(q.st=='pour')pour(nx+6,ny+4,LIQ[d]);im(wine?'winebottle':'decanter',nx,ny,wine?.86:.74,{ox:wine?110:150,oy:wine?72:76,rot:a})};
  if(q.st=='in'||q.st=='pour'||q.st=='pull'||q.st=='slide'){if(d=='beer'){pour(SX,y0-6,LIQ.beer);im('tap',SX-248,CY+20-420);im('lever',SX,138,.86,{ox:60,oy:150,rot:-q.flow*.75})}}
  // 당길 때 세기 눈금
  if(q.st=='pull'){g.save();const n=Math.round(q.pull/POUR.slide.pull*12);for(let i=0;i<12;i++){g.beginPath();g.moveTo(SX+90+i*26,YB+12);g.lineTo(SX+104+i*26,YB+22);g.lineTo(SX+90+i*26,YB+32);ink(g,i<n?12:7);if(i<n){g.strokeStyle=['#fff3cf','#ffd23c','#ff8a4a'][i/4.1|0];g.lineWidth=6;g.stroke()}}g.restore()}
  // 잔
  const L=top(q),st={liq:S.level(q.liq),top:L,slosh:q.slosh+(q.st=='pull'?-q.pull*.0004:0),wob:q.wob,bub:d=='beer'?q.bub:null,drip:q.drip,ice:1};
  if(!(q.st=='end'&&q.sg<0)){const lift=q.lift||0,yy=YB+(q.fy||0)-lift*(q.sg==null?0:150),fy=q.fy?1:0;g.save();g.globalAlpha=.35;if(!fy&&!lift){g.fillStyle=INK;g.beginPath();g.ellipse(gl+8,YB+4,S.G.stem?66:S.hwAt(0)+26,12,0,0,7);g.fill()}g.restore();const near=q.st=='pour'&&!q.used;glass(g,q.k,gl,yy,{...st,rot:(q.fr||0)+(q.st=='slide'?clamp(q.v/1400,0,1)*-.05:0)+lift*(q.joy?0:.5)*(q.gu?1:.4)},1,d);
    // 목표 금
    if(q.st=='pour'||q.st=='pull'){const[a,b]=q.tgt,w=S.hwAt(Math.min(1,(a+b)/2))+16,ya=S.y(a,YB),yb=S.y(b,YB),inz=L>=a&&L<=b;g.save();g.translate(gl,0);g.globalAlpha=inz?.55:.28;g.fillStyle='#ffd23c';if(!S.G.opaque||a>.9)g.fillRect(-w,yb,2*w,ya-yb);g.globalAlpha=1;for(const s of[-1,1]){const e=s*(w+6)+(s>0&&S.G.handle&&a<.9?0:0);g.beginPath();g.moveTo(e,(ya+yb)/2);g.lineTo(e+s*26,(ya+yb)/2-16);g.lineTo(e+s*26,(ya+yb)/2+16);g.closePath();ink(g,8);g.fillStyle=inz?'#ffd23c':'#e0b045';g.fill()}g.restore()}}
  if(q.st=='in'||q.st=='pour'||q.st=='pull')bot();
  const n=store.seen[d]||0,sv=store.seen.slide||0;let h='';if(q.st=='pour'){if(!q.used)h='기회는 한 번! '+{beer:'손을 떼면 끝이고, 거품은 그 뒤에도 올라와요',wine:'손을 떼면 끝이고, 병을 세우는 동안 조금 더 나와요',whiskey:'손을 떼면 끝이고, 오래 누를수록 콸콸 쏟아져요'}[d];else if(q.pg!=null&&!q.redo&&(sv<3||q.t>9)){h='잔을 잡고 왼쪽으로 당겼다가 놓으면 손님에게 가요';const a=(T*1.1)%1;g.save();g.globalAlpha=Math.sin(a*3.14);g.translate(SX+10-a*130,YB-40);g.beginPath();g.moveTo(60,-12);g.lineTo(0,-12);g.lineTo(0,-34);g.lineTo(-46,0);g.lineTo(0,34);g.lineTo(0,12);g.lineTo(60,12);g.closePath();ink(g,10);g.fillStyle='#ffd23c';g.fill();g.restore()}}hint(h)}
// ---------- 술 담그기 ----------
const BREW={
 // 포도 밟기: 오리가 통에 닿는 순간 누르기
 wine:{len:9,init:q=>Object.assign(q,{ph:0,n:0,sp:.95,juice:0,sq:0,gr:Array.from({length:34},()=>[rnd(-225,225),rnd(-10,34),rnd(20,30),rnd(0,6)])}),
  press(q){const e=Math.min(q.ph,1-q.ph)/q.sp;if(q.lock)return;q.lock=1;const s=e<.075?2:e<.16?1:0;q.sum+=s/2;q.sq=.22;q.juice+=[.02,.08,.125][s];Au.play('squish',s);sign(['삐끗','찰박','철퍽!'][s],1080,190,['#ff9a7a','#fff3cf','#ffd23c'][s],s==2?84:56);if(s){puff(800,360,s*12,LIQ.wine.concat('#a878b4'),{up:1,v:300+s*160,r:14,k:'ink'});shake=s*5}},
  step(q,dt){const b=q.ph;q.ph+=dt*q.sp;q.sq=Math.max(0,q.sq-dt);if(b<.5&&q.ph>=.5){if(q.n>0&&!q.lock)sign('놓쳤다',1080,190,'#ff9a7a',50);q.lock=0;Au.play('boing')}if(q.ph>=1){q.ph-=1;q.n++;q.sp+=.075;if(!q.lock)Au.play('thump')}if(q.n>q.len&&q.ph>.3)end(q,q.sum/q.len)},
  draw(q){const y=Math.sin(q.ph*3.1416),Y=360-y*165,s=q.sq>0?1-q.sq*1.1:1+y*.04;im('counter',0,CY);const jy=lerp(420,350,Math.min(1,q.juice));g.save();g.beginPath();g.ellipse(800,360,272,56,0,0,7);ink(g,12);g.fillStyle='#3a1a12';g.fill();g.clip();g.fillStyle=LIQ.wine[0];g.beginPath();g.ellipse(800,jy+24,270,52,0,0,7);g.fill();for(const[a,b,r,k]of q.gr){const rr=r*(1-Math.min(.75,q.juice*.75));g.beginPath();g.arc(800+a,364+b*.9-Math.abs(a)*.04,rr,0,7);ink(g,6);g.fillStyle=k>3?'#74407f':'#8c5298';g.fill();g.beginPath();g.arc(800+a-rr*.3,358+b*.9,rr*.24,0,7);g.fillStyle='#e6c8ee';g.fill()}g.restore();
   im('duck',800,Y+26,.3,{ox:640,oy:1246,sy:s,sx:2-s});g.save();g.beginPath();g.rect(500,372,600,300);g.clip();im('tub',800,560,1.02,{ox:300,oy:240});g.restore();
   // 발이 닿는 때를 알려 주는 고리
   const e=Math.min(q.ph,1-q.ph);g.beginPath();g.ellipse(800,372,120+y*210,30+y*52,0,0,7);g.strokeStyle=e<.09?'#ffd23c':'#fff3cf';g.globalAlpha=.85-y*.6;g.lineWidth=9;g.stroke();g.globalAlpha=1;meter(q,Math.min(1,q.n/q.len));if(q.n<2)hint('오리 발이 포도에 닿는 순간 누르세요')}},
 // 통 누르기: 부풀어 오르는 뚜껑을 눌러 거품을 가두기
 beer:{len:11,init:q=>Object.assign(q,{bs:[0,1,2].map(i=>({i,h:0,on:0,w:.5+i*.9,sq:0})),tt:0,hit:0,all:0}),
  press(q,x,y,key){let b=key!=null?q.bs[key]:x==null?[...q.bs].sort((a,b)=>b.h-a.h)[0]:q.bs.find(b=>Math.abs(x-(400+b.i*400))<175);if(!b)return;b.sq=.2;if(!b.on){Au.play('tick');return}const s=b.h>.62?2:b.h>.28?1:0;q.hit+=s/2+(s?0:.2);b.on=0;b.w=rnd(.25,.9)*(1-q.tt/22);b.h=0;Au.play('thump');sign(['성급해요','꾹','꾸욱!'][s],400+b.i*400,150,['#ff9a7a','#fff3cf','#ffd23c'][s],s==2?76:54);shake=3+s*3;puff(400+b.i*400,250,6+s*7,['#fffaf0','#fbf0d2'],{up:1,v:340,r:14,k:'ink'})},
  step(q,dt){q.tt+=dt;for(const b of q.bs){b.sq=Math.max(0,b.sq-dt);if(!b.on){if((b.w-=dt)<=0&&q.tt<q.len-1.2){b.on=1;q.all++}}else{b.h+=dt*(.62+q.tt*.045);if(b.h>=1){b.on=0;b.h=0;b.w=rnd(.4,1);Au.play('burst');shake=12;sign('푸화악',400+b.i*400,150,'#ff9a7a',66);puff(400+b.i*400,240,34,['#fffaf0','#fbf0d2','#f0b22c'],{up:1,v:620,r:20,k:'ink'})}}}if(q.tt>q.len&&!q.bs.some(b=>b.on))end(q,q.hit/Math.max(1,q.all))},
  draw(q){im('counter',0,CY);for(const b of q.bs){const x=400+b.i*400,j=b.h>.62?Math.sin(T*50)*4*b.h:0,s=b.sq?1-b.sq*.5:1+b.h*.05;im('barrelf',x+j,YB+14,.98,{ox:150,oy:310,sy:s,sx:2-s});const y=YB+14-270*.98*s,up=b.h*74;if(b.h>0){g.beginPath();g.moveTo(x-74+j,y+2);for(let i=0;i<5;i++){const a=x-74+j+i*29.6;g.quadraticCurveTo(a+15,y-up*1.1-10-(i%2)*8,a+29.6,i==4?y+2:y-up*.8)}g.closePath();ink(g,9);g.fillStyle='#fffaf0';g.fill()}g.save();g.translate(x+j,y-up*.92-4);g.rotate(Math.sin(T*22+b.i)*.09*b.h);g.beginPath();g.ellipse(0,0,88,20,0,0,7);ink(g,11);g.fillStyle=b.h>.62?'#ffb43a':'#bf8d56';g.fill();g.beginPath();g.roundRect(-15,-32,30,28,7);ink(g,9);g.fillStyle='#7a2230';g.fill();g.restore();if(b.h>.62)txt('!',x+118,y-60,70,'#ff7a4a',{rot:.12})}meter(q,Math.min(1,q.tt/q.len));if(q.tt<2.6)hint('뚜껑이 붉게 솟으면 통을 눌러 거품을 가두세요')}},
 // 증류기 불: 누르면 오르고 떼면 내려가는 바늘을 초록 구간에
 whiskey:{len:10,init:q=>Object.assign(q,{tt:0,a:.3,va:0,z:.4,in:0,dr:0}),press(q){Au.play('lever')},
  step(q,dt){q.tt+=dt;q.va+=(q.hold?1.5:-1.25)*dt;q.va*=1-dt*1.5;q.a+=q.va*dt;if(q.a<0){q.a=0;q.va=0}if(q.a>1){q.a=1;q.va=0}q.z=.5+.27*Math.sin(q.tt*.85-.4)+.09*Math.sin(q.tt*2.3);const ok=Math.abs(q.a-q.z)<.115;q.ok=ok;if(ok){q.in+=dt;if((q.dr-=dt)<0){q.dr=.24;Au.play('drip');parts.push({k:'ink',x:952,y:395,vx:0,vy:60,gy:700,r:10,c:'#ffc25a',t:0,m:.42,a:0})}}if(q.a>.93&&Math.random()<dt*20)puff(870,120,2,['#fff','#e8e0d0'],{up:1,v:260,gy:-80,r:20,k:'steam'});Au.set(.2+q.a*.6,q.hold?.35:.12,0,0);if(q.tt>q.len)end(q,q.in/q.len*1.12)},
  draw(q){im('counter',0,CY);const jx=q.a>.9?Math.sin(T*60)*4:0;im('still',860+jx,CY+40,.72,{ox:300,oy:640});for(let i=0;i<5;i++){const h=(30+q.a*90)*(1+.2*Math.sin(T*13+i*2)),x=768+i*36;for(const[k,c]of[[1,'#e8441a'],[.68,'#ff9a1e'],[.36,'#ffe87a']]){g.beginPath();g.moveTo(x-20*k,CY+44);g.quadraticCurveTo(x-24*k,CY+44-h*.5*k,x,CY+44-h*k);g.quadraticCurveTo(x+24*k,CY+44-h*.5*k,x+20*k,CY+44);if(k==1)ink(g,7);g.fillStyle=c;g.fill()}}
   glass(g,'rocks',975,YB+10,{liq:q.in/q.len*.8,top:q.in/q.len*.8,ice:0},.72,'whiskey');
   // 큰 압력계
   g.save();g.translate(440,330);g.beginPath();g.arc(0,0,172,0,7);ink(g,16);g.fillStyle='#cf9a35';g.fill();g.beginPath();g.arc(0,0,144,0,7);ink(g,9);g.fillStyle='#fff3cf';g.fill();const an=v=>2.35+v*4.71;g.lineCap='butt';g.lineWidth=32;g.strokeStyle='#e0c89a';g.beginPath();g.arc(0,0,112,an(0),an(1));g.stroke();g.strokeStyle='#e8441a';g.beginPath();g.arc(0,0,112,an(.92),an(1));g.stroke();g.strokeStyle=q.ok?'#7fc060':'#5f9a4a';g.beginPath();g.arc(0,0,112,an(clamp(q.z-.115,0,1)),an(clamp(q.z+.115,0,1)));g.stroke();g.rotate(an(q.a));g.beginPath();g.moveTo(-26,-9);g.lineTo(124,0);g.lineTo(-26,9);g.closePath();ink(g,8);g.fillStyle='#b02c34';g.fill();g.beginPath();g.arc(0,0,17,0,7);ink(g,7);g.fillStyle='#55595a';g.fill();g.restore();meter(q,Math.min(1,q.tt/q.len));if(q.tt<3)hint('누르면 불이 세지고 떼면 약해져요. 바늘을 초록 칸에 두세요')}},
};
function meter(q,u){g.beginPath();g.roundRect(500,CY+118,600,24,12);ink(g,8);g.fillStyle='#3a1a18';g.fill();g.beginPath();g.roundRect(502,CY+120,596*u,20,10);g.fillStyle=LIQ[q.d][0];g.fill()}
function brew(p){const q={mode:'brew',st:'play',len:BREW[p.drink].len,t:0,p,d:p.drink,sum:0,hold:false};BREW[p.drink].init(q);open(q);Au.play('cork')}
function end(q,s){if(q.st!='play')return;skip.hidden=true;q.st='done';q.t=0;q.stars=s>.78?3:s>.5?2:1;Au.silence();Au.play(q.stars==3?'great':'good');if(q.stars==3){shake=12;puff(800,300,40,['#ffd23c','#fff3cf','#ffb43a'],{v:700,r:20,k:'star',gy:500,t:1.3})}}
function drawBrew(q){BREW[q.d].draw(q);if(q.st=='done'){g.fillStyle='#17110c88';g.fillRect(0,0,PW,PH);txt(['','시큼하지만 마실 만해요','제법 잘 익었어요','특급 '+NAME[q.d]+'!'][q.stars],800,210,q.stars==3?96:66,q.stars==3?'#ffd23c':'#fff3cf',{sc:Math.min(1,q.t*5)});for(let i=0;i<3;i++){const u=clamp((q.t-.2-i*.2)*5,0,1);if(u)star(660+i*140,350,56*u*(1+Math.sin(u*3.14)*.4),i<q.stars?'#ffd23c':'#6a5a4a',Math.sin(i*2)*.15)}}}
// ---------- 돌리기 ----------
function step(dt){if(!o)return;T+=dt;shake=Math.max(0,shake-dt*50);if(freeze>0){freeze-=dt;return}if(pop)pop.t+=dt;
  for(const p of parts){p.t+=dt;p.vy+=p.gy*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*5}parts=parts.filter(p=>p.t<p.m);
  if(o.mode=='mini'){MINI43.step(o,dt);return}if(o.mode=='order'){o.idle=o.hold||o.st!='pour'?0:(o.idle||0)+dt;stepOrder(o,dt)}else if(o.st=='play')BREW[o.d].step(o,dt);else if((o.t+=dt)>2){const q=close();q.p.onDone&&q.p.onDone({drink:q.d,stars:q.stars})}}
function fit(k){K=clamp(k,.7,1.5);cv.width=PW*K;cv.height=PH*K}
function draw(){if(!o)return;const s=CALM?0:shake;g.setTransform(K,0,0,K,rnd(-s,s)*K*.5,rnd(-s,s)*K*.5);im('bg',0,0);g.fillStyle='#120a1866';g.fillRect(-30,-30,PW+60,PH+60);if(o.mode=='mini')MINI43.draw(o);else if(o.mode=='order')drawOrder(o);else drawBrew(o);if(!o)return;
  for(const p of parts){const u=p.t/p.m,a=u<.6?1:(1-u)/.4;g.save();g.globalAlpha=a;if(p.k=='ring'){g.beginPath();g.arc(p.x,p.y,p.r*(.2+.8*Math.sqrt(u)),0,7);g.strokeStyle=p.c;g.lineWidth=p.w*(1-u);g.stroke()}else if(p.k=='txt'){const z=u<.1?.5+u*8:u<.18?1.3-(u-.1)*3.75:1;txt(p.s,clamp(p.x,140,1460),Math.max(60,p.y),p.z,p.c,{sc:z,rot:-.05})}else if(p.k=='star')star(p.x,p.y,p.r*(1-u*.5),p.c,p.a);else if(p.k=='coin'){g.beginPath();g.arc(p.x,p.y,p.r,0,7);ink(g,7);g.fillStyle='#f09a1e';g.fill();g.beginPath();g.ellipse(p.x+4,p.y-p.r,7,4,-.5,0,7);g.fillStyle='#5f9a2c';g.fill()}else if(p.k=='steam'){g.globalAlpha=a*.4;g.beginPath();g.arc(p.x,p.y,p.r*(1+u),0,7);g.fillStyle=p.c;g.fill()}else if(p.k=='shard'){g.translate(p.x,p.y);g.rotate(p.a);g.beginPath();g.moveTo(-p.r,p.r*.6);g.lineTo(0,-p.r);g.lineTo(p.r,p.r*.5);g.closePath();ink(g,5);g.fillStyle=p.c;g.fill()}else{g.beginPath();g.arc(p.x,p.y,p.r*(1-u*.5),0,7);ink(g,5);g.fillStyle=p.c;g.fill()}g.restore()}
  if(pop){const z=Math.min(1,pop.t*6);if(pop.s)txt(pop.s,800,88,84,pop.c,{sc:z*(1+.04*Math.sin(T*9))});txt(pop.v,800,pop.s?172:100,56,'#ffd23c',{sc:z});if(pop.nk&&pop.t>.5){const u=Math.min(1,(pop.t-.5)*5),G=PGLASS[pop.nk];g.save();g.translate(410,250);g.scale(u,u);g.beginPath();g.roundRect(-180,-140,360,280,26);ink(g,12);g.fillStyle='#f4e6c0';g.fill();txt('새 잔을 얻었어요',0,-104,30,'#7a2230',{flat:1});glass(g,pop.nk,0,72,{liq:0,top:0},150/(G.H+(G.stem||0)+20));txt(G.name,0,110,30,INK,{flat:1});g.restore()}}
  // 창틀: 위쪽이 거리 싸움과 이어지는 경계
  g.setTransform(K,0,0,K,0,0);g.fillStyle=INK;g.fillRect(0,0,PW,16);g.fillStyle='#cf9a35';g.fillRect(0,3,PW,8);g.fillStyle='#fff0a6';g.fillRect(0,3,PW,2)}
// ---------- 조작 ----------
function down(x,y){if(!o)return;Au.init();if(o.mode=='mini')return MINI43.down(o,x,y);if(o.mode=='brew'){if(o.st=='play'){o.hold=true;BREW[o.d].press(o,x,y)}else if(o.t>.9)o.t=9;return}
  if(o.st!='pour')return;if(o.pg!=null&&!o.redo&&Math.abs(x-SX)<S_w(o)&&y>o.S.y(1.1,YB)-20){o.st='pull';o.px=x;o.pull=0;Au.play('grab');return}
  if(o.done)return;o.hold=true;Au.play(o.d=='beer'?'lever':'cork')}
const S_w=q=>Math.max(100,q.S.hwAt(.5)+(q.S.G.handle?80:46));
function move(x,y){if(o&&o.mode=='mini')return MINI43.move(o,x,y);if(o&&o.st=='pull')o.pull=clamp(o.px-x,0,POUR.slide.pull)}
function up(){if(!o)return;if(o.st=='pull'){if(o.pull<18){o.st='pour';o.pull=0}else{store.seen.slide=(store.seen.slide||0)+1;o.x=SX-o.pull;const need=o.pull*POUR.slide.gain+o.pull;launch(o);o.v=Math.sqrt(2*POUR.slide.mu*need)}}o.hold=false}
function press(k,on){if(!o)return false;if(o.mode=='mini'){if(k=='Escape'){if(on&&!skip.hidden)skip.onclick();return true}return MINI43.key(o,k,on)}if(k==' '){if(on&&!handDown){handDown=true;if(o.mode=='brew')down();else if(o.st=='pour'&&!o.done){o.hold=true;Au.init();Au.play(o.d=='beer'?'lever':'cork')}}if(!on){handDown=false;o.hold=false}return true}
  if(o.mode=='brew'&&o.d=='beer'&&on&&'123'.includes(k)&&o.st=='play'){BREW.beer.press(o,0,0,+k-1);return true}
  if(k=='Enter'&&o.mode=='order'){if(on&&o.st=='pour'&&o.pg!=null&&!o.redo){o.st='pull';o.px=0;o.kp=1}else if(!on&&o.st=='pull')up();return true}
  if(k=='Escape'&&on&&!skip.hidden){skip.onclick();return true}return true}
function init(p){toLocal=p.toLocal;box=document.createElement('div');box.id='pour';box.hidden=true;box.innerHTML='<canvas></canvas><button></button>';p.parent.append(box);cv=box.firstChild;g=cv.getContext('2d');skip=box.lastChild;
  cv.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{cv.setPointerCapture(e.pointerId)}catch(x){}down(...toLocal(e))});cv.addEventListener('pointermove',e=>{const[x,y]=toLocal(e);move(x,y);cv.style.cursor=o&&o.st=='pull'?'grabbing':o&&o.mode=='order'&&o.st=='pour'&&o.pg!=null&&!o.redo&&Math.abs(x-SX)<S_w(o)&&y>o.S.y(1.1,YB)-20?'grab':'pointer'});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,up);
  skip.onclick=()=>{const q=o;if(!q||q.st=='slide'||q.st=='fall'||q.st=='end'||q.st=='done')return;close();q.p.onSkip&&q.p.onSkip()};fit(1);
  return Promise.all(Object.entries({...window.POUR_ART,...window.MINI_ART}).map(([n,a])=>new Promise(r=>{const i=new Image();A[n]=a;i.onload=()=>{a.i=i;r()};i.onerror=r;i.src=a[4]})))}
// 키보드로 당기는 동안 힘이 차올라요
const step2=dt=>{if(o&&o.st=='pull'&&o.kp){o.pull=Math.min(POUR.slide.pull,o.pull+dt*170)}step(dt)};
const NAME0={...NAME},LIQ0={...LIQ};
const skin=q=>{for(const d in NAME0){const v=q[d]||{};NAME[d]=v.n||NAME0[d];LIQ[d]=v.c||LIQ0[d]}};
const mini=p=>{const q={mode:'mini',st:'play',t:0,tt:0,p,d:p.shelf,k:p.drink,guest:p.guest??0,hold:false,ax:0,x:800,y:300};open(q);MINI43.init(q);Au.init();Au.play('cork')};
const kit={get g(){return g},get T(){return T},get parts(){return parts},LIQ,A,im,txt,puff,ring,sign,star,ink,glass,hint,Au,CY,YB,PW,PH,INK,quake:v=>{shake=Math.max(shake,v)},stop:v=>{freeze=v},close,hideSkip(){skip.hidden=true}};
return{mini,kit,init,skin,order,brew,step:step2,draw,fit,press,down,move,up,close,glass,get active(){return !!o},get cur(){return o},store,save,has,mute:Au.mute,sound:Au,top:()=>o?top(o):0}})();
