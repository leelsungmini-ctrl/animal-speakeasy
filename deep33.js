// 비법 트리와 방 더 키우기, 방 폐쇄 (v33). 숫자는 D33과 글(TIPS28, RUP)에 모여 있어요.
// 저장: 비법은 trip.gx.tip (앞 판과 같은 이름 그대로), 방 단계는 S.rlv['칸,층'] = '2' | '3a' | '3ax' | '3ax5' (뒤에 글자가 붙을 뿐이라 앞 저장도 그대로)
const D33={
 lvFlat:20,lvStep:740,          // 술집 레벨 20부터는 한 레벨에 필요한 경험치가 더 늘지 않아요
 back:.7,empty:[160,1],         // 폐쇄하면 돌려받는 몫, 빈방을 다시 꾸미는 값 [오렌지, 나무]
 again:.6,toast:.06,barU:.03,   // 바: 단골 의자, 건배 카운터, 전설의 바
 shield:.2,share:.5,feast:8,    // 주방: 보양식, 나눠 먹기, 잔칫상(접시 수)
 duet:1.5,cheer:.25,encore:.3,  // 무대
 herb:1.3,herbT:12,towel:1,burst:90, // 온천
 capUp:3,camp:.4,palm:[6,3],    // 도장: 띠 더, 밖에서 따는 속도, 장풍 [초, 공격의 배]
 trap:[9,60],oil:.3,iron:.5,    // 공방
 cap:3,coin:6,                  // 양조장
};
// ---------- 비법 트리: 갈래마다 세 줄, 줄 하나를 끝까지 배우면 '결심' 둘 중 하나 ----------
Object.assign(TIPS28,{
 p1:['거리의 맷집','거리에 선 친구의 체력 +10%','',1],p2:['배짱','적 셋에게 둘러싸이면 공격 +25%','',2],p3:['되받아치기','거리에서 맞으면 둘레의 적도 다쳐요','',3],
 a1:['단단한 코르크','모든 친구의 공격 +4%','',1],a2:['몸 풀기','필살이 10% 빨리 차요','',2],a3:['가벼운 발','옮긴 뒤 6초 대신 4초만 기다려요','',3],
 q1:['높은 눈','옥상 친구의 사거리 +8%','',1],q2:['큰 놈부터','크고 단단한 적에게 공격 +15%','',2],q3:['마무리','체력이 4분의 1 남은 적에게 1.5배로 아파요','',3],
 xa:['필살 인생','필살이 40% 빨리 차요. 대신 공격 -10%','',4],ya:['부지런한 주먹','공격 +15%. 대신 필살이 30% 느리게 차요','',4],
 f1:['친구 소개','새 친구를 5% 싸게 데려와요','',1],f2:['훈훈한 이별','떠나보낼 때 90%를 돌려받아요','',2],f3:['단짝','같은 친구가 모인 떼 보너스가 1.5배','',3],
 e1:['눈썰미','경험치를 8% 더 얻어요','',1],e2:['족집게 과외','업그레이드가 5% 싸져요','',2],e3:['조기 교육','새 친구가 1단을 하나 배우고 와요','',3],
 h1:['건강 체질','모든 친구의 체력 +6%','',1],h2:['벌떡','쓰러진 친구가 25% 빨리 일어나요','',2],h3:['든든한 선배','밖의 4단 하나마다 모두 공격 +3%, 다섯까지','',3],
 fx:['소수 정예','밖의 친구가 여섯 이하면 공격 +30%','',4],fy:['우르르','밖의 친구가 일곱을 넘으면 하나마다 공격 +3%, 열까지','',4],
 g1:['편한 의자','손님이 15% 더 오래 기다려요','',1],g2:['한 잔 더요','손님이 또 시킬 확률 +15%','',2],g3:['큰손 손님','열에 한 번은 술값을 세 배로 내요','',3],
 b1:['비상금','오렌지 40개를 더 들고 시작해요','',1],b2:['빠른 쟁반','배달이 12% 빨라요','',2],b3:['소문난 집','술집 레벨이 10% 빨리 올라요','',3],
 d1:['넉넉한 창고','술을 한 잔씩 더 쌓아 둬요','',1],d2:['건배 버릇','건배 잔이 15% 빨리 차요','',2],d3:['독한 술','던진 술이 15% 세게 터져요','',3],
 bx:['박리다매','손님이 훨씬 자주 와요. 대신 술값 -20%','',4],by:['고급 술집','술값 +50%. 대신 손님이 뜸해요','',4],
 r1:['손재주','방 키우는 값이 12% 싸져요','',1],r2:['깔끔한 철거','방을 폐쇄하면 전부 돌려받아요','',2],r3:['이웃사촌','이웃 보너스가 훨씬 커져요','',3],
 w1:['두꺼운 벽돌','벽 +8%','',1],w2:['좋은 못','고치기 한 번에 두 배로 나아요','',2],w3:['틈새 메우기','시간마다 벽이 5% 나아요','',3],
 m1:['기름칠','벽 무기가 12% 세져요','',1],m2:['가시 담장','벽을 때린 적도 다쳐요','',2],m3:['비상 종','벽이 30% 밑이면 한 시간에 한 번, 모든 적이 깜짝 멈춰요','',3],
 wx:['명물 거리','명물 방을 둘까지 만들 수 있어요','',4],wy:['성벽 술집','벽 +35%. 대신 방 키우는 값 +25%','',4],
});
const TREE33=[{n:'싸움',L:[['p1','p2','p3'],['a1','a2','a3'],['q1','q2','q3']],X:['xa','ya']},{n:'친구',L:[['f1','f2','f3'],['e1','e2','e3'],['h1','h2','h3']],X:['fx','fy']},{n:'술집',L:[['g1','g2','g3'],['b1','b2','b3'],['d1','d2','d3']],X:['bx','by']},{n:'방과 벽',L:[['r1','r2','r3'],['w1','w2','w3'],['m1','m2','m3']],X:['wx','wy']}];
const has33=k=>!!gx().tip[k],full33=t=>t.L.some(l=>l.every(has33));
// 배울 수 있는 자리인지: 줄은 앞에서부터, 결심은 한 줄을 끝낸 뒤 하나만
function open33(k){for(const t of TREE33){for(const l of t.L){const i=l.indexOf(k);if(i>=0)return!i||has33(l[i-1])}const x=t.X.indexOf(k);if(x>=0)return full33(t)&&!has33(t.X[1-x])}return false}
const gold33=()=>Object.values((trip||{}).star||{}).filter(v=>v&&v.length>2&&v[0]&&v[1]&&v[2]).length; // 별 셋을 다 모은 밤
const all33=()=>lvOf(gx().sum)-1+gold33();
function learn33(k){if(has33(k)||!open33(k)||pts28()<TIPS28[k][3])return false;gx().tip[k]=1;return true}
// ---------- 방: 4단계는 갈래 하나 더, 5단계는 명물(한 술집에 하나) ----------
{const U=(r,x,y,z)=>Object.assign(RUP[r],{x,y,5:z});
U('bar',['단골 의자','다 마신 손님이 자주 한 잔 더 시켜요',0],['건배 카운터','여기서 팔 때마다 건배 잔이 차요',1],['전설의 바','한 잔 팔 때마다 싸우는 친구 모두의 필살이 차요',2]);
U('kitchen',['보양식 주방','먹은 친구에게 보호막도 생겨요',3],['나눠 먹는 주방','곁에 있는 친구도 반을 나눠 먹어요',4],['잔칫상 주방','여덟 접시마다 싸우는 친구 모두에게 한 상 차려요',5]);
U('stage',['듀엣 무대','둘이 함께 공연하면 효과가 1.5배',6],['응원 무대','공연하는 동안 필살도 25% 빨리 차요',7],['슈퍼스타 무대','필살을 쓰면 때때로 절반이 바로 다시 차요',8]);
U('onsen',['약초 온천','푹 쉬고 나가면 12초 동안 공격 +30%',9],['때 미는 온천','안에서 쉬는 친구의 필살이 두 배 빨리 차요',10],['폭발 온천','쓰러진 친구가 일어날 때 뜨거운 물이 터져요',11]);
U('gym',['검은 띠 도장','띠를 여덟 개까지 딸 수 있어요',12],['합숙 도장','밖에서 싸우는 친구도 천천히 띠를 따요',13],['장풍 도장','띠를 다 모은 친구가 6초마다 장풍을 쏴요',14]);
U('shop',['덫 공방','벽 앞의 덫이 9초마다 터져요',15],['기름 공방','벽 무기가 30% 빨리 쏴요',16],['무쇠 공방','벽이 무너져도 하룻밤에 한 번 절반을 되살려요',17]);
U('brew',['큰 창고','술을 세 잔씩 더 쌓아 둬요',18],['알뜰 양조장','한 통 빚을 때마다 오렌지 6개가 나와요',19],['황금 양조장','빚을 때마다 한 잔이 덤으로 나와요',20]);}
ROOMS.empty={name:'빈방',d:'비어 있어요. 무엇으로 꾸밀까요?',x:[150,400],g:[],light:['#a89a80',.55]};
const code33=k=>S.rlv[k]||'',up33=(r,c)=>RUP[r][c.length>3?'5':c.length>2?c[2]:c];
const rx33=(k,c)=>{const v=code33(k);return c=='5'?v.length>3:v[2]==c},any33=(r,c)=>{for(const k in S.rlv)if(S.rooms[k]==r&&rx33(k,c))return true;return false};
const star33=()=>Object.keys(S.rlv).filter(k=>rlv(k)>4).length,starMax=()=>tip28('wx')?2:1;
function opts33(k){const v=code33(k),l=rlv(k);if(S.rooms[k]=='empty')return[];return l==1?['2']:l==2?['3a','3b']:l==3?[v+'x',v+'y']:l==4&&star33()<starMax()?[v+'5']:[]}
// ---------- 폐쇄 ----------
const calm33=()=>!N||N.clear>0;
function back33(k){let c=D33.empty[0],w=D33.empty[1];for(let i=0;i<rlv(k)-1;i++){c+=RCOST[i][0];w+=RCOST[i][1]}const m=roomK33();return[Math.round(c*Math.min(1,m)*(tip28('r2')?1:D33.back)/5)*5,tip28('r2')?w:w>>1]}
const roomK33=()=>(tip28('r1')?.88:1)*(tip28('wy')?1.25:1);
const why33=k=>{const r=S.rooms[k];return!calm33()?'영업을 쉴 때 닫을 수 있어요':(r=='bar'||r=='brew')&&count(r)<2?`하나뿐인 ${ROOMS[r].name}${r=='bar'?'는':'은'} 닫을 수 없어요`:''};
function moveOut33(){reslot();for(const f of S.an)if(!SM[f.slot]){const k=f.slot.split(':')[1],q=SL.find(s=>s.ty=='r'&&s.id.startsWith('r:'+k+':')&&!at(s.id))||SL.find(s=>['r','u','s'].includes(s.ty)&&!at(s.id));if(q)f.slot=q.id}}
function shut33(k){if(why33(k))return no(why33(k));const[c,w]=back33(k),[a,f]=k.split(',').map(Number),u=S.wall/wallMax();S.coins+=c;S.ing.wood+=w;S.rooms[k]='empty';delete S.rlv[k];for(const g in S.guests)if(g.startsWith(k+':'))delete S.guests[g];if(S.kt)delete S.kt[k];S.wall=u*wallMax();moveOut33();jobs();
 const x=colX(a)+RW/2,y=topY(f)+150;S.grow={k,t:0};shake=12;Snd.play('wall');setTimeout(()=>Snd.play('coin'),200);puff(x,y+80,34,['#c9a878','#e8d8b0','#8a6352'],{v:420,r:26,k:'foam',t:1.1});say(x,y-40,'+'+c,{c:'#ffd23c',size:54,t:1.4});save33();ui();panel()}
