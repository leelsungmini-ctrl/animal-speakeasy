// 손가락으로 누르기 (v23): 손님, 친구 가운데 손가락에 가장 가까운 것을 골라요. 크기는 모두 화면의 진짜 픽셀(css px)이에요.
const FING={guest:26,animal:12,gap:8},MOUSE={guest:6,animal:0,gap:3},fg=()=>TOUCH||PH?FING:MOUSE;
const pxW=()=>cam.z*SC; // 거리의 1이 화면에서 몇 픽셀인지
const canServe=q=>q&&!q.out&&!q.wait&&q.in>=.6&&S.stock[q.want]>0;
// ---------- 손님 주문 말풍선: 멀리서 봐도 읽히게 키우고, 옆 손님과 안 겹치게 벌려요 ----------
function bub23(){const by={},k=Math.max(1,(PH?27:23)/(36*cam.z)),R=41*k;for(const id in S.guests){const q=S.guests[id];q.bx=null;if(q.in<1||q.out||!N||q.play)continue;const p=gpos(id),r=id.split(':')[0];q.gx=p.x;q.gy=p.y;(by[r]=by[r]||[]).push(q)}
 for(const r in by){const L=by[r].sort((a,b)=>a.gx-b.gx),n=L.length,x0=colX(+r.split(',')[0]),gap=Math.min(2*R,(RW-2*R+40)/Math.max(1,n-1)),mid=L.reduce((a,q)=>a+q.gx,0)/n,w=gap*(n-1)/2,c=clamp(mid,x0+R+w-20,x0+RW-R-w+20);L.forEach((q,i)=>{q.bx=n>1&&gap>L[1].gx-L[0].gx?c+(i-(n-1)/2)*gap:clamp(q.gx,x0+R,x0+RW-R);q.bk=k;q.br=R;q.by=q.gy-182-36*k})}}
function tail23(q,x,y){if(q.bk<1.15)return;g.fillStyle='#fff7e0';g.strokeStyle=INK;g.lineWidth=5;g.lineJoin='round';const w=13*q.bk,b=q.by+q.br*.7;g.beginPath();g.moveTo(q.bx-w,b);g.lineTo(x,y-176);g.lineTo(q.bx+w,b);g.closePath();g.stroke();g.fill()}
const t_dg=drawGuests;drawGuests=function(){bub23();t_dg()};
// ---------- 무엇을 눌렀는지 ----------
const t_hitA=hitA,rectD=(x,y,a,b,c,d)=>Math.hypot(Math.max(a-x,0,x-b),Math.max(c-y,0,y-d));
function pickAt(x,y){if(!S||!S.an)return null;const p=pxW(),F=fg();let o=null,bs=1e9;const put=(q,s)=>{if(s<bs){bs=s;o=q}};
 if(!pickM)for(const id in S.guests){const q=S.guests[id];if(q.out||q.in<.6)continue;const P=gpos(id),body=rectD(x,y,P.x-36,P.x+36,P.y-185,P.y),bub=q.bx!=null?Math.hypot(x-q.bx,y-q.by)-q.br:1e9,d=Math.min(body,bub)*p;if(d<=F.guest)put({g:id},Math.max(0,d)-(canServe(q)?F.gap:0)-(bub<=0?6:0))}
 const f=t_hitA(x,y);if(f)put({f},0);else if(!pickM&&F.animal)for(const f of S.an){if(f.mv)continue;const P=pos(f),w=bodyOf(f),d=rectD(x,y,P.x-w,P.x+w,P.y-hOf(f),P.y+16)*p;if(d<=F.animal)put({f},d+2)}
 return o}
hitA=(x,y)=>{const o=pickAt(x,y);return o&&o.f||null};hitG=(x,y)=>{const o=pickAt(x,y);return o&&o.g||null};
// 손님을 빗나가 술집 안을 눌러도, 술을 줄 수 있는 손님이 있으면 가장 가까운 손님에게 줘요
function roomTap(x,y){if(!(TOUCH||PH)||!N)return false;const k=roomAt(x,y);if(!k)return false;const L=Object.keys(S.guests).filter(id=>id.startsWith(k+':')&&canServe(S.guests[id])).sort((a,b)=>Math.abs(gpos(a).x-x)-Math.abs(gpos(b).x-x));if(!L.length)return false;serveClick(L[0]);return true}
