// 이 판을 처음 열면 하던 기록을 비우고 모두 처음부터 시작해요 (성민 님 부탁, 2026-12-30). 가장 먼저 읽어야 해요.
// 비우기 전에 한 벌을 animal-speakeasy-old에 남겨 둬요. 되살리려면 그 안의 것을 제 이름으로 다시 넣으면 돼요. 화면 크기와 글씨 설정은 안 건드려요.
{const E='animal-speakeasy-era',O='animal-speakeasy-old',K=['animal-speakeasy-4','animal-speakeasy-4-solo','animal-speakeasy-trip','animal-speakeasy-pour','animal-speakeasy-evo'];
 try{const L=localStorage;if(+(L.getItem(E)||0)<29){const o={};for(const k of K){const v=L.getItem(k);if(v!=null)o[k]=v}
  if(Object.keys(o).length){if(!L.getItem(O))L.setItem(O,JSON.stringify(o));for(const k of K)L.removeItem(k);window.RESET29=1}L.setItem(E,'29')}}catch(e){}}
