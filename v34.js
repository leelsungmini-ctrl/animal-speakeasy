// v34: 핸드폰에서 창이 화면보다 길면, 아래에 숨은 단추(다음 밤으로, 닫기)를 화면 오른쪽 아래에 미리 보여 줘요
LONG[0]='#stage:not(:has(#aft:not([hidden]))) #dlg:not([hidden]) .bx'; // 문 닫은 뒤 장면이 떠 있으면 밑에 깔린 창은 세지 않아요
{const row=document.createElement('div');row.id='pin34';row.hidden=true;stage.append(row);let key='';
 const GO=/^(닫기|다음 밤으로|첫 화면)/,nm=b=>b.textContent.trim();
 const low=e=>{const y=topOf(e)+e.offsetHeight-260,L=[...e.querySelectorAll('button')].filter(b=>b.offsetWidth&&!b.disabled&&topOf(b)+b.offsetHeight>y),a=L.find(b=>GO.test(nm(b))),r=e.classList.contains('nb')?null:L.find(b=>b.classList.contains('red'));return[...new Set([a,r])].filter(Boolean)};
 const show=e=>{let L=[];if(PH&&e&&e.id!='panel'&&room(e)<-30){L=low(e);if(L.some(b=>topOf(b)+(e.scY||0)+b.offsetHeight*.7<H))L=[]}const k=L.map(nm).join('|');row.hidden=!L.length;row.L=L;if(k==key)return;key=k;row.replaceChildren(...L.map((b,i)=>{const p=document.createElement('button');p.textContent=nm(b).replace(/ ?\(.*/,'');if(b.classList.contains('red'))p.className='red';p.onclick=()=>{p.blur();const t=row.L[i];if(t&&t.isConnected)t.click()};return p}))};
 const o=hint;hint=function(e){o(e);show(e)};const s=slideAll;slideAll=function(){s();if(!longOf())show(null)}}
// 컴퓨터에서 밤이 끝난 창이 화면보다 길면 단추까지 한눈에 보이게 줄여요
{const fit=()=>{const b=$('#dlg .bx');if(!b||PH||$('#dlg').hidden)return;b.style.zoom='';const h=b.getBoundingClientRect().height/SC,k=(H-96)/h;if(k<1)b.style.zoom=Math.max(.7,k);$('#dlg').scrollTop=0},w=f=>function(...a){const r=f(...a);if(!window.BOT){fit();for(const t of[60,400,1300])setTimeout(fit,t)}return r};nightWon=w(nightWon);lose=w(lose)}
