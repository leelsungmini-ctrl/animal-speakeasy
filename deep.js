// 땅속 동네: 세 층의 굴, 굴 파기, 어둠과 불빛, 묻혀 있는 것, 발파, 밤마다의 규칙. 숫자와 글은 deep_data.js에 있어요.
// 굴의 층은 dl로 적어요: 1=윗굴, 0=가운데 굴, -1=아랫굴(옛 땅굴 자리). 적과 자리에 모두 dl이 붙어요
const DP=()=>TOWN==3;
const DLV=[0,1,-1],dfl=l=>l>0?G-DEEP.UP:l<0?G+306:G,dcl=l=>l>0?G-DEEP.UP-338:l<0?G+44:G-372; // 굴의 바닥과 천장
const lvlAt=y=>y<G-345?1:y>G+62?-1:0,dlo=o=>o.dl||0,dkey=(l,s)=>l+':'+s;
const isOpen=(l,s)=>!l||!!(S&&S.dug&&S.dug[dkey(l,s)]),wallD=s=>s>0?RX():LX,outD=(x,s)=>(x-wallD(s))*s;
const FXD=1200,PLUGD=250; // 묻힌 것이 있는 곳, 막힌 굴의 팻말 자리 (벽에서 잰 거리)
let DG=null;const newDG=()=>({cd:DEEP.blast.first,L:[],bl:null,rub:[],qt:15,qk:null,gas:[],gt:6,gx:{},lan:[],all:0});
const closedT=()=>[1,-1].flatMap(l=>[1,-1].map(s=>[l,s])).filter(([l,s])=>!isOpen(l,s)),openT=()=>DLV.flatMap(l=>[1,-1].map(s=>[l,s])).filter(([l,s])=>isOpen(l,s));
const digCost=()=>DEEP.cost[Math.min(S.digN||0,DEEP.cost.length-1)],buryOf=(l,s)=>(S.bury||{})[dkey(l,s)];
const inT=(l,s)=>en.filter(e=>!e.dead&&!e.bore&&dlo(e)==l&&e.side==s);
// ---------- 자리 ----------
const d_slots=slots;slots=function(){const o=d_slots();if(!DP())return o;const L=o.filter(s=>s.ty!='u'&&(s.ty!='t'||isOpen(-1,s.side)));for(const s of L)if(s.ty=='t')s.dl=-1;for(const s of[1,-1])if(isOpen(1,s))for(let i=0;i<NT;i++)L.push({id:`h:${s}:${i}`,ty:'s',side:s,dl:1,x:wallD(s)+s*(110+i*145),y:dfl(1)+16,f:0});return L};
const d_ext=ext;ext=function(f){return DP()?[LX,RX()]:d_ext(f)};
const d_mounts=mounts;mounts=function(){const L=d_mounts();return DP()?L.filter(m=>m.f==1):L};
// 윗굴의 자리 간격은 가운데 굴과 따로 재요
const CROWDH={1:1,'-1':1};
const d_lay=layout;layout=function(dt){if(!DP()||!S||!S.an)return d_lay(dt);const A=SLA,P=SL,up=(A.length?A:SL).filter(s=>s.id[0]=='h');if(up.length){if(A.length)SLA=A.filter(s=>s.id[0]!='h');SL=SL.filter(s=>s.id[0]!='h')}try{d_lay(dt)}finally{SLA=A;SL=P}
 const q=dt==null?1:Math.min(1,dt*7);for(const s of[1,-1]){const L=up.filter(o=>o.side==s);if(!L.length)continue;let c=38+(S.spots&&S.spots['lift:'+s]?190:0);const X=L.map(o=>{const f=at(o.id),h=f?Math.max(72,sizeOf(f.k,f.t).w*.42):72;c+=h;const x=c;c+=h;return x}),z0=Math.min(1,STMAX[3]/c),cr=Math.max(.8,z0);CROWDH[s]+=(cr-CROWDH[s])*q;L.forEach((o,i)=>{o.x+=(wallD(s)+s*X[i]*z0-o.x)*q})}};
