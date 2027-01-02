// 필살 공격 그림 (v25). 맞는 때와 힘은 evo.js, sky_pets.js, deep_pets.js 그대로이고, 여기서는 보이는 것만 새로 그려요.
// 한 필살은 세 박자예요: 이름 띠(cutin) → 어두워진 거리에 큰 그림 → 자국과 여운.
(()=>{
const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,eo=u=>1-(1-cl(u))**3,back=u=>{u=cl(u);const c=1.9;return 1+(c+1)*(u-1)**3+c*(u-1)**2};
const rs=n=>{const v=sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)}; // 늘 같은 값이 나오는 흩뿌리기
const lite=()=>PH||LOW; // 핸드폰에서는 겹을 줄여요
// ---------- 미리 그려 두는 조각 ----------
const SPC={},sp=(k,w,h,fn)=>{let c=SPC[k];if(!c){c=SPC[k]=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.lineJoin=x.lineCap='round';fn(x,w,h)}return c};
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const glowS=c=>sp('g'+c,128,128,x=>{const q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,rgba(c,1));q.addColorStop(.35,rgba(c,.5));q.addColorStop(.7,rgba(c,.13));q.addColorStop(1,rgba(c,0));x.fillStyle=q;x.fillRect(0,0,128,128)});
const add=fn=>{const o=g.globalCompositeOperation;g.globalCompositeOperation='lighter';fn();g.globalCompositeOperation=o};
const gl=(x,y,rx,ry,c,a=1)=>{if(a<=.01)return;const b=g.globalAlpha,o=g.globalCompositeOperation;g.globalCompositeOperation='lighter';g.globalAlpha=b*a;g.drawImage(glowS(c),x-rx,y-ry,rx*2,ry*2);g.globalAlpha=b;g.globalCompositeOperation=o};
const put=(c,x,y,s=1,r=0,a=1,sy=null)=>{const b=g.globalAlpha;g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(s,sy??Math.abs(s));g.globalAlpha=b*a;g.drawImage(c,-c.width/2,-c.height/2);g.restore()};
const foot=(c,x,y,s=1,r=0,sy=null)=>{g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(s,sy??Math.abs(s));g.drawImage(c,-c.width/2,-c.height+8);g.restore()};
// 솜뭉치: 굵은 테두리, 아래 그늘, 위쪽 빛
const cloud=(k,c,sh,hi,seed=1,out=INK)=>sp('c'+k,220,170,x=>{const P=[];for(let i=0;i<9;i++){const a=i/9*TAU;P.push([110+cos(a)*(50+rs(seed+i)*16),88+sin(a)*(30+rs(seed+i+9)*10),27+rs(seed+i*3)*15])}P.push([110,86,46]);const f=(d,dx,dy)=>{x.beginPath();for(const[a,b,r]of P){x.moveTo(a+dx+Math.max(1,r+d),b+dy);x.arc(a+dx,b+dy,Math.max(1,r+d),0,7)}x.fill()};x.fillStyle=out;f(7,0,0);x.fillStyle=sh;f(0,0,0);x.save();x.globalCompositeOperation='source-atop';x.fillStyle=c;f(-5,-5,-9);x.fillStyle=hi;f(-13,-13,-20);x.restore()});
const FOAMS=[0,1,2].map(i=>()=>cloud('f'+i,'#fff8e6','#e9c88a','#ffffff',i*7+1)),DUST=[0,1].map(i=>()=>cloud('d'+i,'#d9c09a','#9a7a58','#efdcb8',i*5+3)),PINK=[0,1].map(i=>()=>cloud('p'+i,'#ffc4dc','#d8619a','#ffe9f3',i*9+2)),ICEP=()=>cloud('ice','#e9fbff','#8cc8ee','#ffffff',12,'#2c5a8a'),STEAM=()=>cloud('st','#f2ecff','#a99ad0','#ffffff',21);
const spark4=c=>sp('s4'+c,96,96,x=>{x.translate(48,48);const st=(R,r)=>{x.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,q=i%2?r:R;x.lineTo(cos(a)*q,sin(a)*q)}x.closePath()};x.fillStyle=rgba(c,.35);x.beginPath();x.arc(0,0,30,0,7);x.fill();st(46,9);x.fillStyle=c;x.fill();st(30,6);x.fillStyle='#fff';x.fill()});
const petal=i=>sp('pt'+i,70,40,x=>{const c=[['#ff9cc8','#ffe0ee'],['#f25a9a','#ffb0d2'],['#fff2f8','#ffd0e4']][i];x.beginPath();x.moveTo(5,22);x.quadraticCurveTo(24,0,63,14);x.quadraticCurveTo(46,40,5,22);x.closePath();x.lineWidth=4.6;x.strokeStyle=INK;x.stroke();x.fillStyle=c[0];x.fill();x.beginPath();x.moveTo(12,21);x.quadraticCurveTo(28,8,56,15);x.quadraticCurveTo(34,18,12,21);x.fillStyle=c[1];x.fill()});
// 바위와 얼음: 면마다 밝기가 달라요
const shard=(k,W0,H0,P,c,out=INK)=>sp('sh'+k,W0,H0,x=>{const go=L=>{x.beginPath();L.forEach((i,n)=>x[n?'lineTo':'moveTo'](P[i][0]*W0,P[i][1]*H0));x.closePath()};x.lineWidth=11;x.strokeStyle=out;go(c.o);x.stroke();for(const[L,col]of c.f){go(L);x.fillStyle=col;x.fill();x.lineWidth=1.5;x.strokeStyle=col;x.stroke()}x.lineWidth=4;x.strokeStyle=c.hi;x.beginPath();c.l.forEach((i,n)=>x[n?'lineTo':'moveTo'](P[i][0]*W0,P[i][1]*H0));x.stroke()});
const ROCKC={o:[0,1,2,3,4,5],f:[[[0,1,6],'#a98a66'],[[1,2,6],'#e6c897'],[[2,3,6],'#c49f72'],[[3,4,7,6],'#7a5c46'],[[0,6,7,5],'#8f7052'],[[4,5,7],'#5c4438']],hi:'#fff0c8',l:[1,2,6]};
const rock=i=>shard('r'+i,150,200,[[.1,.62],[.3,.2],[.55,.05],[.86,.38],[.94,.97],[.05,.97],[.5,.44],[.52,.97]].map(([a,b],n)=>[cl(a+(rs(i*9+n)-.5)*.13,.05,.95),n>3&&n<6||n==7?.97:cl(b+(rs(i*5+n)-.5)*.1,.05,.97)]),ROCKC);
const ICEC={o:[0,1,2,3,4],f:[[[0,1,5,6],'#8fd6f8'],[[1,2,5],'#ffffff'],[[2,3,5],'#c4efff'],[[3,4,6,5],'#5aa8e2'],[[0,6,4],'#74c0ee']],hi:'#ffffff',l:[2,5,6]};
const spike=(n,w)=>[[.08,.97],[.16,.34],[.44+w,.03],[.86,.4],[.93,.97],[.45,.36],[.42,.97]];
const ice1=i=>sp('ic'+i,230,250,x=>{const one=(w,h,a,px)=>{const c=shard('ip'+i+w,w,h,spike(0,(rs(i+w)-.5)*.16),ICEC,'#1f4a7c');x.save();x.translate(px,244);x.rotate(a);x.drawImage(c,-w/2,-h+4);x.restore()};one(56,130,-.55,62);one(60,140,.5,168);one(74,190-i*14,-.2,92);one(70,170+i*10,.24,142);one(88,236-i*8,.02,116)});
const flake=()=>sp('flk',420,420,x=>{x.translate(210,210);for(const[w,c]of[[26,'rgba(120,200,255,.25)'],[14,'#8fdcff'],[6,'#ffffff']]){x.lineWidth=w;x.strokeStyle=c;for(let i=0;i<6;i++){x.save();x.rotate(i*PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-190);for(const[y,l]of[[-70,34],[-112,54],[-152,34]]){x.moveTo(-l,y-l*.62);x.lineTo(0,y);x.lineTo(l,y-l*.62)}x.stroke();x.restore()}x.beginPath();for(let i=0;i<7;i++){const a=i*PI/3-PI/2;x.lineTo(cos(a)*48,sin(a)*48)}x.stroke()}});
// 끝이 가늘어지는 붓 자국: 점 목록을 따라 두께가 변해요
const brush=(P,w,fn)=>{const n=P.length,A=[],B=[];for(let i=0;i<n;i++){const p=P[Math.max(0,i-1)],q=P[Math.min(n-1,i+1)],dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||1,h=w*(fn?fn(i/(n-1)):sin(i/(n-1)*PI))/2;A.push([P[i][0]-dy/d*h,P[i][1]+dx/d*h]);B.push([P[i][0]+dy/d*h,P[i][1]-dx/d*h])}g.moveTo(...A[0]);for(let i=1;i<n;i++)g.lineTo(...A[i]);for(let i=n-1;i>=0;i--)g.lineTo(...B[i]);g.closePath()};
const inked=(c,w,fn)=>{g.beginPath();fn();g.lineJoin='round';if(w){g.lineWidth=w;g.strokeStyle=INK;g.stroke()}g.fillStyle=c;g.fill()};
const burst=(x,y,R,r,n,c,rot=0,w=10)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*PI/n,q=i%2?r:R*(.78+.22*rs(i*3.7));g.lineTo(x+cos(a)*q,y+sin(a)*q)}g.closePath();g.lineJoin='round';if(w){g.lineWidth=w;g.strokeStyle=INK;g.stroke()}g.fillStyle=c;g.fill()};
const gscar=(x,y,rx,c,a)=>{gl(x,y,rx,rx*.2,c,a)};

