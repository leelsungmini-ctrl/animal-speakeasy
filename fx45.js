// fx45/pack45.py가 넣은 그림 자리
Object.assign(ART,{"fx_khalf": [0, 0, 154.4, 200], "fx_kup": [0, 0, 154.4, 200], "fx_lime": [0, 0, 90.8, 92]});
// 술과 효과 그림 새 초안 (v45). 맞는 때와 힘은 그대로이고 보이는 것만 달라요. FX45.on을 끄면 예전 그림이에요.
// 원칙: 여러 덩이를 하나로 합쳐 바깥에만 먹선, 어두운 색 / 본색 / 빛 세 겹, 얇은 동그라미와 동그란 알갱이는 쓰지 않기.
window.FX45=(()=>{const{rope,leaf,coil,Q,K}=FX39,{quad,cut,norm,off,rib,path,drop,curl,circ,mass,many,splash,stream,bead,foam,slab,clod,haze,eo,cl}=K,{brush,gl,put,burst,spark4,rs,DUST}=U25;
const PI=Math.PI,sin=Math.sin,cos=Math.cos,hyp=Math.hypot,A={on:true},E=[];
const el=(x,y,a,b,r=0)=>{a=Math.abs(a);b=Math.abs(b);g.moveTo(x+a*cos(r),y+a*sin(r));g.ellipse(x,y,a,b,r,0,PI*2,true)},FI='#7a1a08';
const pulse=(u,a=.12,b=.8)=>u<a?eo(u/a):1-cl((u-b)/(1-b))**2;
const FC=['#3a0f08','#e33d12','#ff8f1c','#ffd23c','#fff6c8'];
// 고른 술의 색 네 겹
const shade=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>cl(k<0?v*(1+k):v+(255-v)*k,0,255)|0;return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
const PAL={wine:Q.wine,beer:Q.beer,whiskey:Q.whiskey},pal=k=>{if(PAL[k])return PAL[k];const L=typeof LIQ41!='undefined'&&LIQ41[k]||['#8a6ad0','#3a2860','#e0d0ff'];return PAL[k]=[shade(L[1],-.55),L[0],L[2],'#ffffff']};
PAL.mak=['#5e4c30','#e2d2ae','#fbf4e2','#ffffff'];PAL.teq=['#123f3a','#3fb8a8','#a8f2e4','#ffffff'];

// ---------- 불 ----------
// 한 줄기: 배가 부르고 끝이 뾰족하게 휘어요
const spine=(x,y,h,ph,lean=0)=>{const P=[];for(let i=0;i<=11;i++){const v=i/11;P.push([x+(sin(T*8.5+ph-v*3.4)*.17*v+sin(T*5.3+ph*1.7-v*1.8)*.1*v)*h+lean*h*v*v,y-h*v])}return P};
const fw=v=>v<.26?.7+.3*sin(v/.26*PI/2):((1-v)/.74)**1.05;
// L: [x,y,높이,너비,위상,기울기] 여러 줄기를 한 덩어리 불로
function blaze(L,o={}){const ink=o.ink??4.5,lay=(kh,kw,dy=0)=>{for(const[x,y,h,w,ph,ln]of L){if(h<5)continue;const P=spine(x,y+dy,h*kh,ph,ln);brush(P,w*kw,fw);circ(P[0][0],P[0][1]-w*kw*.1,w*kw*.36)}if(o.pool){const[X,Y,r]=o.pool;g.moveTo(X+r*kw,Y);el(X,Y,r*kw,r*.075*kw+3,0)}};
 mass(()=>lay(1,1),o.dark||FI,o.c||FC[1],ink);many(FC[2],()=>lay(.76,.72));many(FC[3],()=>lay(.54,.48));many(FC[4],()=>lay(.31,.27))}
const flamelet=(x,y,r,a,ph=0)=>{if(r<2)return;g.save();g.translate(x,y);g.rotate(a);const s=(k,c,w)=>{const f=()=>{g.moveTo(0,-r*2.3*k);g.bezierCurveTo(r*.5*k,-r*1.1*k,r*1.05*k,-r*.4*k,r*.8*k,r*.3*k);g.bezierCurveTo(r*.6*k,r*.95*k,-r*.6*k,r*.95*k,-r*.8*k,r*.3*k);g.bezierCurveTo(-r*.95*k,-r*.4*k,-r*.1*k,-r*.8*k,0,-r*2.3*k)};w?mass(f,FC[0],c,w):many(c,f)};s(1,FC[1],3);s(.72,FC[2]);s(.42,FC[3]);g.restore()};
const sparks=(x,y,w,h,n,sd=0,c='#ffd23c')=>{for(let i=0;i<n;i++){const q=(rs(i*3+sd)+T*(.7+rs(i+sd)*.6))%1,X=x+(rs(i*7+sd)-.5)*w+sin(q*9+i)*14,Y=y-q*h;gl(X,Y,11*(1-q)+3,11*(1-q)+3,c,.9*(1-q));many(q<.5?'#fff6c8':'#ffb43c',()=>circ(X,Y,2.6*(1-q)+.6))}};
// 불덩이가 뭉게뭉게 부풀었다 꺼지는 첫 순간 (햇살처럼 뻗는 모양은 쓰지 않아요)
function fan(x,y,R,k,n=9,sd=0){if(k<=0||k>=1)return;const e=eo(k*1.7),sh=(1-cl((k-.25)/.75))**.8,L=[];for(let i=0;i<n;i++){const o=(i-(n-1)/2)/((n-1)/2),h=(.25+.6*rs(sd+i*3))*(1-.55*o*o);L.push([x+o*R*.62*e+sin(k*9+i)*5,y-R*h*e-k*R*.3,R*(.2+.13*rs(sd+i*5))*(.5+.5*e)*sh])}L.push([x,y-R*.2*e,R*.34*e*sh]);const q=L.filter(p=>p[2]>2);if(!q.length)return;
 gl(x,y-30,R*1.5,R*1.2,'#ffd23c',.8*(1-k));mass(()=>q.forEach(p=>circ(...p)),FI,FC[1],4.5);many(FC[2],()=>q.forEach(([a,b,r])=>circ(a,b+r*.14,r*.76)));many(FC[3],()=>q.forEach(([a,b,r])=>circ(a,b+r*.26,r*.54)));if(k<.45)many(FC[4],()=>q.forEach(([a,b,r])=>circ(a,b+r*.34,r*.3)))}
// 땅 위로만 튀는 물보라
const up=(y,f)=>{g.save();g.beginPath();g.rect(-1e5,-1e5,2e5,1e5+y);g.clip();f();g.restore()};
// 바닥에 번진 위스키에 붙은 불. 알코올이라 가장자리가 파래요
function fireZone(z){const a=cl(z.t*6)*cl((z.max-z.t)*1.3),r=z.r,Y=z.y+10,n=9,L=[],B=[];gl(z.x,Y-60,r*1.9,210,'#ff7a1e',.5*a);
 mass(()=>{for(let i=0;i<7;i++)el(z.x+(i-3)*r*.28,Y+4+(i%2)*3,r*.27*(.85+.3*rs(i)),11+4*rs(i+3),0)},'#2a1008','#7a2c0c',4);many('#e08a2a',()=>{for(let i=0;i<5;i++)el(z.x+(i-2)*r*.38+6,Y+6,r*.13,3.2,0)});
 for(let i=0;i<7;i++){const o=(i-3)/3.4,h=(44+22*rs(i+9))*(1+.25*sin(T*12+i*2.2))*a;B.push([z.x+o*r*1.14,Y+5,h*(.3+.22*Math.abs(o)),40,i*2.3+4,o*.5])}
 const H=[.42,.66,.4,.84,.5,.98,.44,.72,.46];for(let i=0;i<n;i++){const o=(i-4)/4;L.push([z.x+o*r*.86+(rs(i)-.5)*14,Y+(i%2)*5,(150*H[i]+22*sin(T*7+i*1.9)+12*sin(T*17+i*4))*a*(z.t<.25?1.35-z.t*1.4:1),(46+14*rs(i+2))*(.6+.4*a),i*1.9,-o*.16])}
 blaze(L,{pool:[z.x,Y,r*.9]});{const P=[];for(let i=0;i<=24;i++){const b=PI*(1-i/24);P.push([z.x+cos(b)*r*.98,Y+2+sin(b)*13+sin(T*15+i*1.7)*2.5])}gl(z.x,Y+12,r*1.1,34,'#3f9fff',.8*a);rib(P,11*a,'#2f86f0',v=>.5+.5*sin(v*22+T*12)**2);rib(P,4.5*a,'#bfeaff',v=>.4+.6*sin(v*22+T*12)**2)}
 for(let i=0;i<5;i++){const q=(rs(i+1)+T*(.85+.3*rs(i)))%1,o=(rs(i*5)-.5)*1.3;flamelet(z.x+o*r+sin(q*7+i)*16,Y-(96+50*rs(i+2))*a-q*120,(13+5*rs(i))*(1-q)*a,sin(T*6+i)*.35)}
 sparks(z.x,Y-40,r*1.7,300,9,3);lights.push({x:z.x,y:z.y-50,r:460,c:'#ff7a20',t:0,max:.03})}
const flame45=(x,y,h)=>{if(h<42)h*=.72;const k=h/60,p=x*.13;blaze([[x-12*k,y,h*.6,21*k,p+1,-.1],[x,y,h*1.08,27*k,p,0],[x+12*k,y,h*.7,21*k,p+3,.1]],{ink:Math.max(2.2,3.6*Math.min(1,k))});const q=(T*1.3+p)%1;flamelet(x+sin(q*8+p)*9*k,y-h*1.05-q*h*.6,6.5*k*(1-q),sin(T*7)*.3)};
const tongue45=(x,y,h,ph)=>{const k=h/70;blaze([[x-11*k,y,h*.8,24*k,ph*6,-.12],[x+6*k,y,h*1.2,32*k,ph*6+2,.05]],{ink:Math.max(2.4,Math.min(4,4*k))})};

// ---------- 거품과 구름 ----------
const FOB=['#6b3a10','#edcf94','#fffaf0'];
function foamPop(z,u){const{x,y}=z,k=z.t/.62,C=Q.beer,Y=y+8,F0=[];
 if(k<1){gl(x,y-60,330*(1-k*.4),280,'#ffe08a',.75*(1-k));up(y+16,()=>splash(x,y-6,230,cl(k*1.02),C,-PI/2,1,10,z.sd))}
 const g0=eo(z.t/.16),sh=1-cl((z.t-.18)/.5);for(let i=0;i<15;i++){const a=rs(i+z.sd)*PI*2,d=150*rs(i*3+z.sd)**.6,R=(30+32*rs(i*5+z.sd))*g0*sh;F0.push([x+cos(a)*d*g0,y-64+sin(a)*d*.66*g0+(1-sh)*58*(.4+rs(i)),R])}
 const q=cl((u-.55)/.45);for(let i=0;i<23;i++){const o=(i-11)/11,R=(19+15*rs(i*3+2))*eo(z.t/.3)*(1-q)*(1-.42*o*o)*(1+.1*sin(T*6+i));F0.push([x+o*182*eo(z.t/.34),Y-R*.4,R])}
 for(let i=0;i<12;i++){const t=cl((z.t-.03*rs(i))/(.62+.25*rs(i+4)));if(t<=0||t>=1)continue;const a=-PI/2+(rs(i*7+z.sd)-.5)*2.7,v=300*(.6+.7*rs(i+8));F0.push([x+cos(a)*v*eo(t),y-50+sin(a)*v*eo(t)+250*t*t,(11+11*rs(i+1))*(1-t*.75)])}
 foam(F0.filter(p=>p[2]>1.5),...FOB);many('#fff',()=>F0.forEach(([X,Y2,R],i)=>{if(i%3==0&&R>12)el(X-R*.35,Y2-R*.5,R*.22,R*.12,-.5)}));
 g.lineWidth=2.4;g.strokeStyle='#d9a84e';g.lineCap='round';g.beginPath();F0.forEach(([X,Y2,R],i)=>{if(i%2&&R>15){g.moveTo(X+R*.05,Y2+R*.42);g.arc(X-R*.1,Y2+R*.1,R*.36,.9,2.5)}});g.stroke();
 for(let i=0;i<6;i++){const t=(rs(i)+T*.8)%1,X=x+(rs(i*3)-.5)*330,R=(7+7*rs(i+5))*sin(Math.min(1,t*1.25)*PI/2)*(1-q);if(t<.84&&R>1){g.save();g.globalAlpha*=.9;path('#ffffff55',()=>g.arc(X,Y-26-t*120,R,0,7),2.6,'#a8752a');many('#fff',()=>circ(X-R*.35,Y-26-t*120-R*.35,R*.24));g.restore()}}}
// 구름 한 덩이
const puffs=(L,o,sh,c,hi='#fff')=>{mass(()=>L.forEach(p=>circ(...p)),o,sh);g.save();g.beginPath();L.forEach(p=>circ(...p));g.clip();many(c,()=>L.forEach(([x,y,r])=>circ(x-r*.1,y-r*.26,r*.9)));many(hi,()=>L.forEach(([x,y,r])=>circ(x-r*.26,y-r*.46,r*.5)));g.restore()};
const wisp=(x,y,r,a,c,w=5,d=1)=>{const P=[];for(let i=0;i<=14;i++){const v=i/14,b=a+d*v*4.6,q=r*(1-v*.72);P.push([x+cos(b)*q,y+sin(b)*q*.8])}rib(P,w,c,v=>sin(v*PI)**.6)};
const grain=(x,y,s,a)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);path('#fffdf4',()=>g.ellipse(0,0,11,5,0,0,7),3.5,'#6b5836');many('#e6d8b4',()=>g.ellipse(1,2,7,1.8,0,0,7));g.restore()};
function milk(z,u){const R=B41.mak.r,g0=Math.min(1.06,eo(z.t/.32)*1.06)-(z.t>.3?.06*cl((z.t-.3)*4):0),a=cl((1-u)*4),Y=z.y+6,mk=(n,w,h,sd,y0)=>{const L=[];for(let i=0;i<n;i++){const o=n>1?i/(n-1)*2-1:0,r=h*(.62+.55*rs(sd+i*3))*(1-.34*o*o)*(1+.05*sin(T*1.6+i*1.9))*g0*(.3+.7*a);L.push([z.x+o*w*g0+sin(T*.8+i)*7,Y+y0-r*.55,r])}return L};
 g.globalAlpha*=cl(a*1.5);gl(z.x,Y-50,R*1.3,150,'#fff0d0',.35);for(let i=0;i<5;i++)haze(z.x+(i-2)*R*.42+sin(T*.7+i)*12,Y-62-14*rs(i),110,46,.55*a,'#f4e6c8');
 const f=mk(23,R*.94,42,11,6);puffs(f,'#4a3c2a','#dcc9a2','#fdf7e8','#ffffff');for(let i=0;i<6;i++)wisp(z.x+(i-2.5)*R*.34,Y-16-8*rs(i+4),12+5*rs(i),T*.7+i*1.7,'#d6c196',4.5,i%2?1:-1);
 for(let i=0;i<11;i++){const o=(i-5)/5.4,b=sin(T*1.8+i*2.1);grain(z.x+o*R*.86*g0+b*5,Y-13-15*rs(i*3)+b*3,(.8+.35*rs(i))*a*g0,rs(i*5)*3+b*.3)}for(const d of[-1,1])for(let i=0;i<3;i++){const q=(rs(i+d+4)+T*.26)%1;grain(z.x+d*R*(.62+.14*i)+sin(q*6+i)*10,Y-30-q*96,.95*sin(q*PI)*a,q*6+i)}
 const k=z.t/.55;if(k<1){const L=[];for(let i=0;i<14;i++){const b=-PI*(i+.5)/14+(rs(i)-.5)*.3,v=(150+190*rs(i*3))*eo(k);L.push([z.x+cos(b)*v*1.15,Y-40+sin(b)*v*.8+110*k*k,(26+20*rs(i+6))*(1-k)**.7])}puffs(L,'#4a3c2a','#dcc9a2','#fdf7e8')}}

