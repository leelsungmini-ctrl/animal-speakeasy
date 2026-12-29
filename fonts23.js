// 글꼴: 주아 (둥근 글씨). OFL 글꼴이고 허락 조건은 fonts-license 폴더에 있어요.
const FONTS={jua:['둥근 글씨','주아']},FONTK='animal-speakeasy-font',SYMR='U+60,U+B7,U+D7,U+2026,U+2190-2193,U+22EF,U+25B2-25C0,U+2605,U+266A';
let fontNow=(()=>{try{const k=localStorage.getItem(FONTK);return FONTS[k]?k:'jua'}catch(e){return'jua'}})();
{const e=document.createElement('style');e.id='fontS';document.head.append(e)}
function fontCss(k){const v=window.VER?'?v='+VER:'',face=(n,f,r='')=>`@font-face{font-family:${n};src:url(fonts/${f}.woff2${v}) format('woff2');font-display:swap${r}}`,sy=`;unicode-range:${SYMR}`;let s='';for(const[n,q]of[['Sign','s'],['Body','b']])s+=face(n,k+'_'+q)+(k=='pre'?'':face(n,'sym',sy));document.getElementById('fontS').textContent=s}
fontCss(fontNow);
function setFont(k){fontNow=k;try{localStorage.setItem(FONTK,k)}catch(e){}fontCss(k);try{document.fonts.load('30px Sign','가1');document.fonts.load('30px Body','가1')}catch(e){}}