const D={};
// ---------- 플라밍고: 꽃잎 회오리 ----------
// v는 아래 0에서 위 1. 몸통은 색이 흐르는 깔때기, 앞쪽에 감기는 띠, 바깥에 날리는 바람 붓자국과 꽃잎
function tornado(x,y,k,a,t,big){const HT=big?470:300,R0=big?26:20,R1=big?205:118,n=lite()?14:20,rr0=v=>R0+(R1-R0)*v**1.55*(1+.12*sin(v*10-t*11))+sin(t*17+v*23)*5*v,sw=v=>(sin(t*3.1-v*3.6)*66*v*(1.3-v*.65)+sin(t*7.4-v*6)*12*v)*(big?1:.6),Y=v=>-v*HT;
 g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(k*(.35+.65*a),k*back(a));
 gl(0,-HT*.5,R1*1.9,HT*.86,'#ff5aa4',.42);g.fillStyle='#1a0a24';g.globalAlpha*=.4;g.beginPath();g.ellipse(0,6,R1*.8,20,0,0,7);g.fill();g.globalAlpha/=.4;
 const deb=(front)=>{const m=big?(lite()?9:14):5;for(let i=0;i<m;i++){const v=(rs(i*3.1)+t*(.16+rs(i)*.12))%1,b=-t*(5.2-v*1.6)+i*2.4,s=sin(b);if(s>0!=front)continue;const w=rr0(v)*(1.22+rs(i+4)*.4);put(petal(i%3),sw(v)+cos(b)*w,Y(v)+s*w*.2,(.55+v*.55)*(1+s*.28),b*1.7+i,Math.min(1,(1-v)*5))}};
 const skirt=front=>{const m=big?9:6,C=big?1:.62;for(let i=0;i<m;i++){const b=-t*4.4+i*TAU/m,s=sin(b);if(s>0!=front)continue;put(PINK[i%2](),cos(b)*(R0+72*C),2+s*17*C-10,(.42+.12*sin(t*9+i*2))*C,b)}};
 deb(false);skirt(false);
 // 뒤쪽 바람 띠
 g.beginPath();for(let i=0;i<4;i++){const v=.2+i*.24,w=rr0(v)*1.28,b=-t*7-i*1.9,P=[];for(let j=0;j<9;j++){const q=PI+.25+((b%PI+PI)%PI)*.4+j*.24;P.push([sw(v)+cos(q)*w,Y(v)+sin(q)*w*.2])}brush(P,16+v*12)}g.fillStyle='#c23c86';g.fill();
 // 몸통
 const L=[],R=[];for(let i=0;i<=n;i++){const v=i/n;L.push([sw(v)-rr0(v),Y(v)]);R.push([sw(v)+rr0(v),Y(v)])}
 const body=()=>{g.beginPath();g.moveTo(...L[0]);for(let i=1;i<=n;i++)g.lineTo(...L[i]);g.ellipse(sw(1),Y(1),rr0(1),rr0(1)*.2,0,PI,0,false);for(let i=n;i>=0;i--)g.lineTo(...R[i]);g.ellipse(0,0,rr0(0),7,0,0,PI);g.closePath()};
 body();g.lineJoin='round';g.lineWidth=8.6;g.strokeStyle=INK;g.stroke();const q=g.createLinearGradient(-R1,0,R1,0);[[0,'#7a1f63'],[.16,'#d0458f'],[.36,'#ff9ccb'],[.5,'#ffeaf4'],[.62,'#ffa6cf'],[.84,'#cf3f8c'],[1,'#6a1858']].forEach(e=>q.addColorStop(...e));g.fillStyle=q;g.fill();
 g.save();body();g.clip();
 // 감겨 올라가는 바람결: 길이와 굵기가 다 다른 붓자국이 비스듬히 돌아요
 const N=big?(lite()?15:23):10;for(const[c,o,wd,al]of[['#a3246f',0,1,.75],['#ff5fa6',.31,.8,.8],['#ffffff',.55,.62,.95]]){g.beginPath();for(let i=0;i<N;i++){const sp0=.5+rs(i*5+o*9)*.35,v0=(rs(i*3.7+o*7)+t*sp0)%1.12-.06,ph=(t*(1.9+rs(i+2)*.8)+rs(i+o*11))%1,b0=lerp(PI+.5,-1.9,ph),len=.8+rs(i+6)*1.5,P=[];for(let j=0;j<=9;j++){const f=j/9,b=cl(b0+len*f,-.02,PI+.02),v=cl(v0-.1*(b/PI)),w=rr0(v)*1.03;P.push([sw(v)+cos(b)*w,Y(v)+sin(b)*w*.27])}brush(P,(9+v0*34)*wd*(big?1:.7)*(.55+rs(i+13)*.9),u=>sin(u*PI)**.7)}g.fillStyle=c;const ga=g.globalAlpha;g.globalAlpha=ga*al;g.fill();g.globalAlpha=ga}
 g.restore();
 // 위쪽은 뚜껑 대신 휘도는 구름
 const tx=sw(1),ty=Y(1),tr=rr0(1),cr=front=>{const m=big?7:5;for(const[w0,c,z]of[[11,'#ffe3f0',1],[0,'#ffb0d2',1],[0,'#fff8fc',.45]]){g.beginPath();for(let i=0;i<m;i++){const b0=-t*4.6-i*TAU/m,mid=sin(b0-.55);if(mid>0!=front)continue;const P=[],l=1.25+rs(i)*.5,out=.2+rs(i+4)*.2;for(let j=0;j<=10;j++){const f=j/10,q=b0-l*f,w=tr*(1.02+out*(1-f)**1.6);P.push([tx+cos(q)*w,ty-4+sin(q)*w*.24-(1-f)**2*(16+rs(i+7)*22)])}brush(P,(big?46:26)*z*(.75+rs(i+2)*.4),v=>v**.55*(1-v)**.4*1.5)}if(w0){g.lineWidth=w0;g.lineJoin='round';g.strokeStyle=INK;g.stroke()}g.fillStyle=c;g.fill()}};
 cr(false);g.beginPath();g.ellipse(tx,ty+2,tr*.74,tr*.15,0,0,7);g.fillStyle='#6a1a58';g.fill();g.beginPath();for(let i=0;i<4;i++){const b=-t*6+i*1.57,P=[];for(let j=0;j<8;j++){const q=b+j*.22,w=tr*(.66-j*.055);P.push([tx+cos(q)*w,ty+2+sin(q)*w*.2])}brush(P,big?13:7)}g.fillStyle='#ff9ccb';g.fill();cr(true);
 // 앞쪽으로 날리는 바람 붓자국 (굵은 테두리)
 const W=big?7:4,front=(w,c,z)=>{g.beginPath();for(let i=0;i<W;i++){const v=.1+i/W*.92,ph=((t*(1.5+rs(i)*.5)+i*.37)%1),b0=lerp(3.5,-1.1,ph),r=rr0(v)*(1.2+.12*sin(t*5+i)),P=[];for(let j=0;j<9;j++){const b=b0+j*.17;P.push([sw(v)+cos(b)*r,Y(v)+sin(b)*r*.24-8])}brush(P,z*(12+v*18)*sin(ph*PI))}if(w){g.lineWidth=w;g.strokeStyle=INK;g.stroke()}g.fillStyle=c;g.fill()};
 front(9,'#fff6fb',1);front(0,'#ffc2de',.42);
 skirt(true);deb(true);
 if(big)add(()=>{for(let i=0;i<5;i++){const v=(rs(i+40)+t*.5)%1,b=t*6+i*1.7;put(spark4('#ffd0ec'),sw(v)+cos(b)*rr0(v)*1.3,Y(v)+sin(b)*30,.35+.25*sin(t*17+i),t+i,sin(v*PI))}});
 g.restore()}
