// 친구 수첩과 비법 노트의 새 모습 (v29). 규칙과 숫자는 grow28.js와 tips28.js 그대로이고, 보이는 것만 여기서 바꿔요. 그림은 build/art29.js로 뽑아요.
// 아직 모르는 모습은 그림자로: 캔버스에 직접 칠해서 어느 기기에서나 똑같이 보여요
function shade29(c,col='#0b1d26'){const x=c.getContext('2d');x.save();x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.restore()}
const star29=n=>'<i class="st29"></i>'.repeat(n),still29=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function burst29(at,n=16){if(!at||still29())return;const b=document.createElement('div');b.className='bu29';b.innerHTML='<s></s>'+Array.from({length:n},(_,i)=>`<i style="--a:${i*360/n+(i%2?8:0)}deg;--d:${i%2?150:105}px;--z:${i%3?26:40}px"></i>`).join('');at.append(b);setTimeout(()=>b.remove(),1100)}
friends28=function(k0,back){trip=getTrip();gx();setTrip(trip);S=S||fresh();const q=gx(),L=ALL28(),own=own28();let k=k0&&own.includes(k0)?k0:own.find(ready28)||own[0],pick=null;
 const l=lvOf(q.sum),a=lvNeed(l),b=lvNeed(l+1),done=()=>back?back():closeD(),DISC=['#ffab5e,#d8502e','#7fd4ff,#2f74c8','#c4ec7a,#4f9a3a'];
 box(`<h1>친구 수첩</h1><div class="top29"><span class="lv29"><b>${l}</b></span><div class="xpb"><i style="width:${(q.sum-a)/(b-a)*100}%"></i><span>술집 레벨</span></div><button id="tp28">비법 노트${pts28()?` <u>${pts28()}</u>`:''}</button></div>
 <div class="fl29">${L.map(k=>`<button data-k="${k}" class="${own.includes(k)?'':'no'}" aria-label="${own.includes(k)?FRIENDS[k].name:'아직 안 온 친구'}"><canvas width="150" height="150"></canvas>${own.includes(k)&&ready28(k)?'<u></u>':''}</button>`).join('')}</div>
 <div class="mid29"><div class="hero29"><canvas width="460" height="460"></canvas><b></b><em></em></div><div class="tree29"></div><div class="info29"></div></div>`,[[back?'돌아가기':'닫기',done]]);
 $('#dlg .bx').classList.add('g29');const X=$('#dlg .bx>div:last-child button');X.classList.add('x');X.setAttribute('aria-label',X.textContent);
 $('#tp28').onclick=()=>tips28(()=>friends28(k,back));
 const TR=$('.tree29'),HR=$('.hero29'),IN=$('.info29'),J=()=>JOBS[k],T=(p,n)=>{const t=[0,0,0];t[p]=Math.min(n,3);return t};
 const know=(p,n)=>n==4?!!gx().know[k+'5']:know28(k,p,n),open=(p,n)=>n==4?[0,1,2].every(i=>know28(k,i,3)):know(p,n-1),paint=(c,p,n)=>n==4?thumb(c,k,[3,3,3]):thumb(c,k,n?T(p,n):[0,0,0]);
 // 큰 모습과 설명
 const info=()=>{const[p,n]=pick,P=pathOf(k,p),x=xpOf(k),c=GROWTH.cost[n],got=know(p,n),op=got||open(p,n),q4=n==4,C=HR.querySelector('canvas');paint(C,p,n);if(!op)shade29(C);HR.classList.toggle('dim',!op);
  for(const e of TR.querySelectorAll('.nd29'))e.classList.toggle('on',e.dataset.l==p+','+n);
  IN.innerHTML=`<div><b>${op?(q4?FIVE[k].n:P.t[n-1]):'???'}</b>${op?`<span>${q4?FIVE[k].d+(got&&!PH?'. 밤에 4단 셋이 모이면 합쳐요':''):P.d[n-1]}</span>${q4?'':`<span class="w">술집에서는 ${P.w[n-1]}</span>`}`:`<span>${q4?'4단 셋을 모두 배우면 보여요':'앞의 모습을 먼저 배우면 보여요'}</span>`}</div>${got?'<i class="seal29" role="img" aria-label="배웠어요"></i>':!op?'<i class="lk29" role="img" aria-label="잠겨 있어요"></i>':x>=c?`<button class="lrn29">배우기 ${PAW}${c}</button>`:`<div class="xpb"><i style="width:${x/c*100}%"></i><span>${PAW}${x}/${c}</span></div>`}`;
  const B=IN.querySelector('.lrn29');if(B)B.onclick=()=>{trip=getTrip();if(!learn28(k,p,n))return Snd.play('no');Snd.play('evolve');if(n==4&&S.jobs&&!S.rich)S.jobs=nightJobs();const u=$(`.fl29 [data-k="${k}"] u`);if(u&&!ready28(k))u.remove();draw(p,n)}};
 // 자라는 길: 무대에서 밧줄 세 갈래가 나가고, 메달이 하나씩 켜져요
 const draw=(jp,jn)=>{const H=PH?316:470,WW=850,x=xpOf(k),cx=[0,98,302,506,PH?738:726],cy=p=>H*(p+.5)/3-(PH?2:15),rad=[0,PH?40:44,PH?43:47,PH?47:52,PH?66:76];let ro='',no='';
  HR.querySelector('b').textContent=FRIENDS[k].name;HR.querySelector('em').innerHTML=PAW+x;
  for(let p=0;p<3;p++){const mx=p==1?4:3;for(let n=1;n<=mx;n++){const got=know(p,n),op=got||open(p,n),c=GROWTH.cost[n],can=!got&&op&&x>=c,y=cy(p),w=n%2?9:-9,d=n==1?`M-44 ${H/2}C20 ${H/2} -6 ${y} ${cx[1]} ${y}`:n==4?[0,1,2].map(i=>`M${cx[3]} ${cy(i)}Q${cx[3]+110} ${cy(i)} ${cx[4]} ${y}`).join(''):`M${cx[n-1]} ${y}Q${(cx[n-1]+cx[n])/2} ${y+w*1.6} ${cx[n]} ${y}`;
    ro+=`<path d="${d}" stroke="#170d0a" stroke-width="19"/><path d="${d}" stroke="${got?'#f7b52c':can?'#7ec850':'#4c5a5c'}" stroke-width="10"/><path class="${can?'go29':''}" d="${d}" stroke="${got?'#fff0a8':can?'#e4ffc0':'#6f8082'}" stroke-width="5" stroke-dasharray="7 11"/>`;
    const r=rad[n],C=2*Math.PI*(r-4),st=got?'got':can?'can':op?'op':'far';
    no+=`<button class="nd29 ${n==4?'n5 ':''}${st} ${jp===p&&jn===n?'pop':''}" data-l="${p},${n}" aria-label="${op?(n==4?FIVE[k].n:pathOf(k,p).t[n-1]):'아직 모르는 모습'}" style="left:${cx[n]-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px"><i class="dc" style="${got||can?`background-image:radial-gradient(circle at 40% 30%,${n==4?'#fff2a0,#e8601c':DISC[p]})`:''}"></i><canvas width="190" height="190"></canvas>${op&&!got&&!can?`<svg class="arc" viewBox="${-r} ${-r} ${2*r} ${2*r}"><circle r="${r-4}" fill="none" stroke="#ffd23c" stroke-width="8" stroke-dasharray="${C*x/c} ${C}" transform="rotate(-90)"/></svg>`:''}<i class="rg" style="background-position:${(got||can?n:0)*25}% 0"></i>${got?'':op?`<em>${PAW}${c}</em>`:'<i class="lk29"></i>'}${PH||!op?'':`<span>${n==4?FIVE[k].n:pathOf(k,p).t[n-1]}</span>`}</button>`}}
  TR.innerHTML=`<svg class="rope29" viewBox="0 0 ${WW} ${H}" fill="none" stroke-linecap="round">${ro}<circle cx="-44" cy="${H/2}" r="15" fill="#ffe27a" stroke="#170d0a" stroke-width="8"/></svg>${no}`;
  for(const e of TR.querySelectorAll('.nd29')){const[p,n]=e.dataset.l.split(',').map(Number),c=e.querySelector('canvas');paint(c,p,n);if(!know(p,n)&&!(open(p,n)&&x>=GROWTH.cost[n]))shade29(c);e.onclick=()=>{pick=[p,n];Snd.play('pick');info()}}
  if(jn){pick=[jp,jn];info();burst29(TR.querySelector('.pop'));HR.classList.remove('jump');void HR.offsetWidth;HR.classList.add('jump')}else info()};
 const show=()=>{const have=own.includes(k);for(const b of document.querySelectorAll('.fl29 button'))b.classList.toggle('on',b.dataset.k==k);$('.mid29').classList.toggle('wait',!have);HR.classList.remove('jump');
  if(!have){const C=HR.querySelector('canvas');thumb(C,k,[0,0,0]);shade29(C);HR.classList.add('dim');HR.querySelector('b').textContent='???';HR.querySelector('em').innerHTML='';TR.innerHTML=`<div class="wt29"><i class="lk29"></i><b>${when28(k)}</b></div>`;IN.innerHTML='';return}
  const x=xpOf(k),A=[];for(let p=0;p<3;p++)for(let n=2;n<=(p==1?4:3);n++)if(!know(p,n)&&open(p,n))A.push([p,n]);pick=A.filter(([,n])=>x>=GROWTH.cost[n]).sort((a,b)=>b[1]-a[1])[0]||A[0]||[1,4];draw()};
 for(const b of document.querySelectorAll('.fl29 button')){thumb(b.firstChild,b.dataset.k,[0,0,0]);if(b.classList.contains('no'))shade29(b.firstChild,'#101f28');b.onclick=()=>{k=b.dataset.k;Snd.play('pick');show()}}show()};