const d_fit=fitOf;fitOf=function(f){if(!DP())return d_fit(f);const p=SM[f.slot];if(!p||p.fit||p.ty=='r'||p.ty=='k')return d_fit(f);const z=sizeOf(f.k,f.t),w=p.id[0]=='h'?CROWDH[p.side]:d_fit(f);return Math.min(w,(p.ty=='t'?236:p.dl?312:338)/z.h)};
const DEEPSPOT=['lift','post','cart'];
const d_sites=sites;sites=function(){if(!DP())return d_sites();const o=[];for(const s of[-1,1]){o.push('lift:'+s);for(const l of[0,1])if(isOpen(l,s))o.push('post:'+s*(l+1),'cart:'+s*(l+1))}return o};
const d_geo=geo;geo=function(id){const k=spK(id),n=spN(id);if(k!='post'&&k!='cart')return d_geo(id);const s=Math.sign(n),l=Math.abs(n)>1?1:0,x=wallD(s)+s*(k=='post'?860:1010),y=dfl(l);return k=='post'?{side:s,dl:l,ax:x,ay:y+10,x:x-s*24,y:y-116}:{side:s,dl:l,ax:x,ay:y+12,x,y:y-46}};
const d_addEx=addEx;addEx=function(){d_addEx();if(!DP()||!S||!S.an)return;for(const id in SP()){const o=SM['x:'+id];if(o&&o.geo&&o.geo.dl!=null){o.dl=o.geo.dl;o.x=o.geo.x;o.run=null}}};
// ---------- 층을 구분하기 ----------
const d_seen=seen;seen=function(e,p){if(!DP())return d_seen(e,p);if(e.bore||dlo(e)!=lvlAt(p.y))return false;return e.li!==false};
const d_near=near;near=(x,y,r,lv)=>{const L=d_near(x,y,r,lv);if(!DP()||demo)return L;const q=lvlAt(y);return L.filter(e=>dlo(e)==q&&!e.bore)};
const only=(l,fn)=>{const A=en,B=A.filter(e=>dlo(e)==l&&!e.bore&&e.li!==false);en=B.slice();try{return fn()}finally{const add=en.filter(e=>!B.includes(e));en=add.length?[...A,...add]:A}};
const d_can=stepCan;stepCan=function(...a){return DP()?only(0,()=>d_can(...a)):d_can(...a)};
const d_keg=rollKeg;rollKeg=function(...a){return DP()?only(0,()=>d_keg(...a)):d_keg(...a)};
const d_throw=throwDrink;throwDrink=function(k,x,y){if(DP()){const s=x>CX?1:-1;let l=lvlAt(y);if(!isOpen(l,s))l=0;const n=shots.length,e=near(x,Math.min(y,dfl(l)-60),130)[0];d_throw(k,x,l<0?G+322:G);const q=shots[n];if(q){q.tx=e?e.x:x;q.ty=e?e.y:dfl(l)+8;q.lv=l<0?'t':null}return}return d_throw(k,x,y)};
// ---------- 불빛 ----------
// 어둠 속의 적은 쏠 수 없어요. 불빛은 술집 앞, 밖에 있는 친구, 등불, 불붙은 것, 버섯과 용암에서 나와요
function lampsOn(){const Q=DEEP.light,L=[],add=(x,l,r,c,a,y)=>L.push({x,l,r,c:c||'#ffcf8a',a:a??.95,y:y??dfl(l)-110});if(!S||!S.an)return L;const out=(NIGHTS[S.night].rules||[]).includes('out')&&!S.endless;
 for(const[l,s]of openT()){add(wallD(s),l,out?Q.out:Q.door,'#ffc070',out?.6:1);const b=l&&buryOf(l,s),x=wallD(s)+s*FXD;if(b=='gem')for(let i=0;i<4;i++)add(wallD(s)+s*(300+i*430),l,430,'#8adcf0',.8);if(b=='shr')add(x,l,Q.shr,'#7ae0c0',.9);if(b=='mag')add(x,l,Q.mag,'#ff8a3a',1)}
 for(const f of S.an){if(inside(f)||f.ko||f.mv)continue;const p=pos(f);let r=Q.me,c='#ffe0b0';if(f.k=='bat')r=st(f).light;else if(f.buff&&f.buff.k=='whiskey')r=Q.fed,c='#ffb060';add(p.x,p.dl??lvlAt(p.y),r,c,f.k=='bat'?1:.6,p.y-90)}
 for(const id in S.spots||{}){if(spK(id)!='post')continue;const q=geo(id);add(q.ax+q.side*96,q.dl,Q.lamp,'#ffd890',1,q.ay-250)}
 for(const e of en)if(!e.dead&&e.k=='sin'&&!e.bore)add(e.x,dlo(e),Q.sin,'#ffe0a0',.8,e.y-e.h*.8);
 for(const q of DG.lan)add(q.x,q.l,Q.sin,'#ffc878',Math.min(1,q.t));for(const z of zones)if(z.k=='fire')add(z.x,lvlAt(z.y-20),340,'#ff8a2a',.8);return L}