// ---------- 잔이 날아가고 깨지는 것 ----------
const arc=(p,v)=>[lerp(p.sx,p.tx,v),lerp(p.sy,p.ty,v)-sin(v*3.14)*360];
function glassFly(p){const C=pal(cur41(p.d)),v=p.t/p.dur,n=14,P=[],b=Math.max(0,v-.24);for(let i=0;i<=n;i++){const q=lerp(b,v,i/n),a=arc(p,q);P.push([a[0]+sin(i*.9-T*22)*6*(1-i/n),a[1]+(1-i/n)*16*sin(i*1.3-T*14)])}
 if(v>.03){rib(P,30,C[1],q=>q**.8*(.8+.25*sin(q*16-T*26)),7,C[0]);rib(off(P,()=>-3),13,C[2],q=>q**.9);rib(cut(P,.45,.95),5,C[3],q=>sin(q*PI));for(let i=0;i<6;i++){const q=(rs(i)+T*2.1)%1,w=Math.max(0,v-.04-q*.24),a=arc(p,w),s=i%2?1:-1;if(w<=0)continue;drop(a[0]+s*(10+12*q),a[1]+12*s+70*q*q,(8+3*rs(i+3))*(1-q*.7),Math.atan2(1,-.5*Math.sign(p.tx-p.sx)),C[1],C[3],3.6)}}
 gl(p.x,p.y,70,70,C[2],.6);im('i_'+p.d,p.x,p.y,.54,{c:1,rot:p.t*13})}
function shards(x,y,k,sd=0,n=8){if(k>=1)return;for(let i=0;i<n;i++){const a=-PI/2+(rs(sd+i*3)-.5)*3.2,v=(130+190*rs(sd+i))*eo(k*1.1),X=x+cos(a)*v,Y=y+sin(a)*v*.95+210*k*k,s=(11+10*rs(sd+i*7))*(1-k*.45),r=k*9*(i%2?1:-1)+i;g.save();g.globalAlpha*=1-cl((k-.75)/.25);g.translate(X,Y);g.rotate(r);const w=.5+.4*rs(sd+i*2);path('#c8f0f4',()=>{g.moveTo(-s*w,s*.7);g.lineTo(s*.15,-s*1.25);g.lineTo(s*w,s*.45);g.closePath()},5);many('#ffffff',()=>{g.moveTo(-s*w*.55,s*.45);g.lineTo(s*.1,-s*.85);g.lineTo(s*.05,s*.4);g.closePath()});g.restore()}}
function crash(z,u){const C=pal(z.d);if(!/beer|mak|whiskey|bour|teq|chk/.test(z.d))up(z.y+18,()=>splash(z.x,z.y-4,130,cl(u*1.6),C,-PI/2,1.1,9,z.sd));shards(z.x,z.y-24,u,z.sd)}