D.twist=(z,u)=>{const a=Math.min(1,z.t*3.4,(1-u)*4.5),k=z.lv=='t'?.6:1.16;gl(z.x,z.y,460,70,'#ff78b8',.5*a);tornado(z.x,z.y+8,k,a,z.t+z.s*.3,1)};
D.spin=(z,u)=>tornado(z.x,z.y+6,z.lv=='t'?.72:.86,Math.min(1,z.t*6,(1-u)*3.4),z.t*1.25+z.x*.0004,0);

// ---------- 카피바라: 맥주 해일 ----------
const wavePath=()=>{g.beginPath();g.moveTo(-560,14);g.bezierCurveTo(-400,4,-310,-92,-205,-206);g.bezierCurveTo(-120,-304,20,-352,128,-318);g.bezierCurveTo(226,-286,262,-206,232,-126);g.bezierCurveTo(214,-186,170,-216,120,-204);g.bezierCurveTo(44,-184,12,-112,58,-48);g.bezierCurveTo(84,-12,120,6,176,14);g.closePath()};
const crest=u=>{const P=[[-236,-172],[-150,-262],[-40,-322],[80,-336],[180,-300],[240,-226],[244,-140]],f=u*(P.length-1),i=Math.min(P.length-2,f|0),v=f-i;return[lerp(P[i][0],P[i+1][0],v),lerp(P[i][1],P[i+1][1],v)]};
D.tide=(z,u)=>{const W=(a,b)=>z.water?b:a,k=(z.lv=='t'?.62:1.12)*(z.water?.62:1)*back(z.t*4.2),a=Math.min(1,(1-u)*4),t=z.t;g.globalAlpha=a;gl(z.x,z.y-140,520*k,330*k,W('#ffb42a','#5ac8f0'),.5);g.translate(z.x,z.y+10);g.scale(z.s*k,k*(1+.035*sin(t*9)));
 // 지나온 길에 남는 거품 깔개
 for(let i=0;i<7;i++)put(FOAMS[i%3](),-590+i*64,8,.42+.1*sin(t*8+i*2),i,.95);
 // 뒤 물결
 g.save();g.translate(-150,4);g.scale(.84,.86+.05*sin(t*7+1));wavePath();g.lineWidth=15;g.lineJoin='round';g.strokeStyle=INK;g.stroke();g.fillStyle=W('#b5680f','#2a7fa8');g.fill();for(let i=0;i<8;i++){const[X,Y]=crest(i/7);put(FOAMS[i%3](),X,Y+sin(t*11+i)*6,.44,i,1)}g.restore();
 wavePath();g.lineWidth=15;g.strokeStyle=INK;g.stroke();const q=g.createLinearGradient(40,-330,-20,14);[[0,W('#fff0a8','#e8fbff')],[.28,W('#ffd04a','#9be6f8')],[.62,W('#f39c1c','#4db4dc')],[1,W('#a9560c','#23769f')]].forEach(e=>q.addColorStop(...e));g.fillStyle=q;g.fill();
 g.save();wavePath();g.clip();
 // 말리는 안쪽의 그늘과 빛나는 물살
 g.beginPath();g.moveTo(232,-126);g.bezierCurveTo(214,-206,160,-246,96,-226);g.bezierCurveTo(-6,-196,-40,-96,20,-20);g.lineTo(200,30);g.closePath();g.fillStyle=W('rgba(120,52,4,.42)','rgba(10,60,100,.42)');g.fill();
 for(const[c,o,w]of[[W('#ffe88e','#c8f4ff'),0,24],[W('#fffbe0','#ffffff'),.33,11],[W('#d17a10','#2f8fbb'),.6,17]]){g.beginPath();for(let i=0;i<4;i++){const f=(t*1.7+i*.25+o)%1,P=[];for(let j=0;j<=9;j++){const v=cl(f-.42+j*.055),X=lerp(-520+i*70,130-i*8,v**.8),Y=14-lerp(10,300-i*56,v**1.6)-sin(v*PI)*-26;P.push([X,Y])}brush(P,w)}g.fillStyle=c;g.globalAlpha=a*.85;g.fill()}g.globalAlpha=a;
 g.fillStyle=W('#fff6cf','#f2fdff');g.strokeStyle=W('#c9780f','#2f8fbb');g.lineWidth=3;for(let i=0;i<(lite()?12:20);i++){const v=(rs(i)+t*(.5+rs(i+7)*.6))%1,X=-420+rs(i+3)*560+sin(t*5+i)*8,r=5+rs(i+11)*9;g.beginPath();g.arc(X,10-v*300,r,0,7);g.stroke();g.globalAlpha=a*.75;g.fill();g.globalAlpha=a}
 g.restore();
 // 파도를 타는 유자와 술병
 g.save();g.translate(-70+sin(t*4)*20,-318-Math.abs(sin(t*6))*24);g.rotate(sin(t*5)*.35);inked('#ffa51e',9,()=>g.arc(0,0,36,0,7));g.fillStyle='#ffd26a';g.beginPath();g.ellipse(-12,-13,11,7,-.7,0,7);g.fill();inked('#5fae3c',6,()=>{g.moveTo(0,-34);g.quadraticCurveTo(12,-60,40,-52);g.quadraticCurveTo(28,-32,0,-34)});g.restore();
 // 거품 머리: 뒤에서 앞으로 말려 떨어져요
 const m=lite()?11:15;for(let i=0;i<m;i++){const v=i/(m-1),[X,Y]=crest(v);put(FOAMS[i%3](),X+sin(t*10+i*1.3)*5,Y+cos(t*13+i*2)*7,(.46+.2*sin(v*PI)+.04*sin(t*15+i)),i*.9,1)}
 for(let i=0;i<5;i++){const v=(t*1.9+i*.2)%1;put(FOAMS[i%3](),246+v*70+i*4,-150+v*v*170,.3*(1-v*.4),i+t*3,1-v*.3)}
 for(let i=0;i<5;i++)put(FOAMS[i%3](),92+i*42,10+sin(t*17+i*2)*7,.44,i,1);
 g.globalAlpha=a;g.fillStyle=W('#ffe28a','#a8ecff');g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(let i=0;i<(lite()?7:12);i++){const v=(t*1.5+rs(i))%1,b=-.4-rs(i+5)*1.5,d=90+v*230,X=170+cos(b)*d,Y=-250+sin(b)*d+v*v*250,r=(1-v)*12+3;g.moveTo(X+r,Y);g.arc(X,Y,r,0,7)}g.stroke();g.fill();
 add(()=>{for(let i=0;i<4;i++)put(spark4(W('#ffe9a0','#d8f8ff')),-160+i*110,-250-rs(i)*70,.4+.3*sin(t*14+i*2),t*2,.9)})};