const litAt=(x,l,s)=>DG.all>0||l&&buryOf(l,s)=='gem'&&isOpen(l,s)||DG.L.some(q=>q.l==l&&Math.abs(x-q.x)<q.r);
// ---------- 굴 파기 ----------
function digOpen(l,s,mine){if(isOpen(l,s))return;const k=dkey(l,s);S.dug=S.dug||{};S.dug[k]=1;reslot();rockC=null;const x=wallD(s)+s*(PLUGD+80),y=dfl(l)-120;Snd.play('wall');Snd.play('foam');Snd.play('burst');shake=22;for(let i=0;i<5;i++)puff(wallD(s)+s*(200+i*300),y+rnd(-40,40),14,['#6b5a72','#4d4058','#8a7a90','#c9b8a0'],{v:460,r:24,k:'shard',t:1.2,g:900});puff(x,y,30,['#c9b8a0','#8a7a90'],{v:420,r:34,k:'foam',t:1.2});flash(x,y,900,'#ffe0a0',.6);
 const b=BURY[buryOf(l,s)];for(const e of en)if(e.bore&&dlo(e)==l&&e.side==s){e.bore=0;e.stun=Math.max(e.stun,.4);puff(e.x,e.y-60,14,['#6b5a72','#8a7a90'],{v:320,r:16,k:'shard'})}
 if(b)banner(b.n+'!',b.d,{t:3});if(buryOf(l,s)=='gem'){S.coins+=DEEP.gem;say(x,y-60,'+'+DEEP.gem,{c:'#8adcf0',size:54,t:1.6})}
 if(mine){S.digN=(S.digN||0)+1;S.st.dig=(S.st.dig||0)+1;if(!window.BOT){cam.tx=CX+s*520;cam.ty=clamp(dfl(l)-40,900,1500)}}else S.st.dug=(S.st.dug||0)+1;jobs();ui()}
function digGo(l,s){const[c,w]=digCost();if(isOpen(l,s))return false;if(S.coins<c)return no(`오렌지가 ${c-Math.floor(S.coins)} 모자라요`),false;if(S.ing.wood<w)return no(`나무가 ${w-S.ing.wood} 모자라요`),false;S.coins-=c;S.ing.wood-=w;digOpen(l,s,1);return true}
const plugAt=(l,s)=>({x:wallD(s)+s*PLUGD,y:dfl(l)});
const d_click=vetClick;vetClick=function(x,y){if(DP()&&started&&!over&&!pickM)for(const[l,s]of closedT()){const p=plugAt(l,s);if(Math.abs(p.x-x)<190&&y<p.y+30&&y>p.y-300){digGo(l,s);return true}}return d_click(x,y)};
// ---------- 저장과 이어 가기 ----------
const newBury=()=>{const L=Object.keys(BURY).sort(()=>Math.random()-.5);return{'1:1':L[0],'1:-1':L[1],'-1:1':L[2],'-1:-1':L[3]}};
const d_begin=begin;begin=function(s,o){DG=newDG();rockC=null;for(const k in EXO)delete EXO[k];if(townOf(s.night||0)==3&&!s.bury)s.bury=newBury();d_begin(s,o);if(DP()){en=[];DG.L=lampsOn()}};
const d_carry=carryOf;carryOf=function(){const c=d_carry();if(c&&DP())Object.assign(c,{dug:{...S.dug},bury:{...S.bury},digN:S.digN||0});return c};
const d_apply=applyCarry;applyCarry=function(s,r){const c=r.carry;if(c&&c.bury)Object.assign(s,{dug:{...c.dug},bury:{...c.bury},digN:c.digN});d_apply(s,r)};
// ---------- 적의 길 ----------
const FOES3={}; // 나올 때 한 번 하는 일
function pathFor(s){const L=DLV.filter(l=>isOpen(l,s)),w=L.map(l=>l?DEEP.side:1);let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++)if((r-=w[i])<=0)return L[i];return 0}
function setLv(e,l){e.dl=l;e.route=l<0?'t':'g';e.y=l<0?G+322+rnd(-6,8):dfl(l)+rnd(4,28);return e}
const d_spawn=spawn;spawn=function(k,side,c){if(!DP()||demo)return d_spawn(k,side,c);if(k=='dking')return callDrill(side);const e=d_spawn(k,side,0);if(!e||e.dead)return e;const pot=/^potato/.test(k);let l=pot?-1:pathFor(side);if(k=='uong'){const C=closedT().filter(q=>q[1]==side);if(C.length)l=pick(C)[0]}setLv(e,l);e.li=false;
 if(!isOpen(l,side)){e.bore=1;e.x=side>0?WW-60:60}if(FOES3[k])FOES3[k](e);return e};