// ---------- 팝콘 ----------
const KP=[[-13,3,13],[2,-13,14],[15,2,12],[3,11,13],[-9,-9,10]];
function corn(x,y,s,r,v=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);const B=KP.map(([a,b,c],i)=>[a*(1+.16*(rs(v+i)-.5)),b*(1+.16*(rs(v+i*3)-.5)),c*(.9+.25*rs(v+i*5))]);mass(()=>B.forEach(p=>circ(...p)),'#4a2808','#f0c878',4/Math.max(.6,s));many('#fff3cc',()=>B.forEach(([a,b,c])=>circ(a-c*.14,b-c*.2,c*.82)));many('#ffffff',()=>B.forEach(([a,b,c],i)=>{if(i!=3)circ(a-c*.3,b-c*.36,c*.34)}));path('#c9781c',()=>{g.ellipse(2,2,6.4,4.4,.5,0,7)},2.4,'#7a420e');g.strokeStyle='#d9a550';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(-7,7);g.quadraticCurveTo(-3,5,-2,0);g.moveTo(8,-4);g.quadraticCurveTo(7,0,10,4);g.stroke();g.restore()}
function pops(z){const k=z.t/.42,f=cl((z.max-z.t)*2.4);fan(z.x,z.y-8,180,k,9,3);const L=z.L;
 {const a=cl(z.t*5)*f;blaze([[-62,46],[-30,84],[2,112],[33,78],[64,50]].map(([o,h],i)=>[z.x+o,z.y+10,h*a*(1+.2*sin(T*11+i*2)),34,i*2+1,-o*.002]),{pool:[z.x,z.y+10,84*a]});sparks(z.x,z.y-30,120,190,4,8)}
 L.forEach((q,i)=>{const v=(z.t-q.a)/q.d,Y=z.y-20;if(v<0)return;if(v<1){const at=w=>[lerp(z.x,q.tx,w),Y-sin(w*PI)*q.h],P=[];for(let j=0;j<=9;j++)P.push(at(Math.max(0,v-.3+j/9*.3)));rib(P,24,'#ffcf6a',w=>w,5,'#8a4408');rib(P,10,'#fff6d0',w=>w);corn(...at(v),.72+v*.55,q.r+v*9,i)}
  else{const t=(v-1)*q.d,b=cl(t/.24),h=Math.abs(sin(Math.min(1,t/.3)*PI))*26*(t<.3);if(b<1){g.save();g.globalAlpha*=1-b*b;gl(q.tx,Y,130,110,'#ffc23c',.9*(1-b));burst(q.tx,Y+4,70+34*b,34+16*b,9,'#ffb52e',i,6);burst(q.tx,Y+4,46+24*b,24+12*b,9,'#fff6d0',i,0);g.restore();for(let j=0;j<5;j++){const c=-PI/2+(j-2)*.6;corn(q.tx+cos(c)*100*eo(b),Y+sin(c)*80*eo(b)+50*b*b,.34,b*8+j,j)}}
   g.save();g.globalAlpha*=f;for(let j=0;j<3;j++)corn(q.tx+(j-1)*25+(rs(i+j)-.5)*8,z.y+4-(j==1?15:0)-h*(1-j*.2),.62,i+j*2,i+j);g.restore()}})}

// ---------- 데킬라: 샷잔을 쾅, 소금이 촤르르 ----------
const salt=(x,y,s,a)=>{if(s<1)return;g.save();g.translate(x,y);g.rotate(a);path('#ffffff',()=>{g.rect(-s,-s,s*2,s*2)},4,'#25605a');many('#bfeee6',()=>{g.moveTo(s,-s);g.lineTo(s,s);g.lineTo(-s,s);g.closePath()});g.restore()};
// 샷잔이 머리를 쾅. 잔 바닥이 (x,y)에 닿아요
function shot(x,y,s,r,lv=1){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);const B=(k,t,b)=>{const w=v=>lerp(37,54,v)*k;g.moveTo(-w(b),-b*124);g.quadraticCurveTo(0,-b*124+7,w(b),-b*124);g.lineTo(w(t),-t*124);g.quadraticCurveTo(0,-t*124-5,-w(t),-t*124);g.closePath()};
 mass(()=>B(1,1,0),'#160d08','#bfe6e6',5);many('#f4ffff',()=>B(.9,.2,.03));many('#9fd4d6',()=>B(.9,.1,.03));if(lv>.02){many('#2f9f92',()=>B(.9,.22+.6*lv,.22));many('#52cdbd',()=>{const w=v=>lerp(37,54,v)*.9,a=.25,b=.22+.6*lv;g.moveTo(-w(a),-a*124);g.lineTo(w(a)*.3,-a*124);g.lineTo(w(b)*.3,-b*124);g.lineTo(-w(b),-b*124);g.closePath()});many('#b6f5ea',()=>el(0,-(.22+.6*lv)*124,(37+17*(.22+.6*lv))*.88,6.5))}
 many('#ffffffd8',()=>{g.moveTo(-34,-34);g.lineTo(-26,-34);g.lineTo(-34,-100);g.lineTo(-44,-100);g.closePath()});const S=[];for(let i=0;i<9;i++)S.push([-53+i*13.2,-124-3*sin(i/8*PI)+(i%2)*2,8+2.4*rs(i+2)]);mass(()=>S.forEach(p=>circ(...p)),'#160d08','#cfe2e8',4);many('#ffffff',()=>S.forEach(([a,b,r])=>circ(a-1,b-2,r*.78)));g.restore()}
// 맞은 적이 납작해졌다 펴지는 정도
const squash=e=>{for(const z of zones)if(z.k=='sun41'&&z.e==e){const t=z.t-.12;if(t<0)return 1;const big=isBig(e)?.24:.52;return t<.03?1-big*t/.03:t<.17?1-big:1-big*Math.exp(-(t-.17)*8)*cos((t-.17)*21)}return 1};
function teq(z,u){const e=z.e&&!z.e.dead?z.e:null,x=e?e.x:z.x,gy=e?e.y:z.y+60,H=e?e.h:90,s=Math.max(.95,Math.min(1.75,H/105)),t=z.t,C=PAL.teq,h=cl(t/.12),top=gy-H*(e?squash(e):1)+6;
 if(h<1){const q=h*h*h,Y=top-470*(1-q);for(const[o,l]of[[-40,200],[0,250],[40,190]])rib([[x+o*s,Y-130*s-l*(1-h*.3)],[x+o*s*.9,Y-120*s]],13,'#e8fffbb0',v=>v);shot(x,Y,s,-.5*(1-q));im('fx_lime',x+52*s,Y-122*s,.62*s,{c:1,rot:.3});return}
 const k=cl((t-.12)/.56),v=cl((t-.27)/.48),a=1-cl((v-.72)/.28),d=z.x>CX?-1:1;gl(x,top-60*s,300*s,240*s,'#a8fff0',.85*(1-cl(k*2)));
 // 바닥 먼지
 if(k<.7){const L=[];for(const q of[-1,1])for(let i=0;i<4;i++)L.push([x+q*(40+i*17*s+78*eo(k)),gy+4-20*rs(i+3)*(1+k)*(i%2),(23-4*i)*s*(1-k/.7)**.7]);puffs(L.filter(p=>p[2]>1.5),'#3a2a1c','#b89a72','#ecdcbc','#fff6e2')}
 // 잔은 튕겨 나가고 라임은 반대로 날아가요
 g.save();g.globalAlpha*=a;const gx=x+d*190*s*v,gY=top-sin(v*PI*.86)*150*s+v*v*120*s;if(k<1)splash(x+(gx-x)*.25,top-112*s,178*s,cl(k*1.02+.05),['#0f3a36','#3fb8a8','#a8f2e4','#ffffff'],-PI/2,.8,8,7);shot(gx,gY,s,d*v*2.5+(v<=0?sin(t*70)*.05:0),1-cl(k*2.4));im('fx_lime',x+52*s-d*230*s*v,top-122*s-sin(v*PI)*190*s+v*v*260*s,.62*s,{c:1,rot:.3-d*v*11});g.restore();
 for(let i=0;i<16;i++){const q=cl((t-.12-rs(i)*.05)/(.5+.15*rs(i+4)));if(q<=0||q>=1)continue;const b=-PI/2+(i/15-.5)*2.7+rs(i)*.2,r=(170+220*rs(i*3))*eo(q)*s;salt(x+cos(b)*r,top-100*s+sin(b)*r*.75+330*q*q,(6.5+5*rs(i+7))*(1-q*.6),q*8+i)}
 if(k>0&&k<.45)for(let i=0;i<3;i++)put(spark4(i%2?'#ffffff':'#c8fff4'),x+(i-1)*88*s,top-(i==1?170:70)*s,1.15*sin(k/.45*PI),i+k*2)}

