// 바라보는 쪽과 날아가는 공격 (v23). 싸우는 친구는 늘 가까운 적을 보고, 한쪽으로 나가는 기술은 닿는 적이 많은 쪽으로 나가요.
const foesOf=f=>{const p=pos(f),lv=p.ty=='t'?'t':'g';return en.filter(e=>onMap(e)&&!e.out&&!e.bore&&sameL(e,p,lv)&&seen(e,p))};
// 가까울수록 급한 적. r 안에 적이 없으면 0
function foeSide(f,r=1500,L=foesOf(f)){const x=pos(f).x;let v=0;for(const e of L){const d=Math.abs(e.x-x);if(d<r+e.w)v+=(e.x>=x?1:-1)*(isBig(e)?3:1)*(1.15-d/(r+e.w))}return Math.sign(v)}
// 기술이 나가는 동안(t초) 그쪽만 봐요
function holdA(f,s,t){f.face=s||1;f.hold=t;f.holdS=f.face}
// ---------- 필살 공격: 지도 끝의 적까지 세지 않고, 그 기술이 닿는 적만 세서 방향을 골라요 ----------
const REACH={bab:1450,ele:1250,fla:1250,axo:1300,squ:1650,mol:1900},HOLD={bab:1.5,axo:1.95,fla:.8,ele:.95,squ:1.3,mol:.8};
const ultAim=function(f){const r=REACH[f.k];if(!r)return ultAim0(f);const x=pos(f).x,L0=f.k=='ele'?en.filter(e=>onMap(e)&&seen(e,pos(f))):foesOf(f),L=L0.filter(e=>Math.abs(e.x-x)<r),s=foeSide(f,r,L)||f.face||1,Q=L.filter(e=>(e.x-x)*s>=-60);return{n:Q.length,v:Q.reduce((a,e)=>a+1+(isBig(e)?4:0),0),s}};
// ---------- 날아가서 들이받기 (뱁새의 탄산 로켓, 만두의 배치기) ----------
// 예전에는 술기운이 있는 동안만 움직여서, 나는 중에 술이 깨면 그림이 허공에 멈추고 공격도 못 했어요
function flyA(f,dt){const u=f.fly;if(f.ko>0||f.mv||inside(f)){f.fly=null;return}u.t+=dt*1.8;if(!u.e.dead){u.x=u.e.x;u.y=u.e.y-20}
 if(u.t>=1&&!u.done){u.done=1;const s=st(f),m=mul()**.6,lv=pos(f).ty=='t'?'t':'g';Snd.play(u.cat?'punch':'foam',.1);shake=Math.max(shake,8);ring(u.x,u.y,170,'#fff8e0',.35,16);puff(u.x,u.y,22,FOAM,{v:340,r:21,k:'foam',g:60});boom(u.x,u.y-20,180,(55*m+s.dmg*(u.cat?1.1:3))*(u.P||1),{by:f,stun:u.cat?1.1:.4,smash:1,lv})}
 if(u.t>=2)f.fly=null}
const a_stepA=stepA;stepA=function(f,dt){if(f.fly)flyA(f,dt);const h=f.hold>0;if(h||f.away>0)f.cd=Math.max(f.cd,.12);
 if(!h&&N&&!f.ko&&!f.mv&&!inside(f)&&(f.lk=(f.lk||0)-dt)<=0){f.lk=.25;if(f.at<=0&&!f.las&&en.length){const s=foeSide(f);if(s)f.face=s}}
 a_stepA(f,dt);if(h){f.hold-=dt;f.face=f.holdS}};
const a_ent=entrance;entrance=function(f){const s=foeSide(f,2200);if(s)f.face=s;a_ent(f)};
