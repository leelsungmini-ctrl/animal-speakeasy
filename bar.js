// 건배, 눌러서 던지기, 손님마다 다른 효과. game.js가 부르고, 숫자는 data.js의 TOAST와 GUESTS에 있어요.
// ---------- 건배 ----------
let toastT=-9,toastFx=null,toastRdy=false;
const favOf=f=>f.fav||FAV[f.k];
function addToast(v){if(!N||demo)return;S.toast=Math.min(1,(S.toast||0)+v*(S.req.cheers?2:1)*(S.req.nap?.5:1)*(tw('toast')?2:1))}
function cheers(){if(!N||demo||over||paused||Pour.active)return false;if((S.toast||0)<1){no('건배 잔이 아직 덜 찼어요');return false}
 const L=fighting().filter(f=>!f.drink);if(!L.length){no('밖에서 싸우는 친구가 없어요');return false}if(!en.some(e=>!e.dead&&e.x>-60&&e.x<WW+60)){no('적이 보이면 건배해요');return false}
 S.toast=0;toastRdy=false;toastT=T;toastFx={t:0};Snd.play('toast');Snd.play('whoomph');shake=16;slowmo=Math.max(slowmo,.5);banner('건배!',`${L.length}마리가 함께 마셔요`,{t:1.7});
 const seen={};for(const f of L){const k=favOf(f),p=pos(f);feed(k,f,1);if(!seen[f.k+k]){seen[f.k+k]=1;say(p.x,p.y-215,COMBO[f.k][k][0],{c:'#ffe07a',size:32,t:2.1,vy:-18})}flash(p.x,p.y-80,320,DRINKS[k].c,.6)}ui();return true}
const inToast=()=>T-toastT<2.5&&T>=toastT;
// ---------- 술을 누르면 가장 급한 곳으로 ----------
function bestSpot(k){let b=null,bv=0;for(const e of en){if(e.dead||e.x<-10||e.x>WW+10)continue;let v=0;for(const q of en){if(q.dead||q.route!=e.route||Math.abs(q.x-e.x)>190||Math.abs(q.y-e.y)>190)continue;const big=/^oak/.test(q.k)||q.k=='boss';let w=big?2.5:q.k=='barley'?.7:1;if(k=='whiskey'){if(big)w*=1.8;if(q.wet>0)w*=1.5}if(k=='beer'&&q.stun>0||k=='wine'&&q.wet>0)w*=.35;v+=w*vetAim(q,k)}
  if(k=='whiskey'&&zones.some(z=>z.k=='fire'&&Math.abs(z.x-e.x)<150&&!!z.lv==(e.route=='t')))v*=.3;v*=1.7-Math.min(1,Math.abs(e.x-CX)/CX);if(!window.BOT&&Math.abs(e.x-cam.x)<W/2/cam.z)v*=1.5;if(v>bv){bv=v;b=e}}return b}
function tapDrink(k){if(over||paused||cut||Pour.active)return;if(S.stock[k]<1)return no('다 떨어졌어요. 재료를 모으면 저절로 빚어요');if(!N)return no('영업을 시작하면 던질 수 있어요');const e=bestSpot(k);if(!e)return no('아직 던질 적이 없어요');throwDrink(k,e.x,e.route=='t'?G+322:e.y);if(S.coach==3)coach(4);ui()}
// ---------- 손님 ----------
let mood={t:0,r:1},cardT=0,hovG=null;
function nextGuest(){const here=Object.values(S.guests).filter(q=>!q.out).map(q=>q.m),ok=GUESTS.map((q,i)=>i).filter(i=>S.night*3+S.hour>=GUESTS[i].from&&!(i>2&&here.includes(i)));const nw=ok.find(i=>i>2&&!S.met[i]);if(nw!=null)return nw;let r=Math.random()*ok.reduce((a,i)=>a+GUESTS[i].w,0);for(const i of ok)if((r-=GUESTS[i].w)<0)return i;return 0}
function card(m){const c=$('#gcard'),q=GUESTS[m];c.innerHTML=`<img src="${src('man'+m)}" alt=""><div><b>${q.name}</b><span>${q.eff}</span></div>`;c.hidden=false}
function meet(m){if(S.met[m])return;S.met[m]=1;if(window.BOT||S.hour<1&&S.coach<3||(trip.book||{})['g'+m])return;learn('g'+m);cardT=T+6;card(m);Snd.play('heart')}
// 술값에 곱해요
function payOf(q){const G=GUESTS[q.m];if(q.m==5){q.win=Math.random()<.5;return q.win?G.pay:0}return G.pay}
// 술을 받은 뒤
function guestDone(id,q,p){addToast(TOAST.sale);
 if(q.m==3){addToast(TOAST.boss);say(p.x,p.y-280,'위하여!',{c:'#ffd23c',size:44,t:1.6});Snd.play('toast')}
 if(q.m==4){q.play=GUESTS[4].stay;q.wait=1;q.out=0;q.say='한 곡 할게요';say(p.x,p.y-280,'친구들이 빨라져요!',{c:'#a8f0d8',size:32,t:1.8});jobs()}
 if(q.m==5)say(p.x,p.y-280,q.win?'앞면! 세 배!':'뒷면... 외상이요',{c:q.win?'#ffd23c':'#d8c8e8',size:38,t:1.6});
 if(q.m==6){S.ing.grape+=5;Snd.play('foam');puff(p.x,p.y-120,26,WINE,{v:320,r:15});say(p.x,p.y-280,'들켰다! 포도 +5',{c:'#d8b0ff',size:36,t:1.7})}
 if(q.m==7){mood={t:20,r:2};if(N)N.gt=Math.min(N.gt,1.2);say(p.x,p.y-280,'별 다섯 개! 손님이 몰려와요',{c:'#ffd23c',size:34,t:2})}}