// ---------- 칡 ----------
// 칡꽃 송이: 아래는 짙고 위로 갈수록 연한 꽃이 층층이
function raceme(x,y,h,r,sd=0,k=1){h*=1.18;g.save();g.translate(x,y);g.rotate(r);rib([[0,6],[3,-h*.3],[0,-h*.9]],7,'#5f9f3a',v=>1-v*.5,4);const n=7,B=[];for(let i=n-1;i>=0;i--){const v=i/(n-1),w=h*.17*(1-v*.66)*k,X=(i%2?1:-1)*w*.52*(1-v),Y=-h*(.22+.72*v);B.push([X,Y,w,(i%2?.28:-.28)*(1-v),v])}
 const pet=(w,z)=>{for(const q of[-1,1]){g.moveTo(0,w*.25);g.bezierCurveTo(q*w*.5*z,w*.15,q*w*1.35*z,-w*.05,q*w*1.18*z,-w*.52*z);g.bezierCurveTo(q*w*1.0*z,-w*.98*z,q*w*.25*z,-w*.8*z,0,-w*.12);g.closePath()}};
 for(const[X,Y,w,a,v]of B){const C=v>.72?['#8d3fa8','#e29af0','#f8d8ff']:v>.35?['#a33a9c','#f07ad0','#ffc4ea']:['#8a2a86','#e05cbc','#ffb0e0'];g.save();g.translate(X,Y);g.rotate(a);path(C[1],()=>pet(w,1),4.4,'#3a0f3e');many(C[2],()=>{el(-w*.66,-w*.46,w*.3,w*.17,-.5);el(w*.56,-w*.46,w*.26,w*.15,.5)});path(C[0],()=>{g.moveTo(-w*.3,w*.02);g.quadraticCurveTo(0,w*.78,w*.3,w*.02);g.quadraticCurveTo(0,-w*.16,-w*.3,w*.02)},2.4,'#3a0f3e');many('#ffe27a',()=>el(0,-w*.16,w*.15,w*.12));g.restore()}g.restore()}
const tri=(x,y,s,a)=>{leaf(x,y,s*.8,a-1,1);leaf(x,y,s*.8,a+1,1);leaf(x,y,s,a)};
// 칡: 땅에서 쑥 나와 덩굴 밧줄로 한꺼번에 묶어요. 밧줄 뒤쪽 반은 적보다 먼저 그려요
const packs45=z=>{if(z.g45&&z.g45.t==T)return z.g45.L;const V=z.L.map(q=>q.e).filter(e=>!e.dead).sort((a,b)=>a.x-b.x),L=[];for(const e of V){const c=L.at(-1);if(c&&e.x-c.x1<165&&!(isBig(e)&&c.n>0))c.x1=e.x+0,c.E.push(e),c.n++;else L.push({x0:e.x,x1:e.x,E:[e],n:1})}for(const c of L){c.x=(c.x0+c.x1)/2;const H=Math.max(...c.E.map(e=>e.h)),h=c.E.reduce((a,e)=>a+e.h,0)/c.n;c.w=(c.x1-c.x0)/2+Math.max(...c.E.map(e=>e.w))*.72+12;c.y=Math.max(...c.E.map(e=>e.y));c.b=Math.min(...c.E);c.h=Math.min(h*.2,52);c.H=H}z.g45={t:T,L};return L};
const grip=(z,i)=>{const t=z.t-i*.05,q=cl((t-.1)/.2);return[q,lerp(1.75,1,q*q)*(1-.05*sin(T*6+i)*(q>=1))-(q>=1?.09*Math.exp(-(t-.3)*9)*cos((t-.3)*30):0)]};
const wraps=(c,k,front)=>{for(const d of[0,1])coil(c.x+(d?3:-3),c.y-c.h-d*19+(front?-6:-10),c.w*k*(1-d*.03),Math.min(34,c.w*.2)+4,19,front)};
function vineBack(e){for(const z of zones)if(z.k=='vine41'){const L=packs45(z);L.forEach((c,i)=>{if(c.E.reduce((a,b)=>b.y<a.y?b:a)!=e)return;const[q,k]=grip(z,i);if(q<=0)return;g.save();g.globalAlpha*=cl((z.max-z.t)*4);wraps(c,k,false);g.restore()})}}
function bow(x,y,s,w){for(const d of[-1,1]){leaf(x+d*8,y+2,.95*s,d*(1.42+w),1);leaf(x+d*9,y-3,1.12*s,d*(.95+w))}rib([[x-4,y+4],[x-20,y+26],[x-15,y+46]],9*s,'#6fa53c',v=>1-v*.4,4.5);rib([[x+4,y+4],[x+17,y+24],[x+24,y+42]],9*s,'#6fa53c',v=>1-v*.4,4.5);mass(()=>el(x,y,17*s,14*s),'#14200c','#4f8a34',4.5);many('#8fc653',()=>el(x-3,y-4,11*s,7*s));many('#d8ef9a',()=>el(x-6,y-6,4*s,2.2*s))}
// 칡 친구. k: 땅에서 나온 정도
function kud(x,y,s,k,face,flip,r=0){const h=200*s;g.save();g.beginPath();g.rect(x-400,y-600,800,612);g.clip();im(face?'fx_kup':'fx_khalf',x,y+6-h*.5+h*1.05*(1-k),s,{c:1,flip,rot:r});g.restore();const L=[];const m=cl(k*2);for(const[o,w,h]of[[-58,26,9],[-30,34,15],[4,40,19],[36,32,14],[62,22,8]])L.push([x+o*s,y+12,w*s*m,h*s*m]);mass(()=>L.forEach(p=>el(...p)),'#1c100a','#5a3a26',4.5);many('#8a5c3c',()=>L.forEach(([a,b,w,h])=>el(a-3,b-h*.3,w*.72,h*.5)));many('#b98a5e',()=>L.forEach(([a,b,w,h],i)=>{if(i%2)el(a-5,b-h*.5,w*.36,h*.2)}))}
function vineZone(z,u){const a=cl((z.max-z.t)*4),d=(z.sd*10|0)%2?1:-1,L=packs45(z),up=eo(z.t/.2);g.globalAlpha*=a;const m=L.length?L.reduce((p,c)=>Math.abs(c.x-z.x)<Math.abs(p.x-z.x)?c:p):null,X=m?m.x+d*(m.w+118):z.x,Y=z.y+8,pull=z.t>.28?7*sin(T*13)*Math.exp(-(z.t-.28)*2.2)+2.4*sin(T*5):0;
 L.forEach((c,i)=>{const[q,k]=grip(z,i);if(q<=0)return;wraps(c,k,true);const by=c.y-c.h+Math.min(34,c.w*.2)-12,end=c==m?[X-d*40,Y-82]:null;if(end){const A=[c.x+d*c.w*k*.96,c.y-c.h-10];rope(quad(A,[(A[0]+end[0])/2,(A[1]+end[1])/2+(q<1?40*(1-q):pull)],end,10),15)}const s=cl((z.t-i*.05-.28)/.12);if(s>0)bow(c.x,by+10,Math.min(1.05,.56+c.w/420)*(s<1?eo(s)*1.15:1),.05*sin(T*4+i))});
 kud(X,Y+4,.98,up<1?up:1,z.t<.75,d>0,-d*(.1*(z.t<.75?1:0)+.02*sin(T*3))+(z.t<.75?pull*.006:0));
 // 꽃잎이 한 번 흩날려요
 for(let i=0;i<14;i++){const q=cl((z.t-.26-rs(i)*.08)/(.6+.3*rs(i+5)));if(q<=0||q>=1)continue;const b=-PI/2+(i/13-.5)*2.5,r=(120+170*rs(i*3))*eo(q);g.save();g.globalAlpha*=1-q*q;g.translate((m?m.x:z.x)+cos(b)*r*1.3,z.y-60+sin(b)*r*.7+110*q*q);g.rotate(q*7+i);path(i%3?'#9a4fd0':'#d9a0f4',()=>{g.moveTo(-12,0);g.quadraticCurveTo(0,-12,13,-1);g.quadraticCurveTo(1,9,-12,0)},4);g.restore()}
 for(let i=0;i<6;i++){const q=cl(z.t/.5);if(q<1)clod(X+(i-2.5)*44*q,Y-(90+60*rs(i))*sin(q*PI)+8,7+6*rs(i+2),q*9,i)}}
function bloom(z,u){const a=cl((z.max-z.t)*2),n=15,it=[];for(let i=0;i<n;i++){const o=(i/(n-1)*2-1),b=i%2;it.push([z.x+o*430+(rs(i+z.sd|0)-.5)*40,z.y+(b?-6:14),i,b,o])}g.globalAlpha*=a;gl(z.x,z.y-50,520,130,'#e8a0ff',.4);
 for(const back of[1,0]){const P=[];for(let j=0;j<=26;j++){const o=j/13-1;P.push([z.x+o*455*eo(z.t/.5),z.y+(back?-2:17)+sin(j*1.4+back*2)*6])}rope(P,back?11:14);for(const[x,y,i,b,o]of it){if(b!=back)continue;const q=cl(z.t*2.6-Math.abs(o)*1.1),s=q<=0?0:q<1?eo(q)*1.12:1+.03*sin(T*2.6+i);if(!s)continue;const h=(back?74:96)*(.8+.45*rs(i*3))*s;leaf(x-10,y-4,.56*s,-1.05+sin(T*2+i)*.06,1);leaf(x+12,y-4,.5*s,1+sin(T*2+i)*.06);if(i%3==2){curl(x,y-10,.9*s*(i%2?1:-1),-.9);leaf(x,y-6,.8*s,sin(T*2+i)*.1)}else raceme(x,y-6,h*1.06,sin(T*1.9+i)*.09+o*.12,i)}}
 for(let i=0;i<12;i++){const q=(rs(i+3)+T*.34)%1,x=z.x+(rs(i*5)-.5)*860+sin(q*7+i)*24,y=z.y-20-q*230;g.save();g.globalAlpha*=sin(q*PI);if(i%3==0)put(spark4('#fff0a0'),x,y,.45,T+i);else{g.translate(x,y);g.rotate(q*6+i);path(i%2?'#d086ee':'#f4c4ff',()=>{g.moveTo(-9,0);g.quadraticCurveTo(0,-9,10,-1);g.quadraticCurveTo(1,7,-9,0)},3)}g.restore()}}
