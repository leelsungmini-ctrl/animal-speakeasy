// 설치한 방 키우기와 바깥벽 무기(술 대포, 술통 굴리개). 숫자와 글은 모두 이 파일 위쪽에 있어요. game.js가 여러 곳에서 불러요.
// 상태: S.rlv['칸,층']='2'|'3a'|'3b' (밤을 넘어 남아요), S.guns[자리]=단계, S.gk[자리]=종류, S.gl[자리]=[넣은 술], S.gs[자리]=[남은 발]
// ---------- 숫자와 글 ----------
const RCOST=[[150,1],[420,3],[650,4],[1000,6]],RSTEP=.08,RWALL=20; // [오렌지, 나무] 둘째, 셋째 단계. 하나 키울 때마다 RSTEP만큼 비싸지고 벽이 RWALL 튼튼해져요
const RUP={
 bar:{2:['등불 바','손님 자리가 셋이 돼요'],'3a':['긴 바','손님 자리가 넷이 돼요'],'3b':['비밀 특실','여기 손님은 술값을 1.6배 내요']},
 brew:{2:['구리 양조장','25% 빨리 빚고 한 잔 더 쌓아요'],'3a':['쌍둥이 통','두 가지를 한꺼번에 빚어요'],'3b':['특급 숙성실','세 번에 한 번 특급 술이 나와요']},
 lounge:{2:['초록 라운지','자리가 셋, 손님이 더 오래 기다려요'],'3a':['단골석','여기 손님은 늘 한 잔 더 시켜요'],'3b':['팁 항아리','여기서 팔면 건배 잔이 훨씬 빨리 차요']},
 stage:{2:['별빛 무대','손님이 더 자주 와요'],'3a':['앙코르 무대','건배한 술기운이 1.5배 오래가요'],'3b':['자장가 무대','벽 가까이 온 적을 때때로 재워요']},
 onsen:{2:['등롱 온천','쉬는 속도 여섯 배, 벽이 더 빨리 나아요'],'3a':['다 같이 온천','어느 방에서 쉬든 두 배 빨라요'],'3b':['김 뿜는 온천','벽에 온 적이 젖고 느려져요']},
 gym:{2:['황금 도장','친구들의 공격이 5% 더 세져요'],'3a':['한 방 도장','푹 쉰 한 방이 1.5배 세져요'],'3b':['오뚝이 도장','기절한 친구가 두 배 빨리 일어나요']},
};
// 단계마다 손님이 앉는 자리
const RSEAT={bar2:[392,458,524],bar3a:[330,398,466,534],bar3b:[400,464,528],lounge2:[396,460,524],lounge3a:[396,460,524],lounge3b:[396,460,524]};
const RPAY=1.6,RPATIENT=1.35,LULL=22;
const CAN=[{name:'술 대포',cost:190,cd:3.2,r:130,d:34,d2:'넣은 술을 쏴요'},{name:'큰 술 대포',cost:280,cd:2.6,r:160,d:54,d2:'더 넓게, 더 자주 쏴요'},{name:'쌍둥이 술 대포',cost:480,cd:1.7,r:160,d:60,d2:'두 가지 술을 번갈아 쏴요'}];
const KEG=[{name:'술통 굴리개',cost:170,cd:6.5,d:46,p:6,d2:'술통이 거리를 굴러가며 적을 밀쳐요'},{name:'무쇠 테 술통',cost:260,cd:5.2,d:78,p:10,d2:'더 많이 밀치고 더 자주 굴러요'},{name:'화약 술통',cost:450,cd:4.8,d:105,p:12,d2:'끝에서 크게 터져요',boom:200}];
const ARMS={keg:KEG,can:CAN,gun:GUN},ARMPIC={keg:'chu',can:'can',gun:'gun'};
const ARMD={keg:'굴러가며 적을 밀쳐요. 불붙은 적에 닿으면 불통이 돼요',can:'좋아하는 술을 넣으면 그 술을 쏴요. 한 잔에 여덟 발',gun:'가까운 적을 쉬지 않고 쏴요'};
const CANSHOT=8;
// 둘째 밤에는 술통만, 셋째 밤부터 전부
const armKinds=()=>armOpen();
// ---------- 방의 단계 ----------
const rv=k=>S.rooms[k]+(S.rlv[k]||'').slice(0,2),rlv=k=>{const v=S.rlv[k]||'1';return v.length>2?v.length+1:+v[0]},isR=v=>Object.keys(S.rlv).filter(k=>rv(k)==v).length,lv2=r=>Object.keys(S.rlv).filter(k=>S.rooms[k]==r).length;
const roomSeats=k=>RSEAT[rv(k)]||ROOMS[S.rooms[k]].g;let roomImg=k=>IMG['r_'+rv(k)]?'r_'+rv(k):'r_'+S.rooms[k];const roomName=k=>S.rlv[k]?up33(S.rooms[k],S.rlv[k])[0]:ROOMS[S.rooms[k]].name;
let frontImg=k=>IMG['f_'+rv(k)]?'f_'+rv(k):'f_'+S.rooms[k];
const upWall=()=>RWALL*Object.keys(S.rlv).reduce((a,k)=>a+rlv(k)-1,0);
const upN=()=>Object.keys(S.rlv).reduce((a,k)=>a+rlv(k)-1,0);
const roomCost=k=>{const c=opts33(k).length&&RCOST[rlv(k)-1];return c&&[Math.round(c[0]*(1+RSTEP*Math.min(12,upN()))*roomK33()/5)*5,c[1]]};
const seatRoom=id=>rv(id.split(':')[0]),seatPay=id=>(seatRoom(id)=='bar3b'?RPAY:1)*pay32(id);
function roomUp(k,v){const c=roomCost(k);if(!c)return;if(S.coins<c[0])return no(`오렌지가 ${c[0]-Math.floor(S.coins)} 모자라요`);if(S.ing.wood<c[1])return no(`나무가 ${c[1]-S.ing.wood} 모자라요`);S.coins-=c[0];S.ing.wood-=c[1];S.rlv[k]=v;S.wall=Math.min(wallMax(),S.wall+RWALL*2*wallS());
 const[a,f]=k.split(',').map(Number),x=colX(a)+RW/2,y=topY(f)+150,U=up33(S.rooms[k],v);S.grow={k,t:0};shake=v=='2'?14:22;Snd.play(v=='2'?'evolve':'win');puff(x,y,v=='2'?26:44,STARC,{v:560,r:19,k:'star',t:1.1});flash(x,y,820,'#ffe0a0',.8);ring(x,y,300,'#ffd23c',.5,22);banner(U[0]+'!',U[1],{t:2.2});jobs();ui();panel()}