// 막힌 굴을 스스로 뚫고 오기: 바위 속에서는 맞지 않아요
function boreStep(e,dt){e.ph+=dt*6;e.x-=e.side*(e.k=='uong'?200:165)*dt;if(Math.random()<dt*9){puff(e.x-e.side*60,e.y-rnd(30,170),2,['#6b5a72','#4d4058'],{v:180,r:14,k:'shard',g:700});if(vis(e.x))shake=Math.max(shake,2)}if(outD(e.x,e.side)<620){const l=dlo(e);digOpen(l,e.side);talk(e,'뚫었다!');say(e.x,e.y-e.h-60,'쿵!',{c:'#ffb070',size:56,t:1.2})}}
const rubOf=e=>DG.rub.find(r=>r.l==dlo(e)&&r.s==e.side&&outD(e.x,e.side)>r.d-60&&outD(e.x,e.side)<r.d+150);
const d_step=stepEnemy;stepEnemy=function(e,dt){if(!DP()||demo)return d_step(e,dt);if(e.bore)return boreStep(e,dt);const x0=e.x,l=dlo(e),s=e.side,b=l?buryOf(l,s):null,m=ENEMY[e.k].fix;let q=1;
 if(b=='shr'&&!m)q=DEEP.shr.slow;if(l<0&&(NIGHTS[S.night].rules||[]).includes('flood')&&!S.endless){q*=.72;if((e.fl2||0)<T){e.fl2=T+4;e.wet=Math.max(e.wet,3.5)}}
 if(b=='spr'&&(e.fl2||0)<T&&outD(e.x,s)<FXD+60){e.fl2=T+4.5;e.wet=Math.max(e.wet,4);puff(e.x,e.y-e.h*.6,5,['#7fc8f0','#e8f8ff'],{v:180,r:9,k:'bubble'})}
 if(b=='mag'&&!m&&(e.mg||0)<T&&Math.abs(outD(e.x,s)-FXD)<DEEP.mag.r){e.mg=T+3;e.burn=Math.max(e.burn,DEEP.mag.burn);hurt(e,22*M6(),{fire:1,burn:DEEP.mag.burn,c:'#ffb03c'});if(e.dead)return}
 e.sp*=q;d_step(e,dt);e.sp/=q;if(!e.dead&&!m&&!e.jp&&rubOf(e)&&(x0-e.x)*s>0){e.x=x0;e.ph+=dt}};
// ---------- 발파: 가장 붐비는 굴을 한꺼번에 ----------
const crowdT=()=>openT().map(([l,s])=>({l,s,n:inT(l,s).filter(e=>outD(e.x,s)<1650).reduce((a,e)=>a+(isBig(e)?3:1)+.02*Math.min(20,e.hp/20),0)})).sort((a,b)=>b.n-a.n)[0];
function blastGo(){if(!DP()||!N||N.clear||over||paused)return false;if(DG.cd>0)return no(`${Math.ceil(DG.cd)}초 뒤에 터뜨릴 수 있어요`),false;const q=crowdT();if(!q||!q.n)return no('굴에 적이 들어오면 눌러요'),false;DG.cd=DEEP.blast.cd;DG.bl={...q,t:0};S.st.tnt=(S.st.tnt||0)+1;Snd.play('charge');banner('발파!','',{t:1});if(!window.BOT&&!PH)0;return true}
function quakeDown(l,s,d,D,own){const x=wallD(s)+s*DEEP.rubAt,y=dfl(l);Snd.play('burst');Snd.play('wall');Snd.play('foam');shake=30;hitstop=.06;for(let i=0;i<7;i++){const X=wallD(s)+s*(150+i*230);puff(X,dcl(l)+50,10,['#6b5a72','#4d4058','#8a7a90'],{v:300,r:26,k:'shard',t:1.3,g:1400});if(own){ring(X,y-90,210,'#ffb050',.45,20);puff(X,y-90,12,FIRE,{v:460,r:20})}}flash(x,y-120,1300,own?'#ffb050':'#c9b8d8',.5);
 for(const e of inT(l,s)){if(outD(e.x,s)<-40)continue;const k=S.st.kills;hurt(e,D*M6(),{stun:d.stun||1,knock:d.knock||60,smash:1,blast:own?1:0});if(own&&e.dead)S.st.blast=(S.st.blast||0)+1}DG.rub=DG.rub.filter(r=>r.l!=l||r.s!=s);DG.rub.push({l,s,d:DEEP.rubAt,t:d.rub,m:d.rub})}
