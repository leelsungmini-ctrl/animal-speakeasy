// 벽 (v25). 벽을 네 단계로 키워요. 숫자는 WALL25만 고치면 돼요. 키운 벽은 동물처럼 다음 밤에도 남고, 이사하면 새로 시작해요.
const WALL25={
 base:1.35, // 처음 벽도 예전보다 이만큼 튼튼해요
 lv:[{n:'낡은 벽',k:1},{n:'벽돌 벽',k:1.5,c:[150,2]},{n:'돌벽',k:2.15,c:[420,4]},{n:'강철 벽',k:2.9,c:[1000,7]}],
 power:[[1.05,1.55],[.98,1.22],[1.08,1.32],[1.04,1.26]], // 벽이 튼튼해진 만큼 적의 힘을 맞춰요. 동네마다 [첫 밤, 마지막 밤] (골목, 항구, 하늘, 지하). 재 보고 정한 값
 cap:.2,    // 한 방에 깎이는 벽은 많아야 이만큼. 잠깐 한눈판 사이에 한 번에 뚫리지 않게
 fix:.16,   // 고치기 한 번에 나아지는 벽 (최대의 몇)
};
const wl25=()=>S&&S.wl||0,wallOld=wallMax,wallS=()=>WALL25.base*WALL25.lv[wl25()].k,wallNext=()=>WALL25.lv[wl25()+1];
wallMax=()=>Math.round(wallOld()*wallS());
const w25_heat=heatMul;heatMul=()=>w25_heat()*(()=>{const p=WALL25.power[TOWN],L=HOODS[TOWN].nights;return S?lerp(p[0],p[1],Math.max(0,L.indexOf(S.night))/(L.length-1)):1})();
const w25_begin=begin;begin=function(s,o){const n=s&&s.w25;w25_begin(s,o);if(!n){S.wall=S.hour||S.wall<wallOld()?Math.min(wallMax(),S.wall*wallS()):wallMax();S.w25=1}}; // 옛 저장: 남은 만큼을 새 벽으로 옮겨요
const w25_fix=fix;fix=function(){const a=S.wall,m=wallMax();w25_fix();if(S.wall>a)S.wall=Math.min(m,Math.max(S.wall,a+m*WALL25.fix));ui()};
const w25_carry=carryOf;carryOf=function(){const c=w25_carry();if(c)c.wl=wl25();return c};
const w25_apply=applyCarry;applyCarry=function(s,r){w25_apply(s,r);if(r.carry&&r.carry.wl)s.wl=r.carry.wl};
function wallUp(){const q=wallNext();if(!q||over)return false;if(S.coins<q.c[0]){no(`오렌지가 ${q.c[0]-Math.floor(S.coins)} 모자라요`);return false}if(S.ing.wood<q.c[1]){no(`나무가 ${q.c[1]-S.ing.wood} 모자라요`);return false}
 S.coins-=q.c[0];S.ing.wood-=q.c[1];const a=wallMax();S.wl=wl25()+1;S.wall=Math.min(wallMax(),S.wall+wallMax()-a);shake=16;Snd.play('wall');setTimeout(()=>Snd.play('win'),220);W25T=T;
 for(const s of[1,-1]){const x=s>0?RX():LX;puff(x,G-90,26,['#e8d8b0','#c9a878','#8a6352'],{v:420,r:20,k:'foam',t:1});flash(x,G-140,520,'#ffe0a0',.6)}banner(q.n+' 완성!','',{t:1.6});ui();panel();return true}
let W25T=-9;
// ---------- 벽 막대를 누르면 열리는 창 ----------
const wBtn=document.createElement('button');wBtn.id='wallB';wBtn.setAttribute('aria-label','벽 키우기');wBtn.innerHTML='<i></i>';$('#top').append(wBtn);wBtn.onclick=e=>{e.stopPropagation();wBtn.blur();if(!started||demo||over)return;sel=sel&&sel.wall?null:{wall:1};Snd.play('pick');panel()};
const w25_panel=panel;panel=function(){if(!sel||!sel.wall)return w25_panel();const P=$('#panel'),l=wl25(),q=wallNext(),m=wallMax(),pips='<i class="sp"></i>'.repeat(l+1)+'<i class="sp o"></i>'.repeat(3-l),lack=q&&(S.coins<q.c[0]||S.ing.wood<q.c[1]),dm=wallCap()-S.wall>4,dis=S.ing.wood<fixCost()[1]||S.coins<fixCost()[0]||S.req.mend;P.hidden=false;pk='wall';
 P.innerHTML=`<h2>${WALL25.lv[l].n} <span class="pip">${pips}</span></h2><button class="x" aria-label="닫기">닫기</button><div class="wl25"><canvas width="300" height="150"></canvas>${q?`<p>튼튼함 <b>${m}</b> ▶ <b class="up">${Math.round(wallOld()*WALL25.base*q.k)}</b></p>`:`<p>튼튼함 <b>${m}</b><br>다 키운 벽이에요</p>`}</div><div class="bt25">${q?`<button class="red${lack?' poor':''}" data-w="up">${q.n}으로 키우기<small><img src="${src('i_coin')}" alt="오렌지">${q.c[0]} <img src="${src('i_wood')}" alt="나무">${q.c[1]}</small></button>`:''}<button data-w="fix"${dm&&!dis?'':' disabled'}>고치기<small>+${Math.round(m*WALL25.fix)}</small></button></div>`;
 const c=P.querySelector('canvas'),x=c.getContext('2d');for(let i=l;i<=Math.min(3,l+1);i++){const n=Math.min(3,l+1)-l+1,X=n>1?20+(i-l)*150:95;x.save();x.beginPath();x.rect(X,8,110,134);x.clip();for(const d of[0,54])x.drawImage(wall25S(i),X+d,-60);x.restore();x.lineWidth=6;x.strokeStyle=i>l?'#e0701c':INK;x.strokeRect(X,8,110,134)}
 P.querySelector('.x').onclick=()=>{sel=null;panel()};for(const b of P.querySelectorAll('[data-w]'))b.onclick=()=>{if(b.dataset.w=='up')wallUp();else{fix();panel()}}};