// 양조장에서 한꺼번에 빚는 줄마다 어느 방인지. 쌍둥이 통은 두 줄
const brewLines=()=>{const a=Object.keys(S.rooms).filter(k=>S.rooms[k]=='brew');return a.concat(a.filter(k=>rv(k)=='brew3a'))};
const brewRate=i=>S.rlv[brewLines()[i]]?1.25:1;
function brewed(i,k){if(rv(brewLines()[i]||'')!='brew3b')return;S.age=(S.age||0)+1;if(S.age%3==0){S.prem[k]=(S.prem[k]||0)+1;const[c,f]=brewLines()[i].split(',').map(Number);say(colX(c)+292,topY(f)+80,'특급!',{size:38,c:'#ffd23c'})}}
const nearWall=r=>{const X=ext(1);return X?en.filter(e=>!e.dead&&e.route!='t'&&e.x>X[0]-r&&e.x<X[1]+r):[]};
let lullT=0,fogT=0;
function stepRooms(dt){if(!N||demo)return;
 if(isR('stage3b')&&(lullT-=dt)<=0){const a=nearWall(520).filter(e=>e.k!='boss');if(a.length>2){lullT=LULL;for(const e of a){e.stun=Math.max(e.stun,2.6);say(e.x,e.y-e.h-20,'쿨...',{c:'#c8d8ff',size:28,t:1.6})}ring(CX,G-300,900,'#a8c8ff',1,18);Snd.play('freeze')}else lullT=1}
 if(isR('onsen3b')&&(fogT-=dt)<=0){fogT=.5;const X=ext(1);for(const e of nearWall(230)){e.wet=Math.max(e.wet,2);if(e.slowT<=.2||e.slow>.6){e.slow=.6;e.slowT=.9}}for(const x of X)for(let i=0;i<2;i++)parts.push({x:x+(x>CX?1:-1)*rnd(20,210),y:G-rnd(0,40),vx:rnd(-20,20),vy:-40,g:0,life:0,max:1.6,r:rnd(20,38),c:'#e8fff8',k:'steam'})}}