TIPS28.b3[1]='레벨이 10% 빨리 올라요';
// ---------- 비법 노트: 아직 안 배운 비법은 연필 밑그림, 배우면 색이 들어오고 도장이 찍혀요 ----------
tips28=function(back,jk){trip=getTrip();gx();const n=pts28(),ORD=Object.keys(TIPS28);
 box(`<h1>비법 노트</h1><div class="pt29" aria-label="남은 별 ${n}개"><i class="st29"></i>${n}</div><div class="pg29">${['a','b','w'].map((r,i)=>`<section><h2 style="background-position:0 ${i*50}%">${['싸움','술집','벽'][i]}</h2>${[1,2,3].map(j=>{const k=r+j,[t,d,,c]=TIPS28[k],on=trip.gx.tip[k],op=j==1||trip.gx.tip[r+(j-1)],can=!on&&op&&n>=c;
  return`<div class="tip29 ${on?'on':can?'can':op?'op':'far'} ${jk==k?'pop':''}" data-k="${k}"><i class="ic" style="background-position:${ORD.indexOf(k)*12.5}% ${on||can?0:100}%"></i><div><b>${t}</b><span>${d}</span>${on?'<i class="seal29" role="img" aria-label="배웠어요"></i>':''}</div>${on?'':can?`<button data-k="${k}">배우기 ${star29(c)}</button>`:`<em aria-label="별 ${c}개">${star29(c)}</em>`}</div>`}).join('')}</section>`).join('')}</div><p class="ft29">술집 레벨이 오를 때마다 별을 하나 받아요</p>`,[['돌아가기',back||closeD]]);
 $('#dlg .bx').classList.add('n29');const X=$('#dlg .bx>div:last-child button');X.classList.add('x');X.setAttribute('aria-label','돌아가기');
 for(const b of document.querySelectorAll('.tip29 button'))b.onclick=()=>{trip=getTrip();const k=b.dataset.k,[,,,c]=TIPS28[k];gx();if(trip.gx.tip[k]||pts28()<c)return Snd.play('no');trip.gx.tip[k]=1;setTrip(trip);Snd.play('evolve');tips28(back,k)};
 if(jk)burst29($('.tip29.pop .ic'),12)};
// 동물 창의 그림자도 같은 방식으로
{const o=panel;panel=function(){o();for(const c of document.querySelectorAll('#panel canvas.sh28')){c.classList.remove('sh28');shade29(c,'#2a150c')}}}
