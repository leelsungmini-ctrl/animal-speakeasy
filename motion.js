// 진화한 동물을 팔다리 따로 움직이게 해요. 부위 그림은 m/<이름>.js, 몸짓은 motion_data.js(MOVES)에 있어요.
// 옛 파일은 고치지 않고 warp, drawA, drawShots, stepA만 감싸요. 체력, 공격력, 공격 간격은 건드리지 않아요. news.js 앞에 불러와요.
const MO=(()=>{
const D2R=Math.PI/180,R={},LS={},FORMS=[];for(const k in EVOART)for(const b of'abc')for(const n of[1,2,3])if(MOVES[`${k}_${b}${n}`])FORMS.push(`evo_${k}_${b}${n}`);for(const k in FIVEART)if(MOVES[k+'_5'])FORMS.push(`evo_${k}_5`);const isForm=new Set(FORMS);
// ---------- 부위 그림 받기 ----------
window.motionPack=(id,o,url)=>{const i=new Image();i.onload=()=>{build(id,o,i)};i.onerror=()=>{LS[id]=null};i.src=url};
const VER='3';
function need(id){id=id.replace('evo_','');if(R[id])return R[id];if(!isForm.has('evo_'+id))return null;const q=LS[id];if(q===1||q&&q>performance.now())return null;LS[id]=1;const s=document.createElement('script');s.src=`m/${id}.js?v=${VER}`;s.onload=()=>s.remove();s.onerror=()=>{s.remove();LS[id]=performance.now()+8000};document.head.append(s);return null}
// ---------- 몸짓 글 읽기 ----------
// '이름:각도,x,y,sx,sy' 를 띄어쓰기로 이어 써요. 이름 끝의 *는 그 이름으로 시작하는 뼈 전부, 각도의 10+4는 뒤로 갈수록 4도씩 더.
function names(r,n){if(!n.endsWith('*'))return r.ix[n]==null?[]:[r.ix[n]];const p=n.slice(0,-1),o=[];r.b.forEach((b,i)=>{if(b[0].startsWith(p)&&/^[.\d]*$/.test(b[0].slice(p.length)))o.push(i)});return o}
const num=(s,i)=>{if(!s)return 0;const m=/^(-?[\d.]+)(?:([+-][\d.]+))?$/.exec(s);if(!m)throw new Error('몸짓 숫자 '+s);return+m[1]+(m[2]?+m[2]*i:0)};
function parse(r,s){if(!s)return[];const o=[];for(const q of s.trim().split(/\s+/)){const[n,v]=q.split(':'),a=(v||'').split(','),L=names(r,n);if(!L.length&&r.strict)r.strict(n);L.forEach((b,i)=>o.push(b,num(a[0],i)*D2R,num(a[1],i)*r.k,num(a[2],i)*r.k,(a[3]?num(a[3],i):1)-1,(a[4]?num(a[4],i):1)-1))}return o}
// 쉴 때의 흔들림: '이름[.x .y .s .sx .sy .k]:크기@빠르기/늦춤'  (.k 는 계속 도는 것: 1초에 몇 도)
const CH2={'':0,x:1,y:2,sx:3,sy:4,s:5,k:6};
function osc(r,s){if(!s)return[];const o=[];for(const q of s.trim().split(/\s+/)){const m=/^([\w*]+(?:\.\d+)?)(?:\.([a-z]+))?:(-?[\d.]+)(?:@([\d.]+))?(?:\/(-?[\d.]+)(?:([+-][\d.]+))?)?$/.exec(q);if(!m)throw new Error('흔들림 '+q);const c=CH2[m[2]||''],L=names(r,m[1]);if(!L.length&&r.strict)r.strict(m[1]);L.forEach((b,i)=>o.push(b,c,+m[3]*(c==0||c==6?D2R:c<3?r.k:1),+(m[4]||1),+(m[5]||0)+(+(m[6]||0))*i))}return o}
function build(id,o,img){const M=MOVES[id]||{},A=MOVES['_'+id.split('_')[0]]||{},Z=MOVES._;const cv0=document.createElement('canvas');cv0.width=img.width;cv0.height=img.height;cv0.getContext('2d').drawImage(img,0,0);const r={id,img:cv0,used:performance.now(),...o,ix:{}};
 r.b=[['all',-1,o.o[0]+660*o.k,o.o[1]+1200*o.k],...o.b.map(([n,p,x,y])=>[n,p+1,x,y])];r.p=o.p.map(q=>[q[0]+1,...q.slice(1)]);r.b.forEach((b,i)=>r.ix[b[0]]=i);r.n=r.b.length;
 r.strict=window.MOTEST?n=>MOTEST(id,n):null;const pick=(k,...L)=>{for(const q of L)if(q[k]!=null)return q[k]};
 r.idle=osc(r,M.i||'');r.run=osc(r,M.j||'');const mv=(q)=>q&&{w:parse(r,q.w),h:parse(r,q.h),f:parse(r,q.f),hd:q.hd??.07,fd:q.fd??.12,q:q.q??.24,sh:(q.sh||0)*r.k,sn:q.sn??.75,m:q.m,turn:q.turn,td:q.td||.3,hs:q.hs?osc(r,q.hs):null,e:q.e};
 r.mv={};for(const k of['a','s','u','las','yawn','a2'])r.mv[k]=mv(M[k]);
 r.strict=null;r.gen={};for(const k of['hurt','stun','ko','jump','held','proud','nap','fly','work'])r.gen[k]=parse(r,pick(k,M,A,Z)||'');r.gend=osc(r,pick('dance',M,A,Z)||'');r.genj=osc(r,pick('flail',M,A,Z)||'');
 // 따라 흔들리는 뼈
 r.K=new Float32Array(r.n).fill(M.K||260);r.D=new Float32Array(r.n).fill(M.D||21);r.lag=new Float32Array(r.n);
 for(const q of((A.loose||'')+' '+(M.loose||'')).trim().split(/\s+/)){if(!q)continue;const[n,v]=q.split(':'),[l,K,D]=(v||'.6').split(',');for(const i of names(r,n)){r.lag[i]=+l;r.K[i]=+(K||80);r.D[i]=+(D||6.5)}}
 for(const q of(M.stiff||'').split(' ')){if(!q)continue;const[n,v]=q.split(':'),[K,D]=v.split(',');for(const i of names(r,n)){r.K[i]=+K;r.D[i]=+D}}
 r.gnd=new Set((M.gnd||A.gnd||'').split(' ').flatMap(n=>n?names(r,n):[]));r.gnd.forEach(i=>{if(r.b[i][1]==0)r.b[i][1]=-1});
 r.roll=(M.roll||'').split(' ').flatMap(q=>{if(!q)return[];const[n,v]=q.split(':');return names(r,n).map(i=>[i,1/(+v*r.k)])});
 r.aim=M.aim?M.aim.split(' ').flatMap(q=>{const[n,v]=q.split(':');return names(r,n).map(i=>[i,+(v||1)])}):[];r.mz=(M.mz||'').split('|').filter(Boolean).map(q=>{const[n,x,y]=q.split(' ');return[r.ix[n],o.o[0]+x*o.k,o.o[1]+y*o.k]});
 r.awake=M.awake||0;r.eye=M.eye?(([n,x,y])=>[r.ix[n],o.o[0]+x*o.k,o.o[1]+y*o.k])(M.eye.split(' ')):null;r.spin=M.spin||0;r.e1=r.p.some(p=>p[1]=='e1');r.calm=M.calm||0;r.seat=r.ix.seat;
 // 뼈마다 그림의 가운데 (늘어진 것이 끌려가는 방향)
 r.cx=new Float32Array(r.n);r.cy=new Float32Array(r.n);const w=new Float32Array(r.n);for(const p of r.p){const a=p[4]*p[5];r.cx[p[0]]+=(p[6]+p[4]/2)*a;r.cy[p[0]]+=(p[7]+p[5]/2)*a;w[p[0]]+=a}for(let i=0;i<r.n;i++){const x=w[i]?r.cx[i]/w[i]-r.b[i][2]:0,y=w[i]?r.cy[i]/w[i]-r.b[i][3]:0,l=Math.max(100,x*x+y*y);r.cx[i]=x/l;r.cy[i]=y/l}
 R[id]=r}
// ---------- 한 마리의 상태 ----------
const N5=5;
function fresh1(r){const n=r.n;return{id:r.id,r,v:new Float32Array(n*N5),s:new Float32Array(n*N5),t:new Float32Array(n*N5),o:new Float32Array(n*N5),W:new Float32Array(n*6),pp:new Float32Array(n*3),ph:null,bl:1+Math.random()*3,ev:null,et:9,sp:0,at:0,aim:0,aimT:0,spin:0,sv:0,m:0,e:0,first:1,ek:Math.random()*9}}
const add=(T,P,w)=>{for(let i=0;i<P.length;i+=6){const b=P[i]*N5;T[b]+=P[i+1]*w;T[b+1]+=P[i+2]*w;T[b+2]+=P[i+3]*w;T[b+3]+=P[i+4]*w;T[b+4]+=P[i+5]*w}};
const wave=(O,P,t,w)=>{for(let i=0;i<P.length;i+=5){const b=P[i]*N5,c=P[i+1];if(c==6){O[b]+=P[i+2]*t*(w>0?1:0);continue}const v=P[i+2]*Math.sin(t*P[i+3]+P[i+4])*w;if(c==5){O[b+3]+=v;O[b+4]+=v}else O[b+c]+=v}};
// 곧 때릴 차례인지: 기다리는 시간이 얼마 안 남았고 닿는 적이 있을 때
function winding(f,m){const r=m.r,p=pos(f);if(!N||inside(f)||f.stun>0||f.ko>0||f.mv||f.fly||f.buff&&f.k=='duck')return null;
 const S1=r.mv.s;if(S1&&f.sp>0&&f.sp<S1.q&&f.t.includes(3)&&foe(p,700))return S1;const A=r.mv.a;if(!A||!(f.cd>0)||f.cd>A.q)return null;const s=st(f);return(s.cd||1)>.22&&foe(p,(s.range||200)+bodyOf(f)*.4)?A:null}
const foe=(p,r)=>{for(const e of en)if(!e.dead&&(p.ty=='t')==(e.route=='t')&&Math.abs(e.x-p.x)<r+e.w&&e.x>-20&&e.x<WW+20)return 1;return 0};
// mode: null(싸움터) | 'held'(손에 들림) | 'fly'(날아가는 중)
function step(f,r,mode){const kk=mode=='held'?'moH':'mo';let m=f[kk];if(!m||m.r!==r){m=fresh1(r);Object.defineProperty(f,kk,{value:m,writable:true,configurable:true,enumerable:false}); /* 저장 파일에 안 들어가게 숨겨요 */m.at=f.at>0&&!f.evo?f.at:Math.max(0,f.at)}
 const now=mode=='held'||mode=='fly'?T+1000:f.ph;if(m.ph!=null&&m.md!==mode)m.ph=now;m.md=mode;const d=m.ph==null?0:clamp(now-m.ph,0,.05);m.ph=now;r.used=performance.now();if(d==0&&!m.first)return m;
 const V=m.v,S0=m.s,G=m.t,O=m.o,n=r.n,t=now+m.ek,B=f.buff;G.fill(0);O.fill(0);
 // 때린 순간 찾기: f.at이 다시 커지면 방금 때린 것
 const sp=f.sp||0,hit=f.at>m.at+.001&&f.at>0&&!mode,show=mode=='show';let kind=null;
 if(f.las&&r.mv.las)kind='las';else if(f.yawn>0&&r.mv.yawn){kind='yawn';if(r.id=='cat_c3')f.yawn-=d}
 const busy=m.ev&&m.ev===r.mv.u&&m.et<m.ev.hd;if(hit&&!busy||show&&f.act){m.ev=show?r.mv[f.act]:(f.u===0||f.u<.02)&&f.at>=.44&&r.mv.u?r.mv.u:sp>m.sp+.6&&r.mv.s?r.mv.s:r.mv.a2&&f.cd<.55&&f.at>=.39?r.mv.a2:r.mv.a;f.act=null;m.et=0;m.fc=f.face;if(m.ev){const P=m.ev.h,q=m.ev.sn;m.lead=0;for(let i=0;i<P.length;i+=6){const b=P[i]*N5;for(let c=0;c<5;c++){const to=P[i+1+c],g=to-V[b+c];V[b+c]+=g*q;S0[b+c]=g*6}}}}
 m.at=Math.max(0,f.at-0);m.sp=sp;m.et+=d;
 const E=m.ev;let act=0,open=0,shut=0;
 if(kind){const K=r.mv[kind];add(G,K.h,1);act=1;open=1;if(K.hs)wave(O,K.hs,t,1);if(K.sh)shake1(O,K.sh,t);if(K.m===0)open=0;if(K.e===0)act=.9}
 else if(E&&m.et<E.hd+E.fd){if(m.et<E.hd){add(G,E.h,1);if(E.sh)shake1(O,E.sh,t);if(E.hs)wave(O,E.hs,t,1)}else add(G,E.f.length?E.f:E.h,E.f.length?1:.35);act=1;open=E.m!==0?1:0;if(E.e)shut=1}
 else{m.ev=null;const w=show?f.wnd&&r.mv[f.wnd]:mode?null:winding(f,m);if(w){add(G,w.w,1);act=.6;if(w.m!==0)m.lead=1}}
 if(!kind&&E&&E.turn&&m.et<E.td){const u=m.et/E.td;const c=Math.cos(6.2832*E.turn*u*(1.5-.5*u));O[3]+=(c<0?-1:1)*Math.max(.42,Math.abs(c))-1}
 if(!mode||show){if(f.mv){add(G,r.gen.jump,1);wave(O,r.genj,t,1);open=1}
  if(f.hurt>0){add(G,r.gen.hurt,1);shut=1;open=1}if(f.stun>0){add(G,r.gen.stun,1);wave(O,r.genj,t*.35,.4)}if(f.ko>0){add(G,r.gen.ko,1);shut=1}
  if(f.proud>0){f.proud-=d;add(G,r.gen.proud,1);wave(O,r.gend,t*1.3,1.2);open=1}
  if(f.fly){add(G,r.gen.fly,1);open=1}
  if(!show&&inside(f)&&!f.mv&&N&&f.rest<.6&&!act){add(G,r.gen.nap,1);shut=1}
  if(B&&!f.ko&&!f.mv)wave(O,r.gend,t,B.rest?.6:1)}
 else if(mode=='held'){add(G,r.gen.held,1);wave(O,r.genj,t,.55);open=1;const wx=ptr.wx,dx=m.hx==null?0:clamp((wx-m.hx)*(f.face||1),-60,60);m.hx=wx;S0[0]-=dx*.09}
 else if(mode=='fly'){add(G,r.gen.fly,1);wave(O,r.run,t,1);open=1}
 const calm=act?1-act*.7:1;wave(O,r.idle,t,calm);if(!r.awake&&!act&&!f.ko&&r.run.length)wave(O,r.run,t,B?1:.0001);
 // 눈 깜박임
 m.bl-=d;if(m.bl<0)m.bl=1.6+Math.random()*3.4;const blink=m.bl<.12&&act<1;m.e=r.awake?(act>=1||f.hurt>0||f.mv||mode&&!show||f.proud>0?1:0):(shut||blink?1:0);m.mo=open;
 // 총구 겨누기
 m.aimT*=act||m.et<1.2?1:Math.exp(-d*3);m.aim+=(m.aimT-m.aim)*Math.min(1,d*22);for(const[b,k]of r.aim)G[b*N5]+=m.aim*k;
 if(r.spin){const go=act||m.et<.5?r.spin:0;m.sv+=(go-m.sv)*Math.min(1,d*(go?14:2.4));m.spin+=m.sv*d}
 // 용수철
 const K=r.K,D=r.D,ns=Math.max(1,Math.ceil(d/.011)),h=d/ns;
 for(let i=0;i<n;i++){const b=i*N5,k=K[i],q=D[i];for(let c=0;c<5;c++){let v=V[b+c],s=S0[b+c];const to=G[b+c];if(v==0&&s==0&&to==0)continue;for(let j=0;j<ns;j++){s+=((to-v)*k-s*q)*h;v+=s*h}if(Math.abs(v-to)<1e-4&&Math.abs(s)<1e-3){v=to;s=0}V[b+c]=v;S0[b+c]=s}}
 for(const[i,k]of r.roll)O[i*N5]+=(V[1]+O[1])*k;
 solve(m,d);return m}
const shake1=(O,a,t)=>{O[1]+=a*Math.sin(t*71);O[2]+=a*.6*Math.sin(t*93+1)};
// 뼈마다 자리 계산. 늘어진 것은 어미 뼈가 움직인 반대쪽으로 끌려요
function solve(m,d){const r=m.r,V=m.v,O=m.o,W=m.W,S0=m.s,P=m.pp,fst=m.first;m.first=0;for(let i=0;i<r.n;i++){const[,p,px,py]=r.b[i],b=i*N5,w=i*6;let a=1,bb=0,c=0,dd=1,e=0,f=0;if(p>=0){const q=p*6;a=W[q];bb=W[q+1];c=W[q+2];dd=W[q+3];e=W[q+4];f=W[q+5]}
  const x=px+V[b+1]+O[b+1],y=py+V[b+2]+O[b+2],gx=a*x+c*y+e,gy=bb*x+dd*y+f,pa=Math.atan2(bb,a);
  if(r.lag[i]&&d>0&&!fst){const L=r.lag[i],dx=gx-P[i*3],dy=gy-P[i*3+1],da=pa-P[i*3+2],cs=Math.cos(pa),sn=Math.sin(pa),lx=dx*cs+dy*sn,ly=-dx*sn+dy*cs;let q=-da-(r.cx[i]*ly-r.cy[i]*lx);q=clamp(q*L,-.12,.12);V[b]=clamp(V[b]+q,-1.1,1.1)}
  P[i*3]=gx;P[i*3+1]=gy;P[i*3+2]=pa;
  const A=V[b]+O[b],C=Math.cos(A),Q=Math.sin(A),sx=1+V[b+3]+O[b+3],sy=1+V[b+4]+O[b+4],k1=C*sx,k2=Q*sx,k3=-Q*sy,k4=C*sy;
  W[w]=a*k1+c*k2;W[w+1]=bb*k1+dd*k2;W[w+2]=a*k3+c*k4;W[w+3]=bb*k3+dd*k4;W[w+4]=gx-W[w]*px-W[w+2]*py;W[w+5]=gy-W[w+1]*px-W[w+3]*py}}
// ---------- 그리기 ----------
const tint={};
function sheet(f,r,small){const j=jobKey(f.k,f.t),key=r.id+j+(small?'s':'');if(!j&&!small)return r.img;if(tint[key])return tint[key];const c=document.createElement('canvas'),z=small?.5:1;c.width=Math.ceil(r.img.width*z);c.height=Math.ceil(r.img.height*z);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(r.img,0,0,r.img.width*z,r.img.height*z);if(j){x.globalCompositeOperation='color';x.globalAlpha=.5;x.fillStyle=JOBS[f.k].col;x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;x.globalCompositeOperation='destination-in';x.drawImage(r.img,0,0,r.img.width*z,r.img.height*z)}return tint[key]=c}
const vis1=(m,v)=>{if(!v)return true;const n=v[1];if(v[0]=='e')return m.e?n=='1':n=='0';if(v[0]=='m')return m.mo?n=='1':n=='0';if(v[0]=='b')return+n==((Math.floor(m.spin)%3)+3)%3;return true};
const hasE0=r=>r.he??(r.he=r.p.some(p=>p[1]=='e0')),hasM1=r=>r.hm??(r.hm=r.p.some(p=>p[1]=='m1'));
function paint(X,f,m,B,L,o){const r=m.r,W=m.W,q=Math.hypot(B.a,B.b),small=q<.5,I=sheet(f,r,small),z=small?.5:1;const e0=hasE0(r);
 for(let i=o.from||0;i<(o.to??r.p.length);i++){const p=r.p[i],v=p[1];if(v){if(v[0]=='e'&&!e0){if(!m.e)continue}else if(v=='m0'&&!hasM1(r)){}else if(!vis1(m,v))continue}const w=p[0]*6,a=W[w],b=W[w+1],c=W[w+2],d=W[w+3],e=W[w+4],g1=W[w+5];X.setTransform(B.a*a+B.c*b,B.b*a+B.d*b,B.a*c+B.c*d,B.b*c+B.d*d,B.a*e+B.c*g1+B.e,B.b*e+B.d*g1+B.f);X.drawImage(I,p[2]*z,p[3]*z,p[4]*z,p[5]*z,p[6],p[7],p[4],p[5])}}
let scr=null;
function render1(X,f,m,l,px,py,s,o){const q=s*l.sc*(l.c.width/m.r.w),fl=o.flip?-1:1,ax=l.ax*m.r.w/l.c.width,ay=l.ay*m.r.h/l.c.height;X.save();X.translate(px,py);if(o.rot)X.rotate(o.rot);X.scale(q*fl*(o.sx||1),q*(o.sy||1));X.translate(-ax,-ay);const t=X.getTransform(),B={a:t.a,b:t.b,c:t.c,d:t.d,e:t.e,f:t.f};
 if(o.white||o.alpha!=null&&o.alpha<1){ // 겹친 부위가 비치지 않게 따로 한 장에 그린 뒤 얹어요
  const z=Math.hypot(B.a,B.b),mg=.45,w=Math.ceil(m.r.w*(1+mg*2)*z),h=Math.ceil(m.r.h*(1+mg*1.2)*z);if(!scr)scr=document.createElement('canvas');if(scr.width<w)scr.width=w;if(scr.height<h)scr.height=h;const Y=scr.getContext('2d');Y.setTransform(1,0,0,1,0,0);Y.globalCompositeOperation='source-over';Y.clearRect(0,0,scr.width,scr.height);paint(Y,f,m,{a:z,b:0,c:0,d:z,e:m.r.w*mg*z,f:m.r.h*mg*z},l,{});Y.setTransform(1,0,0,1,0,0);if(o.white){Y.globalCompositeOperation='source-in';Y.fillStyle='#fff';Y.fillRect(0,0,w,h);Y.globalCompositeOperation='source-over'}
  if(o.alpha!=null)X.globalAlpha*=o.alpha;X.drawImage(scr,0,0,w,h,-m.r.w*mg,-m.r.h*mg,w/z,h/z)}
 else paint(X,f,m,B,l,{});X.restore();return B}
// 한참 안 쓴 그림은 비워요 (다시 필요하면 다시 받아요)
function tidy(){const L=Object.values(R);if(L.length<=24)return;const t=performance.now();for(const r of L.sort((a,b)=>a.used-b.used).slice(0,L.length-24))if(t-r.used>45000){delete R[r.id];LS[r.id]=null;for(const k in tint)if(k.startsWith(r.id))delete tint[k]}}
// 뼈에 붙은 점이 화면(거리)에서 어디인지
function spot(f,m,l,px,py,s,o,b,x,y){const q=s*l.sc*(l.c.width/m.r.w),W=m.W,w=b*6,X=W[w]*x+W[w+2]*y+W[w+4]-l.ax*m.r.w/l.c.width,Y=W[w+1]*x+W[w+3]*y+W[w+5]-l.ay*m.r.h/l.c.height,A=X*q*(o.flip?-1:1)*(o.sx||1),C=Y*q*(o.sy||1),c=Math.cos(o.rot||0),n=Math.sin(o.rot||0);return{x:px+A*c-C*n,y:py+A*n+C*c,r:Math.atan2(W[w+1],W[w])*(o.flip?-1:1)}}
return{R,need,tidy,step,render1,spot,isForm,FORMS,paint,ver:VER}})();
// ---------- 게임에 끼워 넣기 ----------
let MOF=null,MOMODE=null; // 지금 그리는 동물
const moOn=()=>!window.BOT&&!window.MOOFF;
const mo_warp=warp;warp=function(x,l,px,py,s,o={}){const f=MOF;if(!f||!moOn()||!l.c||f.k==null)return mo_warp(x,l,px,py,s,o);const A=artOf(f.k,f.t);if(!A||look(f.k,f.t)!==l)return mo_warp(x,l,px,py,s,o);
 const r=MO.need(A.id);if(!r)return mo_warp(x,l,px,py,s,o);if(o.white&&f.evo)return mo_warp(x,l,px,py,s,o);
 const m=MO.step(f,r,MOMODE);const whole=f.evo||f.mv||MOMODE,q={flip:m.ev&&m.ev===r.mv.u&&m.et<m.ev.hd?m.fc<0:o.flip,rot:o.rot,alpha:o.alpha,white:o.white,sx:whole?o.sx:1,sy:whole?o.sy:1};if(f.hurt>0&&!o.white)px+=0;
 const rd=RD&&RD.L===l&&!RD.done&&!o.white;MO.render1(x,f,m,l,px,py,s,q);
 if(!MOMODE&&!o.white&&r.mz.length)m.mz=r.mz.map(z=>MO.spot(f,m,l,px,py,s,q,z[0],z[1],z[2]));
 if(r.eye&&!o.white&&!MOMODE){const e=MO.spot(f,m,l,px,py,s,q,...r.eye);f.eye={x:e.x,y:e.y}}
 if(!rd)return;RD.done=1;const c=RD.r,E=SEATART[seatOf(f).id],a=MO.spot(f,m,l,px,py,s,q,r.seat,E.feet[0]*r.w,E.feet[1]*r.h),M=SM[c.slot],b={x:M.x,y:M.y};if(!o.rot){M.x=a.x;M.y=a.y}
 NOSH=1;MOF=c;x.save();x.translate(a.x,a.y);x.rotate(a.r*.8);x.translate(-a.x,-a.y);try{x_drawA(c)}finally{x.restore();MOF=f;NOSH=0;M.x=b.x;M.y=b.y}
 const F=IMG['seat_'+seatOf(f).id],R4=E.front;if(F){const B=MO.render1(x,f,{r:{...r,p:[]},W:m.W},l,px,py,s,q),w=r.seat*6,W=m.W;x.save();x.setTransform(B.a,B.b,B.c,B.d,B.e,B.f);x.transform(W[w],W[w+1],W[w+2],W[w+3],W[w+4],W[w+5]);x.drawImage(F,R4[0]*r.w,R4[1]*r.h,R4[2]*r.w,R4[3]*r.h);x.restore()}};