// 칡 문지기: 두 팔을 번쩍 들고 그물을 펼쳐요. 공이 걸리면 그물이 쭉 늘어났다 튕겨요
const BR=['#1c100a','#7a4c2a','#a87242','#d29c66'];
function net(z){const a=cl(z.t*5)*cl((z.max-z.t)*2),up=eo(z.t/.24),q=z.snap>0?z.snap/.4:0,d=z.x>CX?-1:1,st=q>0?(q>.62?(1-q)/.38:Math.exp(-(.62-q)*5)*cos((.62-q)*20)):0,sw=sin(T*2.2)*3;g.globalAlpha*=a;gl(z.x,z.y-90,230,170,'#b57ae0',.28);
 const W=150,top=-168*up-8,at=(i,j)=>{const o=i*2-1,b=sin(i*PI)*sin(Math.min(1,j*1.15+.12)*PI);return[z.x+o*lerp(W*.86,W,j)+d*112*st*b+sw*b,z.y+12+lerp(-4,top+(1-o*o)*20,j)+b*14*Math.abs(st)]};
 // 그물코
 for(const s of[1,-1])for(let n=-3;n<=6;n++){const P=[];for(let v=0;v<=12;v++){const j=v/12,i=s>0?n/6+j*.5:1-n/6-j*.5;if(i>=0&&i<=1)P.push(at(i,j))}if(P.length>2)rib(P,8,'#7fb648',()=>1,4.5,'#14200c')}
 for(const s of[1,-1])for(let n=-3;n<=6;n++){const P=[];for(let v=0;v<=12;v++){const j=v/12,i=s>0?n/6+j*.5:1-n/6-j*.5;if(i>=0&&i<=1)P.push(at(i,j))}if(P.length>2)rib(off(P,()=>-1.4),2.6,'#d8ef9a',()=>1)}
 const row=j=>{const P=[];for(let i=0;i<=20;i++)P.push(at(i/20,j));return P};rope(row(0),12);rope(row(1),15);
 // 두 팔
 for(const s of[-1,1]){const h=at(s>0?1:0,1),P=quad([z.x+s*26,z.y-62],[z.x+s*(W*.98),z.y-58],[h[0],h[1]-4],14),f=v=>.62+.5*(1-v);rib(P,30,BR[1],f,9,BR[0]);rib(off(P,()=>s*-3),17,BR[2],f);rib(off(P,()=>s*-7),5,BR[3],f);for(const c of[-.5,0,.5])rib([[h[0],h[1]],[h[0]+s*9*c+sin(c*2)*12,h[1]-20]],11,BR[2],v=>1-v*.45,6,BR[0]);tri(h[0]+s*12,h[1]+12,.6*up,s*1.2+sin(T*2+s)*.07)}
 kud(z.x+d*16*st,z.y+12,.98,up,q>0,d<0,d*.12*st)}

// ---------- 물결 위에 타고 가는 것 ----------
function waveExtra(z,u){const C=pal(z.k41),d=z.s,Y=z.y+12,k=eo(z.t/.16)*(1-cl((u-.8)/.2));if(z.k41=='rum'){const len=Math.min(520,z.t*820),x=z.x-d*60;mass(()=>{for(let i=0;i<12;i++){const X=x-d*len*i/12;el(X,Y+6,30+10*rs(i),8+5*rs(i+3),0)}},C[0],C[1],4);many(C[2],()=>{for(let i=0;i<8;i++)el(x-d*len*i/8-8,Y+3,13,2.6,0)});
  for(let i=0;i<2;i++){const a=.5+i*.8;im('i_cane',z.x+d*(4-i*84),Y-(196-i*62)*k+sin(T*9+i)*6,.44,{c:1,rot:d*(.4+.4*sin(T*6+i*2))})}}
 if(z.k41=='ins'){for(let i=0;i<2;i++){im('i_gins',z.x+d*(8-i*86),Y-(204-i*66)*k+sin(T*9+i*2)*6,.5,{c:1,rot:d*(.16+.3*sin(T*6+i*2)),flip:d<0})}for(let i=0;i<8;i++){const q=(rs(i)+T*.9)%1,X=z.x-d*(40+i*34),Y2=Y-20-q*130;g.save();g.globalAlpha*=sin(q*PI)*k;if(i%2)put(spark4('#ffe69a'),X,Y2,.55,T+i);else leaf(X,Y2,.3,T*2+i,1);g.restore()}}}

// ---------- 술을 마셨을 때: 술기운이 몸을 휘감아 올라가요 ----------
function helix(z,front){const f=z.f;if(!S.an.includes(f))return;const p=pos(f),h=hOf(f)*1.06,w=Math.max(56,wOf(f)*.5),C=pal(z.d),t=z.t/z.max,hd=cl(t/.62),tl=cl((t-.28)/.6);if(hd-tl<.02)return;const N=44,tw=2.6*PI*2,at=v=>{const a=v*tw-1.2+T*.0;return[p.x+cos(a)*w*(1.12-.34*v)*(1+.0*v),p.y+4-v*h+sin(a)*w*.3,sin(a)]};let R=[],runs=[];for(let i=0;i<=N;i++){const v=lerp(tl,hd,i/N),q=at(v),on=front?q[2]>=-.42:q[2]<.1;if(on)R.push([q[0],q[1],i/N]);else if(R.length){runs.push(R);R=[]}}if(R.length)runs.push(R);runs=runs.filter(r=>r.length>2);
 const wd=r=>v=>{const s=lerp(r[0][2],r.at(-1)[2],v);return(.25+.9*sin(Math.min(1,s*.86+.1)*PI)**.7)*(front?sin(cl(v*.98+.01)*PI)**.75:1)};const Z=k=>{for(const r of runs)brush(r,34*k,wd(r))};g.save();if(!front)g.globalAlpha*=.85;mass(()=>Z(1),C[0],front?C[1]:shade(C[1],-.25),4.5);if(front){g.save();g.translate(0,-3);many(C[2],()=>Z(.52));g.translate(0,-2);many(C[3],()=>Z(.16));g.restore()}g.restore()}
function feedFx(z){const f=z.f;if(!S.an.includes(f))return;const p=pos(f),h=hOf(f),w=Math.max(56,wOf(f)*.5),C=pal(z.d),t=z.t/z.max,d=z.d;gl(p.x,p.y-h*.5,w*2.6,h*.95,C[2],.6*(1-t));helix(z,true);const k=cl((t-.42)/.5);
 if(k>0&&k<1){gl(p.x,p.y-h,w*1.6,w*1.2,C[2],.8*(1-k));for(let i=0;i<7;i++){const a=-PI/2+(i-3)*.5,v=w*(.8+.5*rs(i))*eo(k),X=p.x+cos(a)*v*1.2,Y=p.y-h*.9+sin(a)*v+60*k*k;i%2?put(spark4(i%4==1?'#ffffff':'#ffe9a0'),X,Y,.9*(1-k),i+k*2):drop(X,Y,11*(1-k)+1,a,C[1],C[3],4)}}
 for(let i=0;i<10;i++){const q=cl(t*1.5-rs(i)*.55);if(q<=0||q>=1)continue;const X=p.x+(rs(i*3)-.5)*w*3.1,Y=p.y-10-q*h*1.25;if(d=='whiskey'||d=='bour')flamelet(X,Y,12*sin(q*PI),sin(T*6+i)*.3);else if(d=='beer'||d=='mak')bead(X,Y,(8+6*rs(i))*sin(q*PI)+.5,d=='mak'?PAL.mak:['#8a5410','#ffe9a8','#fffaf0','#ffffff']);else drop(X,Y,8*sin(q*PI)+.5,-PI/2,C[1],C[3],3.6);if(i%3==0)put(spark4('#fff3c0'),X+20,Y-16,.6*sin(q*PI),T*2+i)}}

