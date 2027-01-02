// 비눗방울, 얼음, 민들레 낙하병, 열린 맨홀 그림 (v25)
(()=>{const{gl,spark4,put,brush,sp,rs,add}=U25,sin=Math.sin,cos=Math.cos,PI=Math.PI;
// 비눗방울 한 장: 얇은 막, 무지갯빛 테두리, 창문 모양 빛, 바닥에 비친 빛
const bubS=k=>sp('bub'+k,320,320,x=>{const C={soap:['#3b2a63','#ff9ad8','#8fe6ff','#fff2a8','#b79bff'],beer:['#5a3208','#ffd25a','#fff3bf','#ff9f43','#ffe9a0'],guard:['#6a3a0a','#ffd84a','#fff6c8','#ffab2e','#fff0a8']}[k],c=160,R=140;
 let q=x.createRadialGradient(c-30,c-36,20,c,c,R);q.addColorStop(0,'rgba(255,255,255,.02)');q.addColorStop(.62,'rgba(255,255,255,.05)');q.addColorStop(.84,k=='soap'?'rgba(214,190,255,.30)':'rgba(255,214,110,.34)');q.addColorStop(1,k=='soap'?'rgba(180,235,255,.72)':'rgba(255,232,150,.8)');x.fillStyle=q;x.beginPath();x.arc(c,c,R,0,7);x.fill();
 // 무지갯빛이 도는 테두리: 굵기가 다른 초승달들
 x.save();x.beginPath();x.arc(c,c,R-3,0,7);x.clip();const moon=(a,w,col,al)=>{x.save();x.translate(c,c);x.rotate(a);x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.arc(0,0,R,-1.25,1.25);x.quadraticCurveTo(R-w*1.6,0,R*cos(-1.25),R*sin(-1.25));x.closePath();x.beginPath();for(let i=0;i<=24;i++){const t=-1.3+2.6*i/24;x.lineTo(cos(t)*R,sin(t)*R)}for(let i=24;i>=0;i--){const t=-1.3+2.6*i/24,r=R-w*cos(t/1.3*PI/2);x.lineTo(cos(t)*r,sin(t)*r)}x.closePath();x.fill();x.restore()};
 moon(.75,46,C[1],.55);moon(2.5,40,C[2],.6);moon(4.0,34,C[4],.5);moon(1.6,24,C[3],.6);moon(5.3,30,C[2],.45);x.restore();
 x.lineWidth=9;x.strokeStyle=C[0];x.beginPath();x.arc(c,c,R,0,7);x.stroke();x.lineWidth=4;x.strokeStyle='#ffffff';x.globalAlpha=.9;x.beginPath();x.arc(c,c,R-7,0,7);x.stroke();x.globalAlpha=1;
 // 왼쪽 위의 큰 빛과 오른쪽 아래의 작은 빛
 x.fillStyle='#fff';x.beginPath();for(let i=0;i<=16;i++){const t=PI+.18+i/16*1.05;x.lineTo(c+cos(t)*(R-19),c+sin(t)*(R-19))}for(let i=16;i>=0;i--){const t=PI+.18+i/16*1.05,w=sin(i/16*PI)*21+3;x.lineTo(c+cos(t)*(R-19-w),c+sin(t)*(R-19-w))}x.closePath();x.fill();x.beginPath();x.ellipse(c+cos(5.05)*(R-32),c+sin(5.05)*(R-32),10,7,.3,0,7);x.fill();
 x.globalAlpha=.75;x.lineWidth=8;x.beginPath();x.arc(c,c,R-26,.45,1.15);x.stroke();x.globalAlpha=1});
// 방울 그리기: 숨 쉬듯 일렁이고, 둘레에 작은 방울이 떠다녀요
window.bubble25=(x,y,rx,ry,k,o={})=>{const ph=o.ph||0,w=1+.035*sin(T*4.2+ph),h=1-.035*sin(T*4.2+ph),hit=o.hit>0?1.07:1,a=o.a??1,b=g.globalAlpha;g.save();g.globalAlpha=b*a;gl(x,y,rx*1.35,ry*1.35,k=='soap'?'#c79bff':'#ffc040',.28);g.translate(x,y);g.scale(rx/140*w*hit,ry/140*h*hit);g.rotate(sin(T*.9+ph)*.16);g.drawImage(bubS(k),-160,-160);g.restore();
 if(o.n){const n=o.n;for(let i=0;i<n;i++){const f=(T*.33+rs(i+ph))%1,q=i*6.28/n+T*.5+ph,s=(.07+rs(i+3)*.07)*(1-f*.35)*Math.min(1.4,rx/90);g.globalAlpha=b*a*sin(f*PI);g.drawImage(bubS(k),x+cos(q)*rx*1.06-160*s,y+sin(q)*ry*.5+ry*.55-f*ry*1.5-160*s,320*s,320*s)}}g.globalAlpha=b;
 if(o.hit>0)add(()=>put(spark4('#ffffff'),x-rx*.5,y-ry*.55,.7,T*6,a))};
// 얼음 덩어리: 깎인 면이 있는 수정
const iceS=()=>sp('iceb',240,300,x=>{const P=[[34,292],[10,196],[22,72],[74,16],[150,8],[214,58],[230,186],[208,292]],go=(L,c)=>{x.beginPath();L.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();if(c){x.fillStyle=c;x.fill()}};go(P);x.lineWidth=12;x.lineJoin='round';x.strokeStyle='#1d4a80';x.stroke();go(P,'rgba(150,222,255,.46)');go([P[2],P[3],[96,84],[52,120]],'rgba(255,255,255,.75)');go([P[3],P[4],[150,70],[96,84]],'rgba(226,248,255,.85)');go([P[4],P[5],[186,112],[150,70]],'rgba(150,214,255,.7)');go([P[5],P[6],[190,210],[186,112]],'rgba(80,160,226,.5)');go([P[1],P[2],[52,120],[44,212]],'rgba(190,238,255,.55)');go([P[0],P[7],[190,210],[120,244],[44,212]],'rgba(70,150,220,.42)');x.strokeStyle='#fff';x.lineWidth=5;x.lineCap='round';x.globalAlpha=.9;x.beginPath();x.moveTo(64,132);x.lineTo(58,196);x.moveTo(80,124);x.lineTo(76,160);x.moveTo(170,232);x.lineTo(188,250);x.stroke()});
window.ice25=(x,y,w,h)=>{const b=g.globalAlpha;g.globalAlpha=b*.92;g.drawImage(iceS(),x-w*1.42,y-h*1.12,w*2.84,h*1.18);g.globalAlpha=b;if((T*1.7+x*.01)%1<.3)add(()=>put(spark4('#d8f6ff'),x-w*.8,y-h*.86,.45*sin((T*1.7+x*.01)%1/.3*PI),T,1))};
// ---------- 민들레 낙하병: 오른손에 쥔 줄기가 머리 위 홀씨 우산으로 이어지고, 우산을 축으로 함께 흔들려요 ----------
// 그림 안의 자리(픽셀, 197x266): 오른손 주먹 (166,154), 우산 꼭지는 머리 위 (112,-96)
const FIST=[166,157],HUB=[110,-92];
const canopy=(X,Y,k,a=0,al=1)=>{const i=IMG.dan_p;if(!i)return;g.save();g.translate(X,Y);g.rotate(a);g.scale(k,k*(1+.05*sin(T*5+X*.01)));g.globalAlpha*=al;g.drawImage(i,0,0,i.width,104,-163,-99,i.width,104);g.restore()};
window.dan25=e=>{const L=spl('dan'),u=e.s*L.sc,fl=e.side>0?1:-1,x=e.x,y=e.y,q=(p)=>[x+fl*(p[0]-L.ax)*u,y+(p[1]-L.ay)*u],F=q(FIST),H1=q(HUB),sw=sin(e.ph*1.1)*.13;
 // 우산을 축으로 흔들려요
 g.translate(H1[0],H1[1]);g.rotate(sw);g.translate(-H1[0],-H1[1]);
 const low=q([172,186]),mid=q([158,20]),St=(w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.lineCap='round';g.beginPath();g.moveTo(...low);g.quadraticCurveTo(mid[0],mid[1],H1[0],H1[1]);g.stroke()};St(11,INK);St(6,'#e9d9b4');St(2,'#fff8e4');
 canopy(H1[0],H1[1],u*1.55,-sw*.6);e.ch25=T;
 // 떨어져 나와 떠다니는 홀씨 몇 가닥
 for(let i=0;i<3;i++){const f=(T*.35+rs(i+e.ph0*7||i))%1,a=i*2.1+1,X=H1[0]+cos(a)*(50+f*90),Y=H1[1]-60-f*50+sin(T*2+i)*8;g.globalAlpha=.9*sin(f*PI);g.strokeStyle='#fffaf0';g.lineWidth=2.5;g.beginPath();for(let j=0;j<5;j++){const b=-PI*(j+.5)/5;g.moveTo(X,Y);g.lineTo(X+cos(b)*11,Y+sin(b)*11)}g.moveTo(X,Y);g.lineTo(X,Y+13);g.stroke()}g.globalAlpha=1};
// 땅에 닿으면 우산을 놓아주고, 우산은 바람에 실려 올라가요
window.danOff=e=>{if(e.ch25==null||e.nochute)return;const u=(T-e.ch25)/1.3;if(u<0||u>1)return;const L=spl('dan'),k=e.s*L.sc,fl=e.side>0?1:-1;g.save();g.globalAlpha=1-u*u;const X=(e.chx??=e.x)+fl*(HUB[0]-L.ax)*k+e.side*u*120,Y=(e.chy??=e.y)+(HUB[1]-L.ay)*k-u*210;g.lineCap='round';for(const[w,c]of[[10,INK],[5,'#e9d9b4']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+20*sin(u*9),Y+120*k*2,X+30*sin(u*9+1),Y+270*k);g.stroke()}canopy(X,Y,k*1.55,sin(u*9)*.25);g.restore()};
// ---------- 열린 맨홀: 땅굴로 이어지는 빛 통로와 둘레 빛, 위에 선 동물의 표식 ----------
const holeAt=()=>{const L=[];for(const id in PR)if(PR[id]=='hole'&&SM[id])L.push([SM[id],at(id)]);return L};
const chev=(x,y,s,c,a)=>{g.globalAlpha=a;for(const[w,k]of[[s*.62,INK],[s*.32,c]]){g.lineWidth=w;g.strokeStyle=k;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x-s,y-s*.5);g.lineTo(x,y+s*.45);g.lineTo(x+s,y-s*.5);g.stroke()}g.globalAlpha=1};
// 거리의 단면에 보이는 통로 (적 뒤에 그려요)
const h_slots=drawSlots;drawSlots=function(){if(started&&!demo&&S&&S.an)for(const[p,f]of holeAt()){if(!vis(p.x,300))continue;const on=f&&!f.mv&&!f.ko,hot=on&&f.dn&&f.at>0,x=p.x,y0=G+34,y1=G+336;
 g.save();g.fillStyle='#0b0612';g.beginPath();g.moveTo(x-74,y0);g.lineTo(x+74,y0);g.lineTo(x+64,G+112);g.lineTo(x-64,G+112);g.fill();g.lineWidth=9;g.strokeStyle='#5d6472';g.beginPath();g.moveTo(x-74,y0);g.lineTo(x-64,G+112);g.moveTo(x+74,y0);g.lineTo(x+64,G+112);g.stroke();g.lineWidth=5;g.strokeStyle='#8a93a4';for(let i=0;i<3;i++){g.beginPath();g.moveTo(x-22,y0+16+i*24);g.lineTo(x+22,y0+16+i*24);g.stroke()}g.restore()}
 h_slots()};
const h_zones=drawZones;drawZones=function(){if(started&&!demo&&S&&S.an)for(const[p,f]of holeAt()){if(!vis(p.x,300))continue;const on=f&&!f.mv&&!f.ko,hot=on&&f.dn,x=p.x,a=on?(hot?.62:.36):.2;g.save();
  // 땅굴로 내려가는 빛
  const q=g.createLinearGradient(0,G+30,0,G+338);q.addColorStop(0,`rgba(255,216,110,${a})`);q.addColorStop(1,'rgba(255,190,70,0)');g.globalCompositeOperation='lighter';g.fillStyle=q;g.beginPath();g.moveTo(x-62,G+30);g.lineTo(x+62,G+30);g.lineTo(x+150,G+338);g.lineTo(x-150,G+338);g.fill();g.globalCompositeOperation='source-over';
  // 구멍 둘레의 빛 고리
  const b=.6+.4*sin(T*3.4);g.lineWidth=8.6;g.strokeStyle=INK;g.beginPath();g.ellipse(x-4,G+24,101,27,0,.12,PI-.12);g.stroke();g.lineWidth=7;g.strokeStyle='#ffd23c';g.globalAlpha=.65+.35*b;g.stroke();g.globalAlpha=1;
  if(!f||on)for(let i=0;i<3;i++){const u=(T*(hot?1.5:.7)+i/3)%1;chev(x,G+92+u*170,on?17:14,'#ffd23c',sin(u*PI)*(on?1:.7))}
  g.restore()}h_zones();
 // 위에 선 동물: 발밑에 위아래 화살표 패
 if(started&&!demo&&S&&S.an)for(const[p,f]of holeAt()){if(!f||f.mv||f.ko||!vis(p.x,300))continue;const s=Math.max(1,Math.min(2,17/(27*cam.z*SC))),x=p.x-(p.side||1)*Math.max(74,wOf(f)*.36),y=G+30;g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.arc(0,0,29,0,7);g.fillStyle='#ffd23c';g.strokeStyle=INK;g.lineWidth=4.6;g.stroke();g.fill();g.beginPath();g.arc(0,0,22,3.5,5.6);g.lineWidth=4;g.strokeStyle='#fff3b8';g.stroke();g.fillStyle=INK;for(const d of[-1,1]){const X=d*9;g.beginPath();g.moveTo(X,d*16);g.lineTo(X+9.5,d*3);g.lineTo(X+3.6,d*3);g.lineTo(X+3.6,-d*13);g.lineTo(X-3.6,-d*13);g.lineTo(X-3.6,d*3);g.lineTo(X-9.5,d*3);g.closePath();g.fill()}g.restore()}};
const h_panel=panel;panel=function(){h_panel();const f=sel&&sel.f;if(f&&S&&PR[f.slot]=='hole'){const h=$('#panel h2');if(h){const d=document.createElement('p');d.className='ho25';d.textContent='맨홀 위: 땅굴도 때려요';h.after(d)}}};
})();