const mo_drawA=drawA;drawA=function(f){const o=MOF;MOF=f;try{mo_drawA(f)}finally{MOF=o}};
// 손으로 들어 옮길 때와 날아가는 필살기에서도 팔다리가 움직여요
const mo_look=look;look=function(k,t){const L=mo_look(k,t);if(drag&&drag.on&&drag.f&&!MOF&&MOR&&t===drag.f.t){MOR=0;MOF=drag.f;MOMODE='held'}return L};
let MOR=0;const mo_render=render;render=function(){MOF=null;MOMODE=null;try{mo_render()}finally{MOF=null;MOMODE=null}};
const mo_drawAim=drawAim;drawAim=function(){mo_drawAim();MOR=1};
const mo_drawZones=drawZones;drawZones=function(){MOR=0;for(const z of zones)if(z.mo&&z.mo.mo&&z.mo.mo.mz){const L=z.mo.mo.mz,q=L[z.mi%L.length];if(z.k=='jet'||z.t<.02){z.x=q.x;z.y=q.y}}
 const Z=zones.filter(z=>z.k=='breath'&&z.by&&z.by.mo&&z.by.eye).map(z=>[z,z.x,z.y]);for(const[z]of Z){z.x=z.by.eye.x+z.s*10;z.y=z.by.eye.y}
 const F=zones.filter(z=>z.k=='flyby');if(F.length==1&&F[0].f){MOF=F[0].f;MOMODE='fly'}try{mo_drawZones()}finally{MOF=null;MOMODE=null;for(const[z,x,y]of Z){z.x=x;z.y=y}}};