// ---------- 우파루파: 용의 숨결 ----------
const flameEdge=(R,w,t,n,sd,sg)=>{const P=[];for(let i=0;i<=n;i++){const v=i/n,base=w*(.16+.84*v**.72)*(1-.25*cl((v-.9)/.1)),lick=(i%2?1.0:.62)+.22*sin(t*27-i*1.7+sd)+.14*sin(t*41+i*2.9+sd);P.push([v*R+(i%2?14:-10)+((t*900)%(R/n*2)>R/n?6:0),sg*base*lick])}return P};
const flameBody=(R,w,t,n,sd)=>{const A=flameEdge(R,w,t,n,sd,-1),B=flameEdge(R,w,t,n,sd+4,1);g.beginPath();g.moveTo(-14,0);let p=[-14,0];for(const q of A){g.quadraticCurveTo(p[0]+ (q[0]-p[0])*.25,q[1],q[0],q[1]);p=q}for(let j=0;j<4;j++){const y=lerp(-w,w,(j+.5)/4)*.8,X=R+(60+40*sin(t*30+j*2))*(j%2?.55:1);g.quadraticCurveTo(X,y-w*.2,X+18,y);g.quadraticCurveTo(R*.985,y+w*.05,R*.97,y+w*.22)}for(const q of B.reverse()){g.quadraticCurveTo(p[0],q[1],q[0],q[1]);p=q}g.closePath()};
function dragon(x,y,k,t,open){g.save();g.translate(x,y);g.scale(k,k); // 불로 된 용머리
 const head=()=>{g.beginPath();g.moveTo(-170,-30);g.quadraticCurveTo(-210,-96,-262,-104);g.quadraticCurveTo(-196,-120,-140,-86);g.quadraticCurveTo(-176,-150,-236,-182);g.quadraticCurveTo(-140,-176,-76,-104);g.quadraticCurveTo(-30,-124,20,-100);g.quadraticCurveTo(90,-86,150,-74);g.quadraticCurveTo(196,-84,206,-52);g.quadraticCurveTo(204,-28,168,-18);g.lineTo(152,4);g.lineTo(134,-14);g.lineTo(106,10);g.lineTo(88,-12);g.lineTo(60,8);g.lineTo(44,-6);g.quadraticCurveTo(6,2,-6,16+open*.3);g.quadraticCurveTo(40,30+open,64,26+open);g.lineTo(76,4+open);g.lineTo(92,28+open);g.lineTo(112,8+open);g.lineTo(124,34+open);g.quadraticCurveTo(140,60+open,96,70+open);g.quadraticCurveTo(10,84+open,-70,56+open*.6);g.quadraticCurveTo(-130,74,-190,60);g.quadraticCurveTo(-150,36,-196,12);g.quadraticCurveTo(-150,14,-170,-30);g.closePath()};
 gl(0,0,330,210,'#ff7a1e',.75);head();g.lineJoin='round';g.lineWidth=15;g.strokeStyle='#5a0a0a';g.stroke();const q=g.createLinearGradient(-240,0,200,0);[[0,'#ff5a14'],[.45,'#ff9a22'],[.8,'#ffd24a'],[1,'#fff2b0']].forEach(e=>q.addColorStop(...e));g.fillStyle=q;g.fill();
 g.fillStyle='#fff3b8';g.beginPath();g.moveTo(-60,-76);g.quadraticCurveTo(30,-86,150,-60);g.quadraticCurveTo(60,-56,-10,-40);g.quadraticCurveTo(-60,-34,-60,-76);g.fill();
 inked('#ffffff',8,()=>{g.moveTo(6,-62);g.quadraticCurveTo(36,-82,72,-62);g.quadraticCurveTo(40,-44,6,-62)});g.fillStyle='#c01010';g.beginPath();g.ellipse(46,-63,7,11,0,0,7);g.fill();inked('#8a1408',0,()=>{g.moveTo(-8,-84);g.lineTo(84,-70);g.lineTo(78,-82);g.lineTo(0,-100)});g.fillStyle='#8a1408';g.beginPath();g.ellipse(178,-58,7,5,0,0,7);g.fill();g.restore()}
// 땅에서 이는 불: 끝이 휘고 갈라지는 불길
function fire(x,y,h,t){if(h<8)return;const w=h*.36;for(const[k,c,o]of[[1,'#d8280f',9],[.74,'#ff8a1c',0],[.46,'#ffe27a',0]]){const H1=h*(.55+.45*k),q=w*k,b=sin(t*9)*w*.55,e=sin(t*9+1.3)*w*.5;g.beginPath();g.moveTo(x-q*.9,y);g.bezierCurveTo(x-q*1.5,y-H1*.38,x-q*.35+b*.4,y-H1*.5,x-q*.62+b,y-H1*.86);g.quadraticCurveTo(x-q*.05+b*.5,y-H1*.72,x+b*.3,y-H1*.58);g.bezierCurveTo(x+q*.1,y-H1*.8,x+e*.8,y-H1*.95,x+q*.3+e*1.3,y-H1*1.16);g.bezierCurveTo(x+q*.95+e*.4,y-H1*.74,x+q*1.55,y-H1*.42,x+q*.9,y);g.closePath();if(o){g.lineWidth=o;g.lineJoin='round';g.strokeStyle='#4a0808';g.stroke()}g.fillStyle=c;g.fill()}}
D.breath=(z,u)=>{const go=eo(z.t/.38),R=1250*go,a=Math.min(1,(1-u)*6),t=z.t,n=lite()?11:15,w=150*(.35+.65*go)*(.45+.55*a);g.save();g.globalAlpha=a;
 for(let i=0;i<6;i++)gl(z.x+z.s*R*(i+.6)/6,z.y0-20,190,50,'#ff6a1a',.55);
 g.translate(z.x,z.y);g.rotate(z.s*Math.atan2(z.y0-90-z.y,1250));g.scale(z.s,1);
 gl(R*.55,0,R*.72+80,w*2.1,'#ff5a14',.75);
 flameBody(R*1.0,w*1.16,t,n,0);g.lineJoin='round';g.lineWidth=13;g.strokeStyle='#4a0808';g.stroke();g.fillStyle='#c81e10';g.fill();
 for(const[k,l,c,s]of[[.92,.985,'#ff5212',1],[.68,.95,'#ff9a1c',2.2],[.45,.9,'#ffd84a',3.1],[.24,.84,'#fffbe0',4.7]]){flameBody(R*l,w*k,t*1.1,n,s);g.fillStyle=c;g.fill()}
 // 빠르게 흐르는 흰 줄기
 g.beginPath();for(let i=0;i<5;i++){const v=(t*2.6+i*.2)%1,P=[];for(let j=0;j<6;j++){const X=(v*1.1+j*.03)*R;P.push([Math.min(R*.95,X),sin(i*2.3)*w*.42*(X/R)+sin(X*.02+i+t*20)*6])}brush(P,10)}g.fillStyle='#ffffff';g.globalAlpha=a*.85;g.fill();g.globalAlpha=a;
 // 불 고리
 for(let i=0;i<3;i++){const v=(t*1.55+i/3)%1,X=v*R*.96,r=w*(.3+.95*v**.7)*1.12;g.globalAlpha=a*sin(v*PI);for(const[lw,c]of[[17,'#7a1006'],[9,'#ffe27a']]){g.lineWidth=lw;g.strokeStyle=c;g.beginPath();g.ellipse(X,0,r*.24,r,0,-1.75,1.75);g.stroke()}}g.globalAlpha=a;
 gl(0,0,90,90,'#fff0a0',1);
 // 처음에는 용머리가 앞장서서 날아가요
 const h=cl((.95-z.t)/.22);if(h>0&&go>.05){g.globalAlpha=a*h;dragon(R*.985,-10,(.62+.5*go)*(1+.04*sin(t*31)),t,30+16*sin(t*24))}
 g.restore();
 // 땅에서 솟는 불기둥
 for(let i=0;i<9;i++){const d=(i+.8)*138,q=(t-.12-d/1250*.3)*2.2;if(q<=0)continue;const H0=(70+rs(i)*80)*sin(Math.min(1,q)*PI*.5)*a*(.85+.15*sin(t*22+i*2));fire(z.x+z.s*d,z.y0+16+rs(i+3)*10,H0*1.25,t*1.3+i*1.7)}};

// ---------- 오리: 꽁꽁 겨울밤 ----------
D.winter=(z,u)=>{const p=z.p||{x:cam.x,y:G},a=Math.min(1,z.t*5,(1-u)*3.2),t=z.t,y0=(z.lv=='t'?G+322:G)+22;WNT=Math.max(WNT,a);
 g.globalAlpha=a;gl(p.x,p.y-120,900,520,'#58b8ff',.5);
 // 등 뒤에 뜨는 큰 눈꽃 문장
 const s0=back(t*2.6)*(z.lv=='t'?.55:1.05);add(()=>{put(flake(),p.x,p.y-190,s0*1.25,t*.5,.62);put(flake(),p.x,p.y-190,s0*.7,-t*.9,.55)});
 // 땅을 따라 번지는 서리와 얼음 가시
 const W1=2300*eo(t/.7);for(const d of[1,-1]){g.globalAlpha=a*.85;g.beginPath();g.moveTo(p.x,y0-26);for(let i=0;i<=12;i++)g.lineTo(p.x+d*W1*i/12,y0-24+(i%2?-7:5));for(let i=12;i>=0;i--)g.lineTo(p.x+d*W1*i/12,y0+10+(i%2?9:-2));g.closePath();g.fillStyle='#d9f6ff';g.fill();g.globalAlpha=a;
  for(let i=0;i<15;i++){const X=95+i*138+rs(i+d)*46,q=(t-X/3300)*5;if(q<=0||!vis(p.x+d*X,200))continue;const k=back(q)*Math.min(1,(1-u)*5)*(.42+rs(i*2+d)*.36)*(z.lv=='t'?.7:1);foot(ice1((i+(d>0?1:0))%3),p.x+d*X,y0+8+(i%2)*12,k*(rs(i)>.5?1:-1),(rs(i+8)-.5)*.2,k)}}
 // 밀려나는 얼음바람 앞머리
 if(t<.8)for(const d of[1,-1])for(let i=0;i<4;i++)put(ICEP(),p.x+d*(W1-i*70),y0-34-i*22+sin(t*30+i)*9,.95-i*.14,i+t*4,(1-t/.8));
 add(()=>{for(let i=0;i<(lite()?8:14);i++){const X=p.x+(rs(i)-.5)*2300,f=(t*.8+rs(i+3))%1;put(spark4('#c8f2ff'),X,y0-40-f*420,.3+.35*sin(f*PI),f*3,sin(f*PI))}});
 if(t<.45){g.globalAlpha=(1-t/.45);g.lineWidth=34*(1-t/.45)+4;g.strokeStyle='#eafcff';g.beginPath();g.ellipse(p.x,p.y-90,1500*eo(t/.45),620*eo(t/.45),0,0,7);g.stroke()}};
