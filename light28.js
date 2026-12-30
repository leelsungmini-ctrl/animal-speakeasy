// 후반에도 가볍고 또렷하게 (v28). 느려지면 먼저 반짝임을 줄이고, 화질은 마지막에 조금만 낮췄다가 괜찮아지면 되돌려요.
// 예전에는 한 번 느려지면 화질을 55%까지 낮추고 다시 올리지 않았어요. 저전력 모드(초당 30장)에서도 그렇게 됐어요.
const LIGHT28={res:[1,1,1,.88,.78],parts:[[420,260,150,110,80],[230,150,95,70,50]],nums:[[24,16,10,8,6],[12,9,6,5,4]],bub:[6,4,3,2,2],busy:14};
let LV28=0;const G28={t:0,n:0,s:0,base:1000/60,bad:0,good:0,wait:4};
const cap28=a=>a[PH?1:0][LV28],busy28=()=>en.length>LIGHT28.busy;
function set28(l){LV28=l;const q=LIGHT28.res[l];if(q!=QK){QK=q;fit()}}
function pace28(t){const d=t-G28.t;G28.t=t;if(started&&S&&!paused&&!document.hidden&&d>0&&d<400&&!(window.Pour&&Pour.active)){G28.s+=d;G28.n++;if(G28.s>1600&&G28.n>5){const a=G28.s/G28.n,calm=!N||N.clear>0||en.length<4;G28.n=G28.s=0;
  // 한가할 때도 느린 기기(저전력 모드)는 그 빠르기를 기준으로 삼아요
  if(calm&&!parts.length)G28.base=lerp(G28.base,clamp(a,8,40),.5);else if(a<G28.base)G28.base=Math.max(8,a);
  if(a>Math.max(21,G28.base*1.28)){G28.good=0;if(++G28.bad>1){G28.bad=0;if(LV28<4){if(G28.up){G28.up=0;G28.wait=Math.min(24,G28.wait*2)}set28(LV28+1)}}}
  else{G28.bad=0;if(++G28.good>=G28.wait&&LV28){G28.good=0;G28.up=1;set28(LV28-1)}}}}
 requestAnimationFrame(pace28)}if(!window.BOT)requestAnimationFrame(pace28);
// 솎아내기: 오래된 것부터가 아니라 골고루 줄여서 터지는 모양은 남겨요
const thin28=(L,n)=>{if(L.length<=n)return L;const k=L.length/n,o=[];for(let i=0;i<n;i++)o.push(L[Math.floor(i*k+k-1e-6)]);return o};
{const o=fx;fx=function(dt){o(dt);if(window.BOT||paused)return;parts=thin28(parts,cap28(LIGHT28.parts));const c=cap28(LIGHT28.nums);let n=0;for(const t of texts)if(/^\d/.test(t.s))n++;if(n>c)texts=texts.filter(t=>!/^\d/.test(t.s)||n--<=c);if(busy28()&&shake>12)shake=12;const b=LIGHT28.bub[LV28];if(N&&!N.clear&&bub.length>b)bub.splice(0,bub.length-b)}}
// 통그림을 휘게 그리는 띠의 수
const slice28=()=>LV28>1||en.length>24?3:cam.z<.5||busy28()?4:9;
// 빛 번짐은 한 번만 만들어 두고 다시 써요
const GL28={};function glow28(x,y,r,c,a){let q=GL28[c];if(!q){q=GL28[c]=document.createElement('canvas');q.width=q.height=128;const z=q.getContext('2d'),d=z.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,c);d.addColorStop(1,c+'00');z.fillStyle=d;z.fillRect(0,0,128,128)}g.globalAlpha=a;g.drawImage(q,x-r,y-r,2*r,2*r)}