function fill33(k,r){const[c,w]=D33.empty;if(S.coins<c)return no(`오렌지가 ${c-Math.floor(S.coins)} 모자라요`);if(S.ing.wood<w)return no(`나무가 ${w-S.ing.wood} 모자라요`);const u=S.wall/wallMax();S.coins-=c;S.ing.wood-=w;S.rooms[k]=r;S.wall=u*wallMax();moveOut33();jobs();
 const[a,f]=k.split(',').map(Number),x=colX(a)+RW/2,y=topY(f)+150,q=nbOf(k);S.grow={k,t:0};shake=16;Snd.play('wall');setTimeout(()=>Snd.play('win'),250);puff(x,y+100,40,['#c9a878','#e8d8b0','#8a6352'],{v:500,r:28,k:'foam',t:1.1});flash(x,y,760,'#ffe0a0',.8);const t=NB32.filter(n=>n.includes(r)&&q.some(z=>n.includes(S.rooms[z]))).map(n=>n[2]).join(', ');banner(ROOMS[r].name+' 완성!',t?'이웃 보너스: '+t:ROOMS[r].d,{t:2.2});save33();ui();panel()}
const save33=()=>{if(!window.BOT&&!S.rich&&calm33())save()};
// ---------- 방 창 ----------
const pic33=i=>`<i class="u33" style="background-position:${i%7*100/6}% ${(i/7|0)*50}%"></i>`;
const nx33=(k,r,v)=>{const q=up33(r,v),i=v.length>2?pic33(q[2]):`<img src="${src('r_'+r+v)}" alt="">`;return`<button data-u="${v}" class="${v.length>3?'top33':''}">${i}${q[0]}<small>${q[1]}</small></button>`};
roomPanel=function(P,k){const r=S.rooms[k],l=rlv(k),f=+k.split(',')[1],X='<button class="x" aria-label="닫기">닫기</button>';
 if(r=='empty'){const[c,w]=D33.empty,L=f<0?['brew']:ROOM32;P.innerHTML=`<h2>빈방 꾸미기</h2><p>오렌지 ${c} · 나무 ${w}</p>${X}<div class="rooms">${L.map(q=>`<button data-r="${q}"><img src="${src('r_'+q)}" alt="">${ROOMS[q].name}<small>${ROOMS[q].d}</small>${nb32txt(q,...k.split(',').map(Number))}</button>`).join('')}</div>`;for(const b of P.querySelectorAll('[data-r]')){b.classList.toggle('poor',S.coins<c||S.ing.wood<w);b.onclick=()=>fill33(k,b.dataset.r)}return}
 const v=code33(k),V=opts33(k),c=V.length&&roomCost(k),pips='<i class="sp"></i>'.repeat(l)+'<i class="sp o"></i>'.repeat(5-l),got=[v&&'2',v.length>1&&v.slice(0,2),v.length>2&&v.slice(0,3),v.length>3&&v].filter(Boolean).filter(q=>q!='2'||v=='2').map(q=>up33(r,q)),why=why33(k),b0=back33(k);
 P.innerHTML=`<h2>${roomName(k)} <span class="pip">${pips}</span></h2>${X}<p>${got.length?got.map(q=>q[1]).join('. '):ROOMS[r].d}</p>${state32(k)}${c?`<p>${l==1?'키우기':l==4?'명물로 만들기':'둘 중 하나로 키우기'}: 오렌지 ${c[0]} · 나무 ${c[1]}</p>`:l==4?`<p>명물 방은 ${starMax()>1?'둘까지만':'한 술집에 하나만'} 만들 수 있어요. 지금 명물을 폐쇄하면 바꿀 수 있어요</p>`:'<p>우리 술집의 명물이에요!</p>'}<div class="rooms${V.length<2?' one':''}">${V.map(q=>nx33(k,r,q)).join('')||`<img src="${src(roomImg(k))}" alt="" class="rmi">`}</div><button id="shut33" ${why?'disabled':''}>${why||`방 폐쇄 <small>오렌지 +${b0[0]}${b0[1]?` · 나무 +${b0[1]}`:''}</small>`}</button>`;
 for(const b of P.querySelectorAll('[data-u]')){b.classList.toggle('poor',S.coins<c[0]||S.ing.wood<c[1]);b.onclick=()=>roomUp(k,b.dataset.u)}
 const B=P.querySelector('#shut33');let sure=0;if(!why)B.onclick=()=>{if(sure)return shut33(k);sure=1;Snd.play('pick');B.classList.add('sure');B.innerHTML='정말 폐쇄할까요? <small>빈방이 되고, 다시 꾸밀 수 있어요</small>'}};
