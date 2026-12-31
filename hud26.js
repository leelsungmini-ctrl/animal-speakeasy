// 화면을 덜 가리는 단추 (v26). 친구 찬장과 필살기는 서랍처럼 열고 닫아요. 모양은 v26.css에 있어요.
const HUD26={few:2,ultIdle:3.5,card:4.5}; // 이 수까지는 서랍 없이 작은 단추로, 필살기 서랍이 저절로 닫히는 초, 손님 카드가 떠 있는 초
{const H=$('#hud'),tile=(id,label)=>{const b=document.createElement('button');b.id=id;b.className='tl26';b.hidden=true;b.innerHTML=`<canvas width="200" height="176"></canvas><b>${label}</b><i></i>`;H.append(b);return b};
// ---------- 친구 찬장 ----------
const ST=tile('shopT','친구');ST.setAttribute('aria-label','친구 데려오기 열기');
let open=true,prep=null,n0=0,held26=0,pic='';
const lesson=()=>Lesson.on||SpotL.on,fight=()=>!!(N&&!N.clear),busy=()=>H.classList.contains('drg26');
window.shopOpen=v=>{open=!!v;ui()};
ST.onclick=e=>{e.stopPropagation();ST.blur();open=true;Snd.play('pick');ui()};
const h26_setup=setup;setup=function(){h26_setup();const x=document.createElement('button');x.id='shopX';x.setAttribute('aria-label','친구 데려오기 닫기');x.onclick=e=>{e.stopPropagation();x.blur();open=false;$('#tcard').hidden=true;Snd.play('pick');ui()};$('#shop').append(x)};
// 끌기 시작하면 찬장이 비켜서 뒤의 자리가 보여요
addEventListener('pointermove',()=>{const d=drag;if(d&&d.k&&d.on&&!busy()&&Math.hypot(ptr.x-d.x,ptr.y-d.y)>30&&!h26_over()){H.classList.add('drg26')}});
stage.addEventListener('pointerdown',e=>{n0=S&&S.an?S.an.length:0;
 // 싸우는 동안에는 바깥을 누르면 닫혀요
 if(e.target===cv&&started&&!lesson()){if(open&&fight())open=false;if(uo)uo=0}},true);
addEventListener('pointerup',()=>setTimeout(()=>{H.classList.remove('drg26');if(S&&S.an&&S.an.length>n0&&fight()&&!lesson())open=false;if(started&&S)ui()}));
addEventListener('pointercancel',()=>H.classList.remove('drg26'));
const h26_over=overCup;overCup=function(){return open&&!busy()&&h26_over()};
// ---------- 필살기 ----------
const UT=tile('ultT','필살');let uo=0,uk='';window.ultOpen=v=>{uo=v?T+1:0;ui()};
UT.onclick=e=>{e.stopPropagation();UT.blur();uo=uo?0:T+1;Snd.play('pick');ui()};
const readyK=()=>ultKinds().filter(k=>S.an.some(f=>f.k==k&&ultOf(f)&&(f.u||0)>=1&&!inside(f)&&!f.ko));
const h26_fire=ultFire;ultFire=function(k){const r=h26_fire(k);if(r&&uo)uo=readyK().length?T+1:0;return r};
function ult26(){const on=!UB.hidden&&fight(),K=on?ultKinds():[],R=on?readyK():[],few=K.length<=HUD26.few;UB.classList.toggle('few',few);
 if(!on||few)uo=0;if(uo&&(T+1-uo>HUD26.ultIdle||T+1<uo))uo=0;H.classList.toggle('uo26',!!uo);UB.classList.toggle('shut',!on||!few&&!uo);
 UT.hidden=!on||few;if(UT.hidden)return;const left=k=>Math.min(...S.an.filter(f=>f.k==k&&ultOf(f)).map(f=>Math.max(0,1-(f.u||0))*ULT[k].cd));
 const k=R[0]||[...K].sort((a,b)=>left(a)-left(b))[0];if(k!=uk){uk=k;const t=[0,0,0];t[ULT[k].p]=3;const c=UT.querySelector('canvas');c.getContext('2d').clearRect(0,0,200,176);thumb(c,k,t)}
 UT.classList.toggle('rdy',R.length>0);UT.classList.toggle('x26',!!uo);set(UT.querySelector('b'),uo?'닫기':'필살');set(UT.querySelector('i'),uo?'':R.length?R.length:Math.ceil(left(k))+'초');UT.setAttribute('aria-label',uo?'필살기 닫기':`필살기 열기, ${R.length}개 준비됨`)}
// ---------- 화면 맞추기 ----------
const h26_ui=ui;ui=function(){h26_ui();if(!S||!started)return;
 // 밤을 열기 전에는 열린 채로, 싸움이 시작되면 닫힌 채로 시작해요. 그 뒤로는 고른 대로 둬요
 const p=!N?'pre'+S.night:fight()?'fight':'rest';if(p!=prep){if(!N)open=true;else if(p=='fight'&&prep!=null)open=false;prep=p}
 const show=open||lesson();H.classList.toggle('sc26',!show);const canv=!H.classList.contains('demo')&&!H.classList.contains('no-shop');ST.hidden=show||!canv||over;
 if(!ST.hidden){const k=S.team[0];if(k&&k!=pic){pic=k;const c=ST.querySelector('canvas');c.getContext('2d').clearRect(0,0,200,176);thumb(c,k,[0,0,0])}
  const full=capOn()&&capped(),can=!full&&S.team.some(q=>S.coins>=price(q));ST.classList.toggle('rdy',can&&!fight());ST.classList.toggle('no',!can);set(ST.querySelector('i'),capOn()?`${S.an.filter(f=>!f.temp).length}/${maxAn()}`:'')}
 ult26();H.classList.toggle('ft26',fight());
 const s=$('#spotB b');if(s&&s.textContent=='자리 짓기')s.textContent='짓기'};
// ---------- 설명 카드: 작게, 짧게. 누르면 닫히고, 빌런 카드는 누르면 자세히 ----------
$('#gcard').onclick=()=>{cardT=0;hovG=null;$('#gcard').hidden=true};
const h26_meet=meet;meet=function(m){const o=cardT;h26_meet(m);if(cardT!=o)cardT=T+HUD26.card};
const h26_v=vcard;vcard=function(k,t=7){h26_v(k,Math.min(t,6));$('#vcard').classList.remove('big26')};
$('#vcard').onclick=()=>{const c=$('#vcard');if(c.classList.contains('big26'))vcT=0;else{c.classList.add('big26');vcT=T+8}ui()};
}