// ---------- 적에게 붙는 표시 ----------
const star=(x,y,r,a,c='#ffd23c')=>{path(c,()=>{for(let i=0;i<10;i++){const q=a+i*PI/5,R=i%2?r*.5:r;g.lineTo(x+cos(q)*R,y+sin(q)*R)}g.closePath()},4.2);many('#fff6c8',()=>{for(let i=0;i<10;i++){const q=a+i*PI/5,R=(i%2?r*.5:r)*.52;g.lineTo(x-r*.06+cos(q)*R,y-r*.08+sin(q)*R)}g.closePath()})};
// 머리 위를 도는 별. 꼬리가 따라와요
function dizzy(e,x,y,n,r,big){const w=Math.max(34,(e.w||40)*.95)*(big?1.2:1),h=w*.28,sp=5.2;const L=[];for(let i=0;i<n;i++){const a=T*sp+i*PI*2/n;L.push([a,sin(a),i])}L.sort((p,q)=>p[1]-q[1]);for(const[a,s,i]of L){const P=[];for(let j=0;j<=9;j++){const b=a-.95+j/9*.95;P.push([x+cos(b)*w,y+sin(b)*h])}g.save();g.globalAlpha*=.55+.25*(s+1);rib(P,r*.7,big?'#fffbe0':'#ffe9a0',v=>v,3.4);g.restore();star(x+cos(a)*w,y+sin(a)*h,r*(.84+.2*s)*(i%2&&big?.72:1),a*1.3,i%2&&big?'#fff3cf':'#ffd23c')}}
function marks(e){const d=ENEMY[e.k];if(!d||e.dead||!vis(e.x)||e.k=='boss')return;const w=e.w,h=e.h;let y=e.y;if(e.lift>0)y-=70+sin(T*4)*12;
 if(e.burn>0&&!(e.lift>0)){const k=Math.min(1.25,h/110);gl(e.x,y-h*.4,w*1.9,h*.85,'#ff7a1e',.45);if(!zones.some(z=>z.k=='fire'&&Math.abs(z.x-e.x)<z.r&&Math.abs(z.y-e.y)<90))blaze([[-.8,.36],[-.1,.17],[.72,.38]].map(([o,v],i)=>[e.x+o*w,y+5,h*v*(1.05+.22*sin(T*11+i*2+e.ph)),Math.min(46,w*.72),e.ph+i*2.1,-o*.1]),{ink:3});for(let i=0;i<2;i++){const q=(T*1.15+i*.5+e.ph)%1;flamelet(e.x+(i?.8:-.85)*w+sin(q*8)*6,y-h*(.7+.6*q),10*k*sin(q*PI),sin(T*6+i)*.35)}sparks(e.x,y-h*.5,w*1.6,h*.8,2,e.ph*9|0)}
 if(e.wet>0){const C=e.wc45||Q.wine;for(let i=0;i<4;i++){const q=(T*.95+rs(i*3+(e.ph*7|0)))%1,o=(i-1.5)*.52,X=e.x+o*w*1.15,y0=y-h*(.72-.16*(i%2)),Y=y0+q*q*h*.66,r=6.5+2.5*rs(i);if(q<.5)rib([[X,y0-6],[X,lerp(y0,Y,.5)],[X,Y]],r*1.5,C[1],v=>.45+.55*v,4,C[0]);drop(X,Y,r*(q<.9?1:(1-q)*10),PI/2,C[1],C[3],3.4)}mass(()=>{for(const[o,r]of[[-.5,.4],[.05,.52],[.55,.36]])el(e.x+o*w,y+7,w*r,6,0)},C[0],C[1],3);many(C[2],()=>el(e.x-w*.15,y+6,w*.34,1.9,0))}
 if(e.bl43>T){const Y=y-h-6;gl(e.x,y-h*.8,w*1.7,h*.55,'#fffbe0',.34);wisp(e.x,Y-10,w*.46,T*6,'#fff6c0',7);dizzy(e,e.x,Y-2,5,17,1);put(spark4('#ffffff'),e.x-w*.3,y-h*.66,.34+.16*sin(T*11),T);put(spark4('#ffffff'),e.x+w*.34,y-h*.64,.34+.16*sin(T*11+2),-T)}
 else if(e.stun>0&&!e.ice&&!(e.tof43>T)&&!zones.some(z=>z.k=='vine41'&&z.L.some(q=>q.e==e)))dizzy(e,e.x,y-h-4,3,15);
 if(e.fear>0&&!zones.some(z=>z.k=='sun41'&&z.e==e)){const Y=y-h-10,s=1+.1*sin(T*20);for(const[o,r]of[[-.24,-.2],[.24,.2]]){g.save();g.translate(e.x+o*34,Y);g.rotate(r+sin(T*26)*.05);g.scale(s,s);path('#bfe9ff',()=>{g.moveTo(-8,-42);g.quadraticCurveTo(0,-49,8,-42);g.lineTo(4,-14);g.quadraticCurveTo(0,-10,-4,-14);g.closePath();g.moveTo(6,-3);g.arc(0,-3,6,0,7)},6.5);many('#fff',()=>el(-2.4,-34,2,7,.08));g.restore()}for(const s2 of[-1,1]){const q=(T*1.7+(s2>0?.4:0))%1;drop(e.x+s2*(w*.7+q*26),y-h*.86-sin(q*PI)*24+q*18,8*(1-q*.5),s2>0?-.5+q*1.6:PI+.5-q*1.6,'#7fd0f8','#fff',3.6)}}}
// 달고나: 별 모양이 찍힌 둥근 설탕판에 박혀요
const AM=['#4a2006','#c46a12','#f0a83a','#ffe2a0'];
function candyBack(e){const r=Math.max(58,Math.min(150,e.h*.62)),x=e.x,y=e.y-e.h*.5,a=Math.min(1,(e.tof43-T)*4);g.save();g.globalAlpha*=a;const rim=k=>{for(let i=0;i<=40;i++){const b=i/40*PI*2,q=r*k*(1+.012*sin(b*5+e.ph));g[i?'lineTo':'moveTo'](x+cos(b)*q,y+sin(b)*q)}g.closePath()};path('#a8560e',()=>rim(1.06),7);many('#e2962c',()=>rim(1));many('#f7bd52',()=>rim(.9));many('#d98a24',()=>{for(let i=0;i<13;i++){const b=i*2.4,q=r*(.3+.6*rs(i));circ(x+cos(b)*q,y+sin(b)*q,2+3.4*rs(i+4))}});g.restore()}
function candyFront(e){const r=Math.max(58,Math.min(150,e.h*.62)),x=e.x,y=e.y-e.h*.5,a=Math.min(1,(e.tof43-T)*4),P=k=>{for(let i=0;i<=40;i++){const b=i/40*PI*2,q=r*k*(1+.012*sin(b*5+e.ph));g[i?'lineTo':'moveTo'](x+cos(b)*q,y+sin(b)*q)}g.closePath()};g.save();g.globalAlpha*=a;
 g.save();g.globalAlpha*=.42;many('#ffb84a',()=>P(.97));g.restore();
 // 별 모양으로 눌린 금
 const st=k=>{for(let i=0;i<10;i++){const b=-PI/2+i*PI/5,q=r*(i%2?.46:.86)*k;g[i?'lineTo':'moveTo'](x+cos(b)*q,y+sin(b)*q)}g.closePath()};g.lineJoin='round';g.lineCap='round';g.setLineDash([r*.13,r*.11]);g.strokeStyle='#7a3c06';g.lineWidth=5.5;g.beginPath();st(1);g.stroke();g.setLineDash([]);
 // 빛과 금
 const A1=(q,b0,b1,w,c)=>{const L=[];for(let i=0;i<=12;i++){const b=lerp(b0,b1,i/12);L.push([x+cos(b)*r*q,y+sin(b)*r*q])}rib(L,w,c,v=>sin(v*PI)**.6)};A1(.86,-2.75,-1.85,r*.13,'#fff6da');A1(.86,-1.68,-1.5,r*.11,'#fff6da');A1(.88,.35,1.1,r*.07,'#ffe2a0');
 g.strokeStyle='#8a4208';g.lineWidth=3.4;for(const[b,l]of[[.15,.34],[2.5,.3]]){g.beginPath();const X=x+cos(b)*r,Y=y+sin(b)*r;g.moveTo(X,Y);g.lineTo(X-cos(b+.5)*r*l*.5,Y-sin(b+.5)*r*l*.5);g.lineTo(X-cos(b-.1)*r*l,Y-sin(b-.1)*r*l);g.stroke()}
 // 바닥에 흘러 굳은 설탕
 const Y0=e.y+10;mass(()=>{for(let i=0;i<6;i++)el(x+(i-2.5)*r*.34,Y0,r*.27,8+4*rs(i))},AM[0],AM[1],4);many(AM[2],()=>{for(let i=0;i<5;i++)el(x+(i-2)*r*.34-3,Y0-2.5,r*.17,3.4)});
 const q=(T*.7+e.ph)%1;if(q<.4)put(spark4('#fffbe6'),x-r*.55,y-r*.6,1.1*sin(q/.4*PI),T);g.restore()}
