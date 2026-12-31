// 못 맡는 자리 (v35): 뱁새는 좁은 땅굴에서 제대로 못 날아서 땅굴 적에게 약해요. 한 종류만으로는 버티기 어렵게. 넓은 땅속 동네에서는 괜찮아요
const WEAK35={bab:{t:.2,five:.5,s:'좁은 땅굴에서는 잘 못 싸워요'}}; // t=땅굴 적에게 주는 피해의 몫, five=5단일 때
const WET35={cat:{cd:2.4,five:1.4,s:'비를 맞으면 느려져요'},duck:{dmg:1.2}}; // 비 오는 밤에 지붕 없는 곳에서: 만두는 느려지고 오리는 신나요
const wet35=(k,ty)=>ty!='t'&&ty!='r'&&!!S&&!demo&&raining()&&WET35[k]||null;
const weak35=(k,ty)=>ty=='t'&&TOWN<3&&WEAK35[k]||null;
{const o=hurt;hurt=function(e,d,q={}){const f=q.by,w=f&&e.route=='t'&&weak35(f.k,'t');return o(e,w?d*(five(f)?w.five:w.t):d,q)}}
// 끌 때, 카드, 정보 창, 땅굴에 선 뱁새 머리 위에 알려 줘요
{const o=drawAim;drawAim=function(){const k=drag&&drag.on&&(drag.k||drag.f&&drag.f.k),w=k&&hov&&weak35(k,hov.ty),s=SPOT.t;if(!w)return o();SPOT.t=['땅굴',w.s];try{o()}finally{SPOT.t=s}}}
{const o=traitCard;traitCard=function(k){o(k);if(WEAK35[k]&&TOWN<3)$('#tcard div').insertAdjacentHTML('beforeend',`<span class="wk35">${WEAK35[k].s}</span>`)}}
{const o=panel;panel=function(){o();const f=sel&&sel.f,w=f&&weak35(f.k,pos(f).ty),p=w&&$('#panel .hd p');if(p)p.innerHTML=`<span class="wk35">${w.s}</span>`}}
{const o=drawA;drawA=function(f){o(f);if(window.BOT||demo||f.mv||f.temp)return;const p=pos(f);if(!weak35(f.k,p.ty)||N&&!N.clear&&(T+f.id)%6>1.6)return;const z=Math.max(1,.7/cam.z);txt('좁아요!',p.x,p.y-hOf(f)-22*z,26*z,'#ff9a7a')}}
{const o=st;st=function(f,T3){const s=o(f,T3),p=WET35[f.k]&&SM[f.slot],w=p&&wet35(f.k,p.ty);if(w){if(w.cd)s.cd*=five(f)?w.five:w.cd;if(w.dmg)s.dmg*=w.dmg}return s}}
{const o=drawA;drawA=function(f){o(f);if(window.BOT||demo||f.mv||f.k!='cat'||f.temp)return;const p=pos(f);if(!wet35('cat',p.ty)||(T+f.id)%7>1.4)return;const z=Math.max(1,.7/cam.z);txt('축축해...',p.x,p.y-hOf(f)-22*z,26*z,'#9fd8ff')}}
{const o=panel;panel=function(){o();const f=sel&&sel.f,w=f&&wet35(f.k,pos(f).ty),p=w&&w.s&&$('#panel .hd p');if(p)p.innerHTML=`<span class="wk35">${w.s}. 술집 안이나 땅굴은 괜찮아요</span>`}}
{const o=traitCard;traitCard=function(k){o(k);const w=WET35[k];if(w&&w.s&&S&&raining())$('#tcard div').insertAdjacentHTML('beforeend',`<span class="wk35">${w.s}</span>`)}}
// 지배인(만두)은 한 명이면 충분해요 (v36): 안에 만두가 둘 넘게 있으면 알려 줘요. 숫자는 game.js의 BOSS2
{const o=panel;panel=function(){o();const f=sel&&sel.f;if(!f||f.k!='cat'||!inside(f)||S.an.filter(q=>q.k=='cat'&&inside(q)&&!q.ko).length<2)return;const E=[...document.querySelectorAll('#panel *')].filter(e=>!e.children.length||e.childNodes.length).flatMap(e=>[...e.childNodes]).find(t=>t.nodeType==3&&t.data.includes('술값을 더 받아 와요'));if(E)E.data=E.data.replace('술값을 더 받아 와요','지배인은 한 명이면 충분해요')}}