// ---------- 방 창 ----------
function roomPanel(P,k){const r=S.rooms[k],l=rlv(k),c=roomCost(k),f=+k.split(',')[1],pips='<i class="sp"></i>'.repeat(l)+'<i class="sp o"></i>'.repeat(3-l);const V=l==1?['2']:l==2?['3a','3b']:[];
 P.innerHTML=`<h2>${roomName(k)} <span class="pip">${pips}</span></h2><button class="x" aria-label="닫기">닫기</button><p>${S.rlv[k]?up33(r,S.rlv[k])[1]:ROOMS[r].d}</p>${state32(k)}${c?`<p>${l==1?'키우기':'둘 중 하나로 키우기. 다시 못 바꿔요'}: 오렌지 ${c[0]} · 나무 ${c[1]}</p>`:'<p>다 키운 방이에요. 다음 밤에도 그대로 남아요</p>'}<div class="rooms${V.length<2?' one':''}">${(V.length?V:[]).map(v=>`<button data-u="${v}"><img src="${src('r_'+r+v)}" alt="">${RUP[r][v][0]}<small>${RUP[r][v][1]}</small></button>`).join('')||`<img src="${src(roomImg(k))}" alt="" class="rmi">`}</div>${l==1?`<p>그다음은 <b>${RUP[r]['3a'][0]}</b> 또는 <b>${RUP[r]['3b'][0]}</b></p>`:''}`;
 for(const b of P.querySelectorAll('[data-u]')){b.classList.toggle('poor',S.coins<c[0]||S.ing.wood<c[1]);b.onclick=()=>roomUp(k,b.dataset.u)}}
const roomAt=(x,y)=>Object.keys(S.rooms).find(k=>{const[c,f]=k.split(',').map(Number);return x>colX(c)&&x<colX(c)+RW&&y>topY(f)&&y<topY(f)+FH-16});
// 고른 방의 테두리, 그리고 쉬는 시간에 키울 수 있는 방의 화살표
function drawRoomMarks(){if(!started||demo||drag&&drag.on)return;for(const k in S.rooms){const[c,f]=k.split(',').map(Number),x=colX(c),y=topY(f);if(sel&&sel.room==k){g.save();g.lineWidth=8;g.strokeStyle='#fff';rr(x+8,y+8,RW-16,FH-30,16);g.stroke();g.restore()}
  const q=roomCost(k);if(q&&(!N||N.clear>0)&&(S.coach>=5||S.night>0)&&S.coins>=q[0]&&S.ing.wood>=q[1]){const X=x+RW-44,Y=y+38+Math.sin(T*4)*4;g.save();g.fillStyle='#7a2230';g.strokeStyle=INK;g.lineWidth=4.6;g.beginPath();g.arc(X,Y,25,0,7);g.stroke();g.fill();g.fillStyle='#ffd23c';g.beginPath();g.moveTo(X,Y-16);g.lineTo(X+15,Y+1);g.lineTo(X+6,Y+1);g.lineTo(X+6,Y+15);g.lineTo(X-6,Y+15);g.lineTo(X-6,Y+1);g.lineTo(X-15,Y+1);g.closePath();g.fill();g.restore()}}}
// ---------- 무기 사고 떼기 ----------
const armOf=id=>S.gk[id]||'gun',armPaid=id=>ARMS[armOf(id)].slice(0,S.guns[id]||0).reduce((a,q)=>a+q.cost,0);
function buyArm(id,kind){const l=S.guns[id]||0;if(l>=3)return;if(l)kind=armOf(id);const q=ARMS[kind][l];if(S.coins<q.cost)return no(`오렌지가 ${q.cost-Math.floor(S.coins)} 모자라요`);S.coins-=q.cost;S.guns[id]=l+1;S.gk[id]=kind;if(kind=='can'){S.gl[id]=S.gl[id]||['wine','whiskey'];S.gs[id]=S.gs[id]||[CANSHOT,0];if(l==2)S.gs[id][1]=CANSHOT}
 const m=mounts().find(m=>m.id==id);Snd.play('evolve');shake=14;ring(m.x,m.y,220,'#ffd23c',.5,20);puff(m.x,m.y,30,STARC,{v:420,r:16,k:'star'});flash(m.x,m.y,500,'#ffe07a',.7);banner(q.name,q.d2||(l?'화력이 더 세졌어요':'가까운 적을 알아서 쏴요'));sel={gun:id};ui();panel()}
