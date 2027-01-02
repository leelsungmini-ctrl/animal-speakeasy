// 음료판(v41). window.SOFT=1이면 켜져요. 게임 안의 말과 그림을 화면에 나올 때만 음료로 바꿔요. 규칙과 저장은 그대로예요.
// 새 글을 쓸 때 술과 관련된 낱말이 늘면 SW41에 한 줄 더하면 돼요. 앞에 있는 것부터 바꿔요.
const SOFTC={wine:['#8a3a9c','#4a1658','#c98ad8'],beer:['#f0bc68','#b87828','#ffe8b8'],whiskey:['#6a3418','#2c1208','#b87440'],rum:['#b8dc6a','#6a9a2c','#ecffc0'],ins:['#f0c04a','#a86a14','#ffeaa0'],mak:['#f2dcae','#b8935a','#fff6dc'],chk:['#9a5a2c','#4e2810','#d89a5c'],bour:['#f4c84a','#b07c14','#fff0a8'],teq:['#a8e46a','#5a9a2c','#e8ffc4']};
const SN41={wine:'포도 주스',beer:'크림소다',whiskey:'참나무 콜라',rum:'사탕수수 주스',ins:'인삼 꿀차',mak:'식혜',chk:'칡차',bour:'옥수수 크림소다',teq:'용설란 에이드'};
const SW41=[['레드 와인','포도 주스'],['와인잔','주스잔'],['포도주','포도 주스'],['와인','포도 주스'],['맥주잔','소다잔'],['맥주배','소다배'],['맥주','크림소다'],['위스키','참나무 콜라'],
 ['사탕수수 럼','사탕수수 주스'],['옥수수 버번','옥수수 크림소다'],['용설란 데킬라','용설란 에이드'],['버번','옥수수 크림소다'],['데킬라','용설란 에이드'],['막걸리','식혜'],['인삼주','인삼 꿀차'],['칡술','칡차'],
 ['말술이었어','한 주전자씩 마셨어'],['샴페인 잔','사이다 잔'],['샴페인','사이다'],['진토닉','레몬 토닉'],['꿀술','꿀차'],['폭탄주','폭탄 소다'],['숙성주','숙성 콜라'],['칵테일','에이드'],['말술','큰 주전자'],['술고래','물고래'],['숙취','배탈'],['안주','간식'],
 ['양조장','음료 공방'],['양조','음료 만들기'],['증류기','탄산 기계'],['증류통','탄산통'],['바텐더','음료 장인'],['비밀 술집','비밀 소다집'],['비밀술집','비밀소다집'],['술집','소다집'],['술기운','신나는 기운'],['술잔','음료잔']];
const JO41={'을':'를','이':'가','은':'는','과':'와','으로':'로','이에요':'예요','이었':'였','이라':'라','이나':'나','이랑':'랑','이야':'야','이다':'다','아':'야'},OJ41=Object.fromEntries(Object.entries(JO41).map(([a,b])=>[b,a]));
const bat41=w=>{const c=(w.charCodeAt(w.length-1)-44032)%28;return c>0?c==8?2:1:0};
const jo41=(w,j)=>{if(!j)return w;const b=bat41(w),a=OJ41[j]||j;return w+(JO41[a]?(b==0||a=='으로'&&b==2)?JO41[a]:a:j)};
const esc41=SW41.map(([a,b])=>[new RegExp((a.length<3&&a!='술집'?'(?<![가-힣])':'')+a+'(?:(이에요|예요|으로|이라고|이라|이나|이랑|이야|이다|을|를|이|가|은|는|과|와|로|랑|야)(?![가-힣])|(이었|였))?','g'),b]);
const TAB41=[[/럼주/g,'사탕수수 주스'],[/(?<![가-힣])럼(?=[을이은과도,. ]|$|<)(을|이|은|과)?(?! )/g,(m,j)=>jo41('사탕수수 주스',j)]],MEM41=new Map;
function soft41(t){if(t==null)return t;t=String(t);if(!SOFT41||!/[술맥와위포럼버데막인칡샴진꿀폭숙칵안양증바취얼]/.test(t))return t;let r=MEM41.get(t);if(r!=null)return r;r=t;
 r=r.replace(/(?<![가-힣])취한(?![가-힣])/g,'어질어질한').replace(/(?<![가-힣])취해서/g,'어질어질해서').replace(/(?<![가-힣])취해(?![가-힣])/g,'어질어질해').replace(/(?<![가-힣])취했/g,'어질어질했').replace(/얼큰한/g,'신이 난').replace(/얼큰해/g,'신이 나').replace(/얼큰/g,'신남');
 for(const[x,b]of esc41)r=r.replace(x,(m,j,k)=>jo41(b,j||k));
 r=r.replace(/(?<![가-힣])술(?:(이에요|이라고|이라|이나|이랑|이야|이다|으로|을|이|은|과|로|아)(?![가-힣])|(이었))?/g,(m,j,k)=>jo41('음료',j=='로'?'로':j||k));
 r=r.replace(/([가-힣])(['"”’])이라/g,(m,c,q)=>bat41(c)?m:c+q+'라');
 if(MEM41.size>6000)MEM41.clear();MEM41.set(t,r);return r}
{const C=CanvasRenderingContext2D.prototype;for(const k of['fillText','strokeText','measureText']){const o=C[k];C[k]=function(t,...a){return o.call(this,SOFT41?soft41(t):t,...a)}}}
// 화면의 글: 새로 생기거나 바뀐 글만 살펴요. 끄면 처음 글로 되돌려요
const OR41=new WeakMap,AT41=['aria-label','alt','title'];let ob41=null;
function text41(n){const v=n.nodeValue,w=OR41.get(n);if(w&&w[1]==v)return;const r=soft41(v);if(r!=v){OR41.set(n,[v,r]);n.nodeValue=r}}
function walk41(n){if(n.nodeType==3)return text41(n);if(n.nodeType!=1||/^(SCRIPT|STYLE)$/.test(n.tagName))return;const fix=e=>{for(const a of AT41){const v=e.getAttribute&&e.getAttribute(a);if(v){const r=soft41(v);if(r!=v)e.setAttribute(a,r)}}};fix(n);const W=document.createTreeWalker(n,5,{acceptNode:e=>/^(SCRIPT|STYLE)$/.test(e.tagName)?2:1});while(W.nextNode()){const e=W.currentNode;e.nodeType==3?text41(e):fix(e)}}
function setSoft41(on){SOFT41=!!on;if(on){walk41(document.body);document.title=soft41(document.title);if(!ob41)ob41=new MutationObserver(L=>{for(const m of L)if(m.type=='characterData')text41(m.target);else if(m.type=='attributes'){const v=m.target.getAttribute(m.attributeName),r=soft41(v);if(r!=v)m.target.setAttribute(m.attributeName,r)}else for(const n of m.addedNodes)walk41(n)});ob41.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT41})}
 else{if(ob41)ob41.disconnect();const W=document.createTreeWalker(document.body,4);while(W.nextNode()){const n=W.currentNode,w=OR41.get(n);if(w&&w[1]==n.nodeValue)n.nodeValue=w[0]}}
 if(window.Load)apply41({...sel41})}
if(SOFT41)setSoft41(1);