addEventListener('keydown',e=>{if((e.key=='q'||e.key=='Q'||e.key=='ㅂ')&&started&&!e.repeat&&!paused&&DP())blastGo()});
// ---------- 매 순간 ----------
function deepStep(dt){const R=S.endless?[]:NIGHTS[S.night].rules||[],on=N&&!N.clear&&!over;DG.L=lampsOn();DG.all=Math.max(0,DG.all-dt);for(const e of en)e.li=e.burn>0||litAt(e.x,dlo(e),e.side)||!!ENEMY[e.k].fix&&dlo(e)==0&&DG.L.some(q=>q.l==dlo(e)&&Math.abs(e.x-q.x)<q.r+120);
 for(const r of DG.rub)r.t-=dt;DG.rub=DG.rub.filter(r=>r.t>0);for(const q of DG.lan)q.t-=dt;DG.lan=DG.lan.filter(q=>q.t>0);
 for(const[l,s]of openT()){if(buryOf(l,s)!='shr'||!l)continue;for(const f of S.an){const p=pos(f);if(!inside(f)&&!f.ko&&(p.dl||0)==l&&p.side==s)f.hp=Math.min(f.max||999,f.hp+(f.max||200)*DEEP.shr.heal*dt)}}
 if(DG.cd>0&&on)DG.cd-=dt*(1+(J.tnt||0));if(DG.bl){DG.bl.t+=dt;if(DG.bl.t>=DEEP.blast.fuse){const b=DG.bl;DG.bl=null;quakeDown(b.l,b.s,DEEP.blast,DEEP.blast.d,1)}}
 if(!on)return;const any=en.some(e=>!e.dead);
 // 처음 한 번씩만 알려 주는 말
 if(!window.BOT&&!bn&&S.night==DEEPN[0]){const tip=(q,a)=>{if(!S.found[q]&&!(trip.book||{})[q]){S.found[q]=1;learn(q);bn={a,b:'',t:0,max:4.2,sm:1};return true}};if(en.some(e=>!e.li&&outD(e.x,e.side)<900)&&tip('dp1','어두운 곳의 적은 못 쏴요. 불빛까지 기다려요'));else if(N.t>14&&S.coins>=digCost()[0]&&closedT().length==4&&tip('dp2','막힌 굴의 팻말을 누르면 새 굴을 파요'));else if(DG.cd<=0&&en.length>4&&tip('dp3','빨간 상자를 누르면 붐비는 굴을 터뜨려요'));}
 if(DG.qk){const k=DG.qk;k.t+=dt;if(k.t>.2&&!k.a){k.a=1;Snd.play('roots');say(wallD(k.s)+k.s*620,dfl(k.l)-250,'우르르르',{c:'#d8c8e8',size:44,t:1.4})}shake=Math.max(shake,3);if(k.t>1.7){DG.qk=null;quakeDown(k.l,k.s,DEEP.quake,DEEP.quake.d,0);for(const f of S.an){const p=pos(f);if(!inside(f)&&!f.ko&&!f.mv&&(p.dl||0)==k.l&&p.side==k.s&&Math.random()<.5)hitF(f,DEEP.quake.hit*hard())}}}
 else if((R.includes('quake')||S.endless)&&any&&(DG.qt-=dt)<=0){DG.qt=rnd(...DEEP.quake.every);const[l,s]=pick(openT());DG.qk={l,s,t:0}}
 if(R.includes('gas')&&any&&(DG.gt-=dt)<=0&&DG.gas.length<4){DG.gt=rnd(5,8);const[l,s]=pick(openT());DG.gas.push({l,s,x:wallD(s)+s*rnd(500,1300),t:0,ph:rnd(6)})}
 for(const q of DG.gas){q.t+=dt;q.x+=Math.sin(q.t*.4+q.ph)*26*dt;if(q.t>22)q.dead=1;if(!q.dead&&(en.some(e=>!e.dead&&e.burn>0&&dlo(e)==q.l&&Math.abs(e.x-q.x)<130)||zones.some(z=>z.k=='fire'&&lvlAt(z.y-20)==q.l&&Math.abs(z.x-q.x)<z.r+90)))gasPop(q)}DG.gas=DG.gas.filter(q=>!q.dead);
 // 굴 밖으로 나간 술병과 코르크는 바위에 맞아요
 for(const p of shots){if(p.dur||p.dead||p.lv)continue;if(p.dl==null)p.dl=lvlAt(p.y);if(p.y<dcl(p.dl)-10||p.dl>0&&p.y>dfl(1)+34){p.dead=1;puff(p.x,p.y,4,['#8a7a90','#6b5a72'],{v:140,r:7,k:'shard'})}}}
