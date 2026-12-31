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
 function music(){if(!ac||!mo)return;const bpm=mode=='night'?158:mode=='boss'?182:104,b=60/bpm;if(next<ac.currentTime-.5)next=ac.currentTime+.05;
  while(next<ac.currentTime+.25){const s=step%2,beat=(step>>1)%4,bar=(step>>3)%8,[root,ch]=CH[bar],t=next,o={t,dst:mus};
   if(!s){const w=[0,7,10,CH[(bar+1)%8][0]-root+(CH[(bar+1)%8][0]>root?-1:1)][beat];tone(HZ(root+(beat==2&&bar%2?3:w)),b*.8,{...o,v:.75,type:'triangle'});hiss(.05,{...o,f:7500,v:beat%2?.32:.16,q:.6});if(beat%2)hiss(.16,{...o,f:3500,v:.14,q:.4});if(mode!='day')tone(62,.12,{...o,to:42,v:beat%2?0.001:.6})}
   else if(beat%2)hiss(.04,{...o,f:8500,v:.2,q:.6});
   if((s&&beat==1)||(!s&&beat==3&&bar%2)||(s&&beat==3&&Math.random()<.4))ch.forEach(n=>tone(HZ(n),.22,{...o,v:.11,type:'triangle',a:.008}));
   if(mode!='day'&&Math.random()<(s?.34:.5)&&bar%4!=3){mel=Math.max(0,Math.min(7,mel+Math.round(r(-2.4,2.4))));tone(HZ(SC[mel]),b*(s?.3:.6),{...o,v:.12,type:mode=='boss'?'sawtooth':'square',a:.012})}
   next+=b*(s?.36:.64);step++}}
 // 다른 앱으로 가면 음악도 쉬어요
 document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
 return{live:()=>ac&&on&&ac.state=='running',get ctx(){return ac},get out(){return out},init,get state(){return ac?ac.state:'none'},voice(f){if(!ac||!on)return;tone(f,.055,{to:f*r(.86,1.12),v:.11,type:'triangle',a:.006});tone(f*2.02,.035,{v:.03,type:'square',a:.005})},play(n,gap=.04){if(!ac||!on)return;const t=ac.currentTime;if(t-(last[n]||0)<gap)return;last[n]=t;FX[n]&&FX[n]()},mode(m){mode=m},duck(s){if(!ac||!mo)return;const t=ac.currentTime;mus.gain.cancelScheduledValues(t);mus.gain.setValueAtTime(.05,t);mus.gain.linearRampToValueAtTime(.3,t+s+.8)},set(k,v){if(k=='sfx')on=v;else mo=v;if(out){out.gain.value=on?.55:0;mus.gain.value=mo?.3:0}}}})();