const w25_ui=ui;let wUI='';ui=function(){w25_ui();if(!S)return;const q=wallNext(),can=!!(q&&started&&!demo&&!over&&S.coins>=q.c[0]&&S.ing.wood>=q.c[1]);wBtn.hidden=!!demo;wBtn.classList.toggle('can',can);wBtn.classList.toggle('low',S.wall<wallMax()*.35);const k=[can,wl25(),Math.round(S.wall/wallMax()*20)].join();if(sel&&sel.wall&&k!=wUI)panel();wUI=k};
// 벽이 반 넘게 줄면 한 번 알려 줘요
const w25_hit=hitWall;hitWall=function(e,D){w25_hit(e,D);if(!window.BOT&&!S.rich&&S.wall>0&&S.wall<wallMax()*.55&&wl25()<3&&!S.found.wup){S.found.wup=1;bn={a:'왼쪽 위 벽 막대를 누르면 벽을 튼튼하게 키워요',b:'',t:0,max:3.6,sm:1}}};
// ---------- 벽 그림: 단계마다 바깥벽이 두꺼워져요 ----------
const wall25C={};function wall25S(l){let c=wall25C[l];if(c)return c;c=wall25C[l]=document.createElement('canvas');c.width=54;c.height=300;const x=c.getContext('2d'),R=n=>{const v=Math.sin(n*91.7+l*13)*4375.85;return v-Math.floor(v)},A=[['#8a4a3a','#a35a44','#743a30','#4a221e'],['#b5583c','#d07a50','#94402e','#5a261c'],['#8f8a94','#b6b0b8','#6e6876','#403a4a'],['#6f8496','#a9c0cf','#4c5f70','#26323e']][l];x.fillStyle=A[3];x.fillRect(0,0,54,300);
 const bk=(X,Y,w,h,i,r=4)=>{x.beginPath();x.roundRect(X,Y,w,h,r);x.fillStyle=[A[0],A[2],A[0]][i%3];x.fill();x.save();x.clip();x.fillStyle=A[1];x.fillRect(X,Y,w,Math.max(3,h*.2));x.globalAlpha=.35;x.fillStyle=A[3];x.fillRect(X,Y+h*.78,w,h*.22);x.restore()};
 if(l<2)for(let r=0;r<15;r++)for(let k=-1;k<3;k++)bk(k*28+(r%2?0:14)+1,r*20+2,25,16,(r*3+k*5+7)%4);
 else if(l==2)for(let r=0;r<7;r++){const y=r*43+2,b=r%2?20:32;bk(-6,y,b+4,38,r,9);bk(b+2,y,64-b,38,r+1,9);x.strokeStyle='#514a5a';x.lineWidth=2.5;x.beginPath();x.moveTo(8+R(r)*10,y+12);x.lineTo(14+R(r)*10,y+20);x.lineTo(10+R(r)*12,y+28);x.stroke()}
 else for(let r=0;r<4;r++){const y=r*75+2;bk(0,y,54,70,0,3);x.strokeStyle=A[2];x.lineWidth=5;x.beginPath();x.moveTo(8,y+16);x.lineTo(46,y+58);x.moveTo(46,y+16);x.lineTo(8,y+58);x.stroke();for(const[a,b]of[[9,10],[45,10],[9,62],[45,62]]){x.fillStyle=A[3];x.beginPath();x.arc(a,y+b,5,0,7);x.fill();x.fillStyle='#e0edf4';x.beginPath();x.arc(a-1,y+b-1.5,2.6,0,7);x.fill()}}
 x.lineWidth=4.6;x.strokeStyle=INK;x.beginPath();x.moveTo(1,0);x.lineTo(1,300);x.moveTo(53,0);x.lineTo(53,300);x.stroke();return c}
const w25_front=drawFront;drawFront=function(){w25_front();const l=wl25();if(!l||demo)return;for(const k in S.rooms){const[c,f]=k.split(',').map(Number);if(f<1)continue;const x=colX(c),y=topY(f);for(const s of[-1,1]){if(S.rooms[(c+s)+','+f])continue;const X=s<0?x-44:x+RW-10;if(!vis(X))continue;
  if(f==1&&s>0){for(const d of[96,176,252]){g.fillStyle=INK;g.fillRect(X-4,y+d-4,64,26);g.fillStyle=['','#94402e','#8f8a94','#8fa6b6'][l];g.fillRect(X,y+d,56,18);g.fillStyle='#ffffff66';g.fillRect(X,y+d,56,5);g.fillStyle=INK;for(const q of[9,47]){g.beginPath();g.arc(X+q,y+d+9,4,0,7);g.fill()}}g.drawImage(wall25S(l),0,0,54,64,X,y,54,64)}else g.drawImage(wall25S(l),X,y,54,FH)}}};
// 대장이 지도 밖으로 밀려나 때릴 수 없게 되는 일을 막아요
const w25_upd=update;update=function(dt){w25_upd(dt);if(!N||over)return;for(const e of en)if(!e.dead&&!e.jp&&!e.fall&&(e.k=='cane'||e.k=='boss')){const m=140;if(e.side>0&&e.x>WW-m&&(e.w25in||0))e.x=WW-m;else if(e.side<0&&e.x<m&&(e.w25in||0))e.x=m;if(e.x>m+20&&e.x<WW-m-20)e.w25in=1}};