let WNT=0;
const frostC=()=>sp('frost',420,420,x=>{ // 화면 귀퉁이에 자라는 성에
 const go=(X,Y,a,l,w)=>{if(l<16)return;const e=[X+cos(a)*l,Y+sin(a)*l];x.lineWidth=w;x.beginPath();x.moveTo(X,Y);x.lineTo(...e);x.stroke();const m=Math.max(3,l/20|0);for(let i=1;i<m;i++){const u=i/m,q=l*(1-u)*.52;for(const s of[1,-1])if(q>9){x.lineWidth=w*.6;x.beginPath();x.moveTo(X+cos(a)*l*u,Y+sin(a)*l*u);x.lineTo(X+cos(a)*l*u+cos(a+s*.95)*q,Y+sin(a)*l*u+sin(a+s*.95)*q);x.stroke();if(q>44)go(X+cos(a)*l*u,Y+sin(a)*l*u,a+s*.95,q*.8,w*.55)}}};
 const q=x.createRadialGradient(0,0,20,0,0,400);q.addColorStop(0,'rgba(205,240,255,.8)');q.addColorStop(.45,'rgba(150,215,255,.28)');q.addColorStop(1,'rgba(150,215,255,0)');x.fillStyle=q;x.fillRect(0,0,420,420);x.strokeStyle='rgba(255,255,255,.92)';for(const[a,l]of[[.12,390],[.42,350],[.78,330],[1.14,350],[1.45,390]])go(0,0,a,l,7)});

// ---------- 만두: 하늘 꾹꾹이 ----------
const furArm=()=>sp('arm',330,900,x=>{const E1=(o,a)=>{x.beginPath();x.moveTo(38-o,0);for(let y=0;y<900;y+=36){x.lineTo(38-o-((y/36)%2?13:0),y+18)}for(let y=900;y>=0;y-=36)x.lineTo(292+o+((y/36)%2?13:0),y);x.closePath()};E1(9);x.fillStyle=INK;x.fill();E1(0);const q=x.createLinearGradient(30,0,300,0);[[0,'#cdbfae'],[.22,'#fffaf0'],[.62,'#fff5e6'],[1,'#c6b29c']].forEach(e=>q.addColorStop(...e));x.fillStyle=q;x.fill();x.save();E1(0);x.clip();for(const[X,Y,a,b,c]of[[60,170,120,90,'#e8954a'],[290,420,120,120,'#4d4550'],[70,640,130,80,'#e8954a']]){x.fillStyle=c;x.beginPath();for(let i=0;i<26;i++){const w=i*TAU/26,r=i%2?1:.86;x.lineTo(X+cos(w)*a*r,Y+sin(w)*b*r)}x.closePath();x.fill()}x.strokeStyle='#b9a68e';x.lineWidth=5;for(let i=0;i<22;i++){const X=60+rs(i)*210,Y=rs(i+30)*880;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+5,Y+16,X-3,Y+30);x.stroke()}x.restore()});
const pawMark=()=>sp('pawm',220,200,x=>{const f=(d,c)=>{x.fillStyle=c;for(const[a,b,r,s]of[[110,134,52,40],[40,86,20,26],[84,46,21,28],[138,46,21,28],[182,86,20,26]]){x.beginPath();x.ellipse(a,b,r+d,s+d,0,0,7);x.fill()}};f(9,'rgba(255,190,90,.45)');f(0,'#fff1b8')});
D.press=(z,u)=>{const T0=.27,q=u<T0?(u/T0)**2.6:u<.6?1:1-eo((u-.6)/.4),low=z.h<400,s=2.5*(low?.6:1.08),y=z.y-z.h*(1-q)-54*s/2.5,hit=z.t-T0*z.max,ga=Math.min(1,z.t*14);
 // 하늘에서 내려오는 빛기둥과 과녁
 const lw=(low?130:250),bx=g.createLinearGradient(z.x-lw,0,z.x+lw,0);bx.addColorStop(0,'rgba(255,220,130,0)');bx.addColorStop(.5,'rgba(255,240,190,.55)');bx.addColorStop(1,'rgba(255,220,130,0)');g.globalAlpha=ga*(1-u)*.9;add(()=>{g.fillStyle=bx;g.fillRect(z.x-lw,z.y-(low?270:1500),lw*2,low?290:1520)});
 g.globalAlpha=ga;if(hit<0){const k=1.6-u/T0*.6;g.globalAlpha=.75;put(pawMark(),z.x,z.y+4,k*(low?.7:1.15),0,.8,k*.3);g.globalAlpha=1}
 if(hit>=0){const h=hit/(z.max*(1-T0)),e=eo(h*2.2);g.globalAlpha=1-h*h; // 눌린 땅: 갈라진 금, 먼지 고리, 별 모양 충격
  g.beginPath();for(let i=0;i<11;i++){const a=i*TAU/11+.3,l=(180+rs(i)*150)*e*(low?.6:1),P=[];for(let j=0;j<5;j++){const v=j/4;P.push([z.x+cos(a)*l*v+(j%2?14:-10)*(j?1:0),z.y+6+sin(a)*l*v*.24])}brush(P,24,v=>1-v)}g.fillStyle=INK;g.fill();
  if(h<.42){g.globalAlpha=1-h/.42;burst(z.x,z.y-46,(low?250:430)*(.55+e*.45),(low?130:205),13,'#ffcf4a',.2,14);burst(z.x,z.y-46,(low?205:350)*(.55+e*.45),(low?100:165),13,'#fff6cf',.33,0)}
  g.globalAlpha=1-h;for(let i=0;i<(lite()?8:12);i++){const d=i%2?1:-1,r=(110+(i>>1)*46)*(.5+e)*(low?.6:1);put(DUST[i%2](),z.x+d*r,z.y-14-rs(i)*44*e,(.75-(i>>1)*.05)*(low?.6:1),i+hit*3)}g.globalAlpha=1;
  add(()=>put(pawMark(),z.x,z.y+6,(low?1:1.7)*(1+.1*e),0,(1-h)*.8,(low?.3:.5)))}
 // 털이 북슬한 팔과 앞발
 g.globalAlpha=ga;const A=furArm(),aw=330*s/2.5*.8,sq=hit>0&&hit<.1?1.1:1;g.save();if(low){g.beginPath();g.rect(z.x-300,z.y-286,600,420);g.clip()}g.drawImage(A,z.x-aw/2,y-900*(low?1:1.7)-26*s,aw,900*(low?1:1.7));g.restore();
 if(q<1&&u<.6){g.fillStyle='#fff6d8';g.globalAlpha=.8;g.beginPath();for(let i=0;i<6;i++){const X=z.x+(i-2.5)*62*s/2.5,Y=y-120-rs(i)*60;brush([[X,Y-330],[X,Y-160],[X,Y]],11)}g.fill();g.globalAlpha=1}
 g.save();g.translate(z.x,y);g.scale(sq,2-sq);g.rotate(1.57);im('paw',0,0,s,{c:1});g.restore();
 if(hit>0&&hit<.35)add(()=>{for(let i=0;i<7;i++){const a=-PI*(i+.5)/7,d=(150+hit*900)*(low?.5:1);put(spark4('#ffe07a'),z.x+cos(a)*d,z.y-60+sin(a)*d*.7,1.1-hit*2.4,a,1)}})};