// 못 받고 나갈 때
function guestLeft(id,q){const p=gpos(id);if(q.m==6){const d=Math.min(S.wall-1,wallMax()*.1);if(d>0){S.wall-=d;shake=Math.max(shake,16);Snd.play('wall');puff(p.x,p.y-60,18,['#a8a0c0','#7a5a48'],{v:300,r:13});say(p.x,p.y-280,`포도가 벽을 부쉈어요 -${Math.round(d)}`,{c:'#ff9a7a',size:34,t:2})}q.say='속았지!'}
 if(q.m==7){mood={t:20,r:.45};q.say='별 한 개!';say(p.x,p.y-280,'나쁜 소문이 났어요',{c:'#ff9a7a',size:34,t:2})}}
// 싸움을 돕는 소방관: 적이 많은 쪽을 물로 밀고 적셔요
function giftMore(m,p,M){if(m!=8)return;const L=en.filter(e=>!e.dead&&e.route!='t'&&e.x>0&&e.x<WW),s=L.filter(e=>e.x>CX).length*2>=L.length?1:-1,x=s>0?RX()+10:LX-10;Snd.play('wave');for(const y of[G+10,G-190])zones.push({k:'wave',x,y,s,t:0,max:1.5,hit:new Set(),m:M*.5,ex:{wet:7},soda:1,lv:null});ring(x,G-60,220,'#bff0ff',.5,22)}
const musicOn=()=>Object.values(S.guests).some(q=>q.play>0);
function barStep(dt){mood.t-=dt;if(mood.t<=0)mood.r=1;if(N&&!N.clear)addToast(dt/TOAST.time);const r=S.toast>=1;if(r&&!toastRdy&&N&&!N.clear){toastRdy=true;Snd.play('heart');if(!S.found.cheer&&!window.BOT){S.found.cheer=1;bn={a:'건배 잔이 찼어요! 오른쪽 아래를 누르세요',b:'',t:0,max:3.2,sm:1}}}
 for(const id in S.guests){const q=S.guests[id];if(q.play>0){q.play-=dt;const p=gpos(id);if(Math.random()<dt*3)parts.push({x:p.x+rnd(-40,40),y:p.y-170,vx:rnd(-50,50),vy:-90,g:0,life:0,max:1.3,r:rnd(15,24),k:'note',c:pick(['#ffd23c','#a8f0d8','#ffb4c8'])});if(q.play<=0)q.out=.01}}}
function barFx(dt){if(toastFx&&(toastFx.t+=dt)>1.1)toastFx=null}
function barUI(){const b=$('#toast'),on=N&&!N.clear&&!demo&&!over;b.hidden=!on;if(on){const u=S.toast||0;b.style.setProperty('--k',u);b.classList.toggle('ready',u>=1);set(b.querySelector('small'),u>=1?'모두 함께 마시기':'팔수록 차올라요')}const h=hovG!=null&&S.guests[hovG]&&!drag;if(h)card(S.guests[hovG].m);else $('#gcard').hidden=!(T<cardT)}
// ---------- 그리기 ----------
// 건배할 수 있으면 친구마다 마실 술을 띄우고, 술 단추에 마우스를 올리면 떨어질 자리를 보여 줘요
function drawBarWorld(){if(!started||demo)return;if(N&&!N.clear&&S.toast>=1)for(const f of fighting()){const p=pos(f),y=p.y-178-liftOf(f)+Math.sin(T*5+f.ph)*5;im('i_'+favOf(f),p.x,y,.17,{c:1})}
 if(hovD&&N&&S.stock[hovD]>0&&!drag){const e=bestSpot(hovD);if(e){g.save();g.setLineDash([16,12]);g.lineDashOffset=-T*60;g.lineWidth=8;g.strokeStyle=DRINKS[hovD].c;g.beginPath();g.ellipse(e.x,e.y,190,54,0,0,7);g.stroke();g.globalAlpha=.25;g.fillStyle=DRINKS[hovD].c;g.fill();g.restore()}}}
let hovD=null;
function drawToast(){if(!toastFx)return;const t=toastFx.t,u=clamp(t/.24,0,1),a=clamp((1.1-t)/.35,0,1),d=t<.24?620*(1-u*u):-14*Math.sin(Math.min(1,(t-.24)*4)*3.14);g.save();g.globalAlpha=a;im('i_beer',W/2-110-d,H*.53,1.25,{c:1,rot:.16+.1*(1-u),alpha:a});im('i_wine',W/2+110+d,H*.53,1.25,{c:1,rot:-.16-.1*(1-u),alpha:a});if(t>.24)for(let i=0;i<12;i++){const r=(t-.24)*620+60,A=i*.524+.2;im('star',W/2+Math.cos(A)*r,H*.467+Math.sin(A)*r*.75,.2,{c:1,rot:t*4+i,alpha:a})}g.restore()}
$('#toast').onclick=e=>{e.currentTarget.blur();cheers()};
addEventListener('keydown',e=>{if(e.key=='Enter'&&started&&!e.repeat&&!Pour.active&&N&&!N.clear&&!over&&!demo){e.preventDefault();cheers()}});