function goo(e){const C=pal('rum'),x=e.x,y=e.y,a=Math.min(1,(e.stk43-T)*2);g.save();g.globalAlpha*=a;const D=[];for(let i=0;i<15;i++)D.push([x-150+i*21.5,y-32-14*sin((i+.5)/15*PI),19+12*rs(i*3)]);const dr=k=>{for(let i=0;i<7;i++){const X=x-130+i*43,l=(12+78*rs(i*3+1)**1.3)*(1+.1*sin(T*2.4+i));brush([[X,y-36],[X,y-10],[X+sin(T*2+i)*3,y-20+l]],21*k,v=>1-v*.5);circ(X+sin(T*2+i)*3,y-20+l,(8+4*rs(i+1))*k)}};mass(()=>{D.forEach(p=>circ(...p));dr(1)},C[0],C[1],5);many(C[2],()=>{D.forEach(([X,Y,r])=>circ(X-r*.16,Y-r*.3,r*.6));g.save();g.translate(-3,0);dr(.34);g.restore()});many('#fff',()=>D.forEach(([X,Y,r],i)=>{if(i%2)el(X-r*.3,Y-r*.5,r*.24,r*.12,-.4)}));g.restore()}
// 번개를 대신 맞는 막걸리 구름: 사발을 이고 쇠젓가락을 피뢰침처럼 세워요
function rod(q){const hit=q.hit>.12,hk=cl(q.hit/.5),a=cl(q.t*3)*cl((q.max-q.t)*2)*(q.n>0?1:q.hit*2),L=[[-150,20,40],[-104,-8,58],[-38,-26,74],[38,-20,70],[104,2,54],[150,26,36],[84,36,44],[18,40,52],[-58,40,50],[-114,36,40]].map(([x,y,r],i)=>[x*(1+.012*sin(T*2+i)),y,r*(1+.035*sin(T*2.2+i*1.7))]);g.globalAlpha*=a;g.translate(q.x+(hit?sin(T*70)*5:0),q.y+sin(T*1.4)*8);gl(0,-20,300,210,hit?'#fff6a0':'#fff0d0',hit?1:.35);
 // 피뢰침 젓가락
 g.save();g.translate(-6,-118);g.rotate(-.06+.03*sin(T*1.6));for(const[x,r]of[[-16,-.2],[14,.13]]){g.save();g.translate(x,0);g.rotate(r);path(hit?'#fff6a0':'#b9c3cc',()=>{g.moveTo(-6,0);g.lineTo(-4,-134);g.quadraticCurveTo(0,-141,4,-134);g.lineTo(6,0);g.closePath()},8,'#160d08');many('#ffffff',()=>{g.moveTo(-3.4,-20);g.lineTo(-2.4,-128);g.lineTo(-.4,-128);g.lineTo(-.6,-20);g.closePath()});path('#d9a63a',()=>g.rect(-5,-100,10,9),3.5,'#160d08');g.restore();if(hit)put(spark4('#fffbe0'),x+sin(r)*138,-138*cos(r),1.5*hk+.3,T*9+x)}g.restore();
 puffs(L,'#1f1610',hit?'#f2c94a':'#cbb58c',hit?'#fff2b0':'#fbf3e0','#ffffff');
 im('i_mak',-6,-126+3*sin(T*2.8),.74,{c:1,rot:-.05+.04*sin(T*1.6)+(hit?sin(T*60)*.06:0)});
 // 얼굴: 졸린 눈, 맞으면 번쩍
 const ex=[-40,26];for(const x of ex){const R=hit?25:22;path('#ffffff',()=>el(x,-6,R,R*(hit?1.12:1)),7,'#1f1610');many('#1f1610',()=>circ(x+(hit?0:-5),hit?-6:0,hit?5:8.5));if(!hit){many('#fff',()=>circ(x-8,-4,3));g.save();g.beginPath();g.ellipse(x,-6,R,R,0,0,7);g.clip();many('#e4d2ac',()=>g.rect(x-30,-40,60,31));g.restore();rib([[x-R,-9],[x,-8],[x+R,-10]],6,'#1f1610',()=>1)}rib(x<0?[[x-20,-40-(hit?14:0)],[x,-47-(hit?16:0)],[x+17,-41-(hit?10:0)]]:[[x-16,-45-(hit?10:0)],[x+2,-50-(hit?16:0)],[x+20,-40-(hit?14:0)]],8,'#1f1610',v=>.5+.6*sin(v*PI))}
 many('#f0938c90',()=>{el(-78,20,19,11);el(64,20,19,11)});if(hit){path('#fff',()=>{g.moveTo(-34,28);for(let i=1;i<=6;i++)g.lineTo(-34+i*9.5,28+(i%2?-5:5));g.lineTo(23,42);for(let i=5;i>=0;i--)g.lineTo(-34+i*9.5,42+(i%2?-5:5));g.closePath()},6.5,'#1f1610')}else{rib([[-26,27],[-12,35],[2,35],[18,25]],6.5,'#1f1610',v=>.55+.5*sin(v*PI));path('#e88078',()=>{g.moveTo(-6,35);g.quadraticCurveTo(-5,49,5,47);g.quadraticCurveTo(11,44,9,32)},5,'#1f1610')}
 // 막걸리 방울
 for(let i=0;i<4;i++){const v=(rs(i)+T*.55)%1;drop(-90+i*62+10*rs(i+3),84+v*v*120,(7+3*rs(i))*sin(Math.min(1,v*1.3)*PI*.9),PI/2,'#f6ead0','#fff',3.6)}
 // 남은 번개
 for(let i=0;i<q.n;i++){const s=1.25+.07*sin(T*5+i);g.save();g.translate((i-(q.n-1)/2)*74,122+5*sin(T*3+i*2));g.scale(s,s);g.rotate(.08*sin(T*3+i));path('#ffc22e',()=>{g.moveTo(9,-24);g.lineTo(-15,7);g.lineTo(-2,7);g.lineTo(-9,31);g.lineTo(16,-3);g.lineTo(3,-3);g.closePath()},7,'#160d08');many('#fff3b0',()=>{g.moveTo(5,-16);g.lineTo(-9,4);g.lineTo(0,4);g.lineTo(1,-1);g.closePath()});g.restore()}}

// ---------- 날아가는 불새 ----------
function bird(){const w=sin(T*26);gl(0,0,120,100,'#ff8a1e',.9);const B=k=>{g.moveTo(46*k,-2);g.quadraticCurveTo(28*k,-17*k,2,-14*k);g.quadraticCurveTo(-26*k,-10*k,-40*k,0);g.quadraticCurveTo(-22*k,13*k,4,14*k);g.quadraticCurveTo(30*k,13*k,46*k,-2);g.closePath();for(const s of[-1,1]){const P=quad([8,0],[-4*k,s*(34+12*w)*k],[-44*k,s*(50+22*w)*k],10);brush(P,30*k,v=>(1-v)**.7+.06);brush(quad([0,0],[-12*k,s*(20+8*w)*k],[-54*k,s*(28+14*w)*k],10),24*k,v=>(1-v)**.7+.06)}for(const o of[-9,0,9])brush(quad([-20,o*.5],[-54*k,o*1.4+sin(T*18+o)*6],[-92*k,o*2.3+sin(T*22+o)*11],10),18*k,v=>(1-v)**.8)};mass(()=>B(1),FC[0],FC[1],4.5);many(FC[2],()=>B(.76));many(FC[3],()=>B(.5));path('#fff3c0',()=>g.arc(30,-5,9,0,7));path('#2a1008',()=>g.arc(33,-6,3.2,0,7));path('#ffb52e',()=>{g.moveTo(41,-9);g.lineTo(58,-2);g.lineTo(41,3);g.closePath()},3.4);for(const[x,a]of[[18,-2.3],[12,-2.6]])brush([[x,-12],[x-14,-26]],1,()=>1);path(FC[3],()=>{g.moveTo(24,-12);g.quadraticCurveTo(14,-34,-2,-34);g.quadraticCurveTo(10,-22,10,-12);g.closePath()},3)}

