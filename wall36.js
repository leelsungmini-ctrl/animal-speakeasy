// 벽이 아슬아슬하게 (v36). 숫자는 WALL36에.
const WALL36={
 fix:{c:15,night:.5,town:[1,1.3,1.6,2],up:1.35,max:9,wood:3}, // 고치기 값: 밤마다 night만큼, 같은 밤에 고칠 때마다 up배 비싸져요. wood번 고칠 때마다 나무도 하나 더
 kid:{want:[1,2],up:1.4,dn:.7,lo:.5,hi:5,calm:.55,keep:.7,grit:[2,12],run:.1}, // 꼬마 포도알: 지난 시간에 want보다 적게 벽에 닿았으면 다음 시간에 up배 튼튼해지고, 많이 닿았으면 dn배. 벽이 calm보다 낮으면 가장 약하게. 다음 밤에는 keep만큼 이어져요. 튼튼함이 grit[0]을 넘거나 grit[1]초 넘게 버틴 꼬마는 오기가 생겨서 안 밀리고 안 멈춰요 (밤이 늘어지지 않게)
 crack:{hit:.2,most:.5}, // 금: 깎인 벽의 hit만큼은 그 밤에는 다시 못 고쳐요. 많아야 벽의 most까지
};
fixCost=()=>{if(!S||S.rich||S.les!=null&&S.les<LES.length)return[15,1];const F=WALL36.fix,n=Math.min(F.max,S.st.fixN||0);return[Math.round(F.c*(1+F.night*idx34())*F.town[TOWN]*F.up**n/5)*5,1+Math.floor(n/F.wood)]};
{const o=startHour;startHour=function(){const was=N,K=WALL36.kid;o();if(!N||N===was)return;if(S.kp36){const l=S.kl36||0;S.kd36=clamp((S.kd36||1)*(l<K.want[0]?K.up:l>K.want[1]?K.dn:1),K.lo,K.hi)}S.kl36=0;S.kp36=N.q.filter(q=>q.cl=='kid').length}}
{const o=spawn;spawn=function(k,s,c){const e=o(k,s,c);if(e&&c=='kid'){const h=S.wall<wallMax()*WALL36.kid.calm?WALL36.kid.lo:Math.max(WALL36.kid.lo,(S.kd36||1)*easeOf());e.hp*=h;e.max*=h;e.kh36=h;e.sp*=1+Math.max(0,h-1)*WALL36.kid.run}return e}}
{const o=stepEnemy;stepEnemy=function(e,dt){if(!e.kid)return o(e,dt);const G=WALL36.kid.grit;e.kt36=(e.kt36||0)+dt;if(e.kh36>=G[0]||e.kt36>G[1]){e.stun=e.fear=e.ice=0;if(e.kx36!=null&&(e.x-e.kx36)*e.side>0)e.x=e.kx36}o(e,dt);e.kx36=e.kx36==null||(e.x-e.kx36)*e.side<0?e.x:e.kx36}}
{const o=carryOf;carryOf=function(){const c=o();if(c&&S.kd36)c.kd36=Math.max(1,S.kd36*WALL36.kid.keep);return c}}
{const o=applyCarry;applyCarry=function(s,r){o(s,r);if(r.carry&&r.carry.kd36)s.kd36=r.carry.kd36}}
// 금 간 벽: 맞은 자국은 해가 뜰 때까지 남아요. 방을 닫거나 지어서 벽 크기가 바뀐 것은 맞은 것으로 안 쳐요
const wallCap=()=>wallMax()-(S.crk36||0);let w36=null;
const crack36=()=>{if(!S||S.rich||demo||over||S.les!=null&&S.les<LES.length||!started){w36=null;return}const C=WALL36.crack,q=w36,m=wallMax();if(q&&q.s===S&&q.m!=m){if(m<q.m)S.crk36=(S.crk36||0)*m/q.m}else if(q&&q.s===S&&S.wall<q.w-.5)S.crk36=Math.min(wallMax()*C.most,(S.crk36||0)+(q.w-S.wall)*C.hit);S.wall=Math.min(S.wall,wallCap());w36={s:S,w:S.wall,m}};
{const o=update;update=function(dt){o(dt);crack36()}}
{const o=fix;fix=function(){if(S.wall>=wallCap()-4)return;o()}}
// 막대 오른쪽 끝의 빗금이 금 간 만큼이에요
{const e=document.createElement('u');e.className='crk36';$('#wall').append(e);let k='';const o=ui;ui=function(){o();if(!S)return;const c=demo?0:Math.min(.5,(S.crk36||0)/wallMax()),q=c.toFixed(3);if(q!=k){k=q;e.style.width=c*100+'%';e.hidden=c<.004}
 if(S.crk36){const f=$('#fix');if(!f.hidden&&S.wall>=wallCap()-4)f.hidden=true;if(!window.BOT&&c>.05&&!S.found.crk36&&!bn&&!over){S.found.crk36=1;if(!trip.crk36){trip=getTrip();trip.crk36=1;setTrip(trip);bn={a:'맞은 벽에 금이 갔어요. 금 간 만큼은 해가 떠야 다시 고쳐져요',b:'',t:0,max:4,sm:1}}}}}}