function dropArm(id){const v=Math.round(armPaid(id)*.7);S.coins+=v;delete S.guns[id];delete S.gk[id];delete S.gs[id];delete gst[id];const m=mounts().find(m=>m.id==id);puff(m.x,m.y,18,['#fff'],{k:'foam',v:200,r:18});say(m.x,m.y-60,'+'+v,{c:'#ffd23c'});Snd.play('coin');panel();ui()}
function armPanel(P,id){const l=S.guns[id]||0;
 if(!l){P.innerHTML=`<h2>바깥벽에 무기 달기</h2><button class="x" aria-label="닫기">닫기</button>${armKinds().map(k=>`<div class="path"><canvas width="184" height="184" data-k="${k}"></canvas><div><div class="nm">${ARMS[k][0].name}</div><div class="ds">${ARMD[k]}</div></div><button data-c="${ARMS[k][0].cost}" data-b="${k}">${ARMS[k][0].cost}</button></div>`).join('')}${armKinds().length<3?'<p>술 대포와 총은 다음 밤에 와요</p>':''}`}
 else{const k=armOf(id),A=ARMS[k],o=A[l-1],q=A[l],u=gst[id]||{};const slot=i=>`<div class="fav"><span>${l==3?(i?"둘째 통":"첫째 통"):"넣을 술"}</span>${Object.keys(DRINKS).map(d=>`<button data-l="${i}" data-d="${d}" class="${S.gl[id][i]==d?'on':''}"><img src="${src('i_'+d)}" alt="">${DRINKS[d].name}</button>`).join('')}</div>`;
  P.innerHTML=`<h2>${o.name} <span>${'<i class="sp"></i>'.repeat(l)+'<i class="sp o"></i>'.repeat(3-l)}</span></h2><button class="x" aria-label="닫기">닫기</button><p>${ARMD[k]}</p><p>지금까지 준 피해 ${won(u.dmgSum||0)}</p>${k=='can'?slot(0)+(l==3?slot(1):'')+`<p>쏠 때마다 줄고, 창고에 두 잔 이상 있으면 저절로 채워요</p>`:''}${q?`<div class="path hot"><canvas width="184" height="184" data-k="${k}"></canvas><div><div class="nm">${q.name}</div><div class="ds">${k=='gun'?`초당 피해 ${Math.round(o.dmg/o.cd)} ▶ ${Math.round(q.dmg/q.cd)}${q.boom?'<br>맞은 자리가 터져요':''}`:q.d2}</div></div><button data-c="${q.cost}" data-b="${k}">${q.cost}</button></div>`:'<p>다 키운 무기예요</p>'}<button id="dropb">떼기 (+${Math.round(armPaid(id)*.7)})</button>`;$('#dropb').onclick=()=>dropArm(id)}
 for(const c of P.querySelectorAll('canvas')){const n=ARMPIC[c.dataset.k]+(l+1),A=ART[n],s=Math.min(180/A[2],150/A[3]);c.getContext('2d').drawImage(IMG[n],(184-A[2]*s)/2,(184-A[3]*s)/2,A[2]*s,A[3]*s)}
 for(const b of P.querySelectorAll('[data-b]')){b.classList.toggle('poor',S.coins<+b.dataset.c);b.onclick=()=>buyArm(id,b.dataset.b)}
 for(const b of P.querySelectorAll('[data-l]'))b.onclick=()=>{const i=+b.dataset.l;if(S.gl[id][i]!=b.dataset.d){S.gl[id][i]=b.dataset.d;S.gs[id][i]=0}Snd.play('clink');panel()}}
// ---------- 무기 움직이기 ----------
const armU=m=>gst[m.id]||(gst[m.id]={cd:1,a:0,at:0,kills:0,dmgSum:0,n:0});
function stepArms(dt){for(const m of mounts()){const l=S.guns[m.id],k=armOf(m.id);if(!l||k=='gun')continue;const q=ARMS[k][l-1],u=armU(m);u.at-=dt;u.cd-=dt;u.dry=0;if(k=='can')stepCan(m,l,q,u);else if(u.cd<=0&&en.some(e=>!e.dead&&e.route!='t'&&!e.up&&(e.x-m.x)*m.side>30&&Math.abs(e.x-m.x)<1150)){u.cd=q.cd;u.at=.35;zones.push({k:'keg',x:m.x+m.side*118,y:m.y+34,vy:0,s:m.side,t:0,max:7,l,q,p:q.p,hit:new Set(),by:u,rot:0,fire:0});Snd.play('drop')}}
 for(const z of zones)if(z.k=='keg')rollKeg(z,dt)}
