// 문 닫은 뒤 증류기. game/build.py가 놀이터 코드를 묶어 만든 파일이라, 고칠 때는 원본을 고치고 다시 묶어요
const Still=(()=>{
// 소리는 전부 코드로 만들어요. 파일 없음.
const Snd=(()=>{let ac,out,mus,on=true,mo=true,noise,timer=null,next=0,step=0,mode='day';
 function init(){if(ac){ac.resume();return}try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);out=ac.createGain();out.gain.value=on?.55:0;out.connect(cp);{const n=ac.sampleRate*1.1|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2}const cv=ac.createConvolver(),wet=ac.createGain();cv.buffer=b;wet.gain.value=.16;out.connect(cv);cv.connect(wet);wet.connect(cp)}mus=ac.createGain();mus.gain.value=mo?.3:0;mus.connect(cp);
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  next=ac.currentTime+.1;timer=setInterval(music,60)}
 const env=(g,t,a,v,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
 function tone(f,d,o={}){if(!ac)return;const{v=.3,type='sine',to=0,at=0,a=.004,dst=out}=o,t=Math.max(ac.currentTime,o.t||0)+at,x=ac.createOscillator(),g=ac.createGain();x.type=type;x.frequency.setValueAtTime(f,t);if(to)x.frequency.exponentialRampToValueAtTime(to,t+d);env(g,t,a,v,d);x.connect(g).connect(dst);x.start(t);x.stop(t+a+d+.05)}
 function hiss(d,o={}){if(!ac)return;const{v=.3,f=2000,to=0,q=1,type='bandpass',at=0,a=.004,dst=out}=o,t=Math.max(ac.currentTime,o.t||0)+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);env(g,t,a,v,d);s.connect(b).connect(g).connect(dst);s.start(t,Math.random());s.stop(t+a+d+.05)}
 const last={};const r=(a,b)=>a+Math.random()*(b-a);
 const FX={
  pop(){tone(r(380,460),.09,{to:900,v:.35});hiss(.05,{f:3000,v:.2})},
  shoot(){tone(r(500,620),.06,{to:200,v:.12,type:'triangle'});hiss(.03,{f:2400,v:.1})},
  hit(){hiss(.06,{f:r(700,1000),v:.18,q:2});tone(r(150,190),.07,{to:80,v:.16})},
  slap(){hiss(.08,{f:900,v:.4,q:.8});tone(130,.12,{to:60,v:.4})},
  soda(){hiss(.28,{f:5000,to:1800,v:.2,q:.7})},
  punch(){tone(160,.22,{to:42,v:.7});hiss(.12,{f:600,v:.5,q:.6})},
  splat(){hiss(.18,{f:1200,to:250,v:.4,q:1.5});tone(300,.12,{to:90,v:.25,type:'square'})},
  glass(){for(let i=0;i<6;i++)tone(r(2200,5200),r(.05,.2),{v:.1,at:i*.018,type:'triangle'});hiss(.12,{f:6000,v:.25})},
  foam(){tone(90,.4,{to:38,v:.8});hiss(.9,{f:4200,to:1200,v:.35,q:.5})},
  fire(){hiss(.9,{f:500,to:1400,v:.5,q:.5});tone(70,.5,{to:40,v:.5})},
  wave(){hiss(.8,{f:350,to:1600,v:.5,q:.7})},
  coin(){tone(988,.08,{v:.2,type:'square'});tone(1319,.3,{v:.2,type:'square',at:.07})},
  clink(){tone(2637,.5,{v:.16});tone(3951,.35,{v:.1,at:.01});tone(5274,.2,{v:.05})},
  pour(){for(let i=0;i<9;i++)tone(r(400,520)+i*50,.06,{v:.1,at:i*.045})},
  brew(){for(let i=0;i<4;i++)hiss(.06,{f:3400,v:.22,at:i*.1,q:3})},
  done(){tone(420,.09,{to:950,v:.4});tone(1568,.3,{v:.12,at:.08})},
  gulp(){for(let i=0;i<3;i++)tone(190+i*30,.1,{to:110,v:.4,at:i*.13})},
  combo(){[523,659,784,1047,1319].forEach((f,i)=>{tone(f,.5,{v:.16,type:'triangle',at:i*.06});tone(f/2,.4,{v:.1,type:'sawtooth',at:i*.06})});hiss(.6,{f:7000,v:.15,at:.24})},
  evolve(){for(let i=0;i<14;i++)tone(262*2**(i/7),.12,{v:.11,type:'square',at:i*.045});[784,988,1175,1568].forEach(f=>tone(f,1.2,{v:.12,type:'triangle',at:.66}));tone(60,.6,{v:.7,to:35,at:.66});hiss(1,{f:6000,v:.2,at:.66})},
  chain(){[659,988,1319,1976].forEach((f,i)=>tone(f,.35,{v:.17,type:'square',at:i*.045}));tone(110,.3,{v:.6,to:45});hiss(.35,{f:5200,to:1500,v:.3})},
  tally(){[784,1047,1319].forEach((f,i)=>tone(f,.4,{v:.16,type:'triangle',at:i*.07}))},heart(){tone(880,.12,{v:.18});tone(1175,.3,{v:.18,at:.1})},roots(){tone(55,.7,{v:.9,to:30});hiss(.6,{f:300,v:.6,q:.5})},
  pick(){tone(700,.05,{v:.12,to:900})},drop(){tone(240,.08,{v:.25,to:140})},no(){tone(170,.12,{v:.2,type:'square'});tone(130,.18,{v:.2,type:'square',at:.1})},
  ing(){tone(r(900,1100),.09,{to:1500,v:.13})},
  bell(){for(let i=0;i<6;i++){tone(1760,.35,{v:.16,at:i*.11});tone(2794,.25,{v:.09,at:i*.11})}},
  cans(){for(let i=0;i<7;i++)tone(r(700,1500),.06,{v:.15,type:'square',at:i*.05})},
  ko(){tone(420,.5,{to:80,v:.35,type:'triangle'})},wall(){tone(80,.25,{to:40,v:.7});hiss(.2,{f:400,v:.5})},
  start(){[392,523,659,784].forEach((f,i)=>tone(f,.35,{v:.16,type:'triangle',at:i*.12}))},
  sip(){for(let i=0;i<4;i++){tone(r(170,200)+i*22,.11,{to:95,v:.5,at:.24+i*.15});hiss(.07,{f:900+i*120,v:.16,q:5,at:.24+i*.15})}tone(300,.3,{to:520,v:.14,type:'triangle',at:.88});hiss(.4,{f:2600,to:900,v:.16,q:.8,at:.88})},
  splash(){hiss(.5,{f:500,to:2400,v:.55,q:.5});hiss(.9,{f:3000,to:700,v:.25,q:.7,at:.12});for(let i=0;i<8;i++)tone(r(320,900),.07,{to:r(900,1500),v:.12,at:.18+i*r(.04,.08)});tone(90,.3,{to:45,v:.6})},
  charge(){tone(110,.75,{to:880,v:.16,type:'sawtooth',a:.4});tone(165,.75,{to:1320,v:.1,type:'square',a:.45});hiss(.75,{f:400,to:5200,v:.24,q:2,a:.5})},
  whoomph(){tone(48,1.3,{to:26,v:1,a:.02});tone(140,.35,{to:34,v:.9});hiss(1.5,{f:180,to:1500,v:.85,q:.4,a:.09});hiss(.9,{f:2400,to:500,v:.4,q:.5,at:.05});[196,294,392,587].forEach((f,i)=>tone(f,1.4,{v:.12,type:'sawtooth',at:.1+i*.02}))},
  crackle(){for(let i=0;i<4;i++)hiss(r(.01,.03),{f:r(1500,5200),v:r(.08,.26),q:3,at:r(0,.15)});hiss(.2,{f:r(260,420),v:.16,q:.7})},
  toast(){[2093,3136,4699].forEach((f,i)=>{tone(f*r(.99,1.01),1.4,{v:.15/(i+1)});tone(f*1.503,.7,{v:.05,at:.012})});hiss(.02,{f:6500,v:.3});[523,659,784,1047].forEach((f,i)=>tone(f,.7,{v:.13,type:'triangle',at:.22+i*.09}));tone(131,.6,{v:.3,at:.22,type:'triangle'})},
  win(){[523,523,523,698,880,784,880,1047].forEach((f,i)=>tone(f,.4,{v:.18,type:'triangle',at:i*.15}))},
  lose(){[392,370,349,330].forEach((f,i)=>tone(f,.5,{v:.2,type:'sawtooth',at:i*.32,to:i==3?200:0}))},
  yawn(){tone(210,.55,{to:430,v:.22,type:'triangle'});tone(430,1.1,{to:130,v:.24,type:'triangle',at:.5});hiss(1.5,{f:700,v:.1,q:.6})},eoheung(){tone(300,.2,{to:420,v:.16,type:'triangle'});tone(420,.8,{to:170,v:.24,type:'triangle',at:.16});tone(210,.7,{to:95,v:.12,type:'sawtooth',at:.2});hiss(.9,{f:420,v:.14,q:.7})},rumble(){tone(130,.14,{to:100,v:.07,type:'triangle'})},laser(){tone(1200,.18,{to:700,v:.07,type:'sawtooth'})},freeze(){for(let i=0;i<4;i++)tone(r(3000,4500),.12,{v:.07,at:i*.03})},
 };
 // 스윙 재즈: 걷는 베이스, 브러시, 피아노. 밤에는 빨라지고 멜로디가 붙음
 const CH=[[36,[60,63,67,70]],[41,[60,63,65,69]],[34,[58,62,65,69]],[39,[58,62,63,67]],[38,[56,60,62,65]],[43,[55,59,62,65]],[36,[58,60,63,67]],[43,[56,59,63,65]]],HZ=n=>440*2**((n-69)/12),SC=[72,75,77,78,79,82,84,87];
 let mel=5;
 function music(){if(!ac||!mo)return;if(mode=='none'){next=ac.currentTime+.1;return}const bpm=mode=='night'?158:mode=='boss'?182:104,b=60/bpm;if(next<ac.currentTime-.5)next=ac.currentTime+.05;
  while(next<ac.currentTime+.25){const s=step%2,beat=(step>>1)%4,bar=(step>>3)%8,[root,ch]=CH[bar],t=next,o={t,dst:mus};
   if(!s){const w=[0,7,10,CH[(bar+1)%8][0]-root+(CH[(bar+1)%8][0]>root?-1:1)][beat];tone(HZ(root+(beat==2&&bar%2?3:w)),b*.8,{...o,v:.75,type:'triangle'});hiss(.05,{...o,f:7500,v:beat%2?.32:.16,q:.6});if(beat%2)hiss(.16,{...o,f:3500,v:.14,q:.4});if(mode!='day')tone(62,.12,{...o,to:42,v:beat%2?0.001:.6})}
   else if(beat%2)hiss(.04,{...o,f:8500,v:.2,q:.6});
   if((s&&beat==1)||(!s&&beat==3&&bar%2)||(s&&beat==3&&Math.random()<.4))ch.forEach(n=>tone(HZ(n),.22,{...o,v:.11,type:'triangle',a:.008}));
   if(mode!='day'&&Math.random()<(s?.34:.5)&&bar%4!=3){mel=Math.max(0,Math.min(7,mel+Math.round(r(-2.4,2.4))));tone(HZ(SC[mel]),b*(s?.3:.6),{...o,v:.12,type:mode=='boss'?'sawtooth':'square',a:.012})}
   next+=b*(s?.36:.64);step++}}
 // 다른 앱으로 가면 음악도 쉬어요
 document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
 return{init,tone,hiss,quiet(){if(ac)ac.suspend()},clock(){return ac&&ac.state=='running'?ac.currentTime:null},get lat(){return ac?(ac.outputLatency||ac.baseLatency||0):0},get music(){return mus},get state(){return ac?ac.state:'none'},voice(f){if(!ac||!on)return;tone(f,.055,{to:f*r(.86,1.12),v:.11,type:'triangle',a:.006});tone(f*2.02,.035,{v:.03,type:'square',a:.005})},play(n,gap=.04){if(!ac||!on)return;const t=ac.currentTime;if(t-(last[n]||0)<gap)return;last[n]=t;FX[n]&&FX[n]()},mode(m){mode=m},duck(s){if(!ac||!mo)return;const t=ac.currentTime;mus.gain.cancelScheduledValues(t);mus.gain.setValueAtTime(.05,t);mus.gain.linearRampToValueAtTime(.3,t+s+.8)},set(k,v){if(k=='sfx')on=v;else mo=v;if(out){out.gain.value=on?.55:0;mus.gain.value=mo?.3:0}}}})();

