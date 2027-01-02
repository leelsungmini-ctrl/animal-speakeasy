// 통나무 간판 UI의 공통 도구. 그림은 ui/ 폴더(art/pieces.js로 뽑음), 모양은 wood.css, 화면 배치는 wood_ui.js
const WOODIMG={arrg:'ui/arrg.webp',arrr:'ui/arrr.webp',arrw:'ui/arrw.webp',badge:'ui/badge.webp',bar:'ui/bar.webp',board:'ui/board.webp',btng:'ui/btng.webp',btno:'ui/btno.webp',btnr:'ui/btnr.webp',btnw:'ui/btnw.webp',card:'ui/card.webp',cardno:'ui/cardno.webp',cardon:'ui/cardon.webp',cardp:'ui/cardp.webp',crate:'ui/crate.webp',cup:'ui/cup.webp',cupt:'ui/cupt.webp',dark:'ui/dark.webp',darkr:'ui/darkr.webp',hammer:'ui/hammer.webp',hudc:'ui/hudc.webp',hudl:'ui/hudl.webp',logo:'ui/logo.webp',moon:'ui/moon.webp',mug0:'ui/mug0.webp',mug1:'ui/mug1.webp',mug2:'ui/mug2.webp',plank:'ui/plank.webp',plank2:'ui/plank2.webp',plankc:'ui/plankc.webp',plankg:'ui/plankg.webp',plankr:'ui/plankr.webp',post:'ui/post.webp',rope:'ui/rope.webp',s_fast:'ui/s_fast.webp',s_fast2:'ui/s_fast2.webp',s_minus:'ui/s_minus.webp',s_mute:'ui/s_mute.webp',s_pause:'ui/s_pause.webp',s_play:'ui/s_play.webp',s_plus:'ui/s_plus.webp',s_snd:'ui/s_snd.webp',s_x:'ui/s_x.webp',s_zoom:'ui/s_zoom.webp',star0:'ui/star0.webp',star1:'ui/star1.webp',tag:'ui/tag.webp'},WI={};
const CUPW=178; // 오른쪽 친구 찬장의 너비
// 화면에 쓰는 그림을 미리 받아서, 창을 처음 열 때 빈 채로 번쩍이지 않게 해요
const woodReady=()=>Object.entries(WOODIMG).map(([n,u])=>new Promise(r=>{const i=new Image();i.onload=()=>{WI[n]=i;r()};i.onerror=r;i.src=u}));
// 캔버스에 널빤지를 9조각으로 늘려 그리기 (x,y,w,h는 나무가 보이는 자리)
// 한 번만 늘려 그려 두고 통째로 써요: 조각 사이에 실금이 안 보이고, 테두리 굵기도 늘 같아요
const PLKC={};function plk(g,n,x,y,w,h){const i=WI[n];if(!i)return;const S=2,k=Math.min(.5,h/148),sw=88,sh=60,ml=40*k,mt=24*k,mb=48*k,key=n+Math.round(w)+'_'+Math.round(h);let c=PLKC[key];
 if(!c){const ks=Object.keys(PLKC);if(ks.length>160)delete PLKC[ks[0]];c=PLKC[key]=document.createElement('canvas');const W=Math.round((w+2*ml)*S),H=Math.round((h+mt+mb)*S),a=Math.round(Math.min(sw*k*S,W/2)),b=Math.round(Math.min(sh*k*S,H/2));c.width=W;c.height=H;const q=c.getContext('2d'),
 X=[0,sw,i.width-sw,i.width],Y=[0,sh,i.height-sh,i.height],U=[0,a,W-a,W],V=[0,b,H-b,H];for(let r=0;r<3;r++)for(let o=0;o<3;o++)if(U[o+1]>U[o]&&V[r+1]>V[r])q.drawImage(i,X[o],Y[r],X[o+1]-X[o],Y[r+1]-Y[r],U[o],V[r],U[o+1]-U[o],V[r+1]-V[r])}
 g.drawImage(c,x-ml,y-mt,w+2*ml,h+mt+mb)}
// 증축 간판
function woodSign(X,Y,ok){g.save();plk(g,ok?'plank':'plank2',X-105,Y-60,210,120);g.restore();return 1}
function woodRound(r){const i=WI.badge;if(!i)return;const s=r/28;g.save();g.filter='saturate(.55) brightness(.75) hue-rotate(18deg)';g.drawImage(i,-36*s,-36*s,72*s,72*s);g.restore()}
// 그림 단추: 글자 대신 그림을 바꾸고, 이름은 화면 낭독기에 남겨요
function icon(q,n,label){const e=document.querySelector(q);e.style.backgroundImage=`var(--s-${n})`;e.setAttribute('aria-label',label);e.title=label}
let overCup=()=>ptr.x>W-CUPW&&ptr.y>84&&ptr.y<84+document.querySelector('#shop').offsetHeight&&!document.querySelector('#hud').classList.contains('demo');