function stepCan(m,l,q,u){const A=S.gl[m.id],B=S.gs[m.id];let i=l==3?u.n%2:0;for(const j of l==3?[0,1]:[0])if(B[j]<=0&&S.stock[A[j]]>1){S.stock[A[j]]--;B[j]=CANSHOT;Snd.play('pick')}if(B[i]<=0&&l==3)i=1-i;if(B[i]<=0){u.dry=1;return}if(u.cd>0)return;
 const d=A[i];let b=null,bv=0;for(const e of en){if(e.dead||e.route=='t'||(e.x-m.x)*m.side<40||Math.abs(e.x-m.x)>1150)continue;let v=0;for(const w of near(e.x,e.y-40,q.r,'g'))v+=d=='whiskey'?(w.wet>0&&!raining()?2.4:w.k=='oak'||w.k=='boss'?1.6:1):d=='wine'?(w.wet>0?.4:1):(w.cold>0?2.4:w.stun>0?.4:1);if(v>bv){bv=v;b=e}}if(!b)return;
 u.cd=q.cd;u.at=.22;u.n=i+1;B[i]--;const sx=m.x+m.side*150,sy=m.y-46;shots.push({k:'slug',d,q,by:u,e:b,sx,sy,x:sx,y:sy,tx:b.x,ty:b.y-b.h*.4,t:0,dur:.35+Math.abs(b.x-m.x)/2400});flash(sx,sy,220,DRINKS[d].c,.14);puff(sx,sy,5,{wine:WINE,beer:FOAM,whiskey:FIRE}[d],{v:180,r:10,vx:m.side*200});Snd.play('soda',.1)}
function slugLand(p){const{d,q,by,x}=p,y=Math.min(p.y,G+10),m=arm32()*mul()**.62*q.d,r=q.r;ring(x,y,r,DRINKS[d].c,.35,14);puff(x,y,14,{wine:WINE,beer:FOAM,whiskey:FIRE}[d],{v:300,r:15,k:d=='beer'?'foam':undefined});Snd.play(d=='whiskey'?'fire':d=='beer'?'foam':'splash',.15);
 boom(x,y,r,m*(d=='wine'?.6:1),{lv:'g',by,...(d=='wine'?{wet:5,slow:.55,slowT:2.5,c:'#f0a0b8'}:d=='beer'?{brew:1,stun:.45,lift:.9,c:'#ffe88a'}:{fire:1,burn:2,c:'#ffb03c'})})}
function rollKeg(z,dt){const fy=G+14;if(z.y<fy||z.vy<0){z.vy+=1500*dt;z.y+=z.vy*dt;z.x+=z.s*150*dt;if(z.y>=fy){z.y=fy;if(z.vy>260){z.vy*=-.3;Snd.play('wall',.2);shake=Math.max(shake,5);puff(z.x,G+14,6,['#a8a0c0','#8a6352'],{v:160,r:10})}else z.vy=0}}else z.x+=z.s*430*dt;z.rot+=z.s*dt*7;
 if(!z.fire&&!raining()&&zones.some(q=>q.k=='fire'&&!q.lv&&Math.abs(q.x-z.x)<q.r*.8))light1(z);if(z.fire&&Math.random()<dt*40)parts.push({x:z.x+rnd(-24,24),y:z.y-rnd(20,70),vx:-z.s*rnd(40,140),vy:-rnd(60,160),g:-60,life:0,max:.5,r:rnd(10,20),c:pick(FIRE),k:'flame'});
 for(const e of en){if(e.dead||e.route=='t'||e.up||z.hit.has(e)||Math.abs(e.x-z.x)>e.w+44||z.y<G-90)continue;z.hit.add(e);if(!z.fire&&e.burn>0&&!raining())light1(z);const big=isBig(e);hurt(e,z.q.d*arm32()*mul()**.62*(z.fire?1.5:1),{by:z.by,knock:big?20:110,smash:1,lift:big||e.lift>0?0:.5,...(z.fire?{fire:1,burn:2}:{}),c:z.fire?'#ffb03c':undefined});Snd.play('punch',.08);puff(e.x,G-30,5,STARC,{v:220,r:10,k:'star'});z.p-=big?4:1;if(z.p<=0)break}
 if(z.p<=0||z.x<-90||z.x>WW+90||offPier(z)){z.max=0;puff(z.x,z.y-40,16,['#7d5330','#bf8d56','#55595a'],{v:380,r:13,k:'shard'});if(z.p<=0){Snd.play('wall',.1);if(z.q.boom){ring(z.x,z.y-30,z.q.boom,'#ff8a1e',.4,20);flash(z.x,z.y-40,520,'#ff8a1e',.4);puff(z.x,z.y-40,26,FIRE,{v:460,r:20,g:-80});shake=Math.max(shake,11);Snd.play('fire');boom(z.x,z.y-40,z.q.boom,z.q.d*1.3*arm32()*mul()**.62,{fire:1,burn:1.5,by:z.by,lv:'g',knock:60})}}}}
