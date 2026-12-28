// 글은 줄이고 까닭은 그림으로: 짧은 진화 창, 동물 특성 카드, 놓기 좋은 자리 표시, 겹치지 않는 멈춤 화면. 글은 easy_data.js에 있어요.
const PIC=(d,c='#ffd23c',f='none')=>`<svg class="pic" viewBox="0 0 32 32" aria-hidden="true"><g fill="${f}" stroke-linecap="round" stroke-linejoin="round"><g stroke="#17110c" stroke-width="8">${d}</g><g stroke="${c}" stroke-width="3.6">${d}</g></g></svg>`;
const PICS={
 sword:PIC('<path d="M25 6L12 19M8 16l8 8M11 21l-5 5"/>','#ffe9c0'),mug:PIC('<path d="M8 11h12v14H8zM20 14h5v7h-5M8 9q3-4 6-1q3-4 6 1"/>','#d8ff7a'),
 shield:PIC('<path d="M16 5l10 4v7q0 8-10 12Q6 24 6 16V9z"/>','#9fd8ff'),aim:PIC('<circle cx="16" cy="16" r="8"/><path d="M16 4v7M16 21v7M4 16h7M21 16h7"/>','#ff9a7a'),
 fist:PIC('<path d="M8 13q0-4 4-4h9q4 0 4 5v5q0 6-6 6h-5q-6 0-6-6zM13 9v6M17 9v6M21 9v6"/>','#ffd23c'),drop:PIC('<path d="M16 5q9 11 9 15a9 8 0 0 1-18 0q0-4 9-15z"/>','#8adcff'),
 swirl:PIC('<path d="M7 9h18M10 15h13M13 21h8M16 27h2"/>','#ffb4c8'),heart:PIC('<path d="M16 26Q5 18 6 11q2-6 10 0q8-6 10 0q1 7-10 15z"/>','#ff9ab0')};
// ---------- 진화 창: 지금 있는 자리에서 얻는 것 한 줄만. 나머지는 "자세히" ----------
let full2=false,fullId=0;
const y_panel=panel;panel=function(){y_panel();const P=$('#panel');P.classList.remove('brief');if(!sel||!sel.f)return;const f=sel.f,inn=inside(f);if(fullId!=f.id){fullId=f.id;full2=false}P.classList.toggle('brief',!full2);
 const h=P.querySelector('.hd p');h.innerHTML=(inn?PICS.mug+FRIENDS[f.k].jobD:PICS[TRAIT[f.k].ic]+TRAIT[f.k].one);h.nextElementSibling.classList.add('num');
 const top=Math.max(...f.t);[...P.querySelectorAll('.path')].forEach((e,i)=>{const n=f.t[i],p=pathOf(f.k,i),m=Math.min(n,2),w=canUp(f,i);e.classList.toggle('main',n>0&&n==top);e.classList.toggle('off',!!w&&!n);
  e.querySelector('.ds').innerHTML=(full2||!inn?`<span>${PICS.sword}${p.d[m]}</span>`:'')+(full2||inn?`<span class="b">${PICS.mug}${p.w[m]}</span>`:'');
  const u=e.querySelector('.ul');if(u){u.classList.toggle('soon',n>1);if(!full2)u.innerHTML=`<b>필살</b> ${ULT[f.k].name}`}const s=e.querySelector('button small');if(s&&!full2)s.textContent=n==2?'4단 진화':'진화'});
 P.querySelector('.hd').insertAdjacentHTML('beforeend',`<button class="inf">${full2?'간단히':'자세히'}</button>`);P.querySelector('.inf').onclick=()=>{full2=!full2;Snd.play('pick');P.scY=0;P.style.translate='';panel()};ui()};
// ---------- 찬장: 끌면 데려오고, 톡 누르면 특성 카드 ----------
$('#hud').insertAdjacentHTML('beforeend','<div id="tcard" hidden></div>');
function traitCard(k){const c=$('#tcard'),t=TRAIT[k];c.innerHTML=`<canvas width="220" height="220"></canvas><div><b>${FRIENDS[k].name}</b><span>${PICS[t.ic]}${t.one}</span><em>${SPOT[t.at][0]}에 좋아요</em><span>${t.why}</span></div>`;thumb(c.querySelector('canvas'),k,[0,0,0]);c.hidden=false;Snd.play('pick')}
let tapF=null;stage.addEventListener('pointerdown',e=>{$('#tcard').hidden=true;const c=e.target.closest('.fc');P(e);tapF=c&&{k:c.dataset.k,x:ptr.x,y:ptr.y}},true);
addEventListener('pointerup',e=>{const q=tapF;tapF=null;if(!q||!started)return;P(e);if(Math.hypot(ptr.x-q.x,ptr.y-q.y)<18){bn=bn&&bn.sm?null:bn;traitCard(q.k)}});
const y_setup=setup;setup=function(){y_setup();for(const e of document.querySelectorAll('.fc'))e.insertAdjacentHTML('beforeend',PICS[TRAIT[e.dataset.k].ic])};
// ---------- 끄는 동안: 잘 맞는 자리에 화살표, 손가락이 있는 자리에 까닭 ----------
const y_aim=drawAim;drawAim=function(){y_aim();const k=drag&&drag.on&&(drag.k||drag.f&&drag.f.k);if(!k||demo||!TRAIT[k])return;const t=TRAIT[k];for(const s of SL){if(s.ty!=t.at||at(s.id)||!vis(s.x))continue;const y=s.y-64+Math.sin(T*6)*8;g.save();g.translate(s.x,y);g.fillStyle='#8fe05a';g.strokeStyle=INK;g.lineWidth=7;g.lineJoin='round';g.beginPath();g.moveTo(-24,-20);g.lineTo(24,-20);g.lineTo(0,14);g.closePath();g.stroke();g.fill();g.restore()}
 if(hov){const s=hov,o=at(s.id);if(o&&drag.k)return;const q=SPOT[s.ty];bubble(s.x,s.y-250,`${q[0]}: ${s.ty==t.at?t.why:q[1]}`,Math.max(26,20/cam.z))}};
// ---------- 멈춤: 단추 둘만. 정보판을 열면 글과 단추가 비켜요 ----------
$('#homeB').insertAdjacentHTML('beforebegin','<button id="contB" class="red" hidden>계속하기</button>');$('#contB').onclick=()=>{if(paused)pause()};let wasP=false;
const y_ui=ui;ui=function(){const on=started&&paused&&!over&&$('#dlg').hidden;if(on&&!wasP&&sel){sel=null;wasP=true;panel()}wasP=on;y_ui();const show=on&&!sel;$('#contB').hidden=!show;if(!show)$('#homeB').hidden=true;if(bn&&bn.a=='멈췄어요')bn.b='';$('#hud').classList.toggle('stop',show);
 const m=$('#toast small');if(S&&S.found&&S.found.cheered&&(S.toast||0)<1&&m.textContent)m.textContent=''};
const y_ban=drawBanner;drawBanner=function(){if(paused&&sel)return;y_ban()};
const y_cheers=cheers;cheers=function(){const r=y_cheers();if(r)S.found.cheered=1;return r};
