// 글꼴 (v38): 쓰임마다 달라요. 모두 OFL 글꼴이고 허락 조건은 fonts-license 폴더에 있어요.
// Sign=제목, 단추, 간판(둥글린 Black Han Sans) / Sign의 숫자=Lilita One / Body=설명 글(나눔스퀘어라운드) / Hand=이야기와 쪽지(개구)
const SYMR='U+60,U+B7,U+D7,U+2026,U+2190-2193,U+22EF,U+25B2-25C0,U+2605,U+2665,U+266A-266C',NUMR='U+2B,U+2D,U+2F,U+30-3A,U+D7';
{const v=window.VER?'?v='+VER:'',face=(n,f,w='400',r='')=>`@font-face{font-family:${n};src:url(fonts/${f}.woff2${v}) format('woff2');font-weight:${w};font-display:swap${r}}`,sy=`;unicode-range:${SYMR}`;
const e=document.createElement('style');e.id='fontS';e.textContent=face('Sign','bhr_s','100 900')+face('Sign','sym','100 900',sy)+face('Sign','lilita_n','100 900',`;unicode-range:${NUMR}`)+face('Body','nsr_b')+face('Body','nsr_e','700')+face('Body','sym','400',sy)+face('Hand','gaegu_h','100 900')+face('Hand','sym','100 900',sy);document.head.append(e)}
