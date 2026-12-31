// 비법 노트의 새 모습 (v33): 왼쪽 책갈피 넷, 가운데 자라는 길, 아래 설명. 규칙과 글은 deep33.js에 있어요.
const TO33=['p1','p2','p3','a1','a2','a3','q1','q2','q3','xa','ya','f1','f2','f3','e1','e2','e3','h1','h2','h3','fx','fy','g1','g2','g3','b1','b2','b3','d1','d2','d3','bx','by','r1','r2','r3','w1','w2','w3','m1','m2','m3','wx','wy'];
const ic33=(k,sk)=>{const i=TO33.indexOf(k);return`background-position:${i%11*10}% ${((i/11|0)+(sk?4:0))*100/7}%`};
let tab33=0;
tips28=function(back,jk){trip=getTrip();gx();const n=pts28(),used=Object.keys(gx().tip).length,can=k=>!has33(k)&&open33(k)&&pts28()>=TIPS28[k][3];
 if(!jk&&!tips28.keep){const i=TREE33.findIndex(t=>[...t.L.flat(),...t.X].some(can));if(i>=0&&!TREE33[tab33].L.flat().some(can))tab33=i}
 box(`<h1>비법 노트</h1><div class="pt29" aria-label="남은 별 ${n}개"><i class="st29"></i>${n}</div>${used?'<button class="re33">다시 고르기</button>':''}<div class="tb33">${TREE33.map((t,i)=>{const A=[...t.L.flat(),...t.X],g=A.filter(has33).length;return`<button data-t="${i}" class="c${i}"><b>${t.n}</b><small>${g}/${A.length-1}</small>${A.some(can)?'<u></u>':''}</button>`}).join('')}</div><div class="pp33"><div class="tr33"></div><div class="in33"></div></div>`,[['돌아가기',back||closeD]]);
 $('#dlg .bx').classList.add('n29','n33');const X=$('#dlg .bx>div:last-child button');X.classList.add('x');X.setAttribute('aria-label','돌아가기');
 const TR=$('.tr33'),IN=$('.in33');let pick=jk,sure=0;
 const info=()=>{const k=pick,[t,d,,c]=TIPS28[k],on=has33(k),op=open33(k),tr=TREE33[tab33],x=tr.X.indexOf(k),other=x>=0&&has33(tr.X[1-x]);for(const e of TR.querySelectorAll('.nk33'))e.classList.toggle('sel',e.dataset.k==k);
  IN.innerHTML=`<i class="ic33 ${on||can(k)?'':'sk'}" style="${ic33(k,!(on||can(k)))}"></i><div><b>${t}</b>${on?'':`<em>${other?'다른 하나를 골랐어요. 다시 고르기로 바꿔요':!op?x>=0?'한 줄을 끝까지 배우면 열려요. 둘 중 하나만 골라요':'앞 비법을 먼저 배워요':''}</em>`}<span>${d}</span></div>${on?'<i class="seal29" role="img" aria-label="배웠어요"></i>':can(k)?`<button class="ln33">배우기 ${star29(c)}</button>`:`<p class="cs33" aria-label="별 ${c}개">${star29(c)}</p>`}`;
  const B=IN.querySelector('.ln33');if(B)B.onclick=()=>{trip=getTrip();gx();if(!learn33(k))return Snd.play('no');setTrip(trip);Snd.play('evolve');tips28.keep=1;tips28(back,k);tips28.keep=0}};
 const draw=()=>{const t=TREE33[tab33],W=980,H=PH?394:560,cx=[0,130,335,540],cy=[0,1,2].map(i=>H*(i+.5)/3-(PH?14:16)),xx=PH?830:826,xy=[H*.25-12,H*.75-10],r=PH?40:54,R2=PH?54:70,seen=new Set();let ro='',no='';
  for(const b of document.querySelectorAll('.tb33 button'))b.classList.toggle('on',+b.dataset.t==tab33);
  const rope=(d,s)=>`<path d="${d}" stroke="#3a1a0c" stroke-width="17"/><path d="${d}" stroke="${s==2?'#f7a81e':s?'#7ec850':'#b8966a'}" stroke-width="9"/><path class="${s==1?'go29':''}" d="${d}" stroke="${s==2?'#fff0a8':s?'#e4ffc0':'#d8bc92'}" stroke-width="4" stroke-dasharray="7 11"/>`;
  const node=(k,x,y,r,xn)=>{const on=has33(k),c=can(k),op=open33(k);return`<button class="nk33 ${xn?'big':''} ${on?'on':c?'can':op?'op':'far'} ${jk==k?'pop':''}" data-k="${k}" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px" aria-label="${TIPS28[k][0]}"><i class="dc"></i><i class="ic33" style="${ic33(k,!(on||c))}"></i><i class="rg" style="background-position:${on?xn?100:75:c?25:0}% 0"></i>${on?'':`<em>${star29(TIPS28[k][3])}</em>`}<span>${TIPS28[k][0]}</span></button>`};
  t.L.forEach((l,i)=>l.forEach((k,j)=>{const x=cx[j+1],y=cy[i],s=has33(k)?2:can(k)?1:0;ro+=rope(j?`M${cx[j]} ${y}Q${(cx[j]+x)/2} ${y+(i%2?-10:10)} ${x} ${y}`:`M12 ${H/2-12}C70 ${H/2-12} 40 ${y} ${x} ${y}`,s);no+=node(k,x,y,r)}));
  t.X.forEach((k,j)=>{t.L.forEach((l,i)=>{const f=l.every(has33);ro+=rope(`M${cx[3]} ${cy[i]}C${cx[3]+150} ${cy[i]} ${xx-170} ${xy[j]} ${xx} ${xy[j]}`,f?has33(k)?2:can(k)?1:0:0)});no+=node(k,xx,xy[j],R2,1)});
  TR.innerHTML=`<svg viewBox="0 0 ${W} ${H}" fill="none" stroke-linecap="round">${ro}<circle cx="12" cy="${H/2-12}" r="14" fill="#ffd23c" stroke="#3a1a0c" stroke-width="7"/></svg><div class="or33" style="left:${xx-70}px;top:${H/2-(PH?14:18)}px">둘 중 하나</div>${no}`;
  for(const e of TR.querySelectorAll('.nk33'))e.onclick=()=>{pick=e.dataset.k;Snd.play('pick');info()};
  const A=[...t.L.flat(),...t.X];if(!pick||!A.includes(pick))pick=A.find(can)||A.find(k=>!has33(k)&&open33(k))||A[0];
  info()};
 const Q=$('.re33');if(Q)Q.onclick=()=>{if(!sure){sure=1;Snd.play('pick');Q.textContent='별을 모두 돌려받을까요?';Q.classList.add('sure');return}trip=getTrip();gx().tip={};setTrip(trip);Snd.play('coin');tips28.keep=1;tips28(back);tips28.keep=0};
 for(const b of document.querySelectorAll('.tb33 button'))b.onclick=()=>{tab33=+b.dataset.t;jk=null;pick=null;Snd.play('pick');draw()};
 draw();if(jk)burst29(TR.querySelector('.pop'),12)};