// 그림 목록. 이름: [왼쪽, 위, 너비, 높이] (게임 속 좌표). p_로 시작하면 바에서 쓰는 큰 그림
const ART={"p_man8g":[-3.3, 115.0, 1133.3, 1101.7],"p_man8j":[93.3, 146.7, 795.0, 1093.3],"p_man8":[158.3, 143.3, 761.7, 1096.7],"p_man4g":[108.3, -18.3, 768.3, 1230.0],"p_man4j":[133.3, 48.3, 726.7, 1191.7],"p_man4":[153.3, 193.3, 803.3, 1046.7],"p_man2g":[98.3, -58.3, 915.0, 1280.0],"p_man2j":[48.3, 38.3, 930.0, 1201.7],"p_man2":[151.7, 41.7, 775.0, 1198.3],"p_man0g":[-6.7, 68.3, 1003.3, 1131.7],"p_man0j":[160.0, 91.7, 706.7, 1148.3],"p_man0":[203.3, 146.7, 595.0, 1093.3],"grape":[167,108,1100,1208],"grape2":[168,0,1068,1228],"barley":[278,-144,922,1417],"barley2":[118,-132,1014,1359],"potato":[-82,59,1191,1159],"yam":[-123,-36,1295,1250],"oak":[47,-61,1253,1356],"oak2":[31,-225,1400,1456],"king3":[-574,-674,2674,2009],"olive2":[330,325,785,910],"corn":[131,0,1177,1212],"capy_base":[200,43,1053,1277],"duck_body":[70,7,1180,1277],"bab_body":[40,180,1020,947],"cat_body":[63,183,1100,1057],"ele_body":[107,-7,1233,1253],"axo_body":[90,37,1163,1200],"fla_body":[100,-17,1110,1037],"i_wine":[37,13,127,194],"i_beer":[14,4,181,200],"i_whiskey":[14,-6,181,219],"i_pop":[27,8,150,195],"i_coin":[17,14,167,173],"i_olive":[7,10,188,183],"i_grape":[23,-20,156,200],"r_brew":[0,0,560,300],"r_bar":[0,0,560,300],"sky":[0,0,2600,1160],"hills":[0,0,2600,700],"earth":[0,0,2800,340],"roof":[0,0,600,70],"wall":[0,0,55,300],"door":[0,65,62,239],"sign":[12,20,396,197],"lamp":[-55,-416,114,425],"crates":[16,71,300,246],"cork":[-60,-32,120,92],"star":[0,6,300,310],"p_bg":[0,0,1600,650],"p_counter":[0,2,1600,167],"p_tap":[58,34,218,398],"p_lever":[23,0,73,158],"p_winebottle":[50,65,123,386],"p_decanter":[5,70,294,344],"p_capy":[200,48,1050,1274],"p_duck":[72,3,1178,1281],"p_still":[11,35,569,694],"p_barrelf":[25,10,251,322],"p_tub":[10,51,578,223],"p_man1":[210,-24,579,1271],"p_man3":[183,71,757,1176],"p_man5":[176,9,764,1238],"p_man6":[179,2,714,1245],"p_man7":[250,-50,514,1298],"r_stage3a":[0,0,560,300],"r_brew3a":[0,0,560,300],"capy_b3":[0,0,355,186],"r_lounge2":[0,0,560,300],"f_bar3a":[0,0,560,187]};

// 잔 그림. 본 게임의 pour.js에서 그대로 가져왔어요
const GLASS={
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
const LIQ={beer:['#f0b22c','#b8690c','#ffe08a'],wine:['#8a1f3a','#4a0c1c','#cf5a78'],whiskey:['#d9821f','#7c3506','#ffc25a']};
const drawGlass=(()=>{const INK='#17110c',clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const tab={};
function shape(k){if(tab[k])return tab[k];const G=GLASS[k],p=G.pr,n=60,hw=[],V=[0];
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
      const surf=()=>{q.moveTo(-w,yl-sl*w+2);for(let i=-6;i<=6;i++)q.lineTo(i*w/6,yl+sl*i*w/6+Math.sin(i*1.2+now*9)*(s.wob||0)*5)};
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
  if(s.top>1){const h=(s.top-1)*G.H*1.5+8,r=S.top+4;const foam=s.top>s.liq+.004;q.beginPath();q.moveTo(-r,top+4);if(foam){const n=5;for(let i=0;i<n;i++){const a=-r+2*r*i/n,b=-r+2*r*(i+1)/n,m=(a+b)/2,hh=h*(1-(m/r)**2*.6);q.quadraticCurveTo(m,top-hh*2-Math.sin(now*4+i)*2,b,i==n-1?top+4:top-h*(1-(b/r)**2*.7)*.8)}}else q.quadraticCurveTo(0,top-h*2,r,top+4);q.quadraticCurveTo(0,top+S.top*.28,-r,top+4);ink(q,8);q.fillStyle=foam?'#fffaf0':C[0];q.fill()}
  if(s.drip)for(const d of s.drip){const L=Math.min(d[1],G.H*.8);q.beginPath();q.roundRect(d[0]-7,top,14,L,7);q.strokeStyle=INK;q.lineWidth=4;q.stroke();q.fillStyle=(drink||G.drink)=='beer'?'#fff6dc':C[0];q.fill()}
  if(!G.opaque){const h=S.hwAt(.72);streak(q,-h*.74,Y(.92),Y(.2),h*.13,.85,(S.hwAt(.45)-h)*-.9);streak(q,-h*.46,Y(.9),Y(.6),h*.07,.7)}else streak(q,-S.top*.74,Y(.9),Y(.15),9,.8);
  q.restore()}
return glass})();

// 놀이터의 뼈대: 화면, 손가락, 그림 도구, 알갱이, 장면 바꾸기
const W=1600,H=900,INK='#17110c',CREAM='#fff3cf',GOLD='#ffd23c',PAPER='#f2dcae',BROWN='#4a1c0c',RED='#b02c34';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],rint=(a,b)=>Math.floor(rnd(a,b+1)),shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},out=t=>1-(1-clamp(t,0,1))**3,back=t=>{t=clamp(t,0,1)-1;return t*t*(2.7*t+1.7)+1};
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cv,q,K=1,now=0,scene=null,parts=[],shakeV=0,freezeT=0,flashC=null,flashAt=-9,btns=[],ptr={x:-99,y:-99,on:false},rot=false;
const IMG={},WI={};
const store={book:{},best:{},done:{},star:{},lv:{},run:null,taught:0},save=()=>{};
const snd=(n,g)=>Snd.play(n,g);
// ---------- 그림 도구 ----------
function P(n,x,y,s=1,o={}){const a=ART['p_'+n],i=IMG['p_'+n];if(!i)return;q.save();q.translate(x,y);if(o.rot)q.rotate(o.rot);q.scale(s*(o.flip?-1:1)*(o.sx||1),s*(o.sy||1));if(o.ox!=null)q.translate(-o.ox,-o.oy);if(o.a!=null)q.globalAlpha*=o.a;q.drawImage(i,a[0],a[1],a[2],a[3]);q.restore()}
// 가운데 밑변(또는 한가운데)을 기준으로 높이 h에 맞춰
function I(n,x,y,h,o={}){const i=IMG[n];if(!i)return;const s=h/i.height;q.save();q.translate(x,y);if(o.rot)q.rotate(o.rot);q.scale((o.flip?-1:1)*(o.sx||1),o.sy||1);if(o.a!=null)q.globalAlpha*=o.a;q.drawImage(i,-i.width*s/2,o.mid?-h/2:-h,i.width*s,h);q.restore()}
// 손님 윗몸
const man=(m,x,y,s,o={})=>P('man'+m,x,y,s,{ox:500,oy:ART['p_man'+m][1],...o});
const ink=(w,col=INK)=>{q.strokeStyle=col;q.lineJoin=q.lineCap='round';q.lineWidth=w;q.stroke()};
function T(s,x,y,z,col=CREAM,o={}){q.save();q.translate(x,y);if(o.rot)q.rotate(o.rot);if(o.sc)q.scale(o.sc,o.sc);if(o.a!=null)q.globalAlpha*=o.a;q.font=z+'px Sign,sans-serif';q.textAlign=o.al||'center';q.textBaseline='middle';if(!o.flat){q.lineJoin='round';q.lineWidth=z*.18;q.strokeStyle=INK;q.strokeText(s,0,0)}q.fillStyle=col;q.fillText(s,0,0);q.restore()}
const tw=(s,z)=>{q.font=z+'px Sign,sans-serif';return q.measureText(s).width};
function plk(n,x,y,w,h){const i=WI[n];if(!i)return;const k=h/74*.5,sw=88,sh=60,X=x-40*k,Y=y-24*k,W=w+80*k,H=h+72*k,a=Math.min(sw*k,W/2),b=Math.min(sh*k,H/2),sx=[0,sw,i.width-sw],sy=[0,sh,i.height-sh],s2=[sw,i.width-2*sw,sw],s3=[sh,i.height-2*sh,sh],dx=[X,X+a,X+W-a],d2=[a,W-2*a,a],dy=[Y,Y+b,Y+H-b],d3=[b,H-2*b,b];for(let r=0;r<3;r++)for(let c=0;c<3;c++)if(d2[c]>0&&d3[r]>0)q.drawImage(i,sx[c],sy[r],s2[c],s3[r],dx[c],dy[r],d2[c]+(c<2?.6:0),d3[r]+(r<2?.6:0))}
function rr(x,y,w,h,r,f,lw=9,col){q.beginPath();q.roundRect(x,y,w,h,r);if(lw)ink(lw,col);if(f){q.fillStyle=f;q.fill()}}
// 종이판
function paper(x,y,w,h){rr(x,y,w,h,24,'#4a2414',12);rr(x+14,y+14,w-28,h-28,16,PAPER,6)}
function ball(x,y,r,a,b,lw=8){q.beginPath();q.arc(x,y,r,0,7);if(lw)ink(lw);const f=q.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.1);f.addColorStop(0,a);f.addColorStop(1,b);q.fillStyle=f;q.fill()}
function orange(x,y,r,a=0){q.save();q.translate(x,y);q.rotate(a);ball(0,0,r,'#ffd06a','#e8850f',Math.max(4,r*.26));q.beginPath();q.moveTo(0,-r);q.quadraticCurveTo(r*.3,-r*1.7,r*1.1,-r*1.35);q.quadraticCurveTo(r*.7,-r*.8,0,-r);ink(Math.max(3,r*.2));q.fillStyle='#5f9a2c';q.fill();q.beginPath();q.ellipse(-r*.4,-r*.4,r*.2,r*.12,-.7,0,7);q.fillStyle='#fff4c8';q.fill();q.restore()}
function chili(x,y,s,rot=0){q.save();q.translate(x,y);q.rotate(rot);q.scale(s,s);q.beginPath();q.moveTo(-30,-34);q.bezierCurveTo(20,-54,34,0,48,42);q.bezierCurveTo(10,36,-34,10,-30,-34);ink(9);q.fillStyle='#d8261c';q.fill();q.beginPath();q.moveTo(-12,-28);q.quadraticCurveTo(8,-14,18,8);ink(6,'#ff9a7a');q.beginPath();q.moveTo(-28,-36);q.quadraticCurveTo(-30,-56,-46,-60);ink(16);q.beginPath();q.moveTo(-28,-36);q.quadraticCurveTo(-30,-56,-46,-60);ink(7,'#5f9a2c');q.restore()}
function ice(x,y,s,rot=0,a=1){q.save();q.globalAlpha*=a;q.translate(x,y);q.rotate(rot);q.beginPath();q.roundRect(-s,-s,2*s,2*s,s*.3);ink(Math.min(8,s*.32));const f=q.createLinearGradient(-s,-s,s,s);f.addColorStop(0,'#f4ffff');f.addColorStop(1,'#7fc6dc');q.fillStyle=f;q.fill();q.beginPath();q.roundRect(-s*.6,-s*.6,s*.7,s*.7,s*.2);q.fillStyle='#ffffffaa';q.fill();q.restore()}
function honey(x,y,s){q.save();q.translate(x,y);q.scale(s,s);q.beginPath();q.roundRect(-34,-26,68,64,18);ink(9);q.fillStyle='#f0a51e';q.fill();q.beginPath();q.roundRect(-30,-42,60,18,6);ink(8);q.fillStyle='#c9473a';q.fill();q.beginPath();q.roundRect(-24,-8,14,34,7);q.fillStyle='#ffe08a';q.fill();q.beginPath();q.moveTo(14,-24);q.quadraticCurveTo(14,14,22,12);q.quadraticCurveTo(30,12,28,-24);q.fillStyle='#ffd050';q.fill();q.restore()}
function soda(x,y,s){q.save();q.translate(x,y);q.scale(s,s);q.beginPath();q.moveTo(-12,-50);q.lineTo(12,-50);q.lineTo(14,-22);q.quadraticCurveTo(28,-10,28,6);q.lineTo(28,40);q.lineTo(-28,40);q.lineTo(-28,6);q.quadraticCurveTo(-28,-10,-14,-22);q.closePath();ink(9);q.fillStyle='#7fd0c8';q.fill();q.beginPath();q.roundRect(-14,-58,28,12,4);ink(7);q.fillStyle='#e0b045';q.fill();for(const[a,b,r]of[[-10,10,6],[8,24,5],[6,0,4],[-6,28,4]]){q.beginPath();q.arc(a,b,r,0,7);q.fillStyle='#fff';q.fill()}q.restore()}
const MIXI={chili:(x,y,s)=>chili(x+2,y,s*.8),ice:(x,y,s)=>{ice(x-12*s,y+6*s,26*s,-.2);ice(x+20*s,y-14*s,18*s,.3)},soda:(x,y,s)=>soda(x,y+6*s,s*.8),honey:(x,y,s)=>honey(x,y+4*s,s*.9),orange:(x,y,s)=>orange(x,y+6*s,32*s),olive:(x,y,s)=>I('i_olive',x,y+2*s,80*s,{mid:1})};
function flame(x,y,h,seed=0){const w0=Math.sin(now*13+seed*2.1);for(const[k,col]of[[1,'#e8441a'],[.68,'#ff9a1e'],[.36,'#ffe87a']]){const w=h*.32*k,H=h*k*(1+.14*w0);q.beginPath();q.moveTo(x-w,y);q.quadraticCurveTo(x-w*1.4,y-H*.5,x+w0*w*.5,y-H);q.quadraticCurveTo(x+w*1.4,y-H*.5,x+w,y);q.closePath();if(k==1)ink(Math.min(7,h*.1));q.fillStyle=col;q.fill()}}
function glow(x,y,r,col,a=.6){q.save();q.globalAlpha*=a;const f=q.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col);f.addColorStop(1,col+'00');q.fillStyle=f;q.fillRect(x-r,y-r,2*r,2*r);q.restore()}
function star(x,y,r,col=GOLD,rot=0){q.save();q.translate(x,y);q.rotate(rot);q.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.57,k=i%2?r*.5:r;q[i?'lineTo':'moveTo'](Math.cos(a)*k,Math.sin(a)*k)}q.closePath();ink(r*.32);q.fillStyle=col;q.fill();q.restore()}
function heart(x,y,r,col='#ff6a8a'){q.save();q.translate(x,y);q.scale(r/20,r/20);q.beginPath();q.moveTo(0,16);q.bezierCurveTo(-34,-8,-16,-28,0,-10);q.bezierCurveTo(16,-28,34,-8,0,16);ink(7);q.fillStyle=col;q.fill();q.restore()}
function bubble(x,y,w,h,tx,ty){const p=()=>{q.beginPath();const d=tx<x?-1:1,a=x+d*w*.1,b=x+d*w*.3;q.moveTo(a,y+h*.36);q.lineTo(tx,ty);q.lineTo(b,y+h*.32);q.closePath()};p();ink(12);q.beginPath();q.ellipse(x,y,w/2,h/2,0,0,7);ink(12);q.fillStyle='#fff7e0';q.fill();p();q.fill()}
function note(x,y,s,col=GOLD){q.save();q.translate(x,y);q.scale(s,s);const p=()=>{q.beginPath();q.moveTo(8,0);q.lineTo(8,-46);q.quadraticCurveTo(20,-34,30,-30)};p();ink(15);q.beginPath();q.ellipse(-3,2,13,10,-.4,0,7);ink(9);q.fillStyle=col;q.fill();p();ink(6,col);q.restore()}
function shaker(x,y,s,rot=0,cap=0){q.save();q.translate(x,y);q.rotate(rot);q.scale(s,s);const f=q.createLinearGradient(-60,0,60,0);f.addColorStop(0,'#8fa0a0');f.addColorStop(.3,'#ffffff');f.addColorStop(.55,'#b9c6c4');f.addColorStop(1,'#5d6b6c');if(cap){q.beginPath();q.ellipse(0,-60,60,13,0,0,7);ink(13);q.fillStyle='#3a4444';q.fill()}q.beginPath();q.moveTo(-60,-60);if(cap)q.quadraticCurveTo(0,-38,60,-60);else q.lineTo(60,-60);q.lineTo(44,110);q.quadraticCurveTo(0,124,-44,110);q.closePath();ink(13);q.fillStyle=f;q.fill();if(!cap){q.beginPath();q.moveTo(-60,-60);q.quadraticCurveTo(-54,-120,-26,-128);q.lineTo(26,-128);q.quadraticCurveTo(54,-120,60,-60);q.closePath();ink(13);q.fill();q.beginPath();q.roundRect(-26,-166,52,40,10);ink(12);q.fill();q.beginPath();q.moveTo(-60,-60);q.quadraticCurveTo(0,-46,60,-60);ink(8)}q.beginPath();q.arc(0,26,30,0,7);ink(8);q.fillStyle='#7a2230';q.fill();q.restore();q.save();q.translate(x,y);q.rotate(rot);orange(0,28*s,15*s);q.restore()}
const glass=(k,x,y,s,st,d)=>drawGlass(q,k,x,y,{ice:1,...st},s,d);
const barBg=(dim=.25)=>{q.save();q.scale(1.12,1.12);P('bg',-90,-10);q.restore();q.fillStyle='#3a1610';q.fillRect(0,700,W,200);if(dim){q.fillStyle=`rgba(18,10,24,${dim})`;q.fillRect(0,0,W,H)}};
const cellarBg=(dim=.68,dy=0)=>{const i=IMG.r_brew;q.drawImage(i,-60,-10+dy,1720,922);q.fillStyle=`rgba(18,10,24,${dim})`;q.fillRect(0,0,W,H)};
const hint=(s,y=54)=>{if(!s)return;const w=tw(s,34)+80;plk('plankc',800-w/2,y-37,w,74);T(s,800,y+2,34,BROWN,{flat:1})};
const bar=(x,y,w,h,u,col)=>{rr(x,y,w,h,h/2,'#3a1a18',8);if(u>.01){q.save();q.beginPath();q.roundRect(x+2,y+2,w-4,h-4,h/2);q.clip();q.fillStyle=col;q.fillRect(x,y,w*clamp(u,0,1),h);q.fillStyle='#ffffff55';q.fillRect(x,y+3,w*clamp(u,0,1),h*.25);q.restore()}};
// ---------- 알갱이 ----------
function puff(x,y,n,c,p={}){for(let i=0;i<n;i++){const a=p.up?rnd(-2.6,-.5):rnd(0,6.28),v=rnd(.3,1)*(p.v||220);parts.push({x:x+rnd(-1,1)*(p.sp||0),y:y+rnd(-1,1)*(p.sp||0)*.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:p.g??700,r:rnd(.5,1)*(p.r||11),c:Array.isArray(c)?pick(c):c,t:0,m:rnd(.5,1)*(p.t||.8),k:p.k||'ink',a:rnd(0,6)})}if(parts.length>700)parts.splice(0,parts.length-700)}
const ring=(x,y,r,c=GOLD,w=16,m=.45)=>parts.push({k:'ring',x,y,r,c,w,t:0,m,vx:0,vy:0,g:0});
const say=(s,x,y,c=GOLD,z=64,m=1.1)=>parts.push({k:'txt',s,x,y,c,z,t:0,m,vx:0,vy:-36,g:0});
const shake=v=>{if(!CALM)shakeV=Math.max(shakeV,v)},hitstop=t=>freezeT=Math.max(freezeT,t),flash=(c,m=.25)=>{if(CALM||now-flashAt<.5&&now>=flashAt)return;flashAt=now;flashC={c,t:0,m}};
function stepParts(dt){for(const p of parts){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*5}parts=parts.filter(p=>p.t<p.m)}
function drawParts(){for(const p of parts){const u=p.t/p.m,a=u<.6?1:(1-u)/.4;q.save();q.globalAlpha=Math.max(0,a);
 if(p.k=='ring'){q.beginPath();q.arc(p.x,p.y,p.r*(.2+.8*Math.sqrt(u)),0,7);q.strokeStyle=p.c;q.lineWidth=p.w*(1-u);q.stroke()}
 else if(p.k=='txt'){const z=u<.1?.5+u*8:u<.18?1.3-(u-.1)*3.75:1;T(p.s,clamp(p.x,150,1450),Math.max(60,p.y),p.z,p.c,{sc:z,rot:-.05})}
 else if(p.k=='star')star(p.x,p.y,p.r*(1-u*.5),p.c,p.a);else if(p.k=='heart')heart(p.x,p.y,p.r);else if(p.k=='orange')orange(p.x,p.y,p.r,p.a);else if(p.k=='note')note(p.x,p.y,p.r/14,p.c);
 else if(p.k=='steam'){q.globalAlpha=a*.4;q.beginPath();q.arc(p.x,p.y,p.r*(1+u),0,7);q.fillStyle=p.c;q.fill()}
 else if(p.k=='shard'){q.translate(p.x,p.y);q.rotate(p.a);q.beginPath();q.moveTo(-p.r,p.r*.6);q.lineTo(0,-p.r);q.lineTo(p.r,p.r*.5);q.closePath();ink(5);q.fillStyle=p.c;q.fill()}
 else if(p.k=='pap'){q.translate(p.x,p.y);q.rotate(p.a);rr(-p.r,-p.r*1.3,p.r*2,p.r*2.6,2,'#fffaf0',4);q.fillStyle='#b8a888';for(let i=0;i<3;i++)q.fillRect(-p.r*.6,-p.r*.7+i*p.r*.6,p.r*1.2,3)}
 else{q.beginPath();q.arc(p.x,p.y,p.r*(1-u*.5),0,7);ink(5);q.fillStyle=p.c;q.fill()}q.restore()}}
