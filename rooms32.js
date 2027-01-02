// 방 새로 짜기 (v32). 방마다 하는 일은 하나, 눈에 보이게. 숫자는 R32에 모여 있어요.
const R32={
 dish:[14,10],cook:.3,heal:.3,fill:.2,quick:1.3,quickT:8,hot:1.35,      // 주방: 몇 초마다 한 접시, 안에 둔 친구 하나마다 빨라지는 정도, 먹으면 회복/필살/빨라짐/시간, 매운 요리의 공격
 show:[.2,.3],star:.1,                                                    // 무대: 공연하면 빨라지는 정도, 4단 이상이 서면 더
 ko:[3,4],rest:[4,6.4],restAll:4,                                         // 온천방: 쓰러진 친구가 일어나는 배수, 쉬는 배수
 belt:[20,14],up:.1,cap:5,crit:.2,                                        // 도장: 띠 하나에 몇 초, 띠마다 공격, 가장 많은 띠, 띠를 다 모으면 두 배로 때릴 확률
 fix:[.25,.35],at:.5,arm:[.25,.4],armMax:.8,guard:.75,                    // 공방: 한 시간에 한 번 고치는 양, 고치는 때, 벽 무기, 무기 공방, 철갑 공방
 pay:1.25,rate:.4,sweat:1.5,                                              // 이웃: 바+주방 술값, 바+무대 손님, 도장+온천 띠
 gift:22,                                                                 // 할머니와 소방관이 다시 도와줄 때까지
};
const ROOM32=['bar','kitchen','stage','onsen','gym','shop'];
Object.assign(ROOMS,{
 bar:{...ROOMS.bar,d:'손님 셋이 앉아 술을 사요',g:[392,458,524]},
 kitchen:{name:'주방',d:'싸우는 친구에게 요리를 날라요. 체력과 필살기가 차요',x:[96,446],g:[],light:['#ffb060',1]},
 stage:{...ROOMS.stage,d:'안에 둔 친구가 공연하면 밖의 친구들이 20% 빨라져요'},
 onsen:{...ROOMS.onsen,d:'쓰러진 친구가 세 배 빨리 일어나요. 여기서 8초 쉬면 나갈 때 큰 한 방'},
 gym:{...ROOMS.gym,d:'안에 둔 친구가 20초마다 띠를 따요. 띠마다 공격 10%'},
 shop:{name:'공방',d:'벽이 반으로 줄면 뚝딱 고쳐요. 벽 무기도 25% 세져요',x:[120,270],g:[],light:['#ffc880',1]},
});
Object.assign(RUP,{
 bar:{2:['등불 바','손님 자리가 넷이 돼요'],'3a':['긴 바','손님 자리가 다섯이 돼요'],'3b':['비밀 특실','여기 손님은 술값을 1.6배 내요']},
 kitchen:{2:['불 좋은 주방','10초마다 한 접시씩 나와요'],'3a':['큰 솥 주방','한 번에 두 접시씩 나와요'],'3b':['매운맛 주방','먹은 친구는 공격도 35% 세져요']},
 stage:{2:['별빛 무대','공연하면 30% 빨라져요'],'3a':['앙코르 무대','건배한 술기운이 1.5배 오래가요'],'3b':['자장가 무대','벽 가까이 온 적을 때때로 재워요']},
 onsen:{2:['등롱 온천','네 배 빨리 일어나고, 5초만 쉬어도 돼요'],'3a':['다 같이 온천','어느 방에서 쉬어도 온천처럼 빨라요'],'3b':['김 뿜는 온천','벽에 온 적이 젖고 느려져요']},
 gym:{2:['황금 도장','14초마다 띠를 따요'],'3a':['한 방 도장','띠를 다 모은 친구는 때때로 두 배로 때려요'],'3b':['오뚝이 도장','띠를 맨 친구는 한 시간에 한 번 바로 일어나요']},
 shop:{2:['큰 공방','더 많이 고치고, 벽 무기가 40% 세져요'],'3a':['철갑 공방','벽이 받는 피해가 25% 줄어요'],'3b':['무기 공방','벽 무기가 80% 세져요']},
});
Object.assign(RSEAT,{bar2:[330,398,466,534],bar3a:[292,354,416,478,540],bar3b:[330,400,464,528]});
// ---------- 이웃 ----------
const NB32=[['bar','kitchen','술값 +25%'],['bar','stage','손님이 더 자주'],['gym','onsen','띠를 1.5배 빨리']];
const near32=(c,f)=>[[c-1,f],[c+1,f],[c,f>0?f+1:f],[c,f>1?f-1:f]].filter(([a,b])=>a!=c||b!=f).map(q=>q.join(',')).filter(k=>S.rooms[k]);
const nbOf=k=>{const[c,f]=k.split(',').map(Number),r=S.rooms[k];return near32(c,f).filter(q=>NB32.some(n=>n.includes(r)&&n.includes(S.rooms[q])&&r!=S.rooms[q]))};
const nbHas=(k,o)=>nbOf(k).some(q=>S.rooms[q]==o),pairOn=(a,b)=>Object.keys(S.rooms).some(k=>S.rooms[k]==a&&nbHas(k,b));
const pay32=id=>{const k=id.split(':')[0];return S.rooms[k]=='bar'&&nbHas(k,'kitchen')?R32.pay:1};
const nb32txt=(r,c,f)=>NB32.filter(n=>n.includes(r)).map(n=>{const o=n[0]==r?n[1]:n[0],on=near32(c,f).some(q=>S.rooms[q]==o);return`<small class="nb32${on?' on':''}">${on?'지금 자리면 ':ROOMS[o].name+' 옆이면 '}${n[2]}</small>`}).join('');
// ---------- 안에 있는 친구 ----------
const inR=r=>S.an.filter(f=>{if(f.ko>0||f.mv||f.fly)return false;const p=pos(f);return p.ty=='r'&&p.room==r}),roomK=f=>(f.slot||'').split(':')[1],top32=f=>f.t.includes(3);
const stage32=()=>{const L=inR('stage');if(!L.length)return 1;return 1+R32.show[lv2('stage')?1:0]+(L.some(top32)?R32.star:0)};
const belt32=f=>1+R32.up*Math.min(f.belt||0,R32.cap);
const ko32=f=>(count('onsen')?R32.ko[lv2('onsen')?1:0]:1)*(tip28('h2')?1.25:1);
const rest32=p=>Math.max(p.room=='onsen'?R32.rest[lv2('onsen')?1:0]:1,isR('onsen3a')?R32.restAll:1);
const arm32=()=>(count('shop')?1+(isR('shop3b')?R32.armMax:R32.arm[lv2('shop')?1:0]):1)*(tip28('m1')?1.12:1);
const rooms32J=j=>{if(pairOn('bar','stage'))j.rate+=R32.rate;tips33J(j)};
// ---------- 옛 라운지는 주방으로 ----------
const fixRooms=s=>{if(!s||!s.rooms)return s;for(const k in s.rooms)if(s.rooms[k]=='lounge'){s.rooms[k]='kitchen';for(const g in s.guests||{})if(g.startsWith(k+':'))delete s.guests[g]}for(const g in s.guests||{}){const k=g.split(':')[0];if(s.rooms[k]!='bar')delete s.guests[g]}for(const f of s.an||[]){delete f.eat32;delete f.hot32;delete f.fast5;delete f.sh32}return s};
const r32_begin=begin;begin=function(s,...a){fixRooms(s);DISH.length=0;GC32={};r32_begin(s,...a);fixRooms(S)};
const r32_build=build;build=function(c,f,r){if(r=='lounge')r='kitchen';const n=S.built;r32_build(c,f,r);if(S.built==n)return;const k=c+','+f,q=nbOf(k);if(q.length){const t=NB32.filter(n=>n.includes(r)&&q.some(z=>n.includes(S.rooms[z]))).map(n=>n[2]).join(', ');banner(ROOMS[r].name+' 완성!',`이웃 보너스: ${t}`,{t:2.6});S.nbNew={k,t:0}}jobs()};
// ---------- 싸움 숫자에 얹기 ----------
const r32_st=st;st=function(f,T3){const s=r32_st(f,T3);if(T3)return s;if(f.eat32>T){s.cd/=R32.quick;if(f.hot32)s.dmg*=R32.hot}return s};
const r32_hurt=hurt;hurt=function(e,d,o={}){const f=o.by;if(f&&f.belt>=R32.cap&&isR('gym3a')&&!o.no32&&Math.random()<R32.crit){o={...o,no32:1};d*=2;if(!window.BOT&&!(f.cr32>T)){f.cr32=T+.8;say(e.x,e.y-e.h-30,'한 방!',{c:'#ffb43a',size:34,t:.7})}}return r32_hurt(e,d,o)};
const r32_wall=hitWall;hitWall=function(e,D){r32_wall(e,isR('shop3a')?D*R32.guard:D)};
const r32_ko=ko;ko=function(f){if((f.belt||0)>0&&isR('gym3b')&&f.up32!==hour32()){f.up32=hour32();const s=st(f),p=pos(f);f.hp=s.hp*.6;say(p.x,p.y-hOf(f)-20,'다시 일어나!',{c:'#ffe07a',size:36,t:1.2});ring(p.x,p.y-60,220,'#ffe07a',.5,18);Snd.play('evolve');return}r32_ko(f)};
const hour32=()=>S.night+':'+(S.endless?'e'+S.endless:S.hour);
const r32_merge=merge5;merge5=function(L,f){const b=Math.max(0,...L.map(q=>q.belt||0));const r=r32_merge(L,f);f.belt=b;return r};
// ---------- 요리 ----------
const DISH=[];
const eats=()=>S.an.filter(f=>!inside(f)&&!f.ko&&!f.mv&&!f.fly&&!(f.away>0)&&!DISH.some(d=>d.f==f)&&!(f.eat32>T+R32.quickT*.5));
function pickEat(){const L=eats();if(!L.length)return null;const v=f=>{const s=f.max||st(f).hp,hurtU=1-Math.min(1,f.hp/s),U=ultOf(f);return hurtU*1.4+(U&&(f.u||0)<1?.5+(f.u||0)*.4:0)+Math.random()*.15};return L.sort((a,b)=>v(b)-v(a))[0]}
function eat32(f,hot){const s=st(f),p=pos(f);f.hp=Math.min(s.hp,f.hp+s.hp*R32.heal);if(ultOf(f))f.u=Math.min(1,(f.u||0)+R32.fill);f.eat32=T+R32.quickT;f.hot32=hot;f.at=Math.max(f.at,.2);S.st.dish=(S.st.dish||0)+1;if(window.BOT)return;say(p.x,p.y-hOf(f)-14,hot?'후끈!':'냠!',{c:hot?'#ff9a5a':'#c8f0a0',size:30,t:.8});puff(p.x,p.y-hOf(f)*.6,6,['#fff3cf','#ffd23c'],{v:120,r:9,k:'star'});Snd.play('gulp',.3)}
function cook32(dt){S.kt=S.kt||{};for(const k in S.rooms){if(S.rooms[k]!='kitchen')continue;const L=Math.min(3,rlv(k)),n=S.an.filter(f=>inside(f)&&!f.ko&&!f.mv&&roomK(f)==k).length,per=R32.dish[L>1?1:0]/(1+R32.cook*n);S.kt[k]=Math.min(1,(S.kt[k]||0)+dt/per);if(S.kt[k]<1||!en.some(e=>!e.dead))continue;const[c,f]=k.split(',').map(Number),hot=rv(k)=='kitchen3b';let did=0;for(let i=0;i<(rv(k)=='kitchen3a'?2:1);i++){const q=pickEat();if(!q)break;did=1;if(window.BOT)eat32(q,hot);else DISH.push({f:q,hot,t:-i*.12,x:colX(c)+262,y:topY(f)+170})}if(did){S.kt[k]=0;Snd.play('pick',.2)}}
 for(let i=DISH.length-1;i>=0;i--){const d=DISH[i];d.t+=dt/.75;if(d.t>=1){DISH.splice(i,1);if(S.an.includes(d.f)&&!d.f.ko&&!inside(d.f))eat32(d.f,d.hot)}}}
