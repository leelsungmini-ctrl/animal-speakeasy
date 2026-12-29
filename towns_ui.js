// 첫 화면의 말뚝에는 다섯 칸만 들어가요. 하늘이 열린 뒤에는 동네 단추들을 "다른 동네" 하나로 접어요.
// 새 동네를 더하면 TPICK에 [단추 id, 이름, 그림, 여는 함수]를 한 줄 더하면 돼요.
const TPICK=[['tH','밤의 항구','lhouse',()=>startHarbor()],['tK','하늘 동네','g_body',()=>startTown(2)],['tD','땅속 동네','d_body',()=>startTown(3)]];
const townsOpen=()=>TPICK.filter(([id])=>!$('#'+id).hidden);
$('#tH').insertAdjacentHTML('beforebegin','<button id="tV" hidden>다른 동네</button>');
function townsUI(){box(`<h1>어느 동네로 갈까요?</h1><div class="map tv">${townsOpen().map(([id,n,p])=>`<button data-v="${id}"><img src="${src(p)}" alt="">${n}</button>`).join('')}</div>`,[['닫기',closeD]],0);
 for(const b of document.querySelectorAll('.tv [data-v]'))b.onclick=()=>{b.blur();closeD();TPICK.find(q=>q[0]==b.dataset.v)[3]()}}
$('#tV').onclick=()=>{Snd.init();townsUI()};
const tvFold=()=>{const L=townsOpen(),f=L.length>1;$('#tV').hidden=!f;for(const[id]of TPICK)$('#'+id).style.display=f?'none':''};tvFold();
{const a=titleUI;titleUI=function(){a();tvFold()};const b=toTitle;toTitle=function(){b();tvFold()}}
document.head.insertAdjacentHTML('beforeend','<style>#dlg .map.tv{display:flex;justify-content:center;gap:28px;margin:14px 0}#dlg .map.tv button{width:250px;height:230px;font-size:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}#dlg .map.tv img{height:120px;max-width:190px;object-fit:contain}</style>');
