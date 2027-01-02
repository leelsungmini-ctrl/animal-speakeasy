// 손님 개편 (v40): 걸어 들어와 앉기, 기다리는 모습, 진짜로 마시기, 뛰어나가 돕기, 깜짝 놀라기, 짝꿍, 석 잔째의 버릇.
// 그림은 guest40_art.js와 p/gu*.js (만드는 법은 guests/pack40.py). 여기의 숫자와 글만 고치면 돼요.
const G40={s:.136,foot:14,drink:1.25,walk:1.05,
 seats:{bar:[336,430,524],bar2:[262,350,438,526],bar3a:[178,265,352,439,526],bar3b:[262,350,438,526],lounge:[402,506],lounge2:[330,420,510],lounge3a:[330,420,510],lounge3b:[330,420,510]},
 pair:[[0,3],[1,2],[1,4],[2,8],[9,10],[11,12]], // 짝꿍. 둘이 한 방에 앉으면 건배하고, 한 명에게 술을 주면 둘이 함께 도와요
 toast:.12, // 싸움을 직접 돕지 않는 손님의 짝꿍과 석 잔째가 채워 주는 건배 잔
 cup:3}; // 하룻밤에 이만큼째 잔마다 두 배로 도와요
const DRUNK40=['내가 사장이다!','한 곡 뽑을까?','수염이 춤을 춘다!','위하여! 위하여!','앙코르 백 번!','전 재산을 걸지!','나 포도 맞아!','별 백 개!','불이야! 내 마음에!','구름 위를 걷는군','별이 두 배로 보여!','다 터뜨려 버려!','거스름돈? 다 가져!'];
const HELPS40=new Set([0,1,2,8,9,10,11,12]);
for(const k in G40.seats)if(ROOMS[k])ROOMS[k].g=G40.seats[k];else RSEAT[k]=G40.seats[k];
const WM40=new WeakMap(),X40=q=>{let x=WM40.get(q);if(!x)WM40.set(q,x={b:T,gq:0});return x};
let RUN40=[],SC40={t:-9,k:''},wall40=null,last40=null,boss40=null,clear40=0;
const walkU=q=>clamp((T-X40(q).b)/G40.walk,0,1);
// ---------- 그리기 ----------
const glass40=k=>IMG['gl_'+k]?'gl_'+k:null;
function man40(m,c,x,y,o={}){let n='g'+m+c,i=c=='w'?IMG['man'+m]:IMG[n];if(!i){n='g'+m+'w';i=IMG['man'+m];if(!i)return}const a=ART[n],s=G40.s*(o.k||1);g.save();g.globalAlpha*=o.a??1;g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(s*(o.flip?-1:1)*(o.sx||1),s*(o.sy||1));if(o.lean)g.transform(1,0,-o.lean,1,0,0);g.translate(-540,-1220);g.drawImage(i,...a);
 const h=o.gl&&ANCH40[n],q=h&&glass40(o.gl);if(q){const b=ART[q];g.save();g.translate(h[0],h[1]);g.rotate(h[2]*Math.PI/180);g.scale(h[3]*h[4],h[3]);g.drawImage(IMG[q],b[0]-500,b[1]-700,b[2],b[3]);g.restore();const t=IMG[n+'t'];if(t)g.drawImage(t,...ART[n+'t'])}
 if(o.red){for(const[X,Y,r]of[[350,545,70],[560,545,95]]){const G0=g.createRadialGradient(X,Y,0,X,Y,r);G0.addColorStop(0,'rgba(255,60,50,.6)');G0.addColorStop(1,'rgba(255,60,50,0)');g.fillStyle=G0;g.fillRect(X-r,Y-r,r*2,r*2)}}g.restore()}
