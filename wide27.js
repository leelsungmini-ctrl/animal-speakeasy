// 양옆 넓히기 (v27). 술집 거리의 양 끝 바깥에 볼 수 있는 땅을 더하고, 식물이 그 바깥에서부터 달려와요. 숫자는 WIDE만 고치면 돼요.
const WIDE={
 side:[950,950,800,950],  // 거리 끝에서 바깥으로 더 볼 수 있는 길이 [골목, 항구, 하늘, 땅속]
 march:[1,1,0,1],         // 식물이 바깥에서부터 달려오는 동네
 run:3.2,                 // 바깥 땅을 달려오는 초. 이만큼 먼저 나타나서, 거리에 닿는 때는 예전과 같아요
};
const sideW=()=>WIDE.side[TOWN]||0;
// 끝까지 줄이면 바깥 땅까지 한눈에 들어와요
const zmin27=()=>{ZMIN=Math.min(ZMIN,W/(WW+2*sideW()))};
{const a=setTown;setTown=function(t){a(t);zmin27()};const b=fit;fit=function(){b();zmin27()};removeEventListener('resize',b)}
zmin27();
// 핸드폰: 멀리 볼수록 땅이 화면 아래쪽에 오게 해서, 까만 땅 밑 대신 하늘과 거리가 넓게 보여요
{const a=homeCam;homeCam=function(now){a(now);if(!PH||TOWN>1)return;const y=Math.min(1230,G-.17*H/cam.tz);cam.ty=y;if(now)cam.y=y}}
// ---------- 바깥에서부터 달려오는 식물 ----------
{const NO=new Set(['boss','boat','balloon','galleon','cane','dking']),okE=q=>{const D=ENEMY[q.k];return D&&!D.fix&&!D.fly&&!NO.has(q.k)&&(typeof q.cl!='string'||q.cl=='dig')},on=()=>!window.BOT&&!demo&&S&&!Lesson.on&&WIDE.march[TOWN];
 const a=startHour;startHour=function(){const o=N;a();if(N&&N!==o&&on()){N.mar=1;for(const q of N.q)q.t+=WIDE.run}};
 const b=stepNight;stepNight=function(dt){if(N&&N.mar&&!N.clear)for(let i=0;i<N.q.length&&N.q[i].t-N.t<=WIDE.run;i++){const q=N.q[i];if(q.t<=N.t+dt||!okE(q))continue;N.q.splice(i--,1);const n=en.length,e=spawn(q.k,q.s,q.cl);
   for(const w of en.slice(n))if(!w.dead&&!w.fly&&!w.fall&&!w.bore&&!w.jp&&!w.air&&(w.x<0&&w.x>-120||w.x>WW&&w.x<WW+120)){w.mx=w.x;w.mt=q.t;w.x+=w.side*sideW()}}
  b(dt)};
 const c=update;update=function(dt){const o=T;c(dt);if(!N||!N.mar||over||paused)return;const D=T-o;for(const e of en)if(e.mt!=null){const u=(e.mt-N.t)/WIDE.run;if(u<=0||N.clear){e.x=e.mx;e.mt=null}else{e.x=e.mx+e.side*u*sideW();e.ph+=D*7;if(Math.random()<D*5&&vis(e.x))puff(e.x+e.side*e.w*.7,e.y,1,['#8a7a96','#6b5a72'],{v:60,r:12,k:'foam',t:.5})}}};
 // 바깥에 있는 동안에는 아무것도 맞지 않아요
 const d=hurt;hurt=function(e,...r){if(e.mt!=null)return;return d(e,...r)}}