// ---------- 시간마다 ----------
function train32(dt){const L=lv2('gym')?1:0;for(const f of inR('gym')){if((f.belt||0)>=R32.cap)continue;f.bt=(f.bt||0)+dt/R32.belt[L]*(nbHas(roomK(f),'onsen')?R32.sweat:1);if(f.bt>=1){f.bt=0;f.belt=(f.belt||0)+1;const p=pos(f);if(!window.BOT){say(p.x,p.y-hOf(f)-10,f.belt>=R32.cap?'검은 띠!':'띠 하나 더!',{c:'#ffe07a',size:32,t:1.2});puff(p.x,p.y-70,10,STARC,{v:220,r:11,k:'star'});Snd.play('done')}}}}
function shop32(){if(!count('shop')||!N||N.clear>0||S.wall<=0||S.wall>wallMax()*R32.at||S.fx32===hour32())return;S.fx32=hour32();const v=wallMax()*R32.fix[lv2('shop')?1:0];S.wall=Math.min(wallMax(),S.wall+v);if(window.BOT)return;banner('뚝딱뚝딱!',`공방이 벽을 ${Math.round(v)} 고쳤어요`,{t:1.8});Snd.play('wall');setTimeout(()=>Snd.play('wall'),160);setTimeout(()=>Snd.play('wall'),320);const X=ext(1);if(X)for(const x of X)for(let i=0;i<14;i++)parts.push({x:x+rnd(-30,30),y:G-rnd(0,420),vx:rnd(-160,160),vy:-rnd(60,260),g:700,life:0,max:.9,r:rnd(8,16),c:pick(['#bf8d56','#7d5330','#e8d8b0']),k:'shard',a:rnd(6),va:rnd(-8,8)})}
const r32_step=stepRooms;stepRooms=function(dt){r32_step(dt);if(!N||demo||over)return;train32(dt);if(N.clear>0)return;cook32(dt);shop32()};
// ---------- 할머니와 소방관: 가끔, 크게 ----------
let GC32={};const r32_gift=gift;gift=function(m,p){if(m==1||m==8){if(GC32[m]>T)return addToast(.05);GC32[m]=T+R32.gift}r32_gift(m,p)};
function gran32(p){S.wall=Math.min(wallMax(),S.wall+22*wallS());const L=S.an.filter(f=>!inside(f)&&!f.ko).sort((a,b)=>a.hp/(a.max||st(a).hp)-b.hp/(b.max||st(b).hp)),f=L[0];if(!f)return;const s=st(f);f.hp=Math.min(s.hp,f.hp+s.hp*.6);const q=pos(f);if(!window.BOT){puff(q.x,q.y-hOf(f)*.6,9,['#ff9ab0','#ffd0dc'],{v:130,r:11,k:'foam'});say(q.x,q.y-hOf(f)-16,'따끈해졌다',{c:'#ffb8c8',size:30,t:1.1})}}
// 보호막은 막 생겼을 때와 맞을 때만 크게, 평소에는 발밑의 작은 방패로
const r32_stepA=stepA;stepA=function(f,dt){const o=f.shO||0;r32_stepA(f,dt);if(f.shield>o+8)f.sh32=T+.55;f.shO=f.shield};
function shield32(f,x,y){if(f.hurt>.02||f.sh32>T)return false;const k=Math.max(1,.6/cam.z)*17,X=x+Math.min(70,bodyOf(f)*.45),Y=y-k*.9;g.save();g.translate(X,Y);g.scale(k/16,k/16);g.beginPath();g.moveTo(0,-16);g.lineTo(13,-11);g.lineTo(13,0);g.quadraticCurveTo(12,12,0,18);g.quadraticCurveTo(-12,12,-13,0);g.lineTo(-13,-11);g.closePath();g.lineWidth=4;g.strokeStyle=INK;g.stroke();g.fillStyle='#8fdcff';g.fill();g.fillStyle='#ffffffaa';g.beginPath();g.moveTo(0,-11);g.lineTo(-8,-8);g.lineTo(-8,0);g.quadraticCurveTo(-7,7,0,12);g.closePath();g.fill();g.restore();return true}
// 물결은 겹치면 하나만 또렷하게
const wave32=z=>zones.some(q=>q!==z&&q.k=='wave'&&q.s==z.s&&q.t>z.t&&Math.abs(q.x-z.x)<320)?.22:.72;
// ---------- 그리기 ----------
const BELTC=['#f4f0e4','#ffd23c','#5ac06a','#4a9ae0','#2a2430'];
function drawBelt(f){const n=Math.min(f.belt||0,R32.cap);if(!n&&!(inside(f)&&f.bt>0)||f.mv)return;const p=pos(f),inn=inside(f);if(!inn&&!(sel&&sel.f==f)&&!(f.be32>T))return;const k=Math.max(1,.6/cam.z),w=15*k,x0=p.x-w*R32.cap/2,y=inn?p.y-Math.min(hOf(f),200)-15*k:p.y+18*k;g.save();g.lineWidth=4*k;g.strokeStyle=INK;for(let i=0;i<R32.cap;i++){rr(x0+i*w+1,y,w-3*k,9*k,3*k);g.stroke();g.fillStyle=i<n?BELTC[i]:'#5a4a40';g.fill();if(i==n&&inn&&f.bt>0){g.fillStyle='#ffe9a0';g.fillRect(x0+i*w+1,y,(w-3*k)*f.bt,9*k)}}g.restore()}
const r32_drawA=drawA;drawA=function(f){r32_drawA(f);if(NOSH||!started||!S||demo||!S.an.includes(f))return;drawBelt(f);if(f.eat32>T&&!inside(f)&&!f.ko&&Math.random()<.10&&!paused){const p=pos(f);parts.push({x:p.x+rnd(-40,40),y:p.y-hOf(f)*rnd(.4,.9),vx:0,vy:-50,g:0,life:0,max:.7,r:rnd(5,9),c:f.hot32?'#ff8a3a':'#ffe27a',k:'star'})}};
function plate32(x,y,k,hot,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);im(hot?'d32_hot':'d32_soup',0,0,.5,{c:1});g.restore()}
function note32(x,y,k,c,a){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(k,k);g.lineJoin='round';for(const[w,cl]of[[9,INK],[0,c]]){g.strokeStyle=cl;g.fillStyle=cl;g.lineWidth=w||4;g.beginPath();g.ellipse(-6,10,7,5.5,-.4,0,7);if(w)g.stroke();g.fill();g.beginPath();g.moveTo(0,9);g.lineTo(0,-16);g.quadraticCurveTo(4,-8,12,-6);g.lineWidth=w?12:4.5;g.stroke()}g.restore()}
function hint32(k,s){const[c,f]=k.split(',').map(Number);const x=colX(c)+RW/2,y=topY(f)+150+Math.sin(T*3)*3;plk(g,'plank2',x-172,y-27,344,54);txt(s,x,y,28,'#fff3cf')}
const r32_front=drawFront;drawFront=function(){r32_front();if(!started||demo||!S)return;const calmT=!N||N.clear>0;
 for(const k in S.rooms){const r=S.rooms[k],[c,f]=k.split(',').map(Number),x=colX(c),y=topY(f);if(!vis(x+RW/2)||S.grow&&S.grow.k==k)continue;
  const has=S.an.some(q=>inside(q)&&!q.mv&&roomK(q)==k&&!q.ko);
  if(r=='kitchen'&&N&&!calmT){const u=(S.kt||{})[k]||0,X=x+262,Y=y+196;if(u>.05)plate32(X,Y-6*u,.35+.55*u,rv(k)=='kitchen3b');g.save();g.lineWidth=5.9;g.strokeStyle=INK;g.beginPath();g.arc(X,Y,43,-1.57,4.71);g.globalAlpha=.55;g.stroke();g.globalAlpha=1;g.lineWidth=6;g.strokeStyle=u>=1?'#8fe05a':'#ffd23c';g.beginPath();g.arc(X,Y,43,-1.57,-1.57+6.28*u);g.stroke();g.restore()}
  if(r=='stage'){if(has&&N&&!calmT)for(let i=0;i<3;i++){const u=(T*.42+i/3)%1;note32(x+130+i*130+Math.sin(u*6+i)*22,y+190-u*150,1.5,['#ffe07a','#ff9ad0','#9fe8ff'][i],Math.sin(u*3.14))}else if(!has&&calmT&&S.coach>=5)hint32(k,'공연할 친구를 넣어 주세요')}
  if(r=='gym'&&!has&&calmT&&S.coach>=5)hint32(k,'훈련할 친구를 넣어 주세요');
  for(const q of nbOf(k)){const[a,b]=q.split(',').map(Number);if(a<c||a==c&&b<f)continue;const X=a>c?x+RW:x+RW/2,Y=a>c?y+58:y,pu=1+.05*Math.sin(T*2.4);im('link32',X,Y,.36*pu,{c:1})}}
 for(const d of DISH){if(d.t<0)continue;const p=pos(d.f),u=d.t,X=lerp(d.x,p.x,u),Y=lerp(d.y,p.y-hOf(d.f)*.55,u)-Math.sin(u*3.14)*190;for(let i=1;i<4;i++){const v=Math.max(0,u-i*.05);g.globalAlpha=.3-i*.07;g.fillStyle='#fff3cf';g.beginPath();g.arc(lerp(d.x,p.x,v),lerp(d.y,p.y-hOf(d.f)*.55,v)-Math.sin(v*3.14)*190,18-i*3,0,7);g.fill()}g.globalAlpha=1;plate32(X,Y,1,d.hot,Math.sin(u*9)*.18)}};