// 물줄기와 총알이 실제 총구, 코끝에서 나오게 보이는 자리만 옮겨요 (맞는 판정은 그대로)
const mo_stepA=stepA;stepA=function(f,dt){if(!moOn()||!f.mo||!f.mo.mz)return mo_stepA(f,dt);const a=shots.length,b=zones.length;mo_stepA(f,dt);const m=f.mo,L=m.mz;
 for(let i=a;i<shots.length;i++){const p=shots[i];if(p.by!==f||p.vx==null)continue;p.mo=f;p.mi=/^(glove|rocket|ball|bub)$/.test(p.k)&&f.sp>1.2?L.length-1:(m.shot=(m.shot||0)+1)%L.length;m.aimT=clamp(Math.atan2(p.vy,Math.abs(p.vx)),-.45,.45)}
 for(let i=b;i<zones.length;i++){const z=zones[i];if(z.k=='jet'||z.k=='paw'){z.mo=f;z.mi=i-b;const q=L[z.mi%L.length];m.aimT=clamp(Math.atan2(z.ty-q.y,Math.abs(z.tx-q.x)),-.4,.45)}}};
const mo_drawShots=drawShots;drawShots=function(){const L=[];for(const p of shots)if(p.mo&&p.t<.2){if(p.ox==null){const q=p.mo.mo&&p.mo.mo.mz&&p.mo.mo.mz[p.mi];if(!q)continue;p.ox=q.x-p.x+p.vx*p.t;p.oy=q.y-p.y+p.vy*p.t}const u=1-p.t/.2,k=u*u*(3-2*u);L.push([p,p.x,p.y]);p.x+=p.ox*k;p.y+=p.oy*k}try{mo_drawShots()}finally{for(const[p,x,y]of L){p.x=x;p.y=y}}};
// 다음에 진화할 모습을 미리 받아 둬서, 진화하자마자 움직여요
let moT=0;const mo_update=update;update=function(dt){mo_update(dt);if(!moOn()||!S||!S.an||(moT-=dt)>0)return;moT=.4;MO.tidy();for(const f of S.an){const A=artOf(f.k,f.t);if(A&&!MO.R[A.id.slice(4)]){MO.need(A.id);return}}if(!Load.st.all||S.an.length>16)return;for(const f of S.an)for(let i=0;i<3;i++)if(f.t[i]<3){const t=[...f.t];t[i]++;const A=artOf(f.k,t);if(A&&!MO.R[A.id.slice(4)]){MO.need(A.id);return}}};