function gasPop(q){q.dead=1;const y=dfl(q.l)-90;chain('gasx',{x:q.x,y:y+60,h:120});Snd.play('burst');shake=Math.max(shake,12);puff(q.x,y,26,['#c8f040','#ffe25a','#ff8a1e'],{v:460,r:20});boom(q.x,y,240,80*M6(),{fire:1,burn:1.5,knock:60,stun:.5})}
const d_update=update;update=function(dt){d_update(dt);if(!DP()||!DG||paused||over||!S||!S.an||cut)return;deepStep(dt*speed*(slowmo>0?.3:1))};
const d_hurt=hurt;hurt=function(e,d,o={}){if(!DP()||e.dead||demo)return d_hurt(e,d,o);if(e.bore)return;if(o.fire&&dlo(e)&&buryOf(dlo(e),e.side)=='gas'&&!o.gx){const k=dkey(dlo(e),e.side);if((DG.gx[k]||0)<T){DG.gx[k]=T+DEEP.gas.every;const x=e.x,y=e.y;chain('gasx',e);Snd.play('burst',.2);puff(x,y-60,14,['#c8f040','#ffe25a','#ff8a1e'],{v:320,r:15});for(const q of near(x,y-50,DEEP.gas.r))d_hurt(q,DEEP.gas.d*M6(),{gx:1,fire:1,burn:.6,knock:30,by:o.by,c:'#c8f040'});if(e.dead)return}}d_hurt(e,d,o)};
// ---------- 새 자리: 승강기는 세 굴을 오가고, 광차는 앞으로 달려 나가요 ----------
const d_spots=stepSpots;stepSpots=function(dt){if(!DP())return d_spots(dt);for(const id in SP()){const k=spK(id),o=SM['x:'+id];if(!o||!o.geo)continue;const f=at(o.id),s=o.side,ok=f&&!f.ko&&!f.mv;
  if(k=='lift'){o.wait-=dt;if(o.to==null)o.to=0;if(o.wait<=0&&ok){const L=DLV.filter(l=>isOpen(l,s)).map(l=>[l,inT(l,s).filter(e=>outD(e.x,s)<760).length+(l==o.to?1.5:0)]).sort((a,b)=>b[1]-a[1])[0];if(L[0]!=o.to){o.to=L[0];o.wait=SPOTV.liftStay;Snd.play('drop')}}if(!isOpen(o.to,s))o.to=0;const ty=o.to<0?G+322:dfl(o.to)+12,d=ty-(o.ry??G+12);o.ry=(o.ry??G+12)+Math.sign(d)*Math.min(Math.abs(d),dt*330);liftPos(o)}
  if(k=='cart'){const q=o.run;if(q){q.t+=dt;const u=q.t<.75?(q.t/.75)**1.6:Math.max(0,1-(q.t-.75)/1.5);o.x=o.geo.x+s*640*u;if(q.t<.8)for(const e of en.slice())if(!e.dead&&!e.bore&&dlo(e)==o.dl&&e.side==s&&!q.hit.has(e)&&Math.abs(e.x-o.x-s*70)<e.w+95){q.hit.add(e);hurt(e,(60*M6()+(f?st(f).dmg*1.5:0)),{knock:190,stun:.7,smash:1,by:f||null});puff(e.x,e.y-50,8,STARC,{v:380,r:13,k:'star'});Snd.play('punch',.08);shake=Math.max(shake,8)}if(q.t>=2.25){o.run=null;o.x=o.geo.x;o.wait=8}}
   else if((o.wait-=dt)<=0&&ok&&f.stun<=0&&inT(o.dl,s).some(e=>(e.x-o.x)*s>-40&&(e.x-o.x)*s<560)){o.run={t:0,hit:new Set()};Snd.play('wall');talk(f,pick(['비켜요!','출발!','칙칙폭폭!']))}}
  if(N&&junkAt(id)=='lid'){S.junk.t=(S.junk.t??2)-dt;if(S.junk.t<=0&&en.some(e=>!e.dead)){S.junk.t=JUNKV.lid.every;ring(o.x,o.y-60,600,'#c4d0e0',.7,18);Snd.play('clink');for(const q of S.an)if(!inside(q)&&!q.ko&&Math.hypot(pos(q).x-o.x,pos(q).y-o.y)<JUNKV.lid.r)q.shield=Math.max(q.shield,JUNKV.lid.v*mul()**.4)}}}};