// ---------- 숫자에 얹기 ----------
const M33=()=>mul()**.62;let Z33={t:0,sen:0,out:0};
{const g33=(k,f)=>Object.defineProperty(R32,k,{get:f});g33('pay',()=>tip28('r3')?1.45:1.25);g33('rate',()=>tip28('r3')?.7:.4);g33('sweat',()=>tip28('r3')?2:1.5);g33('cap',()=>any33('gym','x')?5+D33.capUp:5);g33('show',()=>{const m=any33('stage','x')&&inR('stage').length>1?D33.duet:1;return[.2*m,.3*m]});
Object.defineProperty(NB32[0],2,{get:()=>`술값 +${Math.round((R32.pay-1)*100)}%`});Object.defineProperty(NB32[2],2,{get:()=>tip28('r3')?'띠를 두 배 빨리':'띠를 1.5배 빨리'})}
for(const c of['#c8402e','#ff8ad0','#ffb42e'])BELTC.push(c);
function tips33J(j){if(tip28('g1'))j.pat+=.15;if(tip28('g2'))j.again+=.15;if(tip28('d1'))j.cap=(j.cap||0)+1;if(any33('brew','x'))j.cap=(j.cap||0)+D33.cap;if(tip28('d3'))j.thr+=.15;if(tip28('bx')){j.rate*=1.7;j.price*=.8}if(tip28('by')){j.price*=1.5;j.rate*=.65}}
{const o=reqSt;reqSt=function(f,s,P){s=o(f,s,P)||s;const g=P.ty=='s';if(g&&tip28('p1'))s.hp*=1.1;if(tip28('h1'))s.hp*=1.06;if(f.br33&&g)s.dmg*=1.25;if(P.ty=='u'&&s.range&&tip28('q1'))s.range*=1.08;if(tip28('xa'))s.dmg*=.9;if(tip28('ya'))s.dmg*=1.15;if(tip28('h3'))s.dmg*=1+.03*Z33.sen;
 if(P.ty!='r'){if(tip28('fx')&&Z33.out<=6)s.dmg*=1.3;if(tip28('fy')&&Z33.out>7)s.dmg*=1+.03*Math.min(10,Z33.out-7)}if(f.med33>T)s.dmg*=D33.herb;return s}}
{const o=hurt;hurt=function(e,d,o2={}){if(o2.by&&FRIENDS[o2.by.k]&&!e.dead){if(isBig(e)&&tip28('q2'))d*=1.15;if(e.hp<e.max*.25&&tip28('q3'))d*=1.5}return o(e,d,o2)}}
{const o=wallMax;wallMax=()=>Math.round(o()*(tip28('wy')?1.35:1))}
{const o=price;price=k=>tip28('f1')?Math.round(o(k)*.95/5)*5:o(k)}
{const o=upCost;upCost=(f,p)=>tip28('e2')?Math.round(o(f,p)*.95/5)*5:o(f,p)}
{const o=share28;share28=function(P){return o(tip28('e1')?P*1.08:P)}}
{const o=place;place=function(k,s){const n=S.an.length,r=o(k,s);if(r&&S.an.length>n&&tip28('e3')){const f=S.an[S.an.length-1],p=ULT[k]?ULT[k].p:0;if(!pts(f)&&!canUp(f,p)){f.t[p]=1;f.hp=st(f).hp}}return r}}
{const o=addToast;addToast=function(v){o(tip28('d2')?v*1.15:v)}}
{const o=served;served=function(id,k,pm=1){const q=S.guests[id],r=id.split(':')[0];if(q&&!q.out){if(tip28('g3')&&Math.random()<.1){pm*=3;if(!window.BOT){const p=gpos(id);say(p.x,p.y-290,'큰손이다!',{c:'#ffe07a',size:36,t:1.4})}}if(rx33(r,'y')&&S.rooms[r]=='bar')addToast(D33.toast);if(rx33(r,'5')&&S.rooms[r]=='bar')for(const f of S.an)if(!inside(f)&&!f.ko&&ultOf(f))f.u=Math.min(1,(f.u||0)+D33.barU)}return o(id,k,pm)}}
{const o=brewed;brewed=function(i,k){const r=brewLines()[i]||'';o(i,k);if(!r)return;if(rx33(r,'y')){S.coins+=D33.coin;if(!window.BOT){const[c,f]=r.split(',').map(Number);say(colX(c)+292,topY(f)+80,'+'+D33.coin,{c:'#ffd23c',size:32})}}if(rx33(r,'5'))S.stock[k]=Math.min(cap()+1,S.stock[k]+1)}}
{let one=0;const o=eat32;eat32=function(f,hot){o(f,hot);if(any33('kitchen','x'))f.shield=Math.max(f.shield||0,st(f).hp*D33.shield);if(one)return;one=1;const p=pos(f);
 if(any33('kitchen','y')){const q=S.an.filter(q=>q!==f&&!inside(q)&&!q.ko&&!q.mv&&Math.hypot(pos(q).x-p.x,pos(q).y-p.y)<420).sort((a,b)=>a.hp/st(a).hp-b.hp/st(b).hp)[0];if(q){const s=st(q),z=pos(q);q.hp=Math.min(s.hp,q.hp+s.hp*R32.heal*D33.share);if(ultOf(q))q.u=Math.min(1,(q.u||0)+R32.fill*D33.share);if(!window.BOT)say(z.x,z.y-hOf(q)-14,'한 입만!',{c:'#c8f0a0',size:28,t:.8})}}
 if(any33('kitchen','5')&&(S.kn33=(S.kn33||0)+1)%D33.feast==0){for(const q of S.an)if(q!==f&&!inside(q)&&!q.ko&&!q.mv)eat32(q,hot);if(!window.BOT){banner('잔칫상이 나왔어요!','',{t:1.4});Snd.play('win')}}one=0}}
{const o=ultFire;ultFire=function(k){const L=any33('stage','5')&&inR('stage').length?S.an.filter(f=>f.k==k&&(f.u||0)>=1):[],r=o(k);if(r)for(const f of L)if((f.u||0)<1&&Math.random()<D33.encore){f.u=Math.max(f.u||0,.5);if(!window.BOT){const p=pos(f);say(p.x,p.y-hOf(f)-40,'앙코르!',{c:'#ff9ad0',size:40,t:1.5})}}return r}}
{const o=move;move=function(f,s){const w=inside(f)&&f.rest>=1&&S.rooms[roomK(f)]=='onsen',h=f.slot;o(f,s);if(w&&f.slot!=h&&!inside(f)&&N&&any33('onsen','x'))f.med33=T+D33.herbT}}
{const o=hitWall;hitWall=function(e,D){o(e,D);if(e&&!e.dead&&tip28('m2')&&!(e.th33>T)){e.th33=T+.6;hurt(e,12*M33(),{knock:0,c:'#c8e070'})}}}
{const o=lose;lose=function(){if(!over&&S&&!S.rich&&any33('shop','5')&&S.iron33!==S.night){S.iron33=S.night;S.wall=wallMax()*D33.iron;shake=24;if(!window.BOT){banner('무쇠 벽이 버텼어요!','오늘 밤은 한 번뿐이에요',{t:2.4});Snd.play('wall');Snd.play('win')}return}return o()}}
{const o=begin;begin=function(s,...a){if(s&&s.iron33!=null&&s.hour===0&&!(s.an||[]).length)delete s.iron33;o(s,...a);Z33.t=0;for(const f of S.an){f.med33=0;f.h33=null;f.dn33=0}tick33()}}
function tick33(){const L=S.an.filter(f=>!inside(f));Z33.out=L.length;Z33.sen=Math.min(5,L.filter(f=>f.t.includes(3)).length);const b=tip28('p2');for(const f of S.an){f.br33=0;if(b&&pos(f).ty=='s'&&!f.ko){const p=pos(f);let n=0;for(const e of en)if(!e.dead&&e.route!='t'&&Math.abs(e.x-p.x)<260&&Math.abs(e.y-p.y)<260&&++n>2)break;f.br33=n>2?1:0}}}
{const o=stepRooms;stepRooms=function(dt){o(dt);if(!N||demo||over)return;if((Z33.t-=dt)<=0){Z33.t=.35;tick33()}if(N.clear>0)return;const M=M33();
 // 필살 차는 속도
 const ur=(tip28('xa')?.4:0)-(tip28('ya')?.3:0)+(any33('stage','y')&&inR('stage').length?D33.cheer:0),tw33=any33('onsen','y');
 if(ur||tw33)for(const f of S.an){const U=ultOf(f);if(!U||(f.u||0)>=1)continue;const r=ur+(tw33&&inside(f)&&S.rooms[roomK(f)]=='onsen'?D33.towel:0);f.u=clamp((f.u||0)+dt*r/U.cd,0,1)}
 // 되받아치기
 if(tip28('p3'))for(const f of S.an){const h=f.h33;f.h33=f.hp;if(h==null||f.ko||h-f.hp<1||pos(f).ty!='s')continue;const p=pos(f);for(const e of near(p.x,p.y-60,170,'g').slice(0,6))hurt(e,(h-f.hp)*1.5,{by:f,c:'#a8d0ff'})}
 // 온천 폭발 (쓰러지고 일어나는 것은 stepA에서 세니 표시를 남겨 두고 봐요)
 const o5=any33('onsen','5');for(const f of S.an)if(f.ko>0)f.dn33=1;else if(f.dn33){f.dn33=0;if(!o5||inside(f))continue;const p=pos(f);ring(p.x,p.y-60,320,'#d8fff6',.5,22);puff(p.x,p.y-70,26,['#ffffff','#c8fff0','#8ee0e8'],{v:460,r:24,k:'foam',t:1});Snd.play('splash',.1);boom(p.x,p.y-50,320,D33.burst*M,{by:f,wet:5,knock:60,stun:.5,c:'#8ee0e8',lv:p.ty=='t'?'t':'g'})}
 // 합숙과 장풍
 const cy=any33('gym','y'),c5=any33('gym','5');if(cy||c5)for(const f of S.an){if(inside(f)||f.ko||f.mv)continue;const full=(f.belt||0)>=R32.cap;if(cy&&!full){f.bt=(f.bt||0)+dt*D33.camp/R32.belt[1];if(f.bt>=1){f.bt=0;f.belt=(f.belt||0)+1;f.be32=T+2;if(!window.BOT){const p=pos(f);say(p.x,p.y-hOf(f)-10,'띠 하나 더!',{c:'#ffe07a',size:28,t:1})}}}
  if(c5&&full&&(f.pa33=(f.pa33||0)-dt)<=0){const p=pos(f),s=st(f),lv=p.ty=='t'?'t':undefined,L=near(p.x,p.y-60,440,lv);if(!L.length){f.pa33=.6;continue}f.pa33=D33.palm[0];const e=L.sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0],d=Math.sign(e.x-p.x)||1;f.at=Math.max(f.at,.3);f.face=d;for(const r of[90,160,230])ring(e.x,e.y-e.h*.4,r,'#ffe9a0',.35,12);puff(e.x-d*60,e.y-60,14,['#fff6c8','#ffd23c'],{v:360,vx:d*300,r:14,k:'foam'});Snd.play('punch',.1);if(!window.BOT)say(p.x,p.y-hOf(f)-20,'장풍!',{c:'#ffe07a',size:32,t:.8});boom(e.x,e.y-50,230,s.dmg*D33.palm[1],{by:f,knock:70,lv})}}
 // 공방: 덫과 기름
 if(any33('shop','x')&&(S.tr33=(S.tr33??3)-dt)<=0){const X=ext(1);let hit=0;if(X)for(const[x,d]of[[X[0],-1],[X[1],1]]){const e=en.filter(e=>!e.dead&&e.route!='t'&&!e.up&&(e.x-x)*d>20&&(e.x-x)*d<520).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(!e)continue;hit=1;ring(e.x,G,190,'#ffb43a',.35,16);puff(e.x,G-20,18,['#ffd23c','#ff8a1e','#8a94a0'],{v:380,r:14,k:'shard'});if(!window.BOT)say(e.x,G-150,'철컥!',{c:'#ffb43a',size:34,t:.8});boom(e.x,G-30,190,D33.trap[1]*M*arm32(),{stun:.8,knock:30,lv:'g',c:'#ffb43a'})}if(hit)Snd.play('wall',.1);S.tr33=hit?D33.trap[0]:.6}
 if(any33('shop','y'))for(const m of mounts())if(S.guns[m.id])armU(m).cd-=dt*D33.oil;
 // 비상 종
 if(tip28('m3')&&S.wall>0&&S.wall<wallMax()*.3&&S.be33!==hour32()){S.be33=hour32();for(const e of en)if(!e.dead)e.stun=Math.max(e.stun||0,isBig(e)?1:3);shake=16;if(!window.BOT){banner('댕댕댕!','모두 깜짝 놀라 멈췄어요',{t:1.6});Snd.play('done');ring(CX,G-300,1100,'#ffd23c',.8,24)}}}}
// ---------- 방 장식 ----------
{const o=drawFront;drawFront=function(){if(started&&!demo&&S)for(const k in S.rlv){const l=rlv(k);if(l<4||S.grow&&S.grow.k==k)continue;const[c,f]=k.split(',').map(Number),x=colX(c),y=topY(f);if(!vis(x+RW/2))continue;if(l<5)im('trim4',x,y+4);else{im('trim5',x,y);if(Math.random()<.04&&!paused)parts.push({x:x+rnd(30,RW-30),y:y+rnd(10,40),vx:0,vy:20,g:0,life:0,max:.8,r:rnd(5,9),c:'#fff0a0',k:'star'})}}o()}}