function light1(z){z.fire=1;Snd.play('whoomph',.3);flash(z.x,z.y-40,420,'#ff8a1e',.35);if(!S.found.fkeg){S.found.fkeg=1;say(z.x,z.y-140,'불통!',{c:'#ff9a3c',size:48,t:1.3})}}
// ---------- 무기 그리기 ----------
const JAR={1:[[190,56,.95]],2:[[190,56,1.1]],3:[[136,66,.86],[244,66,.86]]};
function drawArm(m,l){const k=armOf(m.id);if(k=='gun')return false;const u=gst[m.id]||{at:0},n=ARMPIC[k]+l,A=ART[n],s=k=='can'?.4:.44;g.save();g.fillStyle='#4a4046';g.strokeStyle=INK;g.lineWidth=4;rr(m.x-14,m.y-34,28,72,8);g.fill();g.stroke();g.translate(m.x+m.side*14,m.y);g.scale(m.side,1);
 if(k=='can'){g.rotate(-.14);const rc=Math.max(0,u.at)/.22*16;g.translate(-60-rc,-A[3]*s*.62);JAR[l].forEach(([x,y,z],i)=>{const D=DRINKS[S.gl[m.id][i]],q=S.gs[m.id][i]/CANSHOT,h=96*z*s,X=(x-A[0]-40*z)*s,Y=(y-A[1]+38*z)*s;if(q>0){g.fillStyle=D.c;g.fillRect(X,Y-h*q,80*z*s,h*q)}});g.drawImage(IMG[n],0,0,A[2]*s,A[3]*s)}
 else{const j=u.at>0?Math.sin(u.at*40)*3:0;g.translate(-46,-A[3]*s*.6+j);g.drawImage(IMG[n],0,0,A[2]*s,A[3]*s)}g.restore();
 if(k=='can'){(l==3?[0,1]:[0]).forEach(i=>im('i_'+S.gl[m.id][i],m.x+m.side*(26+i*44),m.y-104,.2,{c:1,alpha:S.gs[m.id][i]>0?1:.35}));if(u.dry&&Math.sin(T*6)>0)txt('술이 없어요',m.x+m.side*60,m.y+66,24,'#ff9a7a')}
 if(sel&&sel.gun==m.id){g.save();g.lineWidth=5;g.strokeStyle='#ffe07a88';g.setLineDash([20,14]);g.beginPath();g.moveTo(m.x+m.side*40,G+20);g.lineTo(m.x+m.side*1150,G+20);g.stroke();g.restore()}return true}
function drawKegs(){for(const z of zones)if(z.k=='keg'){shadow(z.x,G+18,44);im('keg'+z.l,z.x,z.y-42,.44,{c:1,rot:z.rot});if(z.fire)for(let i=0;i<3;i++)flame(z.x+(i-1)*24,z.y-46+Math.abs(i-1)*14,40);if(z.fire)lights.push({x:z.x,y:z.y-40,r:300,c:'#ff7a20',t:0,max:.03})}}
function drawSlug(p){g.fillStyle=DRINKS[p.d].c;for(let i=1;i<6;i++){const v=Math.max(0,p.t/p.dur-i*.035);g.globalAlpha=.55-i*.09;g.beginPath();g.arc(lerp(p.sx,p.tx,v),lerp(p.sy,p.ty,v)-Math.sin(v*3.14)*150,17-i*2,0,7);g.fill()}g.globalAlpha=1;g.strokeStyle=INK;g.lineWidth=4.6;g.beginPath();g.arc(p.x,p.y,18,0,7);g.stroke();g.fill();g.fillStyle='#ffffffaa';g.beginPath();g.arc(p.x-6,p.y-7,5,0,7);g.fill()}
