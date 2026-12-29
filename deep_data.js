// 땅속 동네의 숫자와 글. 규칙은 deep.js, 악당은 deep_foes.js, 새 동물은 deep_pets.js, 그리기와 단추는 deep_ui.js에 있어요.
// ---------- 동네 ----------
TOWNS[3]={WW:4400,NC:2,NF:3,CX:2200,LAMPS:[],NS:4,NT:3,ZMIN:.27,TOPY:120,COLS:[0,1]};
STMAX[3]=760;FB.see[3]=3950;FB.zoom[3]=[.34,.5];
const DEEPN=[30,31,32,33,34,35,36]; // 땅속의 밤 번호
HOODSET[3]={name:'땅속 동네',nights:DEEPN,rooms:{'0,1':'lounge','1,1':'bar','1,-1':'brew'},run:{},move:'술집을 줄에 매달아 땅속 깊이 내려요. 친구들은 함께 가고, 굴 속에 새로 지어요',end:'땅속을 지켜 냈어요!',
 enter(){trip.deep=1;trip.deepG=trip.deepG||{};if(!trip.deepG.in&&deepLeft()){trip.deepG.in=1;trip.caps=[...(trip.caps||[]),'deep']}}};
TNAME[3]={L:'왼쪽 굴',R:'오른쪽 굴',T:'왼쪽 아랫굴',Tr:'오른쪽 아랫굴'};
const DEEP={
 UP:600,            // 윗굴 바닥이 가운데 굴보다 이만큼 높아요
 cost:[[90,2],[130,2],[170,3],[210,3]], // 굴을 파는 값 [오렌지, 나무]. 팔 때마다 올라요
 side:.6,           // 적이 옆으로 난 굴을 고를 비율 (가운데 굴은 1)
 light:{door:560,me:230,fed:620,lamp:760,shr:360,mag:400,sin:260,out:260}, // 불빛 반지름. door 술집 앞, out 정전인 밤의 술집 앞
 gem:70,            // 수정을 캐면 받는 오렌지
 gas:{d:30,r:160,every:.9}, // 가스 굴에서 불이 붙을 때 터지는 힘
 shr:{heal:.03,slow:.8},
 mag:{at:640,r:130,burn:2.2},
 blast:{cd:36,first:12,d:95,stun:1.5,knock:170,rub:6,fuse:.85},
 rubAt:1230,
 quake:{every:[17,23],d:70,hit:26,rub:5},
};
// 묻혀 있는 것: 넷 가운데 하나씩, 판마다 달라요
const BURY={
 gem:{n:'수정 굴',d:'굴 끝까지 환해요',pic:'dt_gem'},
 spr:{n:'샘물 굴',d:'지나가는 적이 늘 젖어요',pic:'dt_spr'},
 gas:{n:'가스 굴',d:'불이 닿으면 크게 터져요',pic:'dt_gas'},
 shr:{n:'버섯 굴',d:'친구가 천천히 나아요',pic:'dt_shr'},
 mag:{n:'용암 굴',d:'지나가는 적에게 불이 붙어요',pic:'dt_mag'},
};
// ---------- 새 동물 ----------
const DEEPP=['mol','bat'];
const deepLeft=()=>DEEPP.length-pets().filter(k=>DEEPP.includes(k)).length-capN('deep');
Object.assign(FRIENDS,{
 mol:{name:'두더지',cost:90,job:'창고지기',jobD:'땅에서 나무를 캐 와요',role:'어두운 곳의 적 발밑에서 불쑥',s:.12,rest:'왕발 솟구치기',paths:[
  {name:'곡괭이',adj:'곡괭이 든',t:['탄광 모자','쌍곡괭이','황금 굴착 두더지'],d:['한 방이 더 아파요','둘씩 찍고 껍데기를 깨요','황금 드릴로 땅을 갈아엎어요'],w:['오렌지를 가끔 캐요','오렌지를 자주 캐요','보석을 캐 와요']},
  {name:'지하철',adj:'길 잘 아는',t:['튼튼 장화','지하철 노선도','두더지 특급'],d:['더 멀리 파고들어요','한 번에 셋을 들이받아요','지하철로 굴을 쓸어버려요'],w:['손님이 더 자주 와요','훨씬 자주 와요','지하철로 줄을 서요']},
  {name:'폭약',adj:'화약 냄새 나는',t:['불꽃 막대','폭약 띠','발파 반장'],d:['솟구칠 때 불이 붙어요','펑 터져서 여럿이 다쳐요','굴 끝까지 차례로 터뜨려요'],w:['발파가 더 빨리 돼요','훨씬 빨리 돼요','쉬지 않고 터뜨려요']}]},
 bat:{name:'등불 박쥐',cost:95,job:'조명 담당',jobD:'손님이 술값을 더 내요',role:'굴을 밝히고 소리로 여럿을 때리기',s:.125,rest:'초음파 비명',paths:[
  {name:'등불',adj:'환한',t:['반딧불 병','쌍등불','보름달 박쥐'],d:['더 멀리 밝혀요','비춘 적이 더 아파해요','모든 굴이 대낮이 돼요'],w:['술값 10% 증가','술값 20% 증가','술값 50% 증가']},
  {name:'소리',adj:'귀 밝은',t:['나팔 귀','확성기','록스타 박쥐'],d:['소리가 더 아파요','맞으면 어질어질해요','기타 소리에 굴이 울려요'],w:['친구들이 빨라져요','더 빨라져요','공연이 열려요']},
  {name:'주스',adj:'목마른',t:['빨대','토마토 주스','박쥐 백작'],d:['때린 만큼 친구를 돌봐요','둘레의 친구 모두 나아요','적의 기운을 통째로 마셔요'],w:['술이 더 빨리 빚어져요','훨씬 빨라져요','순식간에 빚어요']}]},
});
Object.assign(FAV,{mol:'whiskey',bat:'wine'});
Object.assign(LINES,{mol:['흙냄새 좋다','누가 불 켰어?'],bat:['찍찍, 다 들려요','불 켤까요?']});
Object.assign(COMBO,{
 mol:{wine:['포도밭 갈아엎기','솟은 자리마다 젖어요'],beer:['거품 지진','땅이 부글부글 솟아요'],whiskey:['용암 우물','솟은 자리에 불이 남아요']},
 bat:{wine:['달콤한 메아리','소리가 젖은 적 사이로 튀어요'],beer:['거품 자장가','어질어질 떠올라요'],whiskey:['불꽃 등불','빛에 닿은 적이 타올라요']},
});
Object.assign(CHAIN,{gasx:['가스 폭발!','#c8f040'],roll:['되받아쳤다!','#ffe25a']});
Object.assign(EVOCOST,{mol:[[60,150,700],[55,140,580],[60,150,640]],bat:[[50,130,520],[60,150,680],[55,140,540]]});
Object.assign(ULT,{mol:{p:1,name:'막차 출발',cd:46,d:'지하철이 한쪽 굴을 모두 쓸고 지나가요'},bat:{p:1,name:'굴이 떠나가라',cd:44,d:'모든 굴의 적이 소리에 얼어붙어요'}});
Object.assign(TRAIT,{mol:{one:'어두워도 찾아내요',at:'s',why:'먼 적 발밑까지 파고들어요',ic:'fist'},bat:{one:'굴을 환히 밝혀요',at:'s',why:'빛이 있어야 모두 멀리 쏴요',ic:'swirl'}});
Object.assign(CARDS,{
 m_dm:{a:'mol',m:0,max:3,name:'손톱 갈이',big:'공격 1.5배',d:'왕발이 훨씬 아파져요',v:1.5,st:['공격','dmg']},
 m_n:{a:'mol',m:11,max:3,name:'갈림길',big:'+1마리 더',d:'한 번에 더 많은 적을 들이받아요',v:1,st:['맞는 수','hitn','마리']},
 b_dm:{a:'bat',m:12,max:3,name:'목캔디',big:'공격 1.5배',d:'소리가 훨씬 날카로워져요',v:1.5,st:['공격','dmg']},
 b_li:{a:'bat',m:11,max:3,name:'기름 한 통',big:'빛 +160',d:'등불이 더 멀리 비춰요',v:160,lv:['빛 +','',0,160]},
 m_L:{a:'mol',m:11,max:1,need:['m_dm','m_n'],name:'굴 무너뜨리기',big:'솟을 때 바위가!',d:'솟구칠 때마다 천장에서 바위가 떨어져요'},
 b_L:{a:'bat',m:12,max:1,need:['b_dm','b_li'],name:'메아리 굴',big:'소리가 두 번!',d:'소리가 벽에 부딪혀 한 번 더 울려요'},
});
for(const k of['m_dm','m_n','b_dm','b_li','m_L','b_L'])REQS[k]=CARDS[k];
// ---------- 땅속의 악당 ----------
Object.assign(ENEMY,{
 sin:{name:'인삼 광부',hp:150,speed:46,dmg:14,cd:1.1,s:.135,w:44,coin:9,drop:{barley:2},wall:1.5},
 uong:{name:'우엉 굴착병',hp:340,speed:44,dmg:7,cd:.42,s:.19,w:84,coin:15,drop:{barley:2,wood:1}},
 mush:{name:'독버섯',hp:135,speed:38,dmg:16,cd:1.3,s:.12,w:44,coin:9,drop:{grape:2}},
 nut:{name:'땅콩 탱크',hp:470,speed:26,dmg:20,cd:2.6,s:.18,w:96,coin:20,drop:{barley:2},big:1},
 nut1:{name:'땅콩 알맹이',hp:80,speed:74,dmg:11,cd:.9,s:.115,w:30,coin:4,drop:{barley:1}},
 kud:{name:'칡 거미',hp:230,speed:62,dmg:22,cd:4.5,s:.15,w:56,coin:13,drop:{grape:2}},
 tur:{name:'순무 볼링공',hp:290,speed:44,dmg:44,cd:1.6,s:.155,w:56,coin:14,drop:{grape:1,barley:1}},
 chi:{name:'고추 폭약병',hp:62,speed:84,dmg:46,cd:9,s:.115,w:28,coin:6,drop:{grape:1}},
 d_body:{name:'대왕 무',hp:4600,speed:0,dmg:12,cd:3,s:.23,w:170,coin:300,drop:{wood:6},big:1,fix:1},
 d_drill:{name:'왕 드릴',hp:1700,speed:0,dmg:15,cd:.45,s:.3,w:130,coin:60,drop:{wood:3},big:1,fix:1},
 d_tank:{name:'보일러',hp:1300,speed:0,dmg:0,cd:9,s:.24,w:100,coin:50,drop:{wood:2},big:1,fix:1},
});
ENEMY.dking={...ENEMY.d_body,name:'대왕 무 굴착기'};Object.defineProperty(SPR,'dking',{get:()=>SPR.d_body,enumerable:false,configurable:true});
Object.assign(KCOL,{sin:['#d9b27a','#a87c44','#5e8a3c'],uong:['#7a5638','#a8aeb4','#e8a81e'],mush:['#8a2f7a','#e08ad0','#b8e83a'],nut:['#d6a660','#a8703a','#b56a34'],nut1:['#b56a34','#d6a660'],kud:['#8a6a42','#5f8a3a','#9a4ab0'],tur:['#a83a86','#efe6f0','#5f9a3c'],chi:['#d2301f','#ffb42c','#ff8a1e','#fff'],d_body:['#eef0dc','#5f9a3c','#e8a81e'],d_drill:['#aab4b6','#5a6066','#d8a63a'],d_tank:['#c8683a','#ff8a1e','#5a6066']});
Object.assign(RAGE,{sin:['심봤다!','여기 금맥이다!'],uong:['드르르르륵!','길은 내가 낸다!'],mush:['어두우면 더 좋아','포자 맛 좀 봐'],nut:['껍데기는 못 깨지!'],nut1:['껍데기 물어내!'],kud:['스르르륵','위를 조심해'],tur:['스트라이크!','굴러간다!'],chi:['비켜! 터진다!','매운맛이다!'],d_body:['내 땅에서 나가!'],d_drill:['위이이잉'],d_tank:['치익, 치익']});
// ---------- 새 자리 ----------
Object.assign(BSPOT,{
 post:{name:'등불 자리',at:'굴 한가운데',d:'굴을 환히 밝히고 높이서 쏴요',cost:[110,2],fit:[200,190],hi:1.2},
 cart:{name:'광차 자리',at:'굴 바깥쪽',d:'가끔 앞으로 달려 나가 적을 들이받아요',cost:[140,3],fit:[200,180],hi:.8},
});
Object.assign(JPOS,{post:[-96,-20,.42],cart:[96,-30,.42]});
// ---------- 새 손님 ----------
const deepOnly=o=>Object.defineProperty(o,'from',{get:()=>typeof TOWN!='undefined'&&TOWN==3&&S&&S.night>=(o.m0||30)?0:9999,enumerable:true});
GUESTS[11]=deepOnly({name:'탄광 광부',w:2,pay:1,pat:1.1,m0:30,eff:'술을 받으면 발파 단추를 바로 다시 채워 줘요',like:['beer','whiskey','beer'],say:['캬, 살겠다','한 번 더 팝시다'],gift:'발파 준비!'});
GUESTS[12]=deepOnly({name:'보석상',w:2,pay:2.2,pat:.8,m0:31,eff:'성질이 급하지만 술값을 두 배로 내요',like:['wine','whiskey'],say:['거스름돈은 됐소','반짝이는군'],gift:'보석 팁!'});
BARK[11]=[0,1,2,3,4].map(()=>GUESTS[11].say);BARK[12]=[0,1,2,3,4].map(()=>GUESTS[12].say);
// ---------- 땅속의 일곱 밤 ----------
// rules: quake 지진, out 정전, gas 가스 구름, flood 지하수. 규칙은 deep.js에 있어요
NIGHTS[26].giftT='땅속으로 이사 가요';NIGHTS[26].giftD='이번엔 굴을 직접 파요. 판 굴은 내 자리도 되고 적의 길도 돼요';NIGHTS[26].giftPic='dt_tnt';
Object.assign(NIGHTS,{
30:{name:'땅속 첫째 밤',short:'첫 곡괭이',title:'첫 곡괭이',pic:'sin',man:11,coins:470,ing:{barley:3,grape:3,wood:4},
 rumor:'굴을 새로 파면 자리가 셋 생겨. 대신 적도 그 길로 와.',rule:'어두운 곳의 적은 가까이 와야 보여요',
 gift:{},giftT:'등불 기름을 얻었어요',giftD:'내일은 어두울수록 커지는 버섯이 와요',giftPic:'mush',hours:[
  {h:'밤 9시',mul:1.05,tip:'불빛 안에 들어온 적만 쏠 수 있어요',w:[['barley',6,'R',0,1.1],['barley',5,'L',5,1]]},
  {h:'밤 10시',mul:1.2,tip:'인삼 광부는 벽을 잘 부숴요',w:[['sin',2,'R',0,3],['barley',7,'L',2,.9]]},
  {h:'밤 11시',mul:1.45,w:[['grape',5,'L',0,1.6],['sin',2,'R',3,2],['barley',8,'R',6,.6]]},
  {h:'자정',mul:1.75,tip:'감자는 아랫굴로 와요. 없으면 직접 뚫어요',w:[['potato',2,'R',0,3],['barley',14,'B',3,.55],['sin',2,'L',8,2]]},
  {h:'새벽 1시',mul:2.15,w:[['sin',4,'B',0,1.6],['grape',7,'R',4,1.1],['barley',12,'L',8,.5]]},
  {h:'새벽 2시',mul:2.65,w:[['potato',3,'L',0,2],['grape',9,'B',2,1],['barley',20,'B',4,.4],['sin',3,'R',12,1.4]]},
  {h:'새벽 3시',mul:3.2,tip:'땅콩 탱크가 와요. 껍데기를 깨세요',w:[['nut',1,'R',0,1],['sin',5,'B',3,1.2],['barley',22,'B',6,.35],['grape',6,'L',10,.9]]}]},
31:{name:'땅속 둘째 밤',short:'버섯이 크는 밤',title:'버섯이 크는 밤',pic:'mush',man:2,coins:480,ing:{barley:3,grape:3,wood:4},
 rumor:'독버섯은 어둠을 먹고 자라. 빨리 불을 비춰!',rule:'독버섯은 어두우면 커지고, 불에 약해요',
 gift:{},giftT:'튼튼한 곡괭이를 얻었어요',giftD:'내일은 스스로 굴을 뚫는 우엉이 와요',giftPic:'uong',hours:[
  {h:'밤 9시',mul:1.25,tip:'버섯은 밝은 곳에서는 못 자라요',w:[['mush',2,'R',0,3],['barley',9,'B',1,.8]]},
  {h:'밤 10시',mul:1.5,w:[['mush',3,'L',0,2.4],['grape',6,'R',3,.9],['sin',2,'L',6,1.4]]},
  {h:'밤 11시',mul:1.85,w:[['nut',1,'L',0,1],['barley',14,'R',3,.5],['mush',3,'R',8,1.6]]},
  {h:'자정',mul:2.35,w:[['mush',5,'B',0,1.8],['potato',3,'B',4,2],['grape',7,'B',8,1]]},
  {h:'새벽 1시',mul:2.95,w:[['nut',1,'R',0,1],['mush',4,'L',2,1.6],['barley',20,'B',5,.4],['sin',4,'R',10,1]]},
  {h:'새벽 2시',mul:3.7,w:[['grape',12,'B',0,.8],['mush',5,'B',4,1.6],['nut',2,'B',8,4]]},
  {h:'새벽 3시',mul:4.4,w:[['nut',2,'B',0,4],['mush',7,'B',3,1.4],['sin',6,'B',6,1],['barley',24,'B',10,.35]]}]},
32:{name:'땅속 셋째 밤',short:'땅이 흔들리는 밤',title:'땅이 흔들리는 밤',pic:'uong',man:1,coins:490,ing:{barley:3,grape:3,wood:4},rules:['quake'],
 rumor:'우엉이 뚫은 굴도 네 거야. 얼른 친구를 넣어!',rule:'땅이 흔들리면 굴 하나에 바위가 떨어져요',
 gift:{},giftT:'성냥 한 갑을 얻었어요',giftD:'내일은 고추 폭약병이 뛰어온대요',giftPic:'chi',hours:[
  {h:'밤 9시',mul:1.3,tip:'우엉은 막힌 곳을 뚫고 와요',w:[['uong',1,'R',0,1],['barley',10,'B',1,.7]]},
  {h:'밤 10시',mul:1.55,w:[['uong',1,'L',0,1],['grape',7,'R',2,.9],['sin',3,'B',6,1.4]]},
  {h:'밤 11시',mul:1.9,w:[['uong',2,'B',0,3],['mush',4,'B',3,2],['barley',12,'R',7,.5]]},
  {h:'자정',mul:2.4,w:[['nut',1,'R',0,1],['uong',2,'L',2,2],['sin',5,'B',4,.9],['grape',5,'L',9,1]]},
  {h:'새벽 1시',mul:3.05,w:[['uong',3,'B',0,2.6],['grape',10,'B',3,.8],['mush',4,'R',8,1.6]]},
  {h:'새벽 2시',mul:3.8,w:[['nut',2,'B',0,3],['barley',24,'B',4,.35],['uong',2,'B',6,3],['potato',4,'B',10,1.4]]},
  {h:'새벽 3시',mul:4.55,w:[['uong',4,'B',0,2.2],['sin',7,'B',3,.9],['nut',2,'B',6,3],['mush',6,'B',10,1.4]]}]},
33:{name:'땅속 넷째 밤',short:'매운맛 밤',title:'심지에 불붙은 밤',pic:'chi',man:11,coins:500,ing:{barley:3,grape:4,wood:4},rules:['gas'],
 rumor:'고추는 멀리서 터뜨려. 옆에 있던 녀석들까지 한 방이야.',rule:'떠다니는 가스에 불이 닿으면 펑 터져요',
 gift:{},giftT:'그을린 모자를 얻었어요',giftD:'내일은 순무가 굴러와요. 카피바라를 앞에 세워 봐요',giftPic:'tur',hours:[
  {h:'밤 9시',mul:1.35,tip:'고추가 터지면 둘레의 적도 다쳐요',w:[['chi',4,'R',0,1.4],['barley',10,'B',1,.7]]},
  {h:'밤 10시',mul:1.6,w:[['chi',5,'L',0,1.2],['mush',3,'B',2,1.6],['grape',5,'R',6,1]]},
  {h:'밤 11시',mul:2,w:[['nut',1,'L',0,1],['chi',6,'R',2,1],['barley',14,'B',5,.5]]},
  {h:'자정',mul:2.5,w:[['chi',8,'B',0,1],['uong',2,'B',2,3],['grape',9,'B',5,.8]]},
  {h:'새벽 1시',mul:3.15,w:[['nut',2,'B',0,4],['chi',8,'R',3,.8],['sin',5,'B',5,.9],['barley',12,'L',9,.45]]},
  {h:'새벽 2시',mul:3.95,w:[['chi',10,'B',0,.8],['mush',6,'B',2,1.4],['uong',3,'B',4,2.6],['potato',4,'B',9,1.2]]},
  {h:'새벽 3시',mul:4.7,w:[['chi',12,'B',0,.7],['nut',2,'B',4,4],['barley',26,'B',6,.35],['sin',7,'R',12,.7]]}]},
34:{name:'땅속 다섯째 밤',short:'굴러가는 순무',title:'스트라이크!',pic:'tur',man:3,coins:510,ing:{barley:4,grape:4,wood:4},rules:['flood'],
 rumor:'굴러오는 순무는 덩치 큰 친구가 튕겨 낼 수 있어.',rule:'아랫굴에 물이 차서 적이 젖고 느려져요',
 gift:{},giftT:'볼링 신발을 주웠어요',giftD:'내일은 불이 나간대요. 천장을 조심해요',giftPic:'kud',hours:[
  {h:'밤 9시',mul:1.4,tip:'순무는 앞의 친구를 줄줄이 쓰러뜨려요',w:[['tur',1,'R',0,1],['barley',10,'B',1,.7]]},
  {h:'밤 10시',mul:1.7,w:[['tur',2,'B',0,3],['grape',7,'L',2,.9]]},
  {h:'밤 11시',mul:2.1,w:[['uong',2,'B',0,3],['tur',2,'L',2,2.4],['sin',5,'B',4,.9]]},
  {h:'자정',mul:2.6,w:[['nut',2,'B',0,4],['chi',6,'L',3,1],['barley',16,'R',5,.45]]},
  {h:'새벽 1시',mul:3.3,w:[['tur',4,'B',0,2.2],['mush',4,'R',2,1.6],['grape',11,'B',4,.8]]},
  {h:'새벽 2시',mul:4.1,w:[['nut',2,'B',0,3],['tur',4,'B',3,2],['uong',3,'B',5,2.5],['chi',8,'B',8,.8]]},
  {h:'새벽 3시',mul:4.9,w:[['tur',6,'B',0,1.8],['nut',2,'B',3,4],['mush',6,'B',6,1.4],['barley',24,'B',8,.35]]}]},
35:{name:'땅속 여섯째 밤',short:'불이 나간 밤',title:'불이 나간 밤',pic:'kud',man:12,coins:520,ing:{barley:4,grape:4,wood:4},rules:['out'],
 rumor:'오늘은 기름이 떨어졌어. 등불 박쥐나 위스키가 있으면 좋을 텐데.',rule:'술집 등불이 약해져요. 친구들의 불빛으로 버텨요',
 gift:{},giftT:'새 등불을 달았어요',giftD:'땅이 통째로 울려요. 내일은 대왕 무 굴착기가 와요',giftPic:'d_body',hours:[
  {h:'밤 9시',mul:1.45,tip:'칡 거미는 천장으로 와요. 불이 붙으면 떨어져요',w:[['kud',1,'R',0,1],['barley',10,'L',1,.7]]},
  {h:'밤 10시',mul:1.75,w:[['kud',2,'L',0,2.4],['sin',4,'R',2,1],['grape',5,'B',5,1]]},
  {h:'밤 11시',mul:2.15,w:[['kud',2,'B',0,2],['mush',4,'B',3,1.6],['barley',14,'B',6,.5]]},
  {h:'자정',mul:2.7,w:[['tur',2,'B',0,3],['kud',2,'R',2,2],['uong',2,'L',4,3],['grape',9,'R',6,.8]]},
  {h:'새벽 1시',mul:3.4,w:[['kud',4,'B',0,1.6],['nut',2,'R',3,4],['chi',8,'B',5,.8]]},
  {h:'새벽 2시',mul:4.25,w:[['mush',6,'B',0,1.4],['kud',3,'B',2,2],['barley',26,'B',5,.35],['potato',4,'B',9,1.2]]},
  {h:'새벽 3시',mul:5.05,w:[['kud',5,'B',0,1.6],['tur',4,'B',3,2],['nut',2,'B',6,3],['chi',8,'B',9,.8],['barley',16,'B',12,.4]]}]},
36:{name:'땅속 마지막 밤',short:'대왕 무 굴착기',title:'땅이 통째로 우는 밤',pic:'d_body',man:0,coins:580,ing:{barley:4,grape:4,wood:4},rules:['quake'],
 rumor:'그 녀석은 굴을 바꿔 가며 덤벼. 보일러를 부수면 못 도망가!',rule:'드릴을 부수면 대왕 무가 훤히 드러나요',
 gift:{},giftT:'',giftD:'',giftPic:'d_body',hours:[
  {h:'밤 9시',mul:1.45,w:[['barley',14,'B',0,.6],['sin',4,'B',3,1.4]]},
  {h:'밤 10시',mul:1.75,w:[['mush',4,'B',0,1.8],['grape',8,'B',2,.8],['uong',1,'R',5,1]]},
  {h:'밤 11시',mul:2.15,w:[['nut',1,'L',0,1],['tur',2,'R',2,3],['barley',14,'R',4,.5]]},
  {h:'자정',mul:2.7,w:[['kud',3,'B',0,2],['chi',8,'B',3,1],['potato',4,'B',5,1.4]]},
  {h:'새벽 1시',mul:3.4,w:[['uong',3,'B',0,2.6],['nut',2,'B',3,4],['grape',10,'B',6,.8]]},
  {h:'새벽 2시',mul:4.3,w:[['oak',2,'B',0,3],['mush',6,'B',2,1.4],['tur',4,'B',5,2],['barley',24,'B',8,.35]]},
  {h:'새벽 3시',mul:5.1,w:[['nut',2,'B',0,4],['kud',4,'B',3,1.6],['chi',10,'B',5,.8],['sin',8,'B',7,.7],['grape',8,'B',10,.9]]},
  {h:'새벽 4시',mul:5.8,tip:'굴 끝에서 드릴 소리가 나요!',w:[['dking',1,'R',1,1],['barley',18,'L',8,.6],['sin',6,'L',14,1.4],['mush',4,'L',20,2]]}]},
});
Object.assign(GOALS,{
 30:{t:'굴을 둘 파기',ok:()=>(S.st.dig||0)>=2,n:()=>`${Math.min(2,S.st.dig||0)} / 2`},
 31:{t:'버섯이 다 크기 전에 열다섯 잡기',ok:()=>(S.st.mush||0)>=15,n:()=>`${Math.min(15,S.st.mush||0)} / 15`},
 32:{t:'발파로 적 서른 잡기',ok:()=>(S.st.blast||0)>=30,n:()=>`${Math.min(30,S.st.blast||0)} / 30`},
 33:{t:'고추 폭발로 적 스물 잡기',ok:()=>(S.st.chi||0)>=20,n:()=>`${Math.min(20,S.st.chi||0)} / 20`},
 34:{t:'순무 다섯 번 되받아치기',ok:()=>(S.st.roll||0)>=5,n:()=>`${Math.min(5,S.st.roll||0)} / 5`},
 35:{t:'거미 여섯을 불로 떨어뜨리기',ok:()=>(S.st.kud||0)>=6,n:()=>`${Math.min(6,S.st.kud||0)} / 6`},
 36:{t:'보일러를 먼저 부수기',ok:()=>S.st.tank==1,n:()=>S.st.tank==1?'해냈어요':S.st.tank==2?'이번엔 놓쳤어요':'아직이에요'},
});
Object.assign(PREB,{30:{},31:{},32:{'1,2':'onsen'},33:{'1,2':'onsen'},34:{'1,2':'onsen','0,2':'gym'},35:{'1,2':'onsen','0,2':'gym'},36:{'1,2':'onsen','0,2':'gym'}});
// 세기: FB.hard는 한 밤 도전과 첫 밤, KEEP.mul은 이어 온 친구가 있을 때
DEEPN.forEach((n,i)=>{KEEP.ref[n]=[1,4200,7500,10500,13500,16000,18500][i];FB.hard[n]=[2.5,2,1.8,1.7,1.6,1.5,1.4][i];if(i)KEEP.mul.all[n]=[0,[1.8,1.75],[4.2,3.3],[7.5,6],[8.8,6.7],[10.1,7.6],[10.1,6.9]][i];EASE.mul[n]=[.6,.6,.35,.23,.21,.2,.2][i]});
