// 싸움터로 바로 가서 크게 보기 (v44). 패드의 R3. 숫자는 EYE44에.
const EYE44={r:[430,300],gap:[620,360],max:5,fit:[.72,.5],z:1.3,top:1.9,   // 한 싸움터로 묶는 거리, 서로 다른 싸움터로 보는 거리, 많아야 몇 곳, 화면의 이만큼을 싸움터로 채워요, 저절로는 이만큼까지 확대, 스틱으로는 여기까지
 every:.25,swap:[2.1,2.2],lost:1.2,start:1.6,quiet:2.6};                          // 몇 초마다 다시 세는지, [몇 배 더 치열하면, 몇 초 뒤] 옮겨 가요, 사라지고 몇 초 뒤, 이만큼 모이면 싸움터, 조용하면 몇 초 뒤 넓게
const Eye44=(()=>{let m='off',L=[],id=0,cur=null,uz=1,tm=0,sw=0,lost=0,hold=0,fl=0,pk=[0,0],last=null,man=0,home=0;
 const live=()=>!!(started&&S&&!demo&&N&&!N.clear&&!over);
 // 지금 싸움이 벌어지는 곳들. 친구나 벽 가까이에 있고 맞고 있는 적일수록 무거워요
 function spots(){if(!live())return[];const X=ext(1)||[CX-200,CX+200],F=S.an.filter(f=>!f.ko&&!f.mv&&!inside(f)).map(f=>{const p=pos(f);return{x:p.x,y:p.y,h:hOf(f),f}}),E=[];
  for(const e of en){if(e.dead||e.fall||e.bore||e.x<-20||e.x>WW+20)continue;let d=1e9;for(const p of F)d=Math.min(d,Math.hypot(e.x-p.x,(e.y-p.y)*.8));const o=e.x>CX?e.x-X[1]:X[0]-e.x;let a=d<260?1.6:d<560?1:d<900?.4:.06;if(o<230&&Math.abs(e.y-G)<700)a=Math.max(a,1.7);if(e.hurt>0)a*=1.5;E.push({x:e.x,y:e.y-e.h*.5,h:e.h,w:a*wt35(e)})}
  for(const p of F)if(p.f.hurt>0)E.push({x:p.x,y:p.y-p.h*.5,h:p.h,w:1});
  const O=[];let R=E;for(let i=0;i<EYE44.max&&R.length;i++){let b=null,bs=0;for(const e of R){let s=0;for(const q of E)if(Math.abs(q.x-e.x)<EYE44.r[0]&&Math.abs(q.y-e.y)<EYE44.r[1])s+=q.w;if(s>bs){bs=s;b=e}}if(!b||bs<EYE44.start||O.length&&bs<O[0].s*.14)break;
   const M=E.filter(q=>Math.abs(q.x-b.x)<EYE44.r[0]&&Math.abs(q.y-b.y)<EYE44.r[1]);let sw=0,x=0,y=0;for(const q of M){sw+=q.w;x+=q.x*q.w;y+=q.y*q.w}x/=sw;y/=sw;
   let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const add=(a,c,h)=>{x0=Math.min(x0,a-60);x1=Math.max(x1,a+60);y0=Math.min(y0,c-h*.5);y1=Math.max(y1,c+h*.5)};for(const q of M)if(Math.abs(q.x-x)<EYE44.r[0]*.9)add(q.x,q.y,q.h);for(const p of F)if(Math.abs(p.x-x)<EYE44.r[0]&&Math.abs(p.y-p.h*.5-y)<EYE44.r[1]+80)add(p.x,p.y-p.h*.5,p.h);
   O.push({x:(x+(x0+x1)/2)/2,y:(y+(y0+y1)/2)/2,w:x1-x0,h:y1-y0,s:bs});R=R.filter(q=>Math.abs(q.x-b.x)>EYE44.gap[0]||Math.abs(q.y-b.y)>EYE44.gap[1])}
  return O}
 const same=(a,b)=>a&&b&&Math.abs(a.x-b.x)<EYE44.gap[0]&&Math.abs(a.y-b.y)<EYE44.gap[1]*1.1;
 const side=()=>PH?PHW:$('#hud').classList.contains('sc26')?40:SHOPW,pad=()=>PH?[60,90]:[90,170];
 function aim(q){const[t,b]=pad(),w=W-side(),h=H-t-b,z0=HOMEZ()*getV(),z=clamp(Math.min(w*EYE44.fit[0]/Math.max(260,q.w),h/Math.max(220,q.h)*.92),clamp(z0*3,PH?.62:.95,EYE44.z),EYE44.z);return clamp(z*uz,ZMIN,EYE44.top)}
 function look(dt,jump){const z=aim(cur),k=jump?1:Math.min(1,dt*1.6),[t,b]=pad();cur.vx=jump||cur.vx==null?cur.x:cur.vx+(cur.x-cur.vx)*Math.min(1,dt*2.4);cur.vy=jump||cur.vy==null?cur.y:cur.vy+(cur.y-cur.vy)*Math.min(1,dt*2.4);
  cam.tz=jump?z:cam.tz+(z-cam.tz)*Math.min(1,dt*(fl>0?9:1.6));cam.tx=cur.vx+side()/2/cam.tz+pk[0];cam.ty=cur.vy+(b-t)/2/cam.tz+pk[1];
  if(jump){const d=Math.hypot(cam.tx-cam.x,cam.ty-cam.y),far=1100/cam.tz*.6;if(d>far&&!REDUCE){cam.x=cam.tx+(cam.x-cam.tx)/d*far;cam.y=cam.ty+(cam.y-cam.ty)/d*far;cam.z=Math.max(cam.z,cam.tz*.7)}else if(REDUCE){cam.x=cam.tx;cam.y=cam.ty;cam.z=cam.tz}}
  last=[cam.tx,cam.ty]}
 function go(q,by){cur={...q};sw=lost=0;man=by?1:0;m='fight';look(0,1);return true}
 // 지금 보는 곳이 몇 번째인지: 가까운 둘이 함께 잡히면 더 가까운 쪽
 const idx=(O,c)=>{let b=-1,d=1e9;O.forEach((q,i)=>{const z=Math.hypot(q.x-c.x,q.y-c.y);if(same(q,c)&&z<d){d=z;b=i}});return b};
 const order=()=>[...L].sort((a,b)=>a.x-b.x||a.y-b.y);
 function off(h=1){if(m=='off')return;m='off';cur=null;uz=1;pk=[0,0];last=null;if(h)homeCam()}
 // 왼쪽 스틱으로 손을 움직이면 따로 할 일이 있다는 뜻이라, 화면이 더는 따라가지 않아요 (v46)
 function hand(){if(m=='fight'){m='free';cam.tx=cam.x;cam.ty=cam.y;cam.tz=cam.z;cur=null;uz=1;pk=[0,0];last=null;hold=0;return true}if(m=='wait'){m='off';cur=null;uz=1;pk=[0,0];last=null;return true}return false}
 return{get m(){return m},hand,get more(){return m=='free'&&L.length>0},get on(){return m!='off'},get cur(){return cur},get list(){return L},spots,off,
  get n(){return L.length},get i(){return cur?idx(order(),cur)+1:0},
  // R3: 가장 치열한 곳으로. 싸움이 없으면 손이 있는 곳을 크게. 다시 누르면 넓게
  press(wx,wy){if(!started||demo)return 0;L=spots();if(m=='off'||m=='free'&&L.length){uz=1;if(L.length){go(L[0]);return'go'}m='free';const z=Math.min(EYE44.z,HOMEZ()*getV()*2);cam.tz=z;cam.tx=wx;cam.ty=wy;return'free'}off();return'off'},
  // 오른쪽 스틱: 좌우로 다른 싸움터, 위아래로 크기
  stick(x,y,dt){if(m!='fight')return 0;if(Math.abs(y)>.25&&Math.abs(y)>Math.abs(x)){uz=clamp(uz*(1-y*1.5*dt),.45,2.2);const z=aim(cur);if(z>=EYE44.top-.001)uz=Math.min(uz,uz);fl=.25}
   let r=0;const a=Math.abs(x)>.55?Math.sign(x):0;if(a&&a!=home&&Math.abs(x)>Math.abs(y)){home=a;L=spots();const O=order(),i=idx(O,cur);if(O.length>1){go(O[(i+a+O.length)%O.length],1);r='next'}else r='one'}if(Math.abs(x)<.3)home=0;
   const px=L.length<2&&Math.abs(x)>.2?x*420/cam.tz:0;pk[0]+=(px-pk[0])*Math.min(1,dt*6);return r},
  step(dt,busy){fl=Math.max(0,fl-dt);if(m=='free'&&(tm-=dt)<=0){tm=.5;L=spots()}if(m=='off'||m=='free')return;if(m=='wait'&&!live()){hand();return}if(!started||over||demo)return off(0);if(cut||FU||typeof SHOW!='undefined'&&(SHOW||WATCH)||typeof duo!='undefined'&&duo){last=null;return}
   // 두목이 나올 때처럼 게임이 화면을 옮기면 잠깐 그대로 둬요
   if(last&&(Math.abs(cam.tx-last[0])>260||Math.abs(cam.ty-last[1])>260)&&m=='fight')hold=2.4;if(hold>0){hold-=dt;last=null;return}if(busy){last=null;return}
   if((tm-=dt)<=0){tm=EYE44.every;L=spots();const t0=L[0];
    if(m=='wait'){if(t0){go(t0);return'go'}return}
    const q=L.filter(q=>same(q,cur)).sort((a,b)=>Math.hypot(a.x-cur.x,a.y-cur.y)-Math.hypot(b.x-cur.x,b.y-cur.y))[0];
    if(q){lost=0;Object.assign(cur,q);if(!man&&t0!==q&&t0.s>q.s*EYE44.swap[0]){if((sw+=EYE44.every)>=EYE44.swap[1]){go(t0);return'go'}}else sw=0}
    else{lost+=EYE44.every;if(t0&&lost>=EYE44.lost){go(t0);return'go'}if(!t0&&lost>=(live()?EYE44.quiet:.5)){m='wait';cur=null;last=null;pk=[0,0];homeCam();return'wait'}}}
   if(m=='fight')look(dt)}}})();
{const o=begin;begin=function(...a){Eye44.off(0);return o(...a)}}