// ---------- 튀는 조각: 색을 보고 알맞은 모양으로 ----------
const KIND={},kind=c=>{if(KIND[c])return KIND[c];if(!/^#[0-9a-f]{3,8}$/i.test(c))return KIND[c]='drop';let h=c.slice(1);if(h.length<6)h=[...h].map(v=>v+v).join('');const n=parseInt(h.slice(0,6),16),r=n>>16,G2=n>>8&255,b=n&255,mx=Math.max(r,G2,b),mn=Math.min(r,G2,b),s=mx?(mx-mn)/mx:0;return KIND[c]=/ffd23c|ff8a1e|e8441a|ffb03c/i.test(c)?'flame':mn>190?'foam':G2>=mx&&s>.3?'leaf':s<.3||r>G2&&G2>b&&mx<210&&s<.72?'clod':'drop'};
const ang=p=>Math.atan2(p.vy||0,p.vx||1);
function teardrop(p,r,k,len){const a=ang(p),c=cos(a),s=sin(a),L=r*len;g.moveTo(p.x-c*L,p.y-s*L);g.lineTo(p.x+cos(a+1.45)*r*k,p.y+sin(a+1.45)*r*k);g.arc(p.x,p.y,r*k,a+1.45,a-1.45,true);g.closePath()}
function swoosh(p,u){const R=p.r*(.25+.75*Math.sqrt(u)),w=p.w*(1-u),c=p.c;g.save();g.globalAlpha*=Math.min(1,(1-u)*1.8);if(p.r<135){const n=8,l=p.r*.42*(1-u*.6);for(const[z,q,k]of[[FC[0],7,1],[c,0,1],['#fffdf0',0,.45]]){g.beginPath();for(let i=0;i<n;i++){const a=i*PI*2/n+p.x*.1+(rs(i+p.r|0)-.5)*.3,r0=R*.95,L=l*(i%2?1:.62);brush([[p.x+cos(a)*r0,p.y+sin(a)*r0],[p.x+cos(a)*(r0+L*.5),p.y+sin(a)*(r0+L*.5)],[p.x+cos(a)*(r0+L),p.y+sin(a)*(r0+L)]],(9+p.r*.03)*(1-u*.7)*k,v=>.35+1.1*sin(v*PI))}if(q){g.lineWidth=q*.8;g.strokeStyle=INK;g.lineJoin='round';g.stroke()}else{g.fillStyle=z;g.fill()}}g.restore();return}
 const arcs=[];for(let i=0;i<4;i++){const a0=i*PI/2+u*1.3+(rs(i+p.r|0)-.5)*.5,l=1.2+.3*rs(i+2),P=[];for(let j=0;j<=14;j++){const a=a0+l*j/14,q=R*(1+.02*sin(j*1.3+i));P.push([p.x+cos(a)*q,p.y+sin(a)*q*.86])}arcs.push(P)}g.beginPath();for(const P of arcs)brush(P,w*1.15,v=>sin(v*PI)**.6);g.lineWidth=4;g.lineJoin='round';g.strokeStyle=INK;g.stroke();g.fillStyle=c;g.fill();many('#fffdf0',()=>{for(const P of arcs)brush(P,w*.36,v=>sin(v*PI))});g.restore()}
function partsNew(old){const keep=[],fl=[],fo=[],dr={},lf=[],cd=[],sh=[];for(const p of parts){if(!vis(p.x,100))continue;const u=p.life/p.max,k=p.k;if(k=='ring')swoosh(p,u);else if(k=='star'||k=='steam'||k=='note'||k=='fry'||k=='shell')keep.push(p);else if(k=='shard')sh.push(p);else if(k=='foam')fo.push(p);else if(k=='flame')fl.push(p);else if(k=='bubble')keep.push(p);else{const q=k=='ball'||WINE.includes(p.c)?'drop':kind(p.c);q=='flame'?fl.push(p):q=='foam'?fo.push(p):q=='leaf'?lf.push(p):q=='clod'?cd.push(p):(c=>(dr[c]=dr[c]||[]).push(p))(k!='ball'&&WINE.includes(p.c)?WINE[1]:p.c)}}
 const P0=parts;parts=keep;old();parts=P0;const sz=(p,e=.7)=>p.r*(1-(p.life/p.max)**1.6*e);
 if(fo.length){const L=fo.map(p=>[p.x,p.y,sz(p,.92)]).filter(p=>p[2]>1);mass(()=>L.forEach(p=>circ(...p)),FOB[0],FOB[1],3.5);many(FOB[2],()=>L.forEach(([x,y,r])=>circ(x-r*.14,y-r*.22,r*.8)))}
 for(const c in dr){const L=dr[c].map(p=>[p,sz(p,.6)*(WINE.includes(c)?.72:.9)]);mass(()=>L.forEach(([p,r])=>teardrop(p,r,1.15,1.7)),INK,c,3);many('#ffffffb0',()=>L.forEach(([p,r])=>circ(p.x-r*.25,p.y-r*.32,r*.26)))}
 for(const p of lf)leaf(p.x,p.y,Math.max(.16,sz(p,.4)*.03),p.a||0,p.r*9&1);
 for(const p of cd)clod(p.x,p.y,sz(p,.4),p.a||0,p.r*7|0);
 for(const p of sh){const r=sz(p,.4)*1.5;g.save();g.translate(p.x,p.y);g.rotate(p.a||0);path(p.c,()=>{g.moveTo(-r*.6,r*.6);g.lineTo(r*.1,-r);g.lineTo(r*.62,r*.4);g.closePath()},4);many('#ffffffcc',()=>{g.moveTo(-r*.3,r*.34);g.lineTo(r*.06,-r*.6);g.lineTo(r*.04,r*.34);g.closePath()});g.restore()}
 if(fl.length){const L=fl.map(p=>{const u=p.life/p.max;return[p,p.r*1.12*(u<.12?.5+u*4.2:1-((u-.12)/.88)**1.5*.9)]}).filter(a=>a[1]>1.5);for(const[p,r]of L)if(r>13&&p.x*7%3<1)gl(p.x,p.y,r*3,r*3,'#ff8a1e',.25);const big=zones.some(z=>z.k=='breath');big?many('#ff6a1c',()=>L.forEach(([p,r])=>teardrop(p,r,1,3))):mass(()=>L.forEach(([p,r])=>teardrop(p,r,1.08,2.5)),FI,FC[1],3.5);many(FC[2],()=>L.forEach(([p,r])=>teardrop(p,r,.84,2)));many(FC[3],()=>L.forEach(([p,r])=>{if(p.life/p.max<.72)teardrop(p,r,.56,1.5)}));many(FC[4],()=>L.forEach(([p,r])=>{if(p.life/p.max<.4)circ(p.x+cos(ang(p))*r*.12,p.y+sin(ang(p))*r*.12,r*.26)}))}}
// 쓰러질 때: 팡 하고 터지는 자국
function pow(z,u){const e=eo(u*1.6),R=z.r*(.55+.6*e);g.save();g.globalAlpha*=1-cl((u-.55)/.45);if(u<.6){gl(z.x,z.y,R*1.5,R*1.4,'#ffe9b0',.6*(1-u));burst(z.x,z.y,R*1.02,R*.6,9,'#ffe08a',z.sd,6);burst(z.x,z.y,R*.72,R*.44,9,'#fffdf0',z.sd,0)}g.restore();if(u>.1){const L=[];for(let i=0;i<7;i++){const a=z.sd+i*.9+rs(i+z.sd)*.5,d=R*(.62+.62*e)*(.85+.3*rs(i*3+z.sd)),r=z.r*(.24+.12*rs(i))*(1-u)**.7;for(const[q,w,m]of[[0,0,1],[-.7,.25,.7],[.7,-.1,.66]])L.push([z.x+cos(a)*d+q*r,z.y+sin(a)*d*.72+w*r,r*m])}puffs(L.filter(p=>p[2]>1),'#3a2a1c','#b89a72','#ecdcbc','#fff6e2')}}

// ---------- 게임에 끼우기 ----------
const Z={fire:fireZone,milk41:milk,vine41:vineZone,pop41:pops,sun41:teq,bloom43:bloom},FX={beer:foamPop,crash,pow,feed:feedFx};
const add=(k,o)=>E.push({k,t:0,sd:rs(o.x|0)*40|0,...o});
const trim=(n,f)=>{parts=parts.filter((p,i)=>i<n||!f(p))};
{const o=land;land=function(p){const n=parts.length,z0=zones.length;o(p);if(!A.on)return;const k=cur41(p.d);trim(n,()=>true);add('crash',{x:p.tx,y:p.ty,d:k,max:.75});if(k=='beer')add('beer',{x:p.tx,y:p.ty,max:1.5});for(let i=z0;i<zones.length;i++){const z=zones[i];if(z.k=='wave'&&z.k41)z.FO=z.k41=='rum'?['#27440e','#cfe59a','#fbffe8']:['#5a3808','#f2d28a','#fffaf0'];if(z.k=='fire')add('fan',{x:z.x,y:z.y,max:.5})}}}
FX.fan=(z,u)=>fan(z.x,z.y-6,230,u,11,z.sd);
{const o=feedGo;feedGo=function(k,f){const n=parts.length;o(k,f);if(A.on){trim(n,p=>p.k=='ring'||!p.k);add('feed',{f,x:pos(f).x,d:cur41(k),max:1.15})}}}
{const o=kill;kill=function(e,by,q){const n=parts.length;o(e,by,q);if(A.on){trim(n,p=>p.k=='ring');add('pow',{x:e.x,y:e.y-e.h/2,r:Math.min(170,e.h*.62),max:.42})}}}
{const o=fx;fx=function(dt){o(dt);if(paused)return;for(const z of E)z.t+=dt;for(let i=E.length;i--;)if(E[i].t>=E[i].max)E.splice(i,1)}}
{const o=begin;begin=function(...a){E.length=0;return o(...a)}}
{const o=flame;flame=function(x,y,h){A.on?flame45(x,y,h):o(x,y,h)}}
let inE=0;{const o=tongue;tongue=function(x,y,h,p,q){if(A.on){if(!inE)tongue45(x,y,h,p)}else o(x,y,h,p,q)}}
{const o=txt;txt=function(s,...a){if(inE&&s=='!!')return;return o(s,...a)}}
{const o=im;im=function(n,...a){if(inE&&n=='star')return;return o(n,...a)}}
{const o=drawE;drawE=function(e){if(!A.on||e.k=='boss')return o(e);if(e.tof43>T)candyBack(e);if(e.burn>0&&vis(e.x)&&!(e.lift>0))blaze([[-1.02,.8],[-.5,1.12],[.1,1.36],[.66,1.06],[1.08,.74]].map(([p,v],i)=>[e.x+p*e.w,e.y+3,e.h*v*(1+.12*sin(T*9+i*2+e.ph)),e.w*.82,e.ph+i*2.4,-p*.12]),{ink:4});vineBack(e);const sq=squash(e);inE=1;g.save();if(sq!=1){g.translate(e.x,e.y);g.scale(1/Math.sqrt(sq),sq);g.translate(-e.x,-e.y)}try{o(e)}finally{inE=0;g.restore()}}}
{const o=drawA;drawA=function(f){if(A.on)for(const z of E)if(z.k=='feed'&&z.f==f)helix(z,false);o(f)}}
{const o=drawParts;drawParts=function(){A.on?partsNew(o):o()}}
{const o=drawShots;drawShots=function(){if(!A.on)return o();const L=shots;shots=L.filter(p=>p.k!='glass'&&p.k!='phoenix');o();shots=L;for(const p of L){if(p.k=='glass'){g.save();glassFly(p);g.restore()}if(p.k=='phoenix'){g.save();g.translate(p.x,p.y);g.rotate(p.rot||0);bird();g.restore()}}}}
{const o=drawZones;drawZones=function(){if(!A.on)return o();const Z0=zones,hs=[],R0=typeof RD43!='undefined'?RD43:null,N0=typeof NT43!='undefined'?NT43:null;zones=Z0.filter(z=>!Z[z.k]);if(R0)RD43=[];if(N0)NT43=[];for(const e of en){hs.push([e,e.tof43,e.bl43,e.stk43]);e.tof43=e.bl43=0;if(e.k=='boat')e.stk43=0}o();for(const z of zones)if(z.k=='wave'&&z.k41){g.save();waveExtra(z,z.t/z.max);g.restore()}zones=Z0;if(R0)RD43=R0;if(N0)NT43=N0;for(const[e,a,b,c]of hs){e.tof43=a;e.bl43=b;e.stk43=c}
 for(const z of zones)if(Z[z.k]){g.save();Z[z.k](z,z.t/z.max);g.restore()}if(!demo){for(const e of en){if(e.tof43>T&&!e.dead){g.save();candyFront(e);g.restore()}if(e.stk43>T&&e.k=='boat'&&!e.dead)goo(e);g.save();marks(e);g.restore()}if(R0)for(const q of RD43){g.save();rod(q);g.restore()}if(N0)for(const q of NT43){g.save();net(q);g.restore()}}
 for(const z of E){g.save();FX[z.k](z,z.t/z.max);g.restore()}}}
A.E=E;A.fn={blaze,flamelet,corn,raceme,puffs,bird};return A})();