// ---------- 뱁새: 샴페인 폭격 ----------
D.fly0=(z,u)=>{const up=z.lv=='t'?60:560,at=v=>{const w=v<.75?z.x+z.s*(v/.75)*1500:z.x-z.s*(1-v)/.25*500,y=v<.75?z.y-sin(Math.min(1,v/.3)*1.57)*up:z.y-(1-v)/.25*up;return[w,y]},P=[],a0=u<.75?0:.75,m=lite()?16:24;if(u-a0<.02)return;for(let i=0;i<=m;i++)P.push(at(lerp(Math.max(a0,u-.42),u,i/m)));const w=[[92,INK,1],[74,'#e08a14',1],[52,'#ffd45a',1],[26,'#fffbe6',1]];gl(...P[m],260,200,'#ffc23c',.8);for(const[k,c]of w){g.beginPath();brush(P,k,v=>v**1.3);g.fillStyle=c;g.fill()}for(let i=0;i<m;i+=2){const v=i/m;put(FOAMS[i%3](),P[i][0]+sin(i*3)*18,P[i][1]+cos(i*5+T*8)*18,.16+v*.26,i+T*3,v)}add(()=>{for(let i=2;i<m;i+=3)put(spark4('#ffe9a0'),P[i][0]+sin(i*7)*46,P[i][1]+cos(i*4)*46,.3+.3*sin(T*20+i),i,i/m)})};
D.cham=(z,u)=>{const k=(z.lv=='t'?.62:1.05),e=eo(u*1.7),a=Math.min(1,(1-u)*2.6),y=z.y+6;g.globalAlpha=a;gl(z.x,y-110*k,340*k,300*k,'#ffc040',.95*(1-u));gscar(z.x,y,430*k*e,'#ffe08a',1);
 if(u<.32){g.globalAlpha=1-u/.32;burst(z.x,y-70*k,300*k*(.5+e*.6),150*k,12,'#ffb52e',.1,12);burst(z.x,y-70*k,235*k*(.5+e*.6),112*k,12,'#fffbe0',.24,0);g.globalAlpha=a}
 // 왕관처럼 솟는 샴페인 물줄기
 const J=[[-1.02,190],[-.62,290],[-.2,380],[.24,350],[.66,280],[1.05,200]],jet=(w,c,o)=>{g.beginPath();for(const[b,l]of J){const P=[],L=l*k*e;for(let j=0;j<=8;j++){const v=j/8;P.push([z.x+sin(b)*L*v*(1+.35*v),y-cos(b)*L*(v*1.5-v*v*(.5+u*.9))])}brush(P,w*k*(1-u*.55),v=>(1-v)**.6*.9+.12)}if(o){g.lineWidth=7.3;g.lineJoin='round';g.strokeStyle=INK;g.stroke()}g.fillStyle=c;g.fill()};
 jet(50,'#f5a623',1);jet(33,'#ffdc6a');jet(13,'#fffdf0');
 for(let i=0;i<6;i++){const[b,l]=J[i],L=l*k*e,v=1;put(FOAMS[i%3](),z.x+sin(b)*L*1.35,y-cos(b)*L*(1-u*.9),.36*k*(1-u*.4),i+u*4)}
 for(let i=0;i<8;i++){const d=(i-3.5)*46*k*(.6+e*.9);put(FOAMS[(i+1)%3](),z.x+d,y-10+Math.abs(i-3.5)*2,(.58-Math.abs(i-3.5)*.06)*k*(1-u*.3),i)}
 add(()=>{for(let i=0;i<(lite()?5:8);i++){const b=-PI*(i+.5)/8,d=(110+290*e)*k;put(spark4('#fff0b0'),z.x+cos(b)*d,y-60*k+sin(b)*d,(.8-u*.6)*(.6+rs(i)*.6),u*5+i,1)}})};

// ---------- 코끼리: 땅울림 점프 ----------
D.crack=(z,u)=>{const t=z.t,R=1300*eo(t/.45),a=Math.min(1,(1-u)*2.4),dn=z.y>G+150,H1=dn?.62:1.12;g.save();g.globalAlpha=a;g.translate(z.x,z.y);g.scale(z.s,1);
 gl(R*.5,0,R*.62+60,95,'#ff8a1e',.85);
 // 녹은 빛이 새는 금
 const P=[];for(let i=0;i<=16;i++)P.push([-110+(R+110)*(i+(i&&i<16?(rs(i)-.5)*.8:0))/16,(i%2?-1:1)*(5+rs(i+20)*17)*(i&&i<16?1:0)]);for(const[w,c]of[[70,INK],[48,'#c8480e'],[31,'#ffab2a'],[14,'#fff3b0']]){g.beginPath();brush(P,w,v=>.35+.65*(1-v)**.5*Math.min(1,v*8+.3));g.fillStyle=c;g.fill()}
 // 솟는 빛
 add(()=>{for(let i=0;i<7;i++){const X=90+i*180;if(X>R)break;const h=(260+rs(i)*190)*H1*sin(cl((t-X/2900)*2.2)*PI),q=g.createLinearGradient(0,0,0,-h-1);q.addColorStop(0,'rgba(255,190,80,.7)');q.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=q;g.beginPath();g.moveTo(X-22,0);g.lineTo(X-62,-h);g.lineTo(X+62,-h);g.lineTo(X+22,0);g.fill()}});
 // 줄지어 솟는 바위: 가까운 것부터, 큰 것과 작은 것이 번갈아
 for(const ro of[0,1])for(let i=0;i<9;i++){const X=60+i*142+ro*70,q=(t-X/2900-.02)*4.4;if(q<=0)continue;const k=back(q)*(1-cl((u-.62)/.38)**2)*(ro?.62:1.02)*(.72+rs(i+ro*9)*.5)*H1;if(k<.03)continue;g.save();g.beginPath();g.rect(X-190,-520,380,520+(ro?20:4));g.clip();foot(rock((i+ro)%4),X,ro?24:8,k*(rs(i*3)>.5?1:-1),(rs(i+ro)-.35)*.42,k);g.restore()}
 // 앞에서 밀려가는 먼지 벽
 const m=lite()?7:10;for(let i=0;i<m;i++)put(DUST[i%2](),R-i*(26+t*120),-18-rs(i)*70*H1,(.95-i*.05)*H1*(.7+t*.6),i+t*5,1-cl(u*1.25));
 for(let i=0;i<8;i++){const v=t*1.35+rs(i)*.25,X=(i+.5)*150;if(X>R||v>1.2)continue;put(rock(i%4),X+v*70,-v*640*H1+v*v*640*H1,.2+rs(i+2)*.16,v*7+i)}
 g.restore();if(!dn&&t<.4){g.globalAlpha=1-t/.4;const e=eo(t/.4);for(const[w,c]of[[34,INK],[20,'#ffe6a0']]){g.lineWidth=w*(1-t*2);g.strokeStyle=c;g.beginPath();g.ellipse(z.x,z.y,560*e,300*e,0,PI,TAU);g.stroke()}}};

// ---------- 양: 벼락 세례 ----------
const jagP=(a,b,n,w,sd)=>{const P=[a];for(let i=1;i<n;i++){const u=i/n;P.push([lerp(a[0],b[0],u)+(rs(sd+i)-.5)*2*w,lerp(a[1],b[1],u)+(rs(sd+i+40)-.5)*w*.7])}P.push(b);return P};
D.bolt=(z,u)=>{const sd=z.sd||(z.sd=Math.random()*999),fl=u<.2?1:u<.32?.25:u<.55?.95:(1-u)/.45,top=[z.x+110,z.y-1300],M=jagP(top,[z.x,z.y],11,62,sd),B=[[3,-230,250],[5,210,230],[7,-170,150],[8,130,110]].map(([i,dx,dy],n)=>[M[i],jagP(M[i],[M[i][0]+dx,M[i][1]+dy],5,26,sd+n*13)]);g.globalAlpha=cl(fl);gl(z.x+40,z.y-560,250,900,'#6a8cff',.75);gl(z.x,z.y-30,380,230,'#ffe680',1);
 for(const[w,c]of[[44,'#2a1a6a'],[29,'#8fb0ff'],[19,'#fff0a0'],[9,'#ffffff']]){g.beginPath();brush(M,w,v=>.62+.38*v);for(const[,p]of B)brush(p,w*.62,v=>1-v*.85);g.fillStyle=c;g.fill()}
 const e=eo(u*2.4);g.globalAlpha=1-u;for(const[w,c]of[[20,'#2a1a6a'],[10,'#ffe680']]){g.lineWidth=w*(1-u)+2;g.strokeStyle=c;g.beginPath();g.ellipse(z.x,z.y+4,230*e,50*e,0,0,7);g.stroke()}
 for(let i=0;i<7;i++){const a=-PI*(i+.5)/7,P=jagP([z.x+cos(a)*40,z.y-10+sin(a)*26],[z.x+cos(a)*(120+140*e),z.y-10+sin(a)*(70+130*e)],4,16,sd+i*3);for(const[w,c]of[[17,'#2a1a6a'],[8,'#fff6b8']]){g.beginPath();brush(P,w,v=>1-v);g.fillStyle=c;g.fill()}}
 if(u<.4)burst(z.x,z.y-26,150*(.6+e*.5),60,10,'#fffbe0',sd,9)};