function stool40(x,y){const i=IMG.stool40;if(!i)return;const s=G40.s;g.save();g.translate(x,y);g.scale(s,s);g.translate(-540,-1220);g.drawImage(i,...ART.stool40);g.restore()}
// 머리 옆의 작은 표시: 놀람, 짜증
function mark40(k,x,y,u){const s=u<.2?u/.2*1.2:1;g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';if(k=='!'){txt('!',0,0,46,'#ffd23c')}else{for(const[c,w]of[[INK,12],['#ff5a3c',6]]){g.strokeStyle=c;g.lineWidth=w;for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2+.3);g.beginPath();g.arc(13,13,9,Math.PI,Math.PI*1.5);g.stroke();g.restore()}}}g.restore()}
function seat40(id,q){const p=gpos(id),x=X40(q),y=p.y+G40.foot,c=+id.split(',')[0],R=colX(c)+RW-22,sad=q.out&&q.sad,w=walkU(q);let X=p.x,Y=y,pose='w',o={lean:0,sy:1+.008*Math.sin(T*2.4+q.fx)},mk=null;
 if(w<1&&!q.out){const u=w/.8,a=Math.min(1,w*7);if(u<1){const d=R-p.x,e=u*(2-u)*.35+u*.65;X=R-d*e;Y=y+7-Math.abs(Math.sin(w*Math.PI*5))*17;o.rot=Math.sin(w*Math.PI*5)*.05}else{const v=(u-1)*4;X=p.x;Y=y+7*(1-v)-Math.sin(v*Math.PI)*34;o.sy=1+.06*Math.sin(v*Math.PI)}o.a=a;stool40(p.x,y);man40(q.m,pose,X,Y,o);return}
 stool40(p.x,y);
 if(x.gone)return;
 if(sad){const u=clamp(q.out/1.5,0,1);X=p.x+(R-p.x+20)*Math.max(0,u-.15)*1.18;Y=y+7-Math.abs(Math.sin(u*22))*13;o.flip=1;o.a=clamp((1-u)*5,0,1);o.rot=.05;man40(q.m,'w',X,Y,o);if(u<.8)mark40('#',X+8,Y-164,u*3);return}
 const sc=T-SC40.t,drink=T<x.dk,pair=T-x.pt<1.7,cheer=SC40.k=='win'&&sc<2.8;
 if(q.play>0&&!drink){pose='j';o.lean=.05*Math.sin(T*6);Y-=Math.abs(Math.sin(T*6))*5}
 else if(drink){pose='d';o.gl=x.dr;o.lean=-.03*Math.min(1,(x.dk-T)*3);o.sy=1+.018*Math.sin(T*13)}
 else if(q.out||pair||cheer){pose='j';o.gl=x.dr||q.want;Y-=Math.abs(Math.sin((T+q.fx*.1)*9))*9;if(pair)o.flip=x.pf}
 if(x.drunk&&(drink||q.out)){o.red=1;if(!drink){o.rot=.1*Math.sin(T*7);if(q.m==1)o.flip=Math.sin(T*9)>0}}
 if(pose=='w'&&!q.out){const u=N?q.pat/q.max:1;if(u<=.5&&u>.25){const k=(T*.42+q.fx)%1;if(k<.34){o.flip=1;Y-=Math.sin(Math.min(1,k/.08)*Math.PI)*8}else Y-=k>.6&&k<.9?Math.abs(Math.sin(k*40))*3:0}else if(u<=.25){X+=Math.sin(T*36)*1.5;Y-=Math.abs(Math.sin(T*6+q.fx))*9;o.sy=1.02+.02*Math.sin(T*12);mk='#'}}
 if(pose!='j'&&sc<.55&&SC40.k=='hit'){const u=sc/.55;Y-=Math.sin(u*Math.PI)*24;o.rot=Math.sin(u*20)*.07;mk='!'}
 if(pose=='w'&&SC40.k=='boss'&&sc<3){const u=Math.min(1,sc*5)*clamp((3-sc)*3,0,1);o.sy=1-.42*u;X+=14*u+Math.sin(T*44)*1.3*u;man40(q.m,pose,X,Y,o);if(u>.5)stool40(p.x-4,y+5);if(sc<1)mark40('!',X,y-122,sc*2);return}
 man40(q.m,pose,X,Y,o);if(mk)mark40(mk,X+36,Y-152,mk=='!'?sc*3:.4+.3*Math.sin(T*8));
 if(pair&&x.ph)for(let i=0;i<3;i++){const u=((T-x.pt)*.9+i*.3)%1;im('star',(p.x+x.ph)/2+(i-1)*22,y-150-u*46,.075,{c:1,rot:T*3+i,alpha:1-u})}}
function order40(q,x,y){const u=q.pat/q.max,hot=S.stock[q.want]>0,Y=y-216+Math.sin(T*3+q.fx)*3;g.save();if(q.bx!=null)tail23(q,x,y+12);g.translate(q.bx??x,q.by==null?Y:q.by+Math.sin(T*3+q.fx)*3);const s=(q.bk||1)*(q.wait?.8:1)+(S.coach==2?.12*Math.sin(T*7):0);g.scale(s,s);g.fillStyle=q.sp?'#ffd23c':'#fff7e0';g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.arc(0,0,36,0,7);g.fill();g.stroke();g.lineWidth=7;g.strokeStyle=u>.35?'#7fc060':'#ff5a30';g.beginPath();g.arc(0,0,36,-1.57,-1.57+6.28*u);g.stroke();g.globalAlpha=hot?1:.4;im('i_'+q.want,0,0,.24,{c:1});g.restore()}
function story40(q,p){const y=p.y-256+Math.sin(T*3+q.fx)*3;g.save();g.translate(p.x+40,y);g.fillStyle='#ffd9e2';g.strokeStyle=INK;g.lineWidth=5;rr(-27,-15,54,30,13);g.fill();g.stroke();g.fillStyle='#7a2230';for(let i=-1;i<2;i++){g.beginPath();g.arc(i*14,Math.sin(T*6+i)*2.5,4.5,0,7);g.fill()}g.restore()}
{const o=bub23;bub23=function(){o();for(const id in S.guests){const q=S.guests[id];if(q.by!=null)q.by+=12}}}
function drawGuests40(){bub23();const ids=Object.keys(S.guests).sort((a,b)=>gpos(b).x-gpos(a).x),empty=seatIds().filter(i=>!S.guests[i]);for(const id of empty){const p=gpos(id);if(vis(p.x))stool40(p.x,p.y+G40.foot)}
 for(const id of ids)if(vis(gpos(id).x))seat40(id,S.guests[id]);for(const r of RUN40)if(r.t<.55)run40(r);
 for(const id of ids){const q=S.guests[id],p=gpos(id);if(!vis(p.x))continue;if(q.out&&q.say&&q.out<1.3){bubble(p.x,p.y-196,q.say,24*Math.max(1,.62/cam.z));continue}if(walkU(q)<.8||q.in<1||q.out||!N||q.play)continue;order40(q,p.x,p.y);if(started&&!demo&&!window.BOT&&readyLive(q.m))story40(q,p)}}
drawGuests=function(){};
{const o=drawFront;drawFront=function(){o();if(S&&S.guests)drawGuests40()}}
// 거리로 나온 손님은 덩치 큰 친구에게 가리지 않게 맨 앞에 그려요
{const o=light;light=function(){if(S&&RUN40.some(r=>r.t>=.55)){g.save();g.translate(W/2,H/2);g.scale(cam.z,cam.z);g.translate(-cam.x,-cam.y);for(const r of RUN40)if(r.t>=.55)run40(r);g.restore()}o()}}
document.head.insertAdjacentHTML('beforeend','<style>#hud #gcard img{object-fit:cover;object-position:45% 0}</style>');
// ---------- 뛰어나가 돕고 돌아가기 ----------
const HOME40=.75,ACT40=.62;
function leave40(id,q){const p=gpos(id),x=X40(q),c=+id.split(',')[0],L=en.filter(e=>!e.dead&&e.route!='t'&&e.x>0&&e.x<WW),sd=L.filter(e=>e.x>CX).length*2>=L.length?1:-1,E=ext(1)||[LX,RX()];RUN40.push({m:q.m,t:0,n:x.gq,also:x.also||[],help:x.gq>0||(x.also||[]).length>0,x:p.x,y:p.y+G40.foot,R:colX(c)+RW-22,sd,sx:(sd>0?E[1]:E[0])+sd*12,red:x.drunk,gl:x.dr});x.gone=1;x.gq=0}
const at40=r=>({x:r.sx+r.sd*92,y:G+14});
function run40(r){const t=r.t;if(t<.55){const u=t/.55,v=u*u*(r.R-r.x);man40(r.m,r.help?'g':'j',r.x+v,r.y+7*u-Math.sin(Math.min(1,u*2)*Math.PI)*22-Math.abs(Math.sin(u*9))*8,{flip:1,a:clamp((1-u)*5,0,1),red:r.red,gl:r.gl});return}if(!r.help)return;
 const a=t-.55,P=at40(r),b=G40.s;if(!vis(P.x))return;if(a<.35){const u=a/.35;man40(r.m,'g',r.sx+(P.x-r.sx)*u,P.y-Math.abs(Math.sin(u*6.3))*16,{flip:r.sd>0,a:clamp(u*4,0,1),k:1.2,red:r.red})}
 else if(a<.35+ACT40+.45*(r.n-1>0?1:0)+.5){const u=(a-.35),k=Math.exp(-u*5)*Math.sin(u*22);man40(r.m,'g',P.x,P.y-Math.max(0,Math.sin(Math.min(1,u*3)*Math.PI))*26,{flip:r.sd>0,k:1.2,sy:1+k*.16,sx:1-k*.1,rot:-r.sd*k*.12,red:r.red})}
 else{const u=clamp((a-.85-ACT40-.45*(r.n>1?1:0))/.4,0,1);man40(r.m,'g',P.x+(r.sx-P.x)*u,P.y-Math.abs(Math.sin(u*6.3))*14,{flip:r.sd<0,a:clamp((1-u)*3,0,1),k:1.2})}}
let gift40=gift;gift=function(m,p){if(window.BOT||demo)return gift40(m,p);for(const id in S.guests){const q=S.guests[id];if(q.m==m&&q.out&&!q.sad&&!X40(q).gone){X40(q).gq++;return}}const r=RUN40.find(r=>r.m==m&&!r.did);if(r){r.n++;r.help=1;return}gift40(m,p)};
function stepRun40(dt){for(const r of RUN40){r.t+=dt;if(r.help&&!r.did&&r.t>.55+.35+.1){r.did=1;const P=at40(r);if(N){for(let i=0;i<Math.max(0,r.n);i++)i?setTimeout(()=>N&&gift40(r.m,P),i*450):gift40(r.m,P);r.also.forEach((m,i)=>setTimeout(()=>N&&gift40(m,P),260+i*200));if(!window.BOT)puff(P.x,P.y-10,8,['#e8d8b0','#c9a878'],{v:180,r:11,k:'foam'})}}}RUN40=RUN40.filter(r=>r.t<(r.help?2.9+(r.n>1?.45:0):.56))}
// ---------- 술을 받았을 때: 마시기, 석 잔째, 짝꿍 ----------
const live40=()=>N&&en.some(e=>!e.dead);
{const o=served;served=function(id,k,pm){const q=S.guests[id],n=q?q.n:0;if(!q||q.out)return o(id,k,pm);const x=X40(q);o(id,k,pm);if(q.n==n)return;x.b=-9;x.dr=k;x.dk=T+G40.drink;const p=gpos(id);if(!started||demo||S.les!=null&&S.les<5)return;
 const c=(S.cup||{})[q.m]||0,more=m=>{if(HELPS40.has(m))return 1;addToast(G40.toast);return 0};
 if(c&&c%G40.cup==0){x.drunk=1;S.st.drunk=(S.st.drunk||0)+1;if(q.out)q.say=DRUNK40[q.m];say(p.x,p.y-300,'석 잔째!',{c:'#ffb0a0',size:34,t:1.9});if(more(q.m)&&live40()){if(window.BOT)gift40(q.m,p);else if(q.out)x.gq++;else gift40(q.m,p)}}
 if(x.po&&!x.pu){const y=X40(x.po);x.pu=y.pu=1;S.st.duo=(S.st.duo||0)+1;say((p.x+x.ph)/2,p.y-330,'둘이서 함께!',{c:'#ffd23c',size:36,t:1.8});if(more(x.po.m)&&live40()){if(window.BOT||!q.out)gift40(x.po.m,p);else(x.also=x.also||[]).push(x.po.m)}}}}
// 짝꿍이 한 방에 앉았는지
function pairs40(){const by={};for(const id in S.guests){const q=S.guests[id];if(q.out||q.play>0||walkU(q)<1||q.in<1||X40(q).po)continue;(by[id.split(':')[0]]=by[id.split(':')[0]]||[]).push([id,q])}
 for(const r in by)for(const[a,b]of G40.pair){const A=by[r].find(z=>z[1].m==a&&!X40(z[1]).po),B=by[r].find(z=>z[1].m==b&&!X40(z[1]).po);if(!A||!B)continue;const P=gpos(A[0]),Q=gpos(B[0]),x=X40(A[1]),y=X40(B[1]);x.po=B[1];y.po=A[1];x.pt=y.pt=T;x.ph=Q.x;y.ph=P.x;x.pf=P.x<Q.x;y.pf=Q.x<P.x;if(!window.BOT&&started&&!demo){say((P.x+Q.x)/2,P.y-290,'짝꿍이 만났어요!',{c:'#ffd23c',size:32,t:1.7});Snd.play('clink')}}}
let pT40=0;
{const o=barStep;barStep=function(dt){o(dt);if(S!==last40){last40=S;RUN40=[];wall40=null;boss40=null;clear40=0;SC40={t:-9,k:''}}
 for(const id in S.guests){const q=S.guests[id],x=X40(q);if(q.out>=1.55&&!q.sad&&!x.gone)leave40(id,q)}
 if(RUN40.length)stepRun40(dt);if((pT40-=dt)<=0){pT40=.25;pairs40()}if(window.BOT||demo)return;
 if(wall40!=null&&S.wall<wall40-.01&&T-SC40.t>2.4)SC40={t:T,k:'hit'};wall40=S.wall;
 const b=N&&en.find(e=>!e.dead&&ENEMY[e.k]&&ENEMY[e.k].hp>=2800&&e.x>-100&&e.x<WW+100);if(b&&boss40!==b){boss40=b;SC40={t:T,k:'boss'}}
 const c=N&&N.clear>0;if(c&&!clear40)SC40={t:T,k:'win'};clear40=c}}
// ---------- 손님 카드에 한 줄 ----------
{const o=card;card=function(m){o(m);const L=G40.pair.filter(p=>p.includes(m)).map(p=>GUESTS[p[0]==m?p[1]:p[0]].name);$('#gcard span').insertAdjacentHTML('beforeend',`<em class="gf35 g40">${L.length?`짝꿍: ${L.join(', ')}. `:''}석 잔째에는 두 배로 도와요</em>`)}}