// 방 창: 지금 하는 일을 한 줄로
function state32(k){const r=S.rooms[k],L=S.an.filter(f=>inside(f)&&!f.ko&&roomK(f)==k),nm=L.map(f=>FRIENDS[f.k].name).join(', ');let s='';if(r=='stage')s=L.length?`지금 ${nm} 공연 중. 밖의 친구들이 ${Math.round((stage32()-1)*100)}% 빨라요`:'지금은 비어 있어요. 친구를 넣으면 공연이 시작돼요';if(r=='gym')s=L.length?`지금 ${L.map(f=>`${FRIENDS[f.k].name} 띠 ${f.belt||0}개`).join(', ')}`:'지금은 비어 있어요. 친구를 넣으면 훈련해요';if(r=='kitchen')s=L.length?`${nm} 덕분에 요리가 ${Math.round(R32.cook*L.length*100)}% 빨라요`:'친구를 넣으면 요리가 더 빨리 나와요';if(r=='shop')s=S.fx32===hour32()&&N&&!N.clear?'이번 시간에는 벌써 고쳤어요':'벽을 고칠 준비가 됐어요';const nb=NB32.filter(n=>n.includes(r)&&nbHas(k,n[0]==r?n[1]:n[0])).map(n=>n[2]);return(s?`<p class="st32">${s}</p>`:'')+(nb.length?`<p class="nb32 on">이웃 보너스: ${nb.join(', ')}</p>`:'')}
// 동물 창: 띠
const r32_panel=panel;panel=function(){r32_panel();if(!sel||!sel.f||!(sel.f.belt>0))return;const h=$('#panel .hd .io');if(h)h.insertAdjacentHTML('beforeend',`<span class="fk3"><b>띠 ${sel.f.belt}</b>공격 +${Math.round((belt32(sel.f)-1)*100)}%</span>`)};