D.storm=(z,u)=>{STM=Math.max(STM,Math.min(1,z.t*4,(1-u)*4))};
let STM=0;const rainC=i=>cloud('sc'+i,'#5a5488','#2e2a55','#857fb8',i*11+4,'#120d2a');

// ---------- 하늘다람쥐: 별똥별 활강 ----------
D.comet=(z,u)=>{const e=Math.min(1,u*1.15),X=v=>z.x+z.s*(v*1650-120),x=X(e),y=z.y-50,s=z.s,m=22,P=[];for(let i=0;i<=m;i++){const v=i/m,d=(1-v)*Math.min(860,Math.abs(x-z.x)+160);P.push([x-s*d,y-20*(1-v)**2+sin((1-v)*9-T*16)*24*(1-v)])}
 gl(x-s*160,y,560,250,'#ffb83c',.85);for(const[w,c]of[[196,'#3a1a5a'],[172,'#ff7a2a'],[128,'#ffb52e'],[82,'#ffe27a'],[36,'#fffdf0']]){g.beginPath();brush(P,w,v=>v**1.15);g.fillStyle=c;g.fill()}
 // 옆으로 갈라지는 별빛 갈래
 for(const[o,c]of[[-1,'#ff9ad0'],[1,'#8fd8ff']]){const Q=P.map(([a,b],i)=>[a,b+o*(92-i*2.4)*(1-i/m*.55)]);for(const[w,k]of[[30,'#3a1a5a'],[18,c]]){g.beginPath();brush(Q,w,v=>sin(v*PI)**.8);g.fillStyle=k;g.fill()}}
 // 앞머리의 별 모양 불꽃
 g.save();g.translate(x+s*10,y);g.scale(s,1);const hd=(R,c,w,o)=>{const f=i=>1+.1*sin(T*33+i*2.1+o);g.beginPath();g.moveTo(R*1.12*f(0),0);g.bezierCurveTo(R*1.1,-R*.62,R*.5,-R*.98*f(1),-R*.1,-R*.86);g.quadraticCurveTo(-R*.9,-R*1.02,-R*1.75*f(2),-R*1.12);g.quadraticCurveTo(-R*1.1,-R*.62,-R*1.0,-R*.42);g.quadraticCurveTo(-R*1.7,-R*.4,-R*2.5*f(3),-R*.1);g.quadraticCurveTo(-R*1.7,R*.2,-R*1.05,R*.36);g.quadraticCurveTo(-R*1.2,R*.62,-R*1.8*f(4),R*1.05);g.quadraticCurveTo(-R*.9,R*1.0,-R*.1,R*.86);g.bezierCurveTo(R*.5,R*.98*f(5),R*1.1,R*.62,R*1.12*f(0),0);g.closePath();if(w){g.lineWidth=w;g.lineJoin='round';g.strokeStyle='#3a1a5a';g.stroke()}g.fillStyle=c;g.fill()};hd(128,'#ff7a22',15,0);hd(108,'#ffb52e',0,1);hd(86,'#ffe680',0,2);hd(62,'#fffdf0',0,3);g.restore();
 warp(g,look(z.f.k,z.f.t),x,z.y+44,FRIENDS.squ.s*1.12*growOf(z.f),{flip:s<0,rot:s*.12});
 add(()=>{for(let i=0;i<(lite()?8:14);i++){const f=(T*1.7+rs(i))%1,d=60+f*760;put(spark4(i%3?'#ffe680':'#ffb0e0'),x-s*d,y+(rs(i+5)-.5)*(120+f*220),(1-f)*(.5+rs(i+9)*.6),T*4+i,1-f)}});
 g.fillStyle='#fff';g.globalAlpha=.75;g.beginPath();for(let i=0;i<6;i++){const Y=y-150+i*60,o=(T*3+rs(i))%1;brush([[x-s*(200+o*500),Y],[x-s*(340+o*500),Y],[x-s*(480+o*500),Y]],8)}g.fill()};

// ---------- 두더지: 막차 출발 (기차 그림 위에 빛과 연기) ----------
D.rail=(z,u)=>{const k=z.z||1,x=z.x+z.s*(u*2050-260),y=z.y,s=z.s,a=Math.min(1,(1-u)*5);g.globalAlpha=a;gl(x,y-60,620*k,170*k,'#ffb43c',.6);
 g.beginPath();for(let i=0;i<7;i++){const Y=y-24-i*26*k,o=rs(i)*160;brush([[x-s*(330+o)*k,Y],[x-s*(620+o)*k,Y],[x-s*(960+o)*k,Y]],14*k)}g.fillStyle=u>.08?'#ffe9a0':'#0000';g.fill()};
D.rail2=(z,u)=>{const k=z.z||1,x=z.x+z.s*(u*2050-260),y=z.y,s=z.s,h=x+s*300*k,a=Math.min(1,(1-u)*5);g.globalAlpha=a;const q=g.createLinearGradient(h,0,h+s*760*k,0);q.addColorStop(0,'rgba(255,244,190,.85)');q.addColorStop(1,'rgba(255,230,140,0)');add(()=>{g.fillStyle=q;g.beginPath();g.moveTo(h,y-62*k);g.lineTo(h+s*760*k,y-240*k);g.lineTo(h+s*760*k,y+40*k);g.lineTo(h,y-22*k);g.fill()});gl(h,y-44*k,130*k,130*k,'#fff3b0',1);
 for(let i=0;i<7;i++)put(STEAM(),x-s*(120+i*92)*k,y-(170+i*16)*k-rs(i)*26,(.42+i*.07)*k,i+T*2,(1-i/8)*.92);
 add(()=>{for(let i=0;i<9;i++){const f=(T*4+rs(i))%1;put(spark4('#ffd05a'),x+s*(180-i*76)*k-s*f*90,y-8-f*80*k,(1-f)*.55*k,i+f*4,1)}})};
// ---------- 박쥐: 굴이 떠나가라 ----------
D.howl=(z,u)=>{const t=z.t,x=z.x,y=z.y-90,a=Math.min(1,(1-u)*3);g.globalAlpha=a;gl(x,y,900,560,'#ff5ab0',.55);gl(x,y,520,420,'#ffd060',.7);
 for(let i=0;i<5;i++){const v=t*1.15-i*.15;if(v<=0||v>1)continue;const r=80+1500*eo(v*.9),n=44,c=['#ffe27a','#ff7ac0','#7ae0ff'][i%3];g.globalAlpha=a*(1-v)**.7;for(const[w,k]of[[42*(1-v)+8,INK],[28*(1-v)+4,c],[10*(1-v)+1,'#fff']]){g.lineWidth=w;g.strokeStyle=k;g.lineJoin='round';g.beginPath();for(let j=0;j<=n;j++){const b=j/n*TAU,q=r*(1+(j%2?.045:-.02)*sin(t*40+i));g.lineTo(x+cos(b)*q,y+sin(b)*q*.62)}g.closePath();g.stroke()}}
 g.globalAlpha=a;for(let i=0;i<9;i++){const f=(t*.75+rs(i))%1,b=i*TAU/9+.4,d=130+f*760;txt(i%2?'♪':'♬',x+cos(b)*d,y+sin(b)*d*.6-f*40,54+f*46,['#ffe27a','#ff9ad0','#a8f0ff'][i%3],{a:a*sin(f*PI)})}
 if(t<.35){g.globalAlpha=1-t/.35;burst(x,y,420*eo(t/.3),150,15,'#fff3b0',t*2,14)}};

