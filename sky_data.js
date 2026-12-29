// 하늘 동네의 숫자와 글. 규칙은 sky.js, 악당은 sky_foes.js, 새 동물은 sky_pets.js, 화면 단추는 sky_ui.js에 있어요.
// ---------- 동네 ----------
TOWNS[2]={WW:5200,NC:2,NF:3,CX:2600,LAMPS:[],NS:4,NT:3,ZMIN:.27,TOPY:-560,COLS:[0,1]};
STMAX[2]=900;FB.see[2]=3900;FB.zoom[2]=[.34,.5];
const SKYN=[20,21,22,23,24,25,26]; // 하늘의 밤 번호
HOODSET[2]={name:'하늘 동네',nights:SKYN,rooms:{'0,1':'lounge','1,1':'bar','1,-1':'brew'},run:{},move:'술집에 커다란 풍선을 달아요. 친구들은 함께 타고, 배 위에 새로 지어요',end:'하늘을 지켜 냈어요!',
 enter(){trip.sky=1;trip.skyG=trip.skyG||{};if(!trip.skyG.in&&skyLeft()){trip.skyG.in=1;trip.caps=[...(trip.caps||[]),'sky']}}};
TNAME[2]={L:'왼쪽 날개',R:'오른쪽 날개',T:'왼쪽 날개 밑',Tr:'오른쪽 날개 밑'};
const SKY={
 WL:1120,         // 날개 길이 (벽에서 끝까지)
 weight:{bab:1,duck:2,cat:3,axo:2,fla:2,capy:5,ele:8,she:-5,squ:1}, // 동물의 무게. 진화하면 단계마다 grow만큼 더 무거워져요
 grow:.18,
 room:3,          // 방 하나의 무게
 foe:.2,foeBig:1.6,
 k:.38,max:8,     // 기울기 = 무게 차이 x k, 가장 많이 기울 때(도)
 even:1.7,evenAs:1.18, // 이만큼 안쪽이면 "균형": 모두 이만큼 빨라져요
 slope:.055,      // 1도마다 적의 걸음이 달라지는 비율 (낮은 쪽은 오르막)
 deck:.55,       // 갑판의 사거리: 높이의 이만큼을 더해요 (안쪽 날개까지 닿고 끝은 안 닿게)
 land:[760,1080], // 적이 내려앉는 곳 (벽에서부터)
 airD:.45,        // 바람을 타고 오는 동안에는 덜 맞아요 (불은 그대로)
 knock:2,      // 하늘에서는 밀치기가 더 세요
 helm:{cd:32,first:10,slide:400,big:.45,stun:1.1,t:1.25,roll:12},
 fall:{big:.3,back:3},  // 큰 적은 떨어지면 체력의 30%를 잃고 3초 뒤에 다시 올라와요
 level:20,        // 기구 조종사가 배를 잡아 주는 초
};
// ---------- 새 동물 ----------
const SKYP=['she','squ'];
const skyLeft=()=>SKYP.length-pets().filter(k=>SKYP.includes(k)).length-capN('sky');
Object.assign(FRIENDS,{
 she:{name:'구름양',cost:100,job:'포근한 이불',jobD:'쉬는 친구가 더 빨리 기운을 차려요',role:'배를 들어 올리고, 정전기로 여럿을 찌릿',s:.135,rest:'몽글몽글 번개',paths:[
  {name:'찌릿',adj:'찌릿한',t:['정전기 풍선','먹구름 털','천둥 대왕양'],d:['정전기가 더 아파요','더 많은 적에게 튀어요','하늘에서 번개를 불러요'],w:['던진 술이 15% 세져요','던진 술이 30% 세져요','던진 술이 80% 세져요']},
  {name:'둥실',adj:'가벼운',t:['리본 풍선','열기구 양','구름 여객선'],d:['배를 더 들어 올려요','맞은 적이 가끔 떠올라요','적을 한 무리씩 띄워 밖으로 보내요'],w:['손님이 더 자주 와요','훨씬 자주 와요','구름을 타고 줄을 서요']},
  {name:'포근',adj:'포근한',t:['솜사탕','구름 이불','꿈나라 양 떼'],d:['옆 친구에게 솜 방패를 줘요','방패가 두 배로 두꺼워져요','적을 재우고 모두를 감싸요'],w:['훨씬 빨리 쉬어요','더 빨리 쉬어요','눕자마자 기운이 나요']}]},
 squ:{name:'하늘다람쥐',cost:80,job:'심부름꾼',jobD:'가끔 재료를 물어 와요',role:'활강해서 적을 날개 밖으로 차기',s:.118,rest:'회오리 활강',paths:[
  {name:'활공',adj:'날쌘',t:['비행 고글','소다 제트팩','별똥별 다람쥐'],d:['더 빨리, 더 멀리 날아요','지나가며 셋을 차요','별똥별이 되어 내리꽂아요'],w:['재료를 더 자주 가져와요','훨씬 자주 가져와요','창고가 금방 차요']},
  {name:'도토리',adj:'볼이 빵빵한',t:['도토리 새총','도토리 자루','도토리 폭격기'],d:['도토리도 함께 쏴요','두 알씩, 맞으면 터져요','날개 위에 도토리를 쏟아부어요'],w:['창밖의 적에게 도토리를 쏴요','더 자주 쏴요','쉬지 않고 쏴요']},
  {name:'바람',adj:'바람 탄',t:['빨간 보자기','태풍 부채','바람 자루 도사'],d:['더 멀리 차요','둘레의 적을 함께 밀어내요','태풍으로 한쪽을 쓸어 내요'],w:['술값 10% 증가','술값 20% 증가','술값 50% 증가']}]},
});
Object.assign(FAV,{she:'wine',squ:'beer'});
Object.assign(LINES,{she:['메에, 둥실','털이 찌릿찌릿해요'],squ:['바람 좋다!','도토리 챙겼어요']});
Object.assign(COMBO,{
 she:{wine:['찌릿 포도비','젖은 적에게 정전기가 퍼져요'],beer:['거품 구름','적은 떠오르고 친구는 방패를 얻어요'],whiskey:['불 먹구름','구름에서 불비가 내려요']},
 squ:{wine:['포도향 회오리','젖은 바람이 적을 밀어내요'],beer:['거품 급강하','내리꽂아서 기절시켜요'],whiskey:['불꼬리 활강','지나간 자리가 불타요']},
});
Object.assign(CHAIN,{drop:['추락!','#ffe25a'],volt:['감전!','#9fe8ff']});
Object.assign(EVOCOST,{she:[[60,150,720],[50,130,480],[55,140,500]],squ:[[55,140,680],[50,130,480],[50,140,520]]});
Object.assign(ULT,{she:{p:0,name:'벼락 세례',cd:45,d:'센 적부터 여덟 번 벼락을 떨어뜨려요'},squ:{p:0,name:'별똥별 활강',cd:42,d:'한쪽 날개를 가르며 적을 모두 밖으로 차 내요'}});
Object.assign(TRAIT,{she:{one:'배를 가볍게 해 줘요',at:'s',why:'무거운 쪽을 들어 올려요',ic:'swirl'},squ:{one:'적을 날개 밖으로 차요',at:'s',why:'날개 끝에서 가장 세요',ic:'fist'}});
Object.assign(CARDS,{
 s_n:{a:'she',m:8,max:3,name:'정전기 털옷',big:'+2번 튐',d:'정전기가 더 많은 적에게 튀어요',v:2,st:['튀는 수','jump','번']},
 s_dm:{a:'she',m:1,max:3,name:'건전지 간식',big:'공격 1.5배',d:'찌릿함이 훨씬 세져요',v:1.5,st:['공격','dmg']},
 s_sh:{a:'she',m:4,max:3,name:'솜 한 자루 더',big:'+30 방패',d:'둘레 친구에게 솜 방패를 줘요',v:30,lv:['방패 ','',0,30]},
 q_kn:{a:'squ',m:2,max:3,name:'왕발차기',big:'밀치기 1.4배',d:'적이 훨씬 멀리 날아가요',v:1.4,st:['밀치기','knock']},
 q_cd:{a:'squ',m:0,max:3,name:'뒷바람',big:'1.35배 빨리',d:'쉴 새 없이 날아올라요',v:1.35,st:['1초에','cd','번']},
 s_L:{a:'she',m:8,max:1,need:['s_n','s_dm'],name:'먹구름 잔치',big:'벼락이 셋!',d:'공격할 때마다 가끔 벼락이 셋 떨어져요'},
 q_L:{a:'squ',m:2,max:1,need:['q_kn','q_cd'],name:'추락 전문가',big:'추락하면 펑!',d:'떨어진 적 자리에서 바람이 터져요'},
});
for(const k of['s_n','s_dm','s_sh','q_kn','q_cd','s_L','q_L'])REQS[k]=CARDS[k];
// ---------- 하늘의 악당 ----------
Object.assign(ENEMY,{
 dan:{name:'민들레 낙하병',hp:70,speed:58,dmg:10,cd:1,s:.115,w:32,coin:6,drop:{barley:1}},
 rice:{name:'벼 연날리기꾼',hp:150,speed:60,dmg:13,cd:3.2,s:.145,w:46,coin:9,drop:{barley:2}},
 pum:{name:'호박 천하장사',hp:980,speed:24,dmg:30,cd:2,s:.2,w:92,coin:32,drop:{grape:2},big:1},
 bur0:{name:'밤송이 형',hp:120,speed:52,dmg:13,cd:1.1,s:.15,w:44,coin:7,drop:{grape:1},wall:.5},
 bur1:{name:'밤송이 동생',hp:90,speed:52,dmg:13,cd:1.1,s:.14,w:40,coin:7,drop:{grape:1},wall:.5},
 aga:{name:'용설란 헬기',hp:330,speed:90,dmg:16,cd:2.6,s:.17,w:62,coin:16,drop:{grape:1}},
 gin:{name:'생강 등반대',hp:420,speed:60,dmg:0,cd:5.2,s:.17,w:48,coin:15,drop:{barley:2}},
 plu:{name:'매실 먹구름',hp:300,speed:80,dmg:62,cd:5.5,s:.19,w:80,coin:18,drop:{grape:2}},
 g_body:{name:'조롱박 비행선',hp:4300,speed:0,dmg:12,cd:4,s:.36,w:230,coin:280,drop:{wood:6},big:1,fix:1},
 g_prop:{name:'왕 프로펠러',hp:1150,speed:0,dmg:0,cd:9,s:.34,w:110,coin:50,drop:{wood:2},big:1,fix:1},
 g_hook:{name:'갈고리 대포',hp:1500,speed:0,dmg:0,cd:12,s:.3,w:120,coin:60,drop:{wood:3},big:1,fix:1},
 g_claw:{name:'갈고리',hp:420,speed:0,dmg:0,cd:9,s:.36,w:50,coin:6,drop:{},big:1,fix:1},
});
// 예고판에 쓰는 이름 (나올 때는 형제 둘, 비행선의 부품 셋이 돼요)
ENEMY.bur={...ENEMY.bur0,name:'밤송이 형제'};ENEMY.gship={...ENEMY.g_body};
for(const[a,b]of[['bur','bur0'],['gship','g_body']])Object.defineProperty(SPR,a,{get:()=>SPR[b],enumerable:false,configurable:true});
Object.assign(KCOL,{dan:['#ffd23c','#e09a24','#7aa03a'],rice:['#e8c25a','#2f7a78','#fff3cf'],pum:['#e8782a','#b85414','#7aa03a','#fff'],bur0:['#9aa03a','#5a6a20','#7a3a1e'],bur1:['#9aa03a','#5a6a20','#7a3a1e'],aga:['#6ab8a8','#e8f0d8','#7b4a2a'],gin:['#e0b070','#b8803c','#2f8a78'],plu:['#8ab040','#4a4278','#ffe25a'],g_body:['#d8b85a','#a8843a','#6c9436','#7b5334'],g_prop:['#b07a48','#c03a2a','#e0b045'],g_hook:['#d0683a','#8a9298','#5a5560'],g_claw:['#a8b0b8','#6a7078']});
Object.assign(RAGE,{dan:['강하!','바람을 타라!'],rice:['연 싸움이다!'],pum:['으랏차차!','한 판 붙자!'],bur0:['동생아, 간다!'],bur1:['형, 같이 가!'],aga:['투하 준비!'],gin:['밧줄 걸어!','영차!'],plu:['우르릉!'],g_body:['이 배는 내 거다!'],g_prop:['위이잉'],g_hook:['조준!'],g_claw:['덥석!']});
// ---------- 새 자리: 풍선 자리, 프로펠러 자리 ----------
Object.assign(BSPOT,{
 bal:{name:'풍선 자리',at:'날개 위',d:'높이서 쏘고, 그쪽 날개를 들어 올려요',cost:[120,2],fit:[185,170],hi:2.6},
 prop:{name:'프로펠러 자리',at:'날개 끝',d:'여기서 맞은 적은 더 멀리 밀려나요',cost:[130,3],fit:[230,215],hi:1},
});
Object.assign(JPOS,{bal:[74,-24,.42],prop:[90,-20,.42]});
// ---------- 새 손님 ----------
const skyOnly=o=>Object.defineProperty(o,'from',{get:()=>typeof TOWN!='undefined'&&TOWN==2&&S&&S.night>=(o.m0||20)?0:9999,enumerable:true});
GUESTS[9]=skyOnly({name:'기구 조종사',w:2,pay:1,pat:1,m0:20,eff:'술을 받으면 20초 동안 배를 평평하게 잡아 줘요',like:['beer','wine','beer'],say:['순항 중입니다','고도 좋고!'],gift:'수평 유지!'});
GUESTS[10]=skyOnly({name:'천문학자',w:2,pay:1.2,pat:1.1,m0:21,eff:'술을 받으면 적이 몰린 곳에 별똥별 셋을 떨어뜨려요',like:['wine','whiskey'],say:['저 별이 제 거예요','소원 비세요'],gift:'별똥별!'});
BARK[9]=[0,1,2,3,4].map(()=>GUESTS[9].say);BARK[10]=[0,1,2,3,4].map(()=>GUESTS[10].say);
// ---------- 하늘의 일곱 밤 ----------
// rules: wind 돌풍, storm 천둥, stars 별똥별. 규칙은 sky.js에 있어요
NIGHTS[5].giftT='하늘로 이사 가요';NIGHTS[5].giftD='술집에 풍선을 달아요. 무게를 맞춰 떠 있어야 해요';NIGHTS[5].giftPic='s_blimp';
Object.assign(NIGHTS,{
20:{name:'하늘 첫째 밤',short:'첫 비행',title:'첫 비행',pic:'dan',man:9,coins:430,ing:{barley:3,grape:3,wood:2},
 rumor:'무거운 친구를 한쪽에만 두면 배가 기울어. 양쪽을 비슷하게 맞춰 봐.',rule:'적을 날개 밖으로 밀면 떨어져요',
 gift:{},giftT:'돛을 하나 얻었어요',giftD:'내일은 연을 날리는 벼가 와요. 높은 자리가 필요해요',giftPic:'rice',hours:[
  {h:'밤 9시',mul:1.05,tip:'적을 날개 밖으로 밀어 보세요',w:[['barley',6,'R',0,1.1],['barley',5,'L',5,1]]},
  {h:'밤 10시',mul:1.2,tip:'민들레는 하늘에서 바로 내려와요',w:[['dan',3,'R',0,2.2],['barley',7,'B',2,.9]]},
  {h:'밤 11시',mul:1.45,w:[['grape',5,'L',0,1.6],['dan',4,'B',4,2],['barley',8,'R',6,.6]]},
  {h:'자정',mul:1.75,tip:'포도가 풍선까지 기어올라요',w:[['grape',4,'B',0,1.8,1],['barley',14,'B',3,.55],['dan',4,'L',8,1.6]]},
  {h:'새벽 1시',mul:2.15,w:[['dan',8,'B',0,1],['grape',7,'R',4,1.1],['barley',12,'L',8,.5]]},
  {h:'새벽 2시',mul:2.65,w:[['grape',8,'B',0,1],['grape',4,'B',6,1.6,1],['barley',20,'B',4,.4],['dan',5,'R',12,1]]},
  {h:'새벽 3시',mul:3.2,tip:'호박 천하장사가 와요',w:[['pum',1,'R',0,1],['dan',9,'B',3,.9],['barley',22,'B',6,.35],['grape',6,'L',10,.9]]}]},
21:{name:'하늘 둘째 밤',short:'연 날리는 밤',title:'연 날리는 밤',pic:'rice',man:2,coins:440,ing:{barley:3,grape:3,wood:2},
 rumor:'벼들이 연을 타고 온대. 비에 젖은 연은 못 난다던데?',rule:'연은 술에 젖으면 떨어져요',
 gift:{},giftT:'바람 주머니를 얻었어요',giftD:'내일은 날개 밑으로도 온대요',giftPic:'bur0',hours:[
  {h:'밤 9시',mul:1.25,tip:'연은 와인에 젖으면 내려앉아요',w:[['rice',2,'R',0,3],['barley',9,'B',1,.8]]},
  {h:'밤 10시',mul:1.5,w:[['rice',2,'L',0,3],['grape',6,'R',3,.9],['dan',4,'L',6,1.4]]},
  {h:'밤 11시',mul:1.85,w:[['pum',1,'L',0,1],['barley',14,'R',3,.5],['rice',2,'R',8,2]]},
  {h:'자정',mul:2.35,w:[['rice',4,'B',0,2.2],['dan',8,'B',4,1],['grape',5,'B',8,1,1]]},
  {h:'새벽 1시',mul:2.95,w:[['pum',1,'R',0,1],['rice',3,'L',2,2],['barley',20,'B',5,.4],['dan',5,'R',10,1]]},
  {h:'새벽 2시',mul:3.7,w:[['grape',12,'B',0,.8],['rice',4,'B',4,2],['oak',2,'B',8,4]]},
  {h:'새벽 3시',mul:4.4,w:[['pum',2,'B',0,4],['rice',5,'B',3,1.8],['dan',10,'B',6,.8],['barley',24,'B',10,.35]]}]},
22:{name:'하늘 셋째 밤',short:'돌풍 부는 밤',title:'돌풍 부는 밤',pic:'bur0',man:1,coins:450,ing:{barley:3,grape:3,wood:2},rules:['wind'],
 rumor:'오늘은 바람이 세. 바람 불 때 밀면 다 날아가겠어.',rule:'돌풍이 불면 날개 위의 적이 바람에 밀려요',
 gift:{},giftT:'피뢰침 하나를 주웠어요',giftD:'내일은 먹구름이 껴요. 높은 친구가 위험해요',giftPic:'plu',hours:[
  {h:'밤 9시',mul:1.3,tip:'밤송이 형제는 날개 밑으로 와요',w:[['bur',1,'R',0,1],['barley',10,'B',1,.7]]},
  {h:'밤 10시',mul:1.55,w:[['bur',1,'L',0,1],['grape',7,'R',2,.9],['dan',4,'B',6,1.4]]},
  {h:'밤 11시',mul:1.9,w:[['bur',2,'B',0,3],['rice',3,'B',3,2],['barley',12,'R',7,.5]]},
  {h:'자정',mul:2.4,w:[['pum',1,'R',0,1],['bur',1,'L',2,1],['dan',9,'B',4,.9],['grape',5,'L',9,1]]},
  {h:'새벽 1시',mul:3.05,w:[['bur',3,'B',0,2.6],['grape',10,'B',3,.8],['rice',3,'R',8,2]]},
  {h:'새벽 2시',mul:3.8,w:[['pum',2,'B',0,3],['barley',24,'B',4,.35],['bur',2,'B',6,3],['grape',5,'B',10,1,1]]},
  {h:'새벽 3시',mul:4.55,w:[['bur',4,'B',0,2.2],['dan',12,'B',3,.7],['oak',3,'B',6,3],['rice',5,'B',10,1.6]]}]},
23:{name:'하늘 넷째 밤',short:'천둥 치는 밤',title:'천둥 치는 밤',pic:'plu',man:9,coins:460,ing:{barley:3,grape:4,wood:2},rules:['storm'],
 rumor:'벼락은 가장 높은 친구를 노려. 구름양이 있으면 냠냠 먹어 버리지.',rule:'번개는 가장 높은 친구에게 떨어져요',
 gift:{},giftT:'천둥이 멀어졌어요',giftD:'내일은 헬기 소리가 난대요. 가장 무거운 친구를 노려요',giftPic:'aga',hours:[
  {h:'밤 9시',mul:1.35,tip:'먹구름은 불에 약해요',w:[['plu',1,'R',0,1],['barley',10,'B',1,.7]]},
  {h:'밤 10시',mul:1.6,w:[['plu',1,'L',0,1],['dan',6,'B',2,1.1],['grape',5,'R',6,1]]},
  {h:'밤 11시',mul:2,w:[['pum',1,'L',0,1],['rice',3,'R',2,2],['barley',14,'B',5,.5]]},
  {h:'자정',mul:2.5,w:[['plu',2,'B',0,5],['bur',2,'B',2,3],['grape',9,'B',5,.8]]},
  {h:'새벽 1시',mul:3.15,w:[['pum',2,'B',0,4],['plu',1,'R',3,1],['dan',10,'B',5,.8],['barley',12,'L',9,.45]]},
  {h:'새벽 2시',mul:3.95,w:[['plu',2,'B',0,4],['rice',5,'B',2,1.7],['bur',3,'B',4,2.6],['grape',6,'B',9,.9,1]]},
  {h:'새벽 3시',mul:4.7,w:[['plu',3,'B',0,3.5],['pum',2,'B',4,4],['barley',26,'B',6,.35],['dan',8,'R',12,.7]]}]},
24:{name:'하늘 다섯째 밤',short:'헬기 소리',title:'투투투투',pic:'aga',man:8,coins:470,ing:{barley:4,grape:4,wood:3},
 rumor:'헬기는 덩치만 쫓아다녀. 날개가 얼면 뚝 떨어지고.',rule:'헬기는 얼리면 추락해요',
 gift:{},giftT:'헬멧 하나가 남았어요',giftD:'내일은 별똥별이 쏟아진대요',giftPic:'gin',hours:[
  {h:'밤 9시',mul:1.4,w:[['aga',1,'R',0,1],['barley',10,'B',1,.7]]},
  {h:'밤 10시',mul:1.7,w:[['aga',2,'B',0,3],['grape',7,'L',2,.9]]},
  {h:'밤 11시',mul:2.1,w:[['bur',2,'B',0,3],['aga',1,'L',2,1],['dan',8,'B',4,.9]]},
  {h:'자정',mul:2.6,w:[['pum',2,'B',0,4],['rice',3,'L',3,2],['barley',16,'R',5,.45]]},
  {h:'새벽 1시',mul:3.3,w:[['aga',3,'B',0,3],['plu',1,'R',2,1],['grape',11,'B',4,.8]]},
  {h:'새벽 2시',mul:4.1,w:[['oak',3,'B',0,3],['aga',2,'B',3,3],['bur',3,'B',5,2.5],['dan',9,'B',8,.8]]},
  {h:'새벽 3시',mul:4.9,w:[['aga',4,'B',0,2.5],['pum',2,'B',3,4],['rice',4,'B',6,2],['barley',24,'B',8,.35]]}]},
25:{name:'하늘 여섯째 밤',short:'별똥별 밤',title:'별이 쏟아지는 밤',pic:'gin',man:10,coins:480,ing:{barley:4,grape:4,wood:3},rules:['stars'],
 rumor:'별똥별이 떨어지는 밤이야. 떨어지는 별을 눌러 봐.',rule:'떨어지는 별을 누르면 적에게 날아가요',
 gift:{},giftT:'소원을 하나 빌었어요',giftD:'커다란 그림자가 달을 가렸어요. 내일은 조롱박 비행선이 와요',giftPic:'g_body',hours:[
  {h:'밤 9시',mul:1.45,tip:'생강은 날개 끝에 매달려 배를 당겨요',w:[['gin',1,'R',0,1],['barley',10,'L',1,.7]]},
  {h:'밤 10시',mul:1.75,w:[['gin',1,'L',0,1],['dan',7,'R',2,1],['grape',5,'B',5,1]]},
  {h:'밤 11시',mul:2.15,w:[['gin',2,'B',0,2],['rice',3,'B',3,2],['barley',14,'B',6,.5]]},
  {h:'자정',mul:2.7,w:[['aga',2,'B',0,3],['gin',1,'R',2,1],['bur',2,'L',4,3],['grape',9,'R',6,.8]]},
  {h:'새벽 1시',mul:3.4,w:[['gin',2,'L',0,2],['pum',2,'R',3,4],['dan',10,'B',5,.8]]},
  {h:'새벽 2시',mul:4.25,w:[['plu',2,'B',0,4],['gin',2,'B',2,2],['barley',26,'B',5,.35],['grape',6,'B',9,.9,1]]},
  {h:'새벽 3시',mul:5.05,w:[['gin',3,'B',0,2],['aga',3,'B',3,3],['pum',2,'B',6,3],['rice',5,'B',9,1.6],['barley',16,'B',12,.4]]}]},
26:{name:'하늘 마지막 밤',short:'조롱박 비행선',title:'조롱박 비행선이 오는 밤',pic:'g_body',man:3,coins:540,ing:{barley:4,grape:4,wood:3},rules:['wind'],
 rumor:'그 녀석은 갈고리로 배를 끌어당겨. 갈고리부터 떼어 내!',rule:'갈고리 대포와 프로펠러를 부수면 비행선이 약해져요',
 gift:{},giftT:'',giftD:'',giftPic:'g_body',hours:[
  {h:'밤 9시',mul:1.45,w:[['barley',14,'B',0,.6],['dan',5,'B',3,1.4]]},
  {h:'밤 10시',mul:1.75,w:[['rice',3,'B',0,2],['grape',8,'B',2,.8],['bur',1,'R',5,1]]},
  {h:'밤 11시',mul:2.15,w:[['pum',1,'L',0,1],['aga',2,'R',2,3],['barley',14,'R',4,.5]]},
  {h:'자정',mul:2.7,w:[['gin',2,'B',0,2],['plu',2,'B',3,4],['dan',10,'B',5,.8]]},
  {h:'새벽 1시',mul:3.4,w:[['bur',3,'B',0,2.6],['pum',2,'B',3,4],['grape',10,'B',6,.8]]},
  {h:'새벽 2시',mul:4.3,w:[['oak',3,'L',0,3],['rice',5,'B',2,1.8],['aga',3,'B',5,3],['barley',24,'B',8,.35]]},
  {h:'새벽 3시',mul:5.1,w:[['pum',2,'B',0,4],['gin',2,'B',3,2],['plu',2,'B',5,4],['dan',12,'B',7,.7],['grape',8,'B',10,.9]]},
  {h:'새벽 4시',mul:5.8,tip:'조롱박 비행선이 보여요!',w:[['gship',1,'R',1,1],['barley',18,'L',8,.6],['dan',6,'L',14,1.4],['rice',3,'L',20,3]]}]},
});
Object.assign(GOALS,{
 20:{t:'적 서른을 떨어뜨리기',ok:()=>(S.st.drop||0)>=30,n:()=>`${Math.min(30,S.st.drop||0)} / 30`},
 21:{t:'연 열 개를 젖게 해서 떨어뜨리기',ok:()=>(S.st.kite||0)>=10,n:()=>`${Math.min(10,S.st.kite||0)} / 10`},
 22:{t:'적 마흔을 떨어뜨리기',ok:()=>(S.st.drop||0)>=40,n:()=>`${Math.min(40,S.st.drop||0)} / 40`},
 23:{t:'벼락을 세 번만 맞기',ok:()=>(S.st.bolt||0)<=3,n:()=>`맞은 벼락 ${S.st.bolt||0}`},
 24:{t:'헬기 네 대를 얼려서 추락시키기',ok:()=>(S.st.heli||0)>=4,n:()=>`${Math.min(4,S.st.heli||0)} / 4`},
 25:{t:'별똥별 열 개 누르기',ok:()=>(S.st.star||0)>=10,n:()=>`${Math.min(10,S.st.star||0)} / 10`},
 26:{t:'갈고리를 모두 떼어 내기',ok:()=>!S.st.hooked,n:()=>S.st.hooked?'이번엔 놓쳤어요':'아직 괜찮아요'},
});
Object.assign(PREB,{20:{},21:{},22:{'1,2':'onsen'},23:{'1,2':'onsen'},24:{'1,2':'onsen','0,2':'gym'},25:{'1,2':'onsen','0,2':'gym'},26:{'1,2':'onsen','0,2':'gym'}});
// 세기: 이어 온 친구가 있는 밤에 곱하는 [첫 시간, 마지막 시간], 그때의 보통 값어치, 편하게의 배수
// FB.hard는 한 밤 도전에도 걸리니 낮게 두고, 이어 온 친구가 있을 때만 KEEP.mul로 더 세져요
SKYN.forEach((n,i)=>{KEEP.ref[n]=[1,4200,7500,10500,13500,16000,18500][i];FB.hard[n]=[2.5,2,1.8,1.7,1.6,1.5,1.4][i];if(i)KEEP.mul.all[n]=[0,[2.1,2.1],[3.9,3.1],[8.3,6.8],[8.8,6.9],[10.8,8.3],[11.4,8.1]][i];EASE.mul[n]=[.6,.6,.35,.23,.21,.2,.2][i]});