// ---------- 단추: 그리면서 등록하고, 누르면 불러요 ----------
function btn(x,y,w,h,s,fn,o={}){const hov=ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h,c=o.c||'#a8402e',d=hov?-3:0;rr(x,y+7,w,h,20,'#17110c',10);rr(x,y+d,w,h,20,c,10);q.fillStyle='#ffffff2e';q.beginPath();q.roundRect(x+8,y+d+6,w-16,h*.28,12);q.fill();T(s,x+w/2,y+d+h/2+2,o.z||34,o.tc||CREAM,{flat:o.flat});btns.push({x,y,w,h:h+8,fn})}
const zone=(x,y,w,h,fn)=>btns.push({x,y,w,h,fn});
// ---------- 장면 ----------
function go(s){scene=s;parts=[];shakeV=freezeT=0;flashC=null;s.init&&s.init()}
function frame(t){const d=Math.min(.034,(t-(frame.l||t))/1000);frame.l=t;tick(d);if(api)raf=requestAnimationFrame(frame)}
function tick(d){now+=d;shakeV=Math.max(0,shakeV-d*55);if(flashC&&(flashC.t+=d)>flashC.m)flashC=null;if(freezeT>0)freezeT-=d;else{scene&&scene.step&&scene.step(d);stepParts(d)}render()}
function render(){btns=[];const s=shakeV;q.setTransform(K,0,0,K,rnd(-s,s)*K*.5,rnd(-s,s)*K*.5);scene&&scene.draw();if(!scene.noParts)drawParts();if(flashC){q.globalAlpha=.42*(1-flashC.t/flashC.m);q.fillStyle=flashC.c;q.fillRect(-20,-20,W+40,H+40);q.globalAlpha=1}scene.over&&scene.over();
 q.setTransform(K,0,0,K,0,0);if(scene.exit!==false){btn(24,22,120,56,'나가기',()=>go(Menu),{z:28,c:'#5a3a28'})}
 cv.style.cursor=btns.some(b=>ptr.x>b.x&&ptr.x<b.x+b.w&&ptr.y>b.y&&ptr.y<b.y+b.h)?'pointer':scene.cur||'default'}