// ---------- 그리기에 끼워 넣기 ----------
const MINE=k=>D[k]&&k!='rail'&&k!='rail2'&&k!='fly0',run=(k,z)=>{const u=cl(z.t/z.max);g.save();try{D[k](z,u)}finally{g.restore()}};
const dz=drawZones;drawZones=function(){const all=zones;for(const z of all)if(z.k=='flyby')run('fly0',z);else if(z.k=='train')run('rail',z);
 for(const z of all)if(z.k=='crack'||z.k=='winter')run(z.k,z);
 zones=all.filter(z=>!MINE(z.k));try{dz()}finally{zones=all}
 for(const z of all)if(z.k=='train')run('rail2',z);else if(MINE(z.k)&&z.k!='crack'&&z.k!='winter')run(z.k,z)};
// 필살이 나가는 동안 거리를 어둡게 해서 빛이 살아나요
let UDK=0;const HOLD25={tide:.42,twist:.42,breath:.5,winter:.3,press:.5,flyby:.5,crack:.4,storm:.55,comet:.5,train:.35,howl:.5};
const dl=light;light=function(){let m=0;for(const z of zones){const h=HOLD25[z.k];if(h&&!(z.z<.9))m=Math.max(m,h*Math.min(1,z.t*6,(z.max-z.t)*3))}UDK=lerp(UDK,m,.25);if(UDK>.02)dim=Math.max(dim,UDK);dl()};
// 눈보라와 먹구름은 화면에 붙여 그려요
const db=drawBanner;drawBanner=function(){
 if(STM>0){const a=STM;STM=0;g.save();g.globalAlpha=a;const n=Math.ceil(W/170)+2;for(const r of[0,1])for(let i=0;i<n;i++)put(rainC(i%3),i*170-60+(r?85:0)+sin(T*.8+i)*14,(r?44:14)-(1-a)*180,r?1.55:1.9,0,1,r?1.0:1.2);if(rs(Math.floor(T*13))>.62)add(()=>{const X=rs(Math.floor(T*13)+3)*W;g.globalAlpha=a*.8;g.drawImage(glowS('#a8b8ff'),X-300,-190,600,420)});g.restore()}
 if(WNT>0){const a=WNT;WNT=0;g.save();const F=frostC(),s=Math.min(W,H)*.5*(.7+.3*a);g.globalAlpha=a*.8;for(const[x,y,p,q]of[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]]){g.save();g.translate(x,y);g.scale(p,q);g.drawImage(F,0,0,s,s);g.restore()}
  add(()=>{for(let i=0;i<3;i++){g.globalAlpha=a*.16;g.beginPath();const P=[];for(let j=0;j<=12;j++)P.push([W*j/12,H*(.12+i*.07)+sin(j*.8+T*1.3+i*2)*34]);brush(P,110-i*20,v=>.5+.5*sin(v*PI));g.fillStyle=['#5affc8','#6ab8ff','#c08aff'][i];g.fill()}});
  const n=lite()?46:80,c=glowS('#ffffff');g.globalAlpha=a;for(let i=0;i<n;i++){const d=.4+rs(i)*1.1,x=(rs(i+9)*W*1.3+T*(190*d)+sin(T*2+i)*18)%(W+80)-40,y=(rs(i+5)*H+T*(260*d))%(H+60)-30,r=6+d*11;g.drawImage(c,x-r,y-r,r*2,r*2)}g.restore()}
 if(bn&&bn.ult&&!cut){cutin();return}db()};
// ---------- 이름 띠 ----------
const THEME={capy:['#ffb31e','#8a3e08','#fff0b0'],bab:['#ffcf4a','#a02a2a','#fff6d0'],duck:['#7fdcff','#1b4a94','#ffffff'],cat:['#ffb04a','#6a3a5a','#fff2d8'],ele:['#ff8a3c','#5c2a1e','#ffe6a8'],fla:['#ff7ab8','#7c1a62','#ffe6f2'],axo:['#ff6a1e','#6a0c10','#ffe07a'],she:['#8f9cff','#241a60','#fff3a0'],squ:['#ffd24a','#3a2280','#ffffff'],mol:['#ffb83c','#22304e','#fff0b8'],bat:['#ff6ac0','#33124e','#ffe27a']};
let seenU={};
function cutin(){const b=bn,k=b.f.k,C=THEME[k]||THEME.capy,u=b.t,out=cl((u-b.max+.14)/.14),inn=eo(u/.1),y=PH?H*.34:H*.3,h=(PH?H*.3:H*.27)*inn*(1-out),sk=.16;if(h<2)return;g.save();
 const band=(d,o=0)=>{g.beginPath();g.moveTo(-60,y-h/2-d+W*sk*.5+o);g.lineTo(W+60,y-h/2-d-W*sk*.5+o);g.lineTo(W+60,y+h/2+d-W*sk*.5+o);g.lineTo(-60,y+h/2+d+W*sk*.5+o);g.closePath()};
 band(17);g.fillStyle=INK;g.fill();band(9);g.fillStyle=C[2];g.fill();g.save();band(0);g.clip();const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,C[0]);q.addColorStop(.45,C[0]);q.addColorStop(1,C[1]);g.fillStyle=q;g.fillRect(-60,0,W+120,H);
 // 달리는 빗금
 g.translate(W/2,y);g.rotate(-Math.atan(sk));for(let i=0;i<22;i++){const Y=(rs(i)-.5)*h*1.1,l=200+rs(i+3)*520,x=W*.75-((T*(1900+rs(i+7)*1500)+rs(i+1)*W*2)%(W*1.9));g.globalAlpha=.2+.45*rs(i+2);g.fillStyle=i%3?C[2]:C[1];g.beginPath();brush([[x,Y],[x+l*.4,Y],[x+l,Y]],5+rs(i+4)*15,v=>1-v);g.fill()}g.restore();
 // 큰 얼굴
 const L=look(k,b.f.t),bb=L.bb||bbox(L),s=(PH?H*.62:H*.5)/bb[3],px=W*(PH?.25:.24)+(1-inn)*-500+u*26-out*400,py=y+h*.62;g.globalAlpha=1;g.save();g.beginPath();g.moveTo(-60,-200);g.lineTo(W+60,-200);g.lineTo(W+60,y+h/2-W*sk*.5);g.lineTo(-60,y+h/2+W*sk*.5);g.closePath();g.clip();const cx=(bb[0]+bb[2]/2)*s,dy=py-bb[3]*s*.86;g.drawImage(L.c,px-cx,dy-bb[1]*s,L.c.width*s,L.c.height*s);g.restore();
 // 이름: 쿵 찍히는 큰 글씨
 const z0=u<.1?2.2-u*12:1+.05*Math.exp(-(u-.1)*14)*sin((u-.1)*50),size=Math.min(PH?96:116,(W*.56)/Math.max(4,b.a.length)*1.12);g.translate(W*.62+(1-inn)*300+out*400,y-W*.62*0-(W*.12)*sk);g.rotate(-Math.atan(sk));g.transform(1,0,-.12,1,0,0);g.scale(z0,z0);g.font=size+'px Sign';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.34;g.strokeStyle=INK;g.strokeText(b.a,0,8);g.lineWidth=size*.17;g.strokeStyle=C[1];g.strokeText(b.a,0,4);const w=g.createLinearGradient(0,-size*.5,0,size*.5);w.addColorStop(0,'#ffffff');w.addColorStop(.5,C[2]);w.addColorStop(1,C[0]);g.fillStyle=w;g.fillText(b.a,0,0);g.restore();
 if(u<.12){g.save();g.globalAlpha=(1-u/.12)*.55;g.fillStyle='#fff';g.fillRect(0,0,W,H);g.restore()}}
// 필살이 나갈 때 띠를 띄우고, 그림에 필요한 자리를 적어 둬요
const uf=ultFire;ultFire=function(k){const n=zones.length,o=bn,r=uf(k);if(r&&!window.BOT){const t=[0,0,0],b=S.an.find(f=>f.k==k&&ultOf(f)&&(f.u||0)<1);bn={a:uname5(k)+'!',b:'',t:0,f:{k,t:b?[...b.t]:t},ult:1};bn.max=seenU[k]?.5:.85;if(!window.BOT)hitstop=Math.max(hitstop,bn.max-.12);seenU[k]=1;const f=S.an.find(f=>f.k==k&&(f.u||0)==0&&ultOf(f));if(f)for(const z of zones.slice(n)){if(z.k=='winter'){const p=pos(f);z.p={x:p.x,y:p.y};z.lv=p.ty=='t'?'t':'g'}}if(k=='bat'&&f&&!five(f)){const p=pos(f);zones.push({k:'howl',x:p.x,y:p.y,t:0,max:1.5})}}return r};
window.U25={D,tornado,spark4,put,gl,brush,inked,burst,sp,foot,add,rs,cloud,FOAMS,DUST,ice1,rock,fire,flake,petal};
})();
