// 일곱 밤의 화면: 일곱 밤 길, 밤 지도, 오늘 밤 규칙 단추, 간식 주기, 거리의 물건 설명. 글은 되도록 적게, 그림으로.
// ---------- 일곱 밤 길 (저녁 소문 화면) ----------
strip=function(n){const h=hoodOf(n),p=posOf(n);return`<div class="road">${h.nights.map((m,i)=>`<div class="${i<p?'done':i==p?'now':'todo'}${i==h.nights.length-1?' last':''}">${i<=p||openN(m)?`<img src="${src(NIGHTS[m].pic)}" alt="">`:'<b>?</b>'}<em>${ORD7[i]}</em></div>`).join('')}</div>`};
// ---------- 밤 지도: 한 동네씩 일곱 밤, 여덟째 칸은 다른 동네로 ----------
let mapT=null;const nu_map=mapUI;mapUI=function(n){if(n!=null)mapT=hoodI(n);nu_map(n);const M=$('#dlg .map');if(!M)return;if(mapT==null)mapT=mapN==null?0:hoodI(mapN);const h=HOODS[mapT],by={};for(const b of M.children)by[b.dataset.n]=b;M.classList.add('n7');M.innerHTML='';for(const m of h.nights){const b=by[m],q=(trip.heat||{})[m],s=b.querySelector('small');s.textContent=openN(m)?(q?`등급 ${q} 깸`:ORD7[posOf(m)]+' 밤'):ORD7[posOf(m)]+' 밤';M.append(b)}
 if(HOODS.length>1){const i=(mapT+1)%HOODS.length,b=document.createElement('button'),w=HOODS[i].nights.reduce((a,m)=>a+((trip.star||{})[m]||[]).reduce((x,y)=>x+y,0),0);b.className='go';b.innerHTML=`${HOODS[i].name}<small>★ ${w} / ${HOODS[i].nights.length*3}</small>${tri('▶')}`;b.onclick=()=>{Snd.play('pick');mapT=i;const L=HOODS[i].nights.filter(openN);if(L.length)mapUI(L[L.length-1]);else{nu_keep=i;mapUI()}};M.append(b)}};
let nu_keep=null;const nu_map2=mapUI;mapUI=function(n){if(nu_keep!=null){mapT=nu_keep;nu_keep=null}else if(n==null&&!$('#dlg .map'))mapT=null;nu_map2(n)};
// ---------- 오늘 밤 규칙 단추 ----------
// 규칙마다 그림과 한 줄. pic(), t()는 지금(쉬는 동안은 다음 시간)의 모습
const RCHIP={
 block:{pic:'n_bar',t:()=>S.blk=='L'?'◀ 막힘':S.blk=='R'?'막힘 ▶':'뚫림',d:()=>NIGHTS[6].rule},
 quake:{pic:'n_hole',t:()=>'땅굴 떼',d:()=>NIGHTS[7].rule},
 patrol:{pic:'n_car',t:()=>S.pat&&S.pat.off>0?'간식 시간':'순찰',d:()=>'불빛 속 친구는 시치미를 떼느라 못 싸워요. 친구가 많은 쪽에 오래 머물러요. 옥상, 땅굴, 벽 무기는 괜찮아요'},
 wanted:{pic:'n_poster',t:()=>{const n=S.want?hidN():0;return S.want?FRIENDS[S.want].name+(n?` +${Math.round(Math.min(RV.wanted.most,RV.wanted.each*n)*100)}%`:' 숨기기'):'수배'},d:()=>`${S.want?FRIENDS[S.want].name:'많이 자란 친구'}: 밖에서 들키면 적이 더 거세져요. 술집 안에 숨길 때마다 나머지 친구들이 세져요`},
 wind:{pic:'n_sock',t:()=>{const w=NH().wind;return w==2?'◀ 바람 ▶':windOf()>0?'바람 ▶':'◀ 바람'},flip:()=>windOf()<0,d:()=>'바람을 등진 적은 빨라지고, 그쪽에서는 우리 술병도 멀리 못 날아가요'},
 tide:{pic:'n_tide',t:()=>NH().tide?'밀물':'썰물',d:()=>'물이 차면 배가 벽 앞까지 와요. 오리, 카피바라, 우파루파는 세지고 뱁새, 만두는 느려져요'},
 sleepy:{pic:'n_moon',t:()=>{const n=S.an.filter(drowsy).length;return n?`${n}마리 졸음`:'말똥말똥'},d:()=>'밖에 두 시간 서 있으면 졸아요. 안에서 한 시간 쉬면 다시 힘이 나요'},
 sky:{pic:'balloon',t:()=>'하늘',d:()=>NIGHTS[13].rule},
};
$('#hud').insertAdjacentHTML('beforeend','<div id="ruleR" hidden></div><div id="ruleP" hidden></div><button id="snackB" hidden></button>');
// 세모는 글꼴에 없어서 모양으로 그려요
const tri=t=>t.replace(/◀|▶/g,c=>`<i class="ar${c=='◀'?' l':''}"></i>`);
let rcK='';function ruleUI(){const R=$('#ruleR'),on=started&&S&&!demo&&!over&&!S.rich,L=on?RU.filter(k=>RCHIP[k]):[];if(R.hidden!=!L.length)R.hidden=!L.length;if(!L.length){rcK='';$('#ruleP').hidden=true;$('#snackB').hidden=true;return}
 const k=L.map(q=>q+RCHIP[q].t()+(RCHIP[q].flip?RCHIP[q].flip():'')).join();if(k!=rcK){const first=!rcK;rcK=k;R.innerHTML=L.map(q=>`<button data-r="${q}" class="${first?'':'pop'}"><img src="${src(RCHIP[q].pic)}" class="${RCHIP[q].flip&&RCHIP[q].flip()?'fl':''}" alt=""><b>${tri(RCHIP[q].t())}</b></button>`).join('');for(const b of R.children)b.onclick=()=>{b.blur();const P=$('#ruleP'),q=b.dataset.r;if(!P.hidden&&P.dataset.r==q){P.hidden=true;return}P.dataset.r=q;P.textContent=RCHIP[q].d();P.hidden=false;Snd.play('pick');clearTimeout(ruleUI.t);ruleUI.t=setTimeout(()=>P.hidden=true,6000)}}
 const s=$('#snackB'),sh=ruleOn('patrol')&&S.pat&&N&&!N.clear;if(s.hidden==!!sh)s.hidden=!sh;if(sh){set(s,S.pat.off>0?`냠냠 ${Math.ceil(S.pat.off)}`:`간식 주기 ${snackCost()}`);s.classList.toggle('poor',S.pat.off>0||S.coins<snackCost())}}
$('#snackB').onclick=e=>{e.currentTarget.blur();snack()};
const nu_ui=ui;ui=function(){nu_ui();ruleUI()};
// 순찰차를 누르면 간식, 비어 있는 물건 자리를 누르면 설명
const nu_vet=vetClick;vetClick=function(x,y){if(nu_vet(x,y))return true;if(!started||demo||!S)return false;if(carOn()&&N&&!N.clear&&Math.abs(x-S.pat.x)<215&&y>ROADY()-210&&y<ROADY()+10){snack();return true}
 for(const id in PR){const p=SM[id];if(!p||at(id)||Math.abs(p.x-x)>86||y<G-140||y>G+50)continue;const q=PROPS[PR[id]];bn={a:`${q.name}: ${q.d}`,b:'',t:0,max:2.8,sm:1};Snd.play('pick');return true}return false};