const d_lift=liftPos;liftPos=function(o){if(!DP())return d_lift(o);o.y=o.ry??G+12;o.dl=lvlAt(o.y-20);o.ty=o.dl<0?'t':'x';o.f=o.dl<0?-1:0;o.u=0};
const d_st=st;st=function(f,T3){const s=d_st(f,T3),p=SM[f.slot];if(p&&p.ex&&spK(p.ex)=='post')s.hp*=1.4;return s};
// ---------- 끝없는 새벽, 이름, 손님 ----------
const d_end=endWave;endWave=function(n){if(!DP())return d_end(n);const X=[[['nut',1+(n>>2),'B',3,4],['mush',3+(n>>1),'B',5,1.6]],[['tur',2+(n>>1),'B',3,2.4],['chi',5+n,'B',5,.9]],[['kud',2+(n>>1),'B',2,2],['uong',1+(n>>2),'B',5,3]],[['sin',5+n,'B',2,.9],['oak',3+(n>>1),'B',6,2.4]]][n%4];return[['barley',28,'B',0,.3],['grape',12+n,'B',2,1],['potato',2+(n>>2),'B',8,1.6],...X]};
const d_warn=tunnelWarn;tunnelWarn=function(e){if(!DP())return d_warn(e);if(window.BOT||T-warnT<9)return;const l=dlo(e);if(S.an.some(f=>(pos(f).dl||0)==l&&pos(f).side==e.side&&!f.ko&&!inside(f)))return;warnT=T;banner(`${e.side>0?'오른쪽':'왼쪽'} ${l>0?'윗굴':l<0?'아랫굴':'굴'}이 비었어요!`,'친구를 끌어다 막아요',{t:2.8});Snd.play('cans')};
const SPOTD={s:['굴','불빛 안의 적을 막아요'],t:['아랫굴','낮은 굴이에요. 작은 친구가 좋아요']};
const d_town=setTown;setTown=function(t){d_town(t);if(t==3)Object.assign(SPOT,SPOTD)};
const d_gift=giftMore;giftMore=function(m,p,M){if(m==11){DG.cd=0;Snd.play('charge');return}if(m==12){S.coins+=20;Snd.play('coin');return}d_gift(m,p,M)};
const d_home=homeCam;homeCam=function(now){d_home(now);if(!DP())return;const up=isOpen(1,1)||isOpen(1,-1),a=up?430:560,b=G+390,top=PH?60:100,bot=PH?96:140,z=PH?cam.tz:clamp(Math.min(cam.tz,(H-top-bot)/(b-a)*getV()),ZMIN,1.5),x=CX+(PH?60:SHOPW/2/z),y=PH?1160:(a+b)/2-(top-bot)/2/z;Object.assign(cam,{tz:z,tx:x,ty:y});if(now)Object.assign(cam,{z,x,y})};
let rockC=null;