let muted=false;
function local(e){const r=cv.getBoundingClientRect();return rot?[(e.clientY-r.top)/r.height*W,(1-(e.clientX-r.left)/r.width)*H]:[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
function fit(){const w=innerWidth,h=innerHeight;rot=h>w&&w<720;const a=rot?h:w,b=rot?w:h,s=Math.min(a/W,b/H),d=Math.min(2,devicePixelRatio||1);K=clamp(s*d,.5,1.6);cv.width=W*K|0;cv.height=H*K|0;K=cv.width/W;cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.style.transform=`translate(-50%,-50%)${rot?' rotate(90deg)':''}`}

// 손님 인형극 도구: 표정, 걸음, 미리 그려 두는 배경, 한 판의 틀
const baked={};
// 바뀌지 않는 배경은 한 번만 그려 두고 다시 써요
function layer(k,fn,dx=0,dy=0){let c=baked[k];if(!c||c.K!=K){const cv2=document.createElement('canvas');cv2.width=W*K|0;cv2.height=H*K|0;const q0=q;q=cv2.getContext('2d');q.setTransform(K,0,0,K,0,0);fn();q=q0;c=baked[k]={K,cv:cv2}}q.drawImage(c.cv,dx,dy,W,H)}
function lg(x0,y0,x1,y1,cs){const f=q.createLinearGradient(x0,y0,x1,y1);cs.forEach((c,i)=>f.addColorStop(i/(cs.length-1),c));return f}
const poly=p=>{q.beginPath();p.forEach((v,i)=>q[i?'lineTo':'moveTo'](v[0],v[1]));q.closePath()};
const blob=(x,y,rx,ry,f,lw=0,rot=0)=>{q.beginPath();q.ellipse(x,y,rx,ry,rot,0,7);if(lw)ink(lw);if(f){q.fillStyle=f;q.fill()}};
// 얼굴 자리: e 눈, r 눈 크기, m 입, w 입 너비, sk 입 둘레 색, lid 눈꺼풀 색
const FC={0:{e:[[421,334],[575,334]],r:50,m:[500,515],w:92,sk:'#e9b48a',lid:'#e2a878'},2:{e:[[422,346],[579,346]],r:50,m:[500,533],w:66,sk:'#54301a',lid:'#c08457'},3:{e:[[443,339],[577,339]],r:46,m:[500,513],w:128,sk:'#e79f84',lid:'#eab08c'},4:{e:[[416,372],[578,372]],r:46,m:[501,508],w:52,sk:'#cc9562',lid:'#d09a68'},8:{e:[[420,363],[583,363]],r:50,m:[500,533],w:112,sk:'#a5744b',lid:'#9c6c44'}};
function face(m,o){const F=FC[m];if(!F||!o)return;const{eye,mouth,look=[0,0]}=o;
 if(eye)for(const[i,[x,y]]of F.e.entries()){const r=F.r;
  if(eye=='shut'||eye=='happy'||eye=='x'){blob(x,y,r,r,F.lid);q.beginPath();if(eye=='shut'){q.moveTo(x-r*.7,y+6);q.quadraticCurveTo(x,y+30,x+r*.7,y+6)}else if(eye=='happy'){q.moveTo(x-r*.7,y+16);q.quadraticCurveTo(x,y-38,x+r*.7,y+16)}else{q.moveTo(x-24,y-22);q.lineTo(x+24,y+22);q.moveTo(x+24,y-22);q.lineTo(x-24,y+22)}ink(14)}
  else{const R=eye=='wide'?r*1.12:r;blob(x,y,R,R,'#fffdf2',12);blob(x+look[0]*R*.42,y+look[1]*R*.36,eye=='wide'?13:19,eye=='wide'?13:19,INK);if(eye=='mad'){const s=i?1:-1;q.beginPath();q.moveTo(x-s*R*1.1,y-R*.42);q.lineTo(x+s*R*1.2,y-R*1.25);q.lineTo(x-s*R*.2,y-R*1.5);q.closePath();q.fillStyle=F.lid;q.fill();q.beginPath();q.moveTo(x-s*R*1.15,y-R*.36);q.lineTo(x+s*R*1.2,y-R*1.18);ink(19)}}}
 if(mouth){const[x,y]=F.m,w=F.w;blob(x,y+4,w*1.12,Math.max(38,w*.42),F.sk);
  if(mouth=='o'){blob(x,y,26,34,'#4a0f18',12);blob(x,y+16,15,11,'#d8606a')}
  if(mouth=='yell'){blob(x,y+6,w*.72,50,'#4a0f18',13);blob(x,y+32,w*.4,18,'#d8606a');q.beginPath();q.roundRect(x-w*.42,y-38,w*.84,17,6);q.fillStyle='#fff';q.fill()}
  if(mouth=='flat'){q.beginPath();q.moveTo(x-w*.5,y);q.lineTo(x+w*.5,y);ink(12)}
  if(mouth=='wavy'){q.beginPath();q.moveTo(x-w*.6,y);for(let i=1;i<7;i++)q.lineTo(x-w*.6+i*w*.2,y+(i%2?-10:10));ink(12)}
  if(mouth=='sip'){blob(x,y,17,17,'#7a2a2a',11)}
  if(mouth=='smile'){q.beginPath();q.moveTo(x-w*.75,y-16);q.quadraticCurveTo(x,y+48,x+w*.75,y-16);ink(14)}
  if(mouth=='grin'){q.beginPath();q.moveTo(x-w*.8,y-24);q.quadraticCurveTo(x,y-8,x+w*.8,y-24);q.quadraticCurveTo(x+w*.6,y+48,x,y+48);q.quadraticCurveTo(x-w*.6,y+48,x-w*.8,y-24);q.closePath();ink(13);q.fillStyle='#4a0f18';q.fill();q.save();q.clip();q.fillStyle='#fff';q.fillRect(x-w,y-34,w*2,30);blob(x,y+46,w*.42,22,'#d8606a');q.restore()}}
 if(o.sweat)for(let i=0;i<2;i++){const u=(now*1.3+i*.5)%1,x=F.e[i][0]+(i?90:-90),y=250+u*120;q.globalAlpha=1-u;q.beginPath();q.moveTo(x,y-26);q.quadraticCurveTo(x+22,y+10,x,y+14);q.quadraticCurveTo(x-22,y+10,x,y-26);ink(7);q.fillStyle='#a8ecff';q.fill();q.globalAlpha=1}
 if(o.blush){for(const[x,y]of F.e)glow(x+(x>500?46:-46),y+96,70,'#ff5a4a',.75)}}
// 발밑 가운데가 (x,y), 키 h. walk를 주면 다리를 번갈아 들어요
// v40: 표정은 얼굴을 덧그리지 않고 자세 그림(기다림, 신남 j, 도와줌 g)으로 바꿔요
const pose=f=>!f?'':f.eye=='mad'?'g':f.eye=='happy'||f.mouth=='grin'||f.mouth=='smile'||f.mouth=='yell'?'j':'';
function pup(m,x,y,h,o={}){const n='p_man'+m+(IMG['p_man'+m+pose(o.f)]?pose(o.f):''),i=IMG[n],a=ART[n];if(!i)return;const s=h/1240,w=o.walk!=null?o.walk:null;q.save();q.translate(x,y);if(o.rot||w!=null)q.rotate((o.rot||0)+(w!=null?Math.sin(w)*.05:0));q.scale(s*(o.flip?-1:1)*(o.sx||1),s*(o.sy||1));q.translate(-500,-1240-(w!=null?Math.abs(Math.cos(w))*44:0));if(o.a!=null)q.globalAlpha*=o.a;q.drawImage(i,a[0],a[1],a[2],a[3]);if(o.f&&o.f.blush){glow(430,560,120,'#ff5a4a',.5)}q.restore()}
// 숨 쉬듯 살짝 늘었다 줄기
const br=(sp=2.4,a=.012,ph=0)=>1+Math.sin(now*sp+ph)*a;
function axe2(x,y,s,rot=0){q.save();q.translate(x,y);q.rotate(rot);q.scale(s,s);q.beginPath();q.roundRect(-9,-60,18,190,8);ink(13);q.fillStyle=lg(-9,0,9,0,['#c98a4a','#7a4a22']);q.fill();for(const y of[90,104])rr(-10,y,20,8,3,'#a8402e',0);q.beginPath();q.moveTo(-8,-62);q.quadraticCurveTo(-50,-66,-78,-88);q.quadraticCurveTo(-104,-40,-78,12);q.quadraticCurveTo(-50,-12,-8,-16);q.closePath();ink(14);q.fillStyle=lg(-90,0,0,0,['#f4ffff','#8aa0a4']);q.fill();q.beginPath();q.moveTo(-76,-74);q.quadraticCurveTo(-96,-38,-76,0);ink(7,'#ffffff');q.beginPath();q.roundRect(-16,-72,32,64,7);ink(12);q.fillStyle='#b02c34';q.fill();q.restore()}

// 못, 비법, 완성된 술이 거리에서 하는 일
const SX0=440,SX1=1160,SY=[262,342,422,502,582,662],SLT=[];SY.forEach((y,r)=>{const n=r%2?5:6;for(let i=0;i<n;i++)SLT.push({x:SX0+(SX1-SX0)*(i+(r%2?1:.5))/6,y,r})});
const cherry=(x,y,s)=>{q.save();q.translate(x,y);q.scale(s,s);q.beginPath();q.moveTo(-12,4);q.quadraticCurveTo(-4,-26,12,-32);q.moveTo(14,6);q.quadraticCurveTo(16,-16,12,-32);ink(11);ink(5,'#5f9a2c');ball(-13,10,17,'#ff8a8a','#b0121c',7);ball(14,12,17,'#ff8a8a','#b0121c',7);blob(-19,3,4,6,'#fff',0,.6);blob(8,5,4,6,'#fff',0,.6);q.restore()};
const lime=(x,y,s)=>{q.save();q.translate(x,y);q.scale(s,s);ball(0,0,31,'#a8d84a','#4a8a1a',9);blob(0,0,23,23,'#eaf8b0');for(let i=0;i<8;i++){q.save();q.rotate(i*.7854);q.beginPath();q.moveTo(0,-3);q.lineTo(-7,-19);q.quadraticCurveTo(0,-23,7,-19);q.closePath();q.fillStyle='#9ace3a';q.fill();q.restore()}q.restore()};
const bellP=(x,y,s)=>{q.save();q.translate(x,y);q.scale(s,s);blob(0,24,9,9,'#8a5a12',8);q.beginPath();q.moveTo(-30,20);q.quadraticCurveTo(-20,8,-20,-8);q.quadraticCurveTo(-18,-30,0,-30);q.quadraticCurveTo(18,-30,20,-8);q.quadraticCurveTo(20,8,30,20);q.closePath();ink(10);q.fillStyle=lg(-24,0,24,0,['#fff0a0','#d8921a']);q.fill();blob(-9,-8,4,10,'#ffffffcc',0,.2);q.restore()};
const PG={cork:{r:15},
 split:{r:32,n:'쪼개기 못',d:l=>`방울이 ${l+1}개로 쪼개져요`,b:'쌍둥이 맥주',c:'#ffd23c',dr:l=>{ball(0,0,32,'#ffe98a','#e0941a',8);T((l+1)+'배',0,2,25,'#7a2230',{flat:1})}},
 fire:{r:29,n:'불 못',d:l=>`방울 값이 ${1+l*.5}배가 돼요`,b:'불타는 위스키',c:'#ff7a3a',dr:()=>{ball(0,0,28,'#ffb06a','#8a1f1a',7);flame(0,15,60,3)}},
 ice:{r:29,n:'얼음 못',d:(l,n=1)=>`높이 튕기며 값 +${l*n}`,b:'서리 진토닉',c:'#a8e4f6',dr:()=>ice(0,0,27,.3)},
 orange:{r:30,n:'오렌지 못',d:l=>`맞은 방울의 반값짜리 새 방울 ${l}개`,b:'오렌지 리큐르',c:'#ff9a2a',dr:()=>orange(0,2,29)},
 honey:{r:30,n:'꿀 못',d:(l,n=1)=>`붙었다 떨어지며 값 +${l*2*n}`,b:'달콤한 꿀술',c:'#ffc23a',dr:()=>honey(0,0,.74)},
 olive:{r:30,n:'올리브 못',d:l=>`맨 위로 다시 올려요, 판마다 ${l*4}번`,b:'더티 마티니',c:'#b0c84a',dr:()=>I('i_olive',0,0,74,{mid:1})},
 cherry:{r:28,n:'체리 폭탄 못',d:l=>`다섯 번 맞으면 펑! 주변 값 ${1+l*.5}배`,b:'체리 폭탄주',c:'#ff5a6a',dr:()=>cherry(0,0,.95)},
 bell:{r:28,n:'종 못',d:l=>`${7-l}번 울리면 새 방울이 떨어져요`,b:'종소리 샴페인',c:'#ffe070',dr:()=>bellP(0,0,.95)},
 lime:{r:29,n:'라임 못',d:(l,n=1)=>`그 뒤로 못에 닿을 때마다 값 +${l*Math.ceil(n/2)}`,b:'라임 하이볼',c:'#a8e04a',dr:()=>lime(0,0,.9)},
 barrel:{r:33,n:'오크통 못',d:l=>`넷을 삼켰다가 ${1+l*.75}배 값으로 뱉어요`,b:'오크통 숙성주',c:'#c98a4a',dr:()=>P('barrelf',0,0,.25,{ox:150,oy:171})}};
const PKS=Object.keys(PG).slice(1);
const trayI=w=>{I('duck_body',0,40,58);rr(-w,-26,w*2,13,6,'#ffe070',7)};
const TIP={wide:['넓은 쟁반','오리 쟁반이 훨씬 넓어져요',()=>trayI(44)],again:['한 번 더 받아치기','방울마다 한 번씩 더 받아쳐요',()=>{trayI(26);ball(18,-42,10,'#fff0b0','#f09a1e',5)}],mid:['커다란 가운데 잔','가운데 잔에 떨어지면 다섯 배',()=>glass('bowl',0,38,.36,{liq:.5,top:.5},'wine')],more:['보리 방울 하나 더','밤마다 방울을 하나 더 써요',()=>I('barley',0,0,74,{mid:1})],big:['진한 원액','모든 방울이 높은 값으로 시작해요',()=>ball(0,0,28,'#ffd070','#b04a0a',8)],cork:['특제 코르크','보통 코르크에 닿아도 값이 올라요',()=>ball(0,0,24,'#f0cf9a','#a8713a',8)]};

// 문 닫은 뒤 증류기: 손님 한 명과 마주 앉아, 떨어지는 방울을 오리로 받아치며 내일 딸 술을 담가요
const NIGHTS=5;
const fmt=n=>{for(const[k,u]of[[1e12,'조'],[1e8,'억'],[1e4,'만']])if(n>=k){const v=n/k;return(v>=100?Math.round(v):v>=10?v.toFixed(1):v.toFixed(2)).toString().replace(/\.?0+$/,m=>m.includes('.')?'':m)+u}return Math.round(n)+''};
// 밤마다 별 하나, 둘, 셋에 필요한 잔 수
const QN=[[12,40,110],[60,240,900],[260,1500,8000],[1200,9000,70000],[5000,60000,1000000]];
const GRD=['','소박한','훌륭한','전설의'];
// 그날 싸움에서 쓰러뜨린 재료가 방울이 돼요
const DR={barley:{n:'보리 방울',d:'가벼워서 천천히 떨어져요',c:['#fff0a8','#e0a21e']},grape:{n:'포도 방울',d:'세 알이 한꺼번에 떨어져요',c:['#e0b0ff','#6a2a9a']},potato:{n:'감자 방울',d:'묵직해서 못을 뚫고 내려가요',c:['#ffe0b0','#a8703a']},yam:{n:'고구마 방울',d:'한 번 더 받아칠 수 있어요',c:['#ffb0c0','#b0305a']},oak:{n:'참나무 방울',d:'진해서 값이 높게 시작해요',c:['#ffc890','#7a3a12']}};
// 남은 손님. 잔이 차면 벌어지는 일. l은 친해진 정도 1~3
const GS={
 ice:{m:2,n:'나무꾼 송 씨',s:'송 씨',t:'도끼로 쿵!',d:l=>`방울이 모두 튀어 오르며 ${l>2?'셋':'둘'}로 쪼개져요`,hi:'한 잔 하고 갈까. 통도 좀 두드려 주지.',go:'으랏차!',col:'#c9702a',
  fx:(b,l)=>{snd('whoomph');snd('punch');shake(30);hitstop(.1);b.kick=1;for(const o of[...b.d]){if(o.x0)continue;o.hold=0;for(let i=1;i<(l>2?3:2);i++)b.kid(o,rnd(-420,420),-rnd(760,1080));o.vy=-rnd(760,1080);o.vx=rnd(-420,420);o.y-=8;puff(o.x,o.y,2,['#e6fbff','#fff'],{v:300,r:9})}}},
 song:{m:4,n:'악사 한곡',s:'한곡',t:'한 곡 뽑기',d:l=>`${4+l}초 동안 못에 닿을 때마다 값이 ${l*10}% 올라요`,hi:'방울 소리가 좋네요. 한 곡 얹어도 될까요?',go:'다 같이!',col:'#8a4a9a',
  fx:(b,l)=>{snd('combo');b.sing=4+l;b.sp=l*.1;for(let i=0;i<14;i++)puff(rnd(SX0,SX1),rnd(300,700),1,[GOLD,'#ff9ad0','#7fe0ff'],{k:'note',g:-160,v:160,r:16,t:1.6})}},
 fire:{m:8,n:'소방관 안전한',s:'안전한',t:'거품 바닥',d:l=>`${3+l}초 동안 바닥이 거품이라 아무것도 안 떨어져요`,hi:'근무 끝! 호스는 늘 갖고 다닙니다.',go:'거품 발사!',col:'#b02c34',
  fx:(b,l)=>{snd('foam');snd('splash');shake(14);b.foam=3+l;for(let i=0;i<30;i++)puff(rnd(SX0,SX1),790,1,['#fffaf0','#fff0c0'],{up:1,v:520,r:20,t:1.1})}},
 office:{m:0,n:'회사원 남궁 대리',s:'남궁 대리',t:'몰래 복사',d:l=>`가장 비싼 방울을 ${l+2}개 더 복사해요`,hi:'부장님께는 비밀로 해 주세요.',go:'결재는 나중에!',col:'#3a6a9a',
  fx:(b,l)=>{const L=b.d.filter(o=>!o.x0);if(!L.length)return;const o=L.reduce((a,c)=>c.v>a.v?c:a);snd('evolve');shake(8);ring(o.x,o.y,150,'#8ad0ff',20);for(let i=0;i<l+2;i++){b.kid(o,lerp(-460,460,i/(l+1)),-rnd(500,800));puff(o.x,o.y,2,'#fff',{k:'pap',v:380,r:12})}}},
};
const newRun=()=>({n:1,board:SLT.map(()=>['cork',1]),tips:[],pal:{},btl:null,shelf:[],hv:['grape','barley','yam','potato'],tot:0});
const run=()=>store.run||(store.run=newRun());
// 다 된 술병. k 종류, g 별, h 키
const BSH={split:0,honey:0,orange:1,olive:1,fire:2,barrel:2,ice:2,bell:3,lime:3,cherry:1};
function bottle(k,g,x,y,h,o={}){const D=PG[k],s=h/300,sh=BSH[k];q.save();q.translate(x,y);if(o.rot)q.rotate(o.rot);q.scale(s,s);if(g>2)glow(0,-130,230,D.c,.75);
 const p=()=>{q.beginPath();if(sh==0){q.moveTo(-24,-282);q.lineTo(-24,-206);q.quadraticCurveTo(-62,-178,-62,-130);q.lineTo(-62,-14);q.quadraticCurveTo(-62,0,-48,0);q.lineTo(48,0);q.quadraticCurveTo(62,0,62,-14);q.lineTo(62,-130);q.quadraticCurveTo(62,-178,24,-206);q.lineTo(24,-282)}else if(sh==1){q.moveTo(-22,-282);q.lineTo(-22,-196);q.bezierCurveTo(-96,-176,-104,-20,-60,0);q.lineTo(60,0);q.bezierCurveTo(104,-20,96,-176,22,-196);q.lineTo(22,-282)}else if(sh==2){q.moveTo(-26,-270);q.lineTo(-26,-214);q.lineTo(-74,-184);q.lineTo(-74,-10);q.lineTo(-64,0);q.lineTo(64,0);q.lineTo(74,-10);q.lineTo(74,-184);q.lineTo(26,-214);q.lineTo(26,-270)}else{q.moveTo(-18,-292);q.lineTo(-20,-220);q.bezierCurveTo(-30,-170,-64,-160,-64,-100);q.lineTo(-64,-14);q.quadraticCurveTo(-64,0,-50,0);q.lineTo(50,0);q.quadraticCurveTo(64,0,64,-14);q.lineTo(64,-100);q.bezierCurveTo(64,-160,30,-170,20,-220);q.lineTo(18,-292)}q.closePath()};
 p();ink(20);q.fillStyle=lg(-70,0,70,0,[shadeC(D.c,.55),D.c,shadeC(D.c,.7)]);q.fill();q.save();q.clip();q.fillStyle='#ffffff40';q.fillRect(-46,-260,14,250);q.fillStyle='#ffffff28';q.fillRect(-26,-260,6,250);for(let i=0;i<6;i++){const u=(now*.25+i*.17)%1;blob(-40+i*17,-10-u*190,4,4,'#ffffff88')}q.restore();
 // 마개
 if(g>2){ball(0,-306,27,'#fff0a0','#c98a1e',10);star(0,-306,15,'#fff')}else rr(-21,-304,42,34,8,g>1?'#b02c34':'#c98a5a',9);
 if(g>1){q.beginPath();q.moveTo(-20,-222);q.lineTo(20,-222);ink(20);ink(10,'#b02c34');blob(22,-206,15,15,'#d83a44',7)}
 // 이름표
 rr(-52,-134,104,104,g>1?20:8,g>2?'#ffe070':g>1?'#fff3cf':'#f0dcb4',8);q.save();q.translate(0,-88);q.scale(.92,.92);D.dr(1);q.restore();for(let i=0;i<g;i++)star((i-(g-1)/2)*24,-44,9);
 q.restore()}
const shadeC=(c,k)=>{const n=parseInt(c.slice(1),16);return`rgb(${(n>>16)*k|0},${(n>>8&255)*k|0},${(n&255)*k|0})`};

// 방울 그림은 색마다 한 번만 그려 두고 크기만 바꿔 써요
const dropC={};
function dropS(x,y,r,a,b){const k=a+b;let c=dropC[k];if(!c){c=document.createElement('canvas');c.width=c.height=96;const q0=q;q=c.getContext('2d');ball(48,48,40,a,b,12);q=q0;dropC[k]=c}const s=r*1.2;q.drawImage(c,x-s,y-s,2*s,2*s)}

class Brew{
 constructor(id){const r=run();this.id=id;this.G=GS[id];this.r=r;this.night=r.n;this.pl=Math.min(3,(r.pal[id]||0)+1);this.Q=QN[Math.min(r.n,NIGHTS)-1];this.s=SLT.map((p,i)=>({...p,k:r.board[i][0],lv:r.board[i][1],b:0,u:0,in:[]}));this.tips=[...r.tips];this.drops=r.hv.slice(0,4).concat(this.has('more')?['barley']:[]).map(k=>({k,used:0}));this.cur=this.sh=0;this.d=[];this.pop=[];this.t=this.w=0;this.X=this.tx=800;this.sq=0;this.lk=0;this.bc=0;this.gst=0;this.mood=0;this.cup=[0,0,0,0,0];this.placed={};this.foam=this.sing=0;this.gn=0;this.maxch=0;this.bd=Array.from({length:24},()=>[rnd(SX0,SX1),rnd(220,840),rnd(3,8),rnd(.3,1)]);
  if(r.n%2==1&&r.n>1&&r.tips.length<(r.n-1)/2){this.tp=shuffle(Object.keys(TIP).filter(k=>!this.has(k))).slice(0,3);this.st='tip'}else this.deal()}
 init(){Snd.mode('day');snd('start')}
 has(k){return this.tips.includes(k)}
 get BN(){return this.has('again')?3:2}
 get HW(){return this.has('wide')?118:82}
 deal(){const have=PKS.filter(k=>this.s.some(s=>s.k==k)),pool=shuffle(PKS);let o=[];if(!have.length)o=['split',...pool.filter(k=>!['split','bell','cherry','barrel'].includes(k)).slice(0,2)];else{o.push(pick(have));for(const k of pool)if(o.length<3&&!o.includes(k))o.push(k)}this.opt=shuffle(o);this.sel=null;this.st='pick';this.w=0}
 grade(v=this.cur){return this.Q.filter(x=>v>=x).length}
 // 방울 ----------
 spawn(o){if(this.d.length<120){this.d.push(o);return true}return false}
 kid(o,vx,vy,v){const ok=this.spawn({...o,vx,vy,v:v??o.v,seen:new Map(o.seen),hold:0,tr:[],age:o.age||0});if(!ok)o.v+=v??o.v;return ok}
 fresh(k,x,o={}){const n=this.night;return{k,x,y:206,vx:rnd(-20,20),vy:0,r:k=='potato'?17:11,g:k=='barley'?.55:1,v:(this.has('big')?n*2:1)*(k=='oak'?n*3:1),bn:k=='yam'?-1:0,seen:new Map,hold:0,lm:0,hot:0,tr:[],age:0,...o}}
 drop(){const D=this.drops[this.di];D.used=1;this.st='run';this.w=0;this.c0=this.cur;this.ch=0;this.gu=0;this.gf=0;this.foam=this.sing=0;for(const s of this.s){s.u=0;s.in=[]}this.mvGlass();const x=clamp(this.ax,SX0+30,SX1-30);snd('ing');this.d=D.k=='grape'?[-22,0,22].map(i=>this.fresh('grape',x+i,{vx:i*5,y:206-Math.abs(i)})):[this.fresh(D.k,x)]}
 mvGlass(){const L=[342,502,662],a=this.gs;do{this.gs={x:pick([SX0+32,SX1-32]),y:pick(L)}}while(a&&a.x==this.gs.x&&a.y==this.gs.y);this.gt=0}
 step(dt){this.t+=dt;this.w+=dt;this.gt=(this.gt||0)+dt;
  for(const b of this.bd){b[1]-=b[3]*26*dt;if(b[1]<210){b[1]=850;b[0]=rnd(SX0,SX1)}}for(const s of this.s)s.b=Math.max(0,s.b-dt*4);
  this.sh=this.cur-this.sh<1?this.cur:lerp(this.sh,this.cur,Math.min(1,dt*7));for(const p of this.pop)p.t+=dt;this.pop=this.pop.filter(p=>p.t<.75);
  this.sq=Math.max(0,this.sq-dt*5);this.kick=Math.max(0,(this.kick||0)-dt*2);this.mood=Math.max(0,this.mood-dt);this.actT=Math.max(0,(this.actT||0)-dt);if(this.kv)this.tx=clamp(this.tx+this.kv*1100*dt,SX0+20,SX1-20);
  this.tx=clamp(this.tx,SX0+this.HW-14,SX1-this.HW+14);const px=this.X;this.X+=clamp((this.tx-this.X)*Math.min(1,dt*22),-3000*dt,3000*dt);this.lean=lerp(this.lean||0,clamp((this.X-px)/dt/2600,-1,1),Math.min(1,dt*12));for(let i=0;i<5;i++)this.cup[i]=Math.max(0,this.cup[i]-dt*3);
  if(this.st=='run'){const L=this.d.filter(o=>!o.x0);// 마지막 큰 방울은 느리게
   const big=L.length==1&&L[0].y>560&&L[0].vy>0&&L[0].v>=this.Q[0]*.12;this.slow=lerp(this.slow||1,big&&!CALM?.42:1,Math.min(1,dt*9));this.sim(dt*this.slow)}
  if(this.st=='sum'&&this.w>.85){const left=this.drops.filter(d=>!d.used).length;if(!left){this.st='end';this.w=0;snd('win')}else if(left==2)this.deal();else this.toAim()}
  if(this.st=='end'&&this.w>.9)go(new Cork(this))}
 toAim(){this.st='aim';this.w=0;this.arm=0;this.ax=800;if(this.di==null||this.drops[this.di].used)this.di=this.drops.findIndex(d=>!d.used)}
 sim(dt){this.foam=Math.max(0,this.foam-dt);this.sing=Math.max(0,this.sing-dt);const late=this.w>19;
  for(let z=0,H4=dt/3;z<3;z++)for(const o of this.d){if(o.x0)continue;if(o.hold>0){o.hold-=H4;if(o.hold<=0){o.vy=90;o.vx=rnd(-140,140)}continue}o.vy+=1250*o.g*H4;o.vx=clamp(o.vx,-760,760);o.vy=Math.min(o.vy,o.g<1?560:860);o.x+=o.vx*H4;o.y+=o.vy*H4;const L=SX0-10+o.r,R=SX1+10-o.r;if(o.x<L){o.x=L;o.vx=Math.abs(o.vx)*.7+20}if(o.x>R){o.x=R;o.vx=-Math.abs(o.vx)*.7-20}if(o.y<200){o.y=200;o.vy=Math.abs(o.vy)*.3}
   for(const s of this.s){const R=PG[s.k].r+(s.lv-1)*3+o.r,dx=o.x-s.x,dy=o.y-s.y,d2=dx*dx+dy*dy;if(d2>R*R)continue;if(o.k=='potato'&&s.k!='cork'){if(o.in!=s){o.in=s;o.vy*=.72;this.touch(o,s,400)}if(o.x0)break;continue}const d=Math.sqrt(d2)||1,nx=dx/d,ny=dy/d;o.x=s.x+nx*R;o.y=s.y+ny*R;const vn=o.vx*nx+o.vy*ny;if(vn<0){o.vx-=1.58*vn*nx;o.vy-=1.58*vn*ny;o.vx+=rnd(-50,50);this.touch(o,s,-vn)}if(o.x0)break}
   if(o.x0)continue;
   // 손님 잔
   const G=this.gs;if(G&&this.gu<2&&!o.gl&&Math.hypot(o.x-G.x,o.y-G.y)<44+o.r){o.gl=1;this.fill(o)}
   // 오리 쟁반
   if(o.vy>0&&o.y>738-o.r&&o.y<786&&Math.abs(o.x-this.X)<this.HW+o.r*.6){this.duck(o,late);if(o.x0)continue}
   if(o.y>792){if(this.foam>0&&!late){o.y=790;o.vy=-rnd(900,1080);o.vx=rnd(-260,260);o.seen=new Map;o.in=null;snd('foam',.12);puff(o.x,800,3,['#fffaf0'],{up:1,v:240,r:11});continue}const i=clamp((o.x-SX0)/144|0,0,4);this.score(o,i==2&&this.has('mid')?5:1,o.x,800,i)}}
  this.d=this.d.filter(o=>!o.x0);for(const o of this.d){o.age+=dt;o.tr.unshift(o.x,o.y);o.tr.length=Math.min(o.tr.length,this.d.length>70?6:12);if(o.age>24)this.score(o,1,o.x,o.y)}
  if(!this.d.length){const b=this.s.find(s=>s.in.length);if(b){this.burst(b);return}this.st='sum';this.w=0;const g=this.cur-this.c0;if(this.ch>this.maxch)this.maxch=this.ch;say(`+${fmt(g)}잔`,800,470,GOLD,g>this.Q[1]*.3?150:100,1);snd(g>this.Q[0]*.4?'combo':'tally');this.mood=g>this.Q[0]*.4?1.6:0}}
 duck(o,late){const X=this.X,off=clamp((o.x-X)/this.HW,-1,1);this.sq=1;this.bc++;if(o.bn<this.BN&&!late){o.bn++;o.y=736-o.r;o.vy=-(o.g<1?800:1090)+rnd(0,40);o.vx=off*430+o.vx*.15;o.seen=new Map;o.in=null;o.gl=0;o.cb=1;store.taught=Math.min(9,(store.taught||0)+1);const n=o.bn+(o.k=='yam'?1:0);Snd.tone(420*2**(n/6),.12,{to:900*2**(n/6),v:.24});puff(o.x,742,5,['#fff',GOLD],{up:1,v:300,r:9});if(this.d.length<9){shake(3);ring(o.x,742,54,GOLD,8,.25)}}else{this.score(o,3,o.x,738);snd('coin',.05)}}
 fill(o){this.gf++;this.gt2=.3;Snd.tone(1200+this.gf*180,.25,{v:.16});puff(this.gs.x,this.gs.y-20,5,DR[o.k].c,{up:1,v:240,r:9});if(this.gf>=4){this.gf=0;this.gu++;this.gn++;this.actT=1.5;say(this.G.go,1290,250,GOLD,64,1.3);this.G.fx(this,this.pl);this.mvGlass()}}
 score(o,m,x,y,i){const v=o.v*m,was=this.grade();o.x0=1;this.cur+=v;this.cn=(this.cn||0)+1;const k=this.cn%25;Snd.tone(330*2**([0,3,5,7,10][k%5]/12+Math.floor(k/5)/2.2),.13,{v:.11,type:'triangle'});if(i!=null)this.cup[i]=1;puff(x,y,m>1?5:2,m>1?[GOLD,'#fff']:['#ffe9a8','#f3b03c'],{up:1,v:260,r:8});if(this.pop.length<14)this.pop.push({x:x+rnd(-14,14),y:y-30,v,t:0,m});const g=this.grade();if(g>was){snd('evolve');shake(14);hitstop(.1);this.mood=2;ring(1290,520,240,GOLD,26,.6);puff(1290,520,26,[GOLD,'#fff','#ff9ad0'],{k:'star',v:620,r:18,t:1.2});say(['','술이 됐다!','훌륭한 술!','전설의 술!'][g],800,400,g>2?'#ff9ad0':GOLD,g>2?160:110,1.4)}}
 plus(o,n,s){o.v+=n;if(this.pop.length<10)this.pop.push({x:s.x+22,y:s.y-26,v:n,t:.2,m:0})}
 touch(o,s,f){const l=s.lv,k=s.k,n=this.night;this.ch++;
  // 못 소리가 이어지며 가락이 돼요
  if(!s.b||this.sing>0){const S=this.sing>0?[0,4,7,12,16,12,7,4,5,9,12,17,16,12,9,7]:[0,2,4,7,9,12,14,16],i=this.sing>0?this.ch%16:((5-s.r)+(s.x-SX0)/240|0)%8;Snd.tone(392*2**(S[i]/12),this.sing>0?.22:.09,{v:this.sing>0?.12:clamp(f/6000,.03,.09),type:'triangle'})}
  s.b=1;if(o.lm)o.v+=o.lm;if(this.sing>0&&(o.sg||0)<12){o.sg=(o.sg||0)+1;o.v+=Math.max(1,o.v*this.sp);if(Math.random()<.25)puff(s.x,s.y,1,[GOLD,'#ff9ad0','#7fe0ff'],{k:'note',g:-200,v:120,r:12,t:.9})}
  if(k=='cork'){if(this.has('cork'))o.v+=n;return}const c=o.seen.get(s)||0;
  if(k=='split'){if(c||(o.gen||0)>=7)return;o.seen.set(s,1);o.gen=(o.gen||0)+1;const sp=Math.max(150,Math.abs(o.vx));o.vx=-sp;for(let i=1;i<=l;i++)this.kid(o,lerp(-sp,sp,i/l),o.vy-40);snd('pop',.05);ring(s.x,s.y,70,GOLD,9,.3)}
  if(k=='fire'){if(c||(o.fr||0)>=8)return;o.fr=(o.fr||0)+1;o.seen.set(s,1);o.hot=1;o.v*=1+l*.5;snd('crackle',.08);puff(o.x,o.y,5,['#ff9a1e','#ffe87a'],{v:220,r:9})}
  if(k=='ice'){if(c>2)return;o.seen.set(s,c+1);o.vy=-700;o.vx+=rnd(-180,180);this.plus(o,l*n,s);snd('freeze',.09);puff(o.x,o.y,3,['#e6fbff'],{v:200,r:7})}
  if(k=='orange'){if(c||s.u>=8)return;o.seen.set(s,1);s.u++;for(let i=0;i<l;i++)this.spawn({...this.fresh('barley',s.x),g:1,v:Math.max(1,o.v*.5),y:s.y-42,vx:rnd(-260,260),vy:-rnd(260,420),seen:new Map([[s,1]])});snd('splat',.07);puff(s.x,s.y,6,['#ffd06a','#e8850f'],{v:260,r:9})}
  if(k=='honey'){if(c)return;o.seen.set(s,1);o.hold=.4;this.plus(o,l*2*n,s);snd('drop',.06)}
  if(k=='olive'){if(s.u>=l*4)return;s.u++;o.seen=new Map;o.y=212;o.x=clamp(s.x+rnd(-220,220),SX0+40,SX1-40);o.vy=0;o.vx=rnd(-60,60);o.tr=[];snd('shoot',.05);for(let i=0;i<5;i++)puff(s.x,lerp(s.y,206,i/5),1,['#c0d060'],{v:60,r:8,g:0})}
  if(k=='cherry'){if(++s.u>=5){s.u=0;s.pw=(s.pw||0)+1;snd('whoomph',.3);shake(13);ring(s.x,s.y,210,'#ff8a8a',26,.5);puff(s.x,s.y,20,['#ff5a6a','#ffd0c0','#ffe87a'],{v:520,r:14});for(const e of this.d)if(!e.x0&&!(e.chn>2)&&Math.hypot(e.x-s.x,e.y-s.y)<200){e.chn=(e.chn||0)+1;e.v*=1+l*.5;e.hot=1;const a=Math.atan2(e.y-s.y,e.x-s.x);e.vx+=Math.cos(a)*380;e.vy+=Math.sin(a)*380-160}}}
  if(k=='bell'){s.u++;Snd.tone(1400,.3,{v:.07});if(s.u%(7-l)==0&&s.u<50){this.spawn(this.fresh('barley',800+rnd(-200,200),{g:1,v:Math.max(1,o.v)}));Snd.tone(1760,.5,{v:.14});puff(800,206,4,GOLD,{k:'star',v:200,r:10})}}
  if(k=='lime'){if(c)return;o.seen.set(s,1);o.lm=Math.min(o.lm+l*Math.ceil(n/2),l*n*3);snd('soda',.1);puff(o.x,o.y,4,['#c8f07a'],{v:180,r:7})}
  if(k=='barrel'){if(c||s.in.length>=4)return;o.x0=1;s.in.push(o);snd('drop',.05);if(s.in.length>=4)this.burst(s)}}
 burst(s){const L=s.in;s.in=[];snd('punch');snd('splash');shake(9);ring(s.x,s.y,130,'#ffc070',18);L.forEach((o,i)=>{this.d.push({...o,x0:0,x:s.x+(i-1.5)*14,y:s.y+46,vx:(i-1.5)*170,vy:-rnd(40,200),v:o.v*(1+s.lv*.75),seen:new Map([...o.seen,[s,1]]),tr:[]})})}
 // 손 ----------
 can(s){return s.k=='cork'||s.k==this.sel&&s.lv<3}
 choose(k){this.sel=k;this.left=2;this.st='place';this.w=0;if(!this.s.some(s=>this.can(s)))this.toAim()}
 down(x,y){if(this.st=='place'){const s=this.s.filter(s=>this.can(s)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(s&&Math.hypot(s.x-x,s.y-y)<84){if(s.k==this.sel){s.lv++;snd('evolve');say(`${s.lv}단계!`,s.x,s.y-60,GOLD,54)}else{s.k=this.sel;s.lv=1;s.u=0;snd('punch')}this.placed[s.k]=(this.placed[s.k]||0)+1;s.b=1;shake(7);puff(s.x,s.y,12,[GOLD,PG[s.k].c],{k:'star',v:300,r:12});ring(s.x,s.y,80,PG[s.k].c);this.r.board=this.s.map(s=>[s.k,s.lv]);if(--this.left<=0||!this.s.some(s=>this.can(s)))this.toAim()}}
  else if(this.st=='aim'){if(x>SX0-80&&x<SX1+80){this.ax=x;this.arm=1}}else if(this.st=='run')this.tx=clamp(x,SX0+20,SX1-20)}
 move(x,y){if(this.st=='aim'&&x>SX0-60&&x<SX1+60)this.ax=x;if(this.st=='run'&&x>0)this.tx=clamp(x,SX0+20,SX1-20)}
 up(){if(this.st=='aim'&&this.arm){this.arm=0;this.tx=clamp(this.ax,SX0+20,SX1-20);this.drop()}}
 key(k,on){if(k=='ArrowLeft'||k=='ArrowRight'){this.kv=on?(k=='ArrowLeft'?-1:1):0;if(this.st=='aim'&&on)this.ax=clamp(this.ax+this.kv*40,SX0+30,SX1-30)}if(k==' '&&on&&this.st=='aim'){this.arm=1;this.up()}}
 kind(){const c={};for(const s of this.s)if(s.k!='cork')c[s.k]=(c[s.k]||0)+s.lv;for(const k in this.placed)c[k]=(c[k]||0)+this.placed[k]*2.5;return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'split'}
 slot(k,l,x,y,s=1){q.save();q.translate(x,y);q.scale(s*(1+(l-1)*.1),s*(1+(l-1)*.1));if(k=='cork')ball(0,0,15,this.has('cork')?'#ffe0a0':'#f0cf9a',this.has('cork')?'#c98a2a':'#a8713a',7);else{if(l>1){q.beginPath();q.arc(0,0,PG[k].r+9,0,7);ink(13);ink(7,l>2?'#ff9ad0':GOLD)}PG[k].dr(l);if(l>1)for(let i=0;i<l;i++)star((i-(l-1)/2)*20,PG[k].r+9,9)}q.restore()}
 // 그림 ----------
 draw(){layer('brew',()=>{q.drawImage(IMG.r_brew3a,-70,-110,1740,932);q.fillStyle='rgba(16,8,18,.5)';q.fillRect(0,0,W,H);glow(1440,330,420,'#ffb050',.4);
   rr(SX0-54,150,SX1-SX0+108,740,46,lg(SX0-50,0,SX1+50,0,['#f0a060','#b0602a','#7a3a1a','#b0602a','#e89450']),15);rr(SX0-24,188,SX1-SX0+48,676,24,lg(0,188,0,864,['#1f4a50','#12303a','#0c1d28']),11);for(const x of[SX0-39,SX1+39])for(let i=0;i<9;i++)blob(x,210+i*78,7,7,'#ffd8a0',5);q.save();q.beginPath();q.roundRect(SX0-20,192,SX1-SX0+40,668,20);q.clip();glow(800,480,420,'#ffa040',.2);q.globalAlpha=.07;q.fillStyle='#fff';q.save();q.translate(620,500);q.rotate(.5);q.fillRect(-60,-600,90,1200);q.fillRect(60,-600,26,1200);q.restore();q.restore()});
  const G=this.G,run=this.st=='run',ax=clamp(this.ax||800,SX0+30,SX1-30);
  // 손님이 옆에 앉아 봐요
  const L=this.d.length?this.d.reduce((a,b)=>a.v>b.v?a:b):null,look=[clamp((((L?L.x:this.X)-1430)/500),-1,1),clamp((((L?L.y:760)-420)/300),-1,1)],act=this.actT>0,f=act?{eye:'happy',mouth:'yell',look}:this.mood>0?{eye:'happy',mouth:'grin',look}:this.st=='end'?{eye:'happy',mouth:'smile',look}:{eye:'look',look,mouth:this.sing>0?'o':null};
  q.save();pup(G.m,1482,980-(act?Math.abs(Math.sin(now*14))*40:this.mood>0?Math.abs(Math.sin(now*10))*18:0),740,{sy:br(2.4,.01),rot:this.sing>0?Math.sin(now*7)*.05:0,f});q.restore();
  // 앞 탁자와 병
  rr(1190,716,430,200,18,lg(0,716,0,900,['#a8642e','#5a2c14']),13);q.fillStyle='#ffffff22';q.fillRect(1200,724,410,8);
  this.flask(1284,728);
  T(this.G.s,1484,770,34,CREAM);for(let i=0;i<3;i++)heart(1440+i*44,822,13,i<this.pl?'#ff6a8a':'#5a3a38');
  // 증류기 안
  const sg=this.sing>0;if(sg){q.save();q.beginPath();q.roundRect(SX0-20,192,SX1-SX0+40,668,20);q.clip();for(let i=0;i<3;i++)glow(560+i*240,300+Math.sin(now*5+i*2)*70,240,['#ff9ad0','#ffd23c','#7fe0ff'][i],.32);q.restore()}
  for(const b of this.bd){q.globalAlpha=.25;blob(b[0],b[1],b[2],b[2],'#ffe0a0');q.globalAlpha=1}
  P('still',(this.st=='aim'||run&&this.w<.5?ax:800)-14,192,.24,{ox:300,oy:729,rot:run&&this.w<.3?Math.sin(this.w*60)*.03:0});
  for(let i=0;i<5;i++){const x=SX0+72+i*144,k=['mug','wine','bowl','wine','mug'][i],d=['beer','wine','whiskey','wine','beer'][i],u=clamp(.15+this.cur/this.Q[2]*.6,.15,.75);q.globalAlpha=.75;glass(k,x-(k=='mug'?6:0),862,(k=='wine'?.22:k=='bowl'?.28:.25)*(1+this.cup[i]*.1),{liq:u,top:u+(d=='beer'?.1:0)},d);q.globalAlpha=1;if(i==2&&this.has('mid'))T('×5',x,806,26,GOLD)}
  if(this.foam>0){const y=806-Math.min(1,this.foam*2)*10,w=(r,c)=>{for(let i=0;i<=20;i++)blob(SX0-6+i*36.6,y+Math.sin(now*5+i)*5,r+i%3*4,r*.8,c)};w(33,INK);w(27,'#fffaf0')}
  if(this.st=='aim'){q.save();q.setLineDash([4,18]);q.beginPath();q.moveTo(ax,216);q.lineTo(ax,730);ink(7,'#fff3cf55');q.restore();const D=this.drops[this.di];I(D.k,ax,206+Math.sin(now*6)*3,66,{mid:1})}
  const pl=this.st=='place';for(const s of this.s){if(pl&&this.can(s)){q.beginPath();q.arc(s.x,s.y,(s.k=='cork'?27:46)+Math.sin(now*6+s.x)*3,0,7);ink(6,s.k=='cork'?'#ffd23cbb':'#ff9ad0')}this.slot(s.k,s.lv,s.x+(this.kick?Math.sin(now*70)*this.kick*7:0),s.y+s.b*4,1+s.b*.16);if(s.k=='cherry'&&s.u)for(let i=0;i<s.u;i++)blob(s.x-24+i*16,s.y-42,5,5,'#ff5a6a',4);if(s.in.length)T(s.in.length+'/4',s.x,s.y,24,GOLD)}
  if(pl&&ptr.x>SX0&&ptr.x<SX1){q.globalAlpha=.7;this.slot(this.sel,1,ptr.x,ptr.y,1.05);q.globalAlpha=1}
  // 손님 잔: 네 방울이 닿으면 손님이 나서요
  if(run&&this.gu<2){const{x,y}=this.gs,b=this.gt2=Math.max(0,(this.gt2||0)-.016),z=back(Math.min(1,this.gt*4))*(1+b*.6);glow(x,y,76,GOLD,.45+Math.sin(now*6)*.15);q.save();q.translate(x,y+34);q.scale(z,z);glass('bowl',0,0,.3,{liq:this.gf/4*.8,top:this.gf/4*.8},'whiskey');q.restore();T(this.gf+'/4',x,y+52,22,GOLD)}
  // 방울
  q.save();q.globalCompositeOperation='lighter';for(const o of this.d)for(let i=2;i<o.tr.length;i+=2){q.globalAlpha=.3*(1-i/o.tr.length);q.beginPath();q.arc(o.tr[i],o.tr[i+1],o.r*(1-i/16),0,7);q.fillStyle=o.hot?'#ff5a1e':o.lm?'#9ae03a':DR[o.k].c[1];q.fill()}q.restore();
  const top=L&&this.d.length>2?L:null;for(const o of this.d){const z=o.r+Math.min(13,Math.log2(1+o.v)*.8),c=DR[o.k].c;if(o.bn>=this.BN){q.beginPath();q.arc(o.x,o.y,z+6,0,7);ink(4,GOLD)}dropS(o.x,o.y,z,c[0],o.hot?'#f0441a':o.lm?'#6ab01e':c[1]);if(o==top||this.d.length<4&&o.v>1)T(fmt(o.v),o.x,o.y-z-18,24,CREAM)}
  // 쟁반 든 오리
  {const X=this.X,s=this.sq,w=this.HW,y=748+s*9;I('duck_body',X,876,112,{flip:this.lean<0,sy:1-s*.16,sx:1+s*.1,rot:this.lean*.16});q.save();q.translate(X,y);q.rotate(this.lean*.05);rr(-w,-10,w*2,22,11,lg(0,-10,0,14,['#fff0a8','#d8921a']),10);q.fillStyle='#ffffffaa';q.fillRect(-w+16,-6,w*.7,4);q.restore()}
  for(const p of this.pop){const u=p.t/.75;q.globalAlpha=1-u*u;T('+'+fmt(p.v),p.x,p.y-u*46,clamp(20+Math.log2(1+p.v)*2.6,22,58),p.m>1?GOLD:p.m?'#fff3cf':'#c8f07a');q.globalAlpha=1}
  if(run&&this.ch>14){const z=clamp(30+this.ch*.12,34,64);T('연쇄 '+this.ch,800,172,z,this.ch>150?'#ff9ad0':this.ch>60?'#ff9a3a':GOLD,{sc:1+Math.max(0,.12-(this.t*8%1)*.12)})}
  this.left_();this.tip_();this.hint_();
  if(this.st=='end'){q.fillStyle=`rgba(14,8,20,${Math.min(.8,this.w)})`;q.fillRect(0,0,W,H)}}
 // 병이 차오르는 높이: 별 셋이 같은 간격이 되게
 lvl(v){const Q=[1,...this.Q];if(v<=1)return 0;for(let i=1;i<4;i++)if(v<Q[i])return(i-1+Math.log(v/Q[i-1])/Math.log(Q[i]/Q[i-1]))/3;return 1}
 flask(x,y){const u=this.lvl(this.sh),h=360,top=y-20-h*.86,p=()=>{q.beginPath();q.moveTo(x-24,y-h-40);q.lineTo(x-24,y-h+10);q.quadraticCurveTo(x-60,y-h+30,x-60,y-h+90);q.lineTo(x-60,y-20);q.quadraticCurveTo(x-60,y,x-42,y);q.lineTo(x+42,y);q.quadraticCurveTo(x+60,y,x+60,y-20);q.lineTo(x+60,y-h+90);q.quadraticCurveTo(x+60,y-h+30,x+24,y-h+10);q.lineTo(x+24,y-h-40);q.closePath()};
  if(u>=1)glow(x,y-180,250,GOLD,.6);p();ink(18);q.fillStyle='#d6ece4e0';q.fill();q.save();p();q.clip();const Y=v=>y-v*(h-40);const g=this.grade(),c=g>2?['#ffb0e0','#c03a8a']:g>1?['#ffe070','#f08a1e']:['#f0b22c','#b8690c'],yy=Y(u);q.beginPath();q.moveTo(x-90,yy);for(let i=0;i<=8;i++)q.lineTo(x-90+i*23,yy+Math.sin(now*4+i)*(this.st=='run'?5:2));q.lineTo(x+95,y+8);q.lineTo(x-90,y+8);q.closePath();q.fillStyle=lg(0,yy,0,y,c);q.fill();for(let i=0;i<7;i++){const v=(now*.35+i*.13)%1;blob(x-60+i*20,lerp(y,yy,v),4,4,'#ffffff88')}q.globalAlpha=.55;q.fillStyle='#fff';q.fillRect(x-48,y-h+110,11,190);q.restore();p();ink(6);
  for(let i=0;i<3;i++){const Yy=Y((i+1)/3),ok=g>i;q.beginPath();q.moveTo(x-56,Yy);q.lineTo(x+56,Yy);ink(4,ok?'#ffffffcc':'#17110c66');star(x+(i==2?0:36),Yy,ok?19:15,ok?GOLD:'#8a9a96')}
  const s=fmt(this.sh);T(s,x,y-64,clamp(190/s.length,32,58),CREAM);T(g<3?`다음 별 ${fmt(this.Q[g])}`:'별 셋 가득!',x+4,y+66,26,GOLD)}
 left_(){paper(28,150,340,710);if(this.st=='pick'||this.st=='place'){const pl=this.st=='place';T(pl?`${this.left}개 꽂기`:'새 못 고르기',198,204,36,'#7a2230',{flat:1});this.opt.forEach((k,i)=>{const y=244+i*200,on=this.sel==k,hov=!pl&&ptr.x>58&&ptr.x<338&&ptr.y>y&&ptr.y<y+184,D=PG[k],d=hov?-5:0,have=this.s.filter(s=>s.k==k).length;q.save();if(this.sel&&!on)q.globalAlpha=.35;rr(58,y+d,280,184,20,on||hov?'#ffe9a8':'#fff7e0',on?14:9);glow(198,y+58+d,74,D.c,.5);this.slot(k,1,198,y+56+d,1.25);T(D.n,198,y+118+d,31,BROWN,{flat:1});const s=D.d(1,this.night),z=Math.min(23,23*256/tw(s,23));T(s,198,y+154+d,z,'#7a4a2a',{flat:1});if(have)T('있음 '+have,300,y+24+d,18,'#a8402e',{flat:1});q.restore();if(!pl)zone(58,y,280,184,()=>this.choose(k))});return}
  T('오늘 모은 재료',198,204,34,'#7a2230',{flat:1});const n=this.drops.length,h=n>4?118:146;this.drops.forEach((D,i)=>{const y=240+i*(h+6),on=this.di==i,aim=this.st=='aim',hov=aim&&!D.used&&ptr.x>58&&ptr.x<338&&ptr.y>y&&ptr.y<y+h;q.save();if(D.used&&!(on&&this.st=='run'))q.globalAlpha=.3;rr(58,y,280,h,18,on&&!D.used||hov?'#ffe9a8':'#fff7e0',on?13:8);I(D.k,112,y+h/2,h*.62,{mid:1});T(DR[D.k].n,238,y+h*.32,28,BROWN,{flat:1});const s=DR[D.k].d,m=s.length>11?s.lastIndexOf(' ',Math.ceil(s.length/2)+1):-1,ls=m>0?[s.slice(0,m),s.slice(m+1)]:[s];ls.forEach((t,j)=>T(t,238,y+h*.58+j*24,19,'#7a4a2a',{flat:1}));q.restore();if(aim&&!D.used)zone(58,y,280,h,()=>{this.di=i})})}
 hint_(){const s=this.st;let h={pick:'새 못을 하나 고르세요. 두 개씩 드려요',place:this.night>1||Object.keys(this.placed).length?'빈 자리에 꽂거나, 같은 못 위에 겹쳐 키우세요':'반짝이는 자리에 못을 꽂으세요',aim:'재료를 고르고, 떨어뜨릴 자리에서 손을 떼세요'}[s];if(s=='run'&&(store.taught||0)<4)h='오리를 움직여 방울을 받아치세요!';else if(s=='run'&&this.gn<1&&this.night<3&&this.w<4)h=`${this.G.s}의 잔에 네 방울을 채워 보세요`;if(h)hint(h,46);else if(s=='run'&&this.w>19)T('마감이에요! 남은 방울은 오리가 받아요',800,46,32,'#ffb0a0')}
 tip_(){if(this.st!='tip')return;const v=back(this.w*3);q.fillStyle='rgba(14,8,20,.72)';q.fillRect(0,0,W,H);q.save();q.translate(800,450);q.scale(v,v);q.translate(-800,-450);T('비법 하나를 전수받아요',800,170,68,GOLD);this.tp.forEach((k,i)=>{const x=170+i*430,y=260,hov=ptr.x>x&&ptr.x<x+400&&ptr.y>y&&ptr.y<y+380,d=hov?-10:0;paper(x,y+d,400,380);glow(x+200,y+140+d,140,'#ffb040',.6);q.save();q.translate(x+200,y+140+d);q.scale(2,2);TIP[k][2]();q.restore();T(TIP[k][0],x+200,y+264+d,40,RED,{flat:1});const z=Math.min(27,27*340/tw(TIP[k][1],27));T(TIP[k][1],x+200,y+322+d,z,BROWN,{flat:1});if(this.w>.35)zone(x,y,400,380,()=>this.learn(k))});q.restore()}
 learn(k){this.tips.push(k);this.r.tips=[...this.tips];save();snd('evolve');if(k=='more')this.drops.push({k:'barley',used:0});this.deal()}
}

const NTH=n=>['','첫째','둘째','셋째','넷째','다섯째','마지막'][n]||n+'째';

const btlName=b=>`${b.who}의 ${GRD[b.g]} ${PG[b.k].b}`;

// 문 닫은 뒤: 오늘 누가 남을까
class After{constructor(){const r=run();r.stage='after';save();this.r=r;const L=shuffle(Object.keys(GS)).filter(k=>k!=r.last);this.o=L.slice(0,2);this.t=0}
 init(){Snd.mode('day');snd('tally')}
 step(dt){this.t+=dt}
 draw(){layer('after',()=>{q.save();q.scale(1.12,1.12);P('bg',-90,-10);q.restore();q.fillStyle='#3a1610';q.fillRect(0,700,W,200);q.fillStyle='rgba(14,8,30,.55)';q.fillRect(0,0,W,H);glow(480,420,480,'#ffb050',.4);glow(1120,420,480,'#ffb050',.4)});
  T('가게 문을 닫았어요',800,62,54,GOLD);T(this.r.fresh?'못 판을 새로 갈았어요. 누구와 다시 키워 볼까요?':'증류기 앞에 누구를 앉힐까요?',800,122,34,CREAM);
  this.o.forEach((id,i)=>{const G=GS[id],l=Math.min(3,(this.r.pal[id]||0)+1),x=190+i*640,w=580,y=170,h=560,hov=ptr.x>x&&ptr.x<x+w&&ptr.y>y&&ptr.y<y+h,u=back(clamp(this.t*2.4-i*.2,0,1)),d=(hov?-10:0)+(1-u)*60;q.save();q.globalAlpha=clamp(u,0,1);rr(x,y+d,w,h,28,lg(0,y,0,y+h,[shadeC(G.col,1),shadeC(G.col,.45)]),hov?17:13,hov?GOLD:INK);q.save();q.beginPath();q.roundRect(x+7,y+d+7,w-14,h-14,22);q.clip();glow(x+170,y+260,270,'#fff0c0',.55);pup(G.m,x+160,y+d+690,680,{sy:br(2.4,.012,i),f:hov?{eye:'happy',mouth:'smile'}:null});q.restore();
   bubble(x+426,y+d+92,280,120,x+262,y+d+140);const m=G.hi.lastIndexOf(' ',Math.ceil(G.hi.length/2)+2);T(G.hi.slice(0,m),x+426,y+d+78,22,BROWN,{flat:1});T(G.hi.slice(m+1),x+426,y+d+108,22,BROWN,{flat:1});
   T(G.n,x+426,y+d+196,34,CREAM);for(let j=0;j<3;j++)heart(x+382+j*44,y+d+240,14,j<l?'#ff6a8a':'#5a3a38');
   paper(x+290,y+d+274,272,264);T('잔이 차면',x+426,y+d+314,22,'#7a4a2a',{flat:1});T(G.t,x+426,y+d+356,38,RED,{flat:1});const s=G.d(l),W1=s.split(' '),L=[''];for(const a of W1){if(L.at(-1)&&(L.at(-1)+' '+a).length>12)L.push(a);else L[L.length-1]+=(L.at(-1)?' ':'')+a}L.forEach((t,j)=>T(t,x+426,y+d+404+j*32,25,BROWN,{flat:1}));q.restore();if(this.t>.5)zone(x,y,w,h,()=>this.sit(id))});
  btn(590,776,420,76,'오늘은 그냥 잘래요',()=>this.skip(),{c:'#5a3a28',z:32})}
 sit(id){snd('clink');go(new Brew(id))}
 skip(){const r=this.r;r.btl=null;next(r)}}

// 다 된 술: 마개, 이름표, 별
class Cork{constructor(b){this.b=b;this.t=0;this.noParts=1;const g=b.grade(),r=run();this.g=g;this.k=b.kind();this.v=b.cur;this.who=b.G.s;r.pal[b.id]=(r.pal[b.id]||0)+1;r.last=b.id;r.tot+=b.cur;r.btl=g?{k:this.k,g,who:b.G.s,v:b.cur}:null;if(g){r.shelf.push(r.btl);this.nw=(store.book[this.k]||0)<g;store.book[this.k]=Math.max(store.book[this.k]||0,g)}this.rec=b.cur>(store.best['n'+r.n]||0);if(this.rec)store.best['n'+r.n]=b.cur;r.n++;r.stage='fight';save()}
 init(){snd('pour')}
 step(dt){const p=this.t;this.t+=dt;const at=x=>p<x&&this.t>=x;if(!this.g){if(at(.5))snd('lose');return}if(at(.55)){snd('punch');snd('pop');shake(16);puff(800,250,16,['#fffaf0',GOLD],{up:1,v:420,r:13})}if(at(1.05)){snd('slap');shake(9)}for(let i=0;i<this.g;i++)if(at(1.45+i*.28)){snd('coin');Snd.tone(660*2**(i/3),.4,{v:.2});puff(700+i*100,640,10,GOLD,{k:'star',v:300,r:14});shake(7)}if(at(1.5+this.g*.28)&&this.g>2){snd('win');puff(800,400,60,[GOLD,'#ff9ad0','#fff'],{k:'star',v:900,r:22,t:1.6})}}
 draw(){layer('cork',()=>{cellarBg(.6);glow(800,400,560,'#ffb050',.4);rr(-40,560,1680,400,0,lg(0,560,0,900,['#a8642e','#4a2410']),13)});const b=this.b,g=this.g;
  pup(b.G.m,1290,1120-(g>1?Math.abs(Math.sin(now*8))*16:0),860,{sy:br(),f:g?{eye:'happy',mouth:g>1?'grin':'smile'}:{eye:'shut',mouth:'flat'}});I('duck_body',330,720,270);
  if(!g){T('술이 되려면 조금 모자랐어요',800,180,60,'#ffb0a0');glass('bowl',800,560,.9,{liq:.3,top:.3},'whiskey');T(`${fmt(this.v)}잔 / ${fmt(b.Q[0])}잔`,800,640,48,CREAM);T('꽂은 못은 그대로 남아요. 내일은 더 많이 나올 거예요',800,712,32,CREAM)}
  else{const u=this.t;q.save();q.translate(800,560);const z=u<.55?lerp(1.25,1,out(u*2)):1+.05*Math.max(0,1-(u-.55)*5);q.scale(z,z);bottle(this.k,g,0,0,340);q.restore();if(u>1.05){const v=back(clamp((u-1.05)*5,0,1));q.save();q.translate(800,150);q.scale(v,v);T(`${this.who}의 ${GRD[g]}`,0,-46,46,CREAM);T(PG[this.k].b,0,22,82,g>2?'#ff9ad0':GOLD);q.restore()}
   for(let i=0;i<3;i++){const v=clamp((u-1.45-i*.28)*5,0,1);star(700+i*100,640,34*(i<g?1+Math.sin(v*3.14)*.5:1),i<g&&v?GOLD:'#5a3a28')}if(u>1.6)T(`모두 ${fmt(this.v)}잔${this.rec?', 최고 기록':''}`,800,704,32,CREAM)}
  drawParts();if(this.t>(g?1.9:.9)){btn(570,756,460,92,g?'다음 밤에 들고 가기':'다음 밤으로',()=>go(new Night),{c:'#5f7a2a',z:40})}}}

// ---------- 본 게임과 잇는 곳 ----------
// Still.open({run, hv, muted, onDone(run, 술병 또는 null), onExit()})  run은 지난번에 돌려받은 것(처음이면 없음)
let api=null,box=null,raf=0,kept=null;
class Night{init(){finish()}step(){}draw(){}}
const Menu={init(){exitStill()},step(){},draw(){}};
function next(r){finish(1)}
function shut(){cancelAnimationFrame(raf);raf=0;frame.l=0;if(box)box.hidden=true;Snd.quiet();scene=null}
function finish(skip){const a=api,r=store.run;api=null;if(!a)return;shut();if(r&&skip!==1){r.keep={book:store.book,best:store.best,taught:store.taught};r.shelf=r.shelf.slice(-40)}a.onDone(skip===1?null:r,skip===1?null:r.btl)}
function exitStill(){const a=api;api=null;if(!a)return;store.run=kept;shut();a.onExit&&a.onExit()}
function images(){const L=[];for(const n in window.STILL_ART){const o=n.startsWith('plank')?WI:IMG;if(!o[n])L.push(new Promise(r=>{const i=new Image();i.onload=()=>{o[n]=i;r()};i.onerror=()=>{console.warn('못 읽은 그림',n);r()};i.src=window.STILL_ART[n]}))}return Promise.all(L)}
function build(){box=document.createElement('div');box.id='still';box.hidden=true;box.innerHTML='<canvas id="stillC" aria-label="문 닫은 뒤 증류기"></canvas>';document.body.append(box);cv=box.firstChild;q=cv.getContext('2d');addEventListener('resize',()=>api&&fit());
 const mv=e=>{[ptr.x,ptr.y]=local(e)};
 cv.addEventListener('pointerdown',e=>{if(!scene)return;e.preventDefault();e.stopPropagation();Snd.init();try{cv.setPointerCapture(e.pointerId)}catch(x){}mv(e);ptr.on=true;const b=[...btns].reverse().find(b=>ptr.x>b.x&&ptr.x<b.x+b.w&&ptr.y>b.y&&ptr.y<b.y+b.h);if(b){snd('pick');ptr.on=false;b.fn();return}scene.down&&scene.down(ptr.x,ptr.y)});
 cv.addEventListener('pointermove',e=>{if(!scene)return;mv(e);scene.move&&scene.move(ptr.x,ptr.y)});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(!scene)return;const o=ptr.on;ptr.on=false;if(o&&scene.up)scene.up(ptr.x,ptr.y);if(e.pointerType=='touch')ptr.x=ptr.y=-99});
 // 놀이가 열려 있는 동안에는 본 게임 단축키가 눌리지 않게 막아요
 for(const n of['keydown','keyup'])addEventListener(n,e=>{if(!api||!scene)return;e.stopImmediatePropagation();if(e.key==' '||e.key.startsWith('Arrow'))e.preventDefault();if(!e.repeat&&scene.key)scene.key(e.key,n=='keydown')},true)}
async function open(o){if(!box)build();api=o;await Promise.all([images(),document.fonts.load('30px Sign','가1')]);if(api!==o)return;Object.assign(store,o.run&&o.run.keep||{});store.run=o.run?JSON.parse(JSON.stringify(o.run)):newRun();{const o=newRun(),r=store.run;for(const k in o)if(r[k]==null)r[k]=o[k];if(r.n>NIGHTS)store.run={...o,hv:r.hv,pal:r.pal,shelf:r.shelf,keep:r.keep,fresh:1};else if(r.n>1)delete r.fresh}delete store.run.keep;kept=o.run||null;if(o.hv&&o.hv.length)store.run.hv=o.hv;muted=!!o.muted;Snd.set('sfx',!muted);Snd.set('mus',false);Snd.init();box.hidden=false;fit();go(new After);raf=requestAnimationFrame(frame)}
// 술병 그림을 다른 캔버스에 그려 줘요
function thumb(c,k,g){const q0=q,n0=now;q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);bottle(k,g,c.width/2,c.height*.95,c.height*.82);q=q0;now=n0}
function icon(k,s=96){const c=document.createElement('canvas');c.width=c.height=s;const q0=q;q=c.getContext('2d');q.translate(s/2,s/2);q.scale(s/90,s/90);PG[k].dr(1);q=q0;return c}
const PG2=()=>Object.fromEntries(PKS.map(k=>[k,{n:PG[k].b,c:PG[k].c}]));
return{open,images,thumb,icon,kinds:PG2(),grade:GRD,get on(){return !!api},_t:{tick:d=>tick(d),get s(){return scene},SLT,PKS,run:()=>store.run,cv:()=>cv,btns:()=>btns,toC(x,y){const r=cv.getBoundingClientRect();return rot?[r.left+(1-y/H)*r.width,r.top+x/W*r.height]:[r.left+x/W*r.width,r.top+y/H*r.height]}}};

})();
