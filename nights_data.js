// 동네마다 일곱 밤. 밤의 차례, 새 밤 여덟 개, 밤마다의 규칙과 물건, 여는 것과 상, 세기는 모두 여기 있어요. 움직이는 규칙은 nights.js, 그림은 nights_art.js.
// 밤 번호는 절대 바꾸지 않아요 (별, 소문 등급, 캡슐이 이 번호로 저장돼 있어요). 순서는 HOODS[].nights가 정해요.
// 다른 동네를 더하는 법은 NOTES.md의 "새 동네 넣기"에 있어요.
const HOODS=[
 {key:'alley',name:'골목',town:0,pick:3,nights:[0,6,1,7,8,9,2],next:'harbor',pre:''},
 {key:'harbor',name:'항구',town:1,pick:4,nights:[3,10,4,11,12,13,5],next:'sky',pre:'항구 '},
 {key:'sky',name:'하늘',town:2,pick:4,nights:[20,21,22,23,24,25,26],next:'deep',pre:'하늘 '},
 {key:'deep',name:'땅속',town:3,pick:4,nights:[30,31,32,33,34,35,36],next:null,pre:'땅속 '},
];
const ORD7=['첫째','둘째','셋째','넷째','다섯째','여섯째','일곱째'];
// ---------- 새 밤 ----------
// block=막힌 쪽, wind=바람이 부는 쪽(1 오른쪽, -1 왼쪽, 2 중간에 바뀜), tide=밀물.
// 무리의 여섯째 칸: 1 벽타기, 'sw' 물길, 'dig' 땅굴로, 'air:종류'는 열기구에 태워서 (종류는 balloon으로)
Object.assign(NIGHTS,{
 6:{short:'길 막힌 밤',title:'길이 막힌 밤',pic:'n_bar',man:0,coins:215,ing:{barley:1,grape:1},
  rumor:'왼쪽 길이 공사 중이래. 다들 오른쪽으로 몰려오겠네.',rule:'막힌 쪽에서는 아무도 안 와요. 자정이 되기 전에 공사가 반대쪽으로 옮겨 가요',
  rules:['block'],props:[['crates','s:1:1'],['crates','s:-1:1']],
  gift:{},giftT:'비 냄새가 나요',giftD:'내일은 벽에 술통 굴리개를 달 수 있어요',giftPic:'chu1',
  goal:{t:'고치기 없이 버티기',ok:()=>!S.st.fixN,n:()=>S.st.fixN?`고친 횟수 ${S.st.fixN}`:'아직 괜찮아요'},
  hours:[
   {h:'밤 9시',mul:1.15,block:'L',tip:'왼쪽 길이 막혔어요',w:[['barley',12,'R',0,.7],['grape',2,'R',5,3]]},
   {h:'밤 10시',mul:1.4,block:'L',w:[['barley',10,'R',0,.55],['grape',5,'R',3,1.6],['barley2',2,'R',9,2.5]]},
   {h:'밤 11시',mul:1.8,block:'R',tip:'공사가 오른쪽으로 옮겨 갔어요',w:[['barley',15,'L',0,.5],['grape',5,'L',3,1.6],['grape',3,'L',10,1.6,1]]},
   {h:'자정',mul:2.35,block:'R',w:[['grape',6,'L',0,1.3],['grape2',2,'L',4,4],['barley',16,'L',5,.45],['barley2',3,'L',11,1.6]]},
   {h:'새벽 1시',mul:3.1,block:'L',tip:'다시 왼쪽이 막혔어요',w:[['oak',2,'R',0,6],['barley',18,'R',2,.4],['grape',6,'R',7,1.1,1],['grape',4,'R',12,1.4]]},
   {h:'새벽 2시',mul:4,tip:'공사가 끝났어요. 양쪽에서 와요',w:[['oak',2,'B',0,5],['barley',24,'B',2,.4],['grape',9,'B',5,1],['barley3',1,'L',12,1],['grape2',2,'R',14,3]]},
  ]},
 7:{short:'땅굴 밤',title:'땅 밑이 시끄러운 밤',pic:'potato2',man:2,coins:250,ing:{barley:2,grape:2,wood:1},
  rumor:'발밑에서 쿵쿵거려. 다들 땅굴로 온다는 소문이야.',rule:'거의 모두 땅굴로 와요. 열린 맨홀에 선 친구는 거리와 땅굴을 함께 때려요',
  rules:['quake'],props:[['hole','s:1:1'],['hole','s:-1:1']],
  gift:{},giftT:'멀리서 불빛이 돌고 있어요',giftD:'내일은 순찰차가 와요. 벽 무기는 들키지 않아요',giftPic:'n_car',cap:'norm',
  goal:{t:'땅굴의 적이 벽을 열 번 넘게 못 때리기',ok:()=>(S.st.tunHit||0)<=10,n:()=>`맞은 횟수 ${S.st.tunHit||0}`},
  hours:[
   {h:'밤 9시',mul:1.45,tip:'땅굴 자리를 채워요',w:[['potato',3,'B',0,3.5],['barley',8,'B',2,.9,'dig']]},
   {h:'밤 10시',mul:1.75,w:[['barley',13,'R',0,.6,'dig'],['grape',3,'L',4,2.5],['potato',2,'R',7,3]]},
   {h:'밤 11시',mul:2.2,tip:'포도도 땅굴로 내려가요',w:[['potato2',2,'L',0,4],['grape',6,'R',2,1.7,'dig'],['barley',8,'B',7,.7]]},
   {h:'자정',mul:2.8,tip:'참나무가 땅굴을 기어 와요',w:[['oak',1,'L',0,1,'dig'],['potato',4,'B',2,2.4],['barley',13,'R',5,.6,'dig'],['grape',3,'R',12,2]]},
   {h:'새벽 1시',mul:3.6,w:[['potato3',1,'R',0,1],['grape',9,'B',2,1.3,'dig'],['yam',2,'B',6,4],['potato',4,'L',8,2]]},
   {h:'새벽 2시',mul:4.6,w:[['oak',2,'B',0,5,'dig'],['potato2',3,'B',3,3],['barley',18,'B',5,.5,'dig'],['barley',10,'B',10,.6]]},
   {h:'새벽 3시',mul:5.7,tip:'굴착 반장이 떼로 와요',w:[['potato3',2,'B',0,6],['potato',6,'B',2,1.8],['grape2',4,'B',5,2.2,'dig'],['oak',1,'R',10,1,'dig'],['barley2',5,'L',12,1.2,'dig']]},
  ]},
 8:{short:'순찰 밤',title:'순찰차가 도는 밤',pic:'n_car',man:3,coins:265,ing:{barley:2,grape:2,wood:1},
  rumor:'오늘 밤엔 순찰차가 돈대. 불빛이 오면 다들 모르는 척해!',rule:'거리에 친구가 많은 쪽에 오래 머물러요. 불빛 속 친구는 시치미를 떼느라 못 싸워요. 옥상, 땅굴, 벽 무기는 안 들켜요',
  rules:['patrol'],props:[['crates','s:1:2'],['crates','s:-1:2']],
  gift:{},giftT:'골목에 전단이 붙었어요',giftD:'내일은 가장 많이 자란 친구가 수배돼요',giftPic:'n_poster',
  goal:{t:'간식은 세 번까지만 주기',ok:()=>(S.st.snackN||0)<=3,n:()=>`간식 ${S.st.snackN||0}번`},
  hours:[
   {h:'밤 9시',mul:1.55,tip:'순찰차를 누르면 간식을 줄 수 있어요',w:[['barley',14,'B',0,.7],['grape',4,'B',4,2]]},
   {h:'밤 10시',mul:1.9,w:[['grape',8,'B',0,1.3],['barley2',3,'B',4,2],['barley',8,'L',8,.6]]},
   {h:'밤 11시',mul:2.4,w:[['oak',1,'R',0,1],['barley',16,'B',2,.5],['grape',5,'L',6,1.4,1]]},
   {h:'자정',mul:3.1,w:[['yam',2,'B',0,5],['grape2',4,'B',3,2.4],['barley',15,'B',6,.5]]},
   {h:'새벽 1시',mul:4,w:[['oak',2,'B',0,5],['grape',10,'B',3,1],['barley2',5,'B',8,1.4]]},
   {h:'새벽 2시',mul:5,w:[['grape3',2,'B',0,6],['yam',3,'B',3,3.5],['barley',26,'B',5,.36],['oak2',1,'L',12,1]]},
   {h:'새벽 3시',mul:6,w:[['oak',3,'B',0,4],['grape',11,'B',3,1,1],['barley3',2,'B',8,4],['barley',18,'B',12,.4],['grape2',3,'R',16,2]]},
  ]},
 9:{short:'수배 밤',title:'수배 전단이 붙은 밤',pic:'n_poster',man:7,coins:280,ing:{barley:3,grape:3,wood:1},
  rumor:'네 술집 식구 얼굴이 전단에 붙었어. 얼른 숨겨!',rule:'가장 많이 자란 동물이 수배돼요. 밖에서 들키면 적이 더 거세져요. 술집 안에 숨길 때마다 나머지 친구들이 세져요. 자정에 전단이 바뀌어요',
  rules:['wanted'],props:[['fire','s:1:1'],['hyd','s:-1:1']],
  gift:{},giftT:'땅이 쿵쿵 울려요',giftD:'내일은 대왕이 와요. 벽에 총도 달 수 있어요',giftPic:'gun2',cap:'norm',
  goal:{t:'시간마다 수배된 친구 모두 숨기기',ok:()=>!S.st.caught,n:()=>S.st.caught?'이번엔 들켰어요':'아직 괜찮아요'},
  hours:[
   {h:'밤 9시',mul:1.7,tip:'전단의 친구를 술집 안에 숨겨요',w:[['barley',14,'B',0,.65],['grape2',2,'B',4,4]]},
   {h:'밤 10시',mul:2.1,w:[['potato',3,'R',0,3],['grape',8,'B',2,1.3],['barley',10,'L',6,.6]]},
   {h:'밤 11시',mul:2.7,w:[['oak',2,'B',0,5],['barley',18,'B',3,.45],['barley2',3,'R',9,1.6]]},
   {h:'자정',mul:3.4,tip:'전단이 바뀌었어요',w:[['yam',3,'B',0,4],['grape',9,'L',3,1.1],['barley2',4,'R',6,1.5],['barley',12,'B',10,.5]]},
   {h:'새벽 1시',mul:4.3,w:[['potato2',3,'B',0,3],['oak2',1,'L',3,1],['grape',10,'B',5,1],['grape',5,'R',12,1.2,1]]},
   {h:'새벽 2시',mul:5.3,w:[['grape',12,'B',0,.9,1],['yam2',2,'B',4,5],['barley3',2,'B',7,4],['barley',20,'B',9,.4]]},
   {h:'새벽 3시',mul:6.4,w:[['oak',3,'B',0,4],['oak3',1,'R',6,1],['potato3',2,'B',4,5],['grape3',2,'B',8,5],['barley',24,'B',10,.36]]},
  ]},
 10:{short:'바람 센 밤',title:'바람이 센 밤',pic:'n_sock',man:4,coins:430,ing:{barley:3,grape:3,wood:2},
  rumor:'바람이 바뀔 때마다 배가 휙휙 날아다닌대.',rule:'바람을 등진 적은 빨라지고, 그쪽에서는 우리 술병도 멀리 못 날아가요. 시간마다 바람이 바뀌어요',
  rules:['wind'],props:[['crates','s:-1:1'],['fire','s:1:1']],
  gift:{},giftT:'등대지기가 열쇠를 줬어요',giftD:'내일은 안개가 낀대요. 등대를 돌려 가며 싸워요',giftPic:'lhouse',cap:'gold',
  goal:{t:'맞바람에 적 서른 번 날리기',ok:()=>(S.st.blow||0)>=30,n:()=>`${Math.min(30,S.st.blow||0)} / 30`},
  hours:[
   {h:'밤 9시',mul:1.15,wind:-1,tip:'바람이 왼쪽으로 불어요',w:[['barley',3,'L',2,2],['barley',14,'R',0,.5]]},
   {h:'밤 10시',mul:1.35,wind:1,tip:'바람이 바뀌었어요',w:[['corn',3,'L',0,4],['barley',13,'L',2,.6],['grape',2,'R',5,2]]},
   {h:'밤 11시',mul:1.65,wind:-1,w:[['olives',2,'R',0,4],['barley',14,'R',2,.5],['grape',4,'R',6,1],['barley',3,'L',6,1.6]]},
   {h:'자정',mul:2.05,wind:1,w:[['balloon',4,'L',0,2.5],['grape',8,'L',3,1.1],['barley',8,'L',7,.6],['barley',4,'R',5,.8,'sw']]},
   {h:'새벽 1시',mul:2.55,wind:-1,w:[['grape2',4,'R',0,2],['corn',5,'R',3,1.8],['barley',12,'R',6,.45],['olives',1,'L',9,4]]},
   {h:'새벽 2시',mul:3.2,wind:1,w:[['canbot',1,'L',0,1],['barley',18,'L',3,.45],['balloon',5,'L',6,2],['grape',3,'R',10,1,'sw']]},
   {h:'새벽 3시',mul:4,wind:2,tip:'바람이 오락가락해요',w:[['corn',5,'B',0,2],['olives',4,'B',4,3],['barley',22,'B',7,.4],['grape',8,'B',12,1],['balloon',3,'R',14,2]]},
  ]},
 11:{short:'밀물 밤',title:'물이 차오르는 밤',pic:'n_tide',man:8,coins:460,ing:{barley:3,grape:3,wood:2},
  rumor:'오늘은 보름이라 부두까지 물이 찬대. 젖기 싫은 친구는 어쩌지?',rule:'물이 차면 배가 벽 앞까지 와요. 오리, 카피바라, 우파루파는 물에서 더 세지고 뱁새와 만두는 물을 싫어해요',
  rules:['tide'],props:[['hyd','s:-1:1']],
  gift:{},giftT:'파도 소리에 눈이 감겨요',giftD:'내일은 졸음이 오는 밤이에요. 안에서 쉬어 가며 싸워요',giftPic:'n_moon',cap:'gold',
  goal:{t:'밀물에 배 네 척 가라앉히기',ok:()=>(S.st.sunkT||0)>=4,n:()=>`${Math.min(4,S.st.sunkT||0)} / 4`},
  hours:[
   {h:'밤 9시',mul:1.4,tip:'다음 시간엔 부두에 물이 차요',w:[['barley',10,'R',0,.6],['barley',8,'L',2,.9],['grape',3,'L',8,1.6]]},
   {h:'밤 10시',mul:1.7,tide:1,tip:'밀물! 배가 벽 앞까지 와요',w:[['grape',7,'R',0,.9],['barley',10,'R',5,.5],['corn',2,'L',4,4]]},
   {h:'밤 11시',mul:2.1,tip:'물이 빠졌어요',w:[['canbot',1,'R',0,1],['olives',2,'L',2,5],['barley',12,'B',5,.6],['grape',4,'R',10,1]]},
   {h:'자정',mul:2.7,tide:1,w:[['barley',12,'R',0,.6,'sw'],['olives',3,'R',4,2],['corn',4,'R',7,1.6],['grape',5,'L',9,1.4]]},
   {h:'새벽 1시',mul:3.4,w:[['corn',5,'B',0,2],['potato2',2,'L',3,4],['grape',10,'B',5,1],['balloon',3,'L',12,2.4]]},
   {h:'새벽 2시',mul:4.3,tide:1,w:[['grape2',4,'R',0,2],['grape',8,'R',4,.8,'sw'],['barley',16,'R',8,.45],['yam',2,'L',8,5],['barley',8,'L',12,.6]]},
   {h:'새벽 3시',mul:5.2,tide:1,tip:'가장 높은 물이에요',w:[['canbot',1,'R',0,1],['olives',4,'R',4,2],['barley',18,'R',7,.4],['corn',4,'L',6,2.4],['grape',8,'R',13,.8,'sw'],['balloon',4,'B',16,2]]},
  ]},
 12:{short:'졸린 밤',title:'졸음이 오는 밤',pic:'n_moon',man:4,coins:480,ing:{barley:3,grape:3,wood:2},
  rumor:'하암... 파도 소리가 자장가야. 다들 눈이 감기나 봐.',rule:'밖에 두 시간 서 있으면 졸아서 느려져요. 안에서 한 시간 쉬면 깨어나고, 다음 시간엔 더 세져요',
  rules:['sleepy'],props:[['fire','s:-1:1'],['crates','s:1:1']],
  gift:{},giftT:'하늘이 까맣게 덮였어요',giftD:'내일은 하늘에서 내려와요. 옥상을 든든하게!',giftPic:'balloon',cap:'gold',
  goal:{t:'조는 친구 열 넘게 두지 않기',ok:()=>(S.st.doze||0)<=10,n:()=>`가장 많을 때 ${S.st.doze||0}마리`},
  hours:[
   {h:'밤 9시',mul:1.5,tip:'아직은 말똥말똥해요',w:[['barley',12,'B',0,.7],['grape',4,'B',4,1.8]]},
   {h:'밤 10시',mul:1.85,w:[['corn',3,'B',0,3],['barley',12,'B',3,.6],['grape',5,'R',8,1]]},
   {h:'밤 11시',mul:2.3,tip:'하품하는 친구를 안으로 바꿔요',w:[['olives',3,'B',0,4],['grape',8,'B',3,1.2],['barley',10,'R',8,.5,'sw']]},
   {h:'자정',mul:2.95,w:[['canbot',1,'L',0,1],['balloon',4,'B',2,2.5],['barley',16,'B',5,.5],['corn',3,'R',10,2]]},
   {h:'새벽 1시',mul:3.7,w:[['oak',2,'L',0,5],['grape2',4,'B',2,2.4],['olives',3,'R',5,2.4],['barley',14,'B',9,.5]]},
   {h:'새벽 2시',mul:4.6,w:[['corn',6,'B',0,2],['yam',3,'L',3,4],['grape',12,'B',5,.9],['barley',12,'R',11,.5,'sw']]},
   {h:'새벽 3시',mul:5.5,tip:'해 뜰 때까지 조금만 더!',w:[['canbot',2,'B',0,6],['olives',4,'B',3,2.6],['barley',26,'B',6,.4],['grape3',2,'L',10,5],['balloon',4,'B',14,2]]},
  ]},
 13:{short:'하늘 습격',title:'하늘이 까만 밤',pic:'balloon',man:1,coins:500,ing:{barley:4,grape:4,wood:2},
  rumor:'하늘 좀 봐. 별이 아니라 다 열기구야!',rule:'거의 모두 옥상으로 내려와요. 하늘에서 터뜨리면 거리로 떨어져요',
  rules:['sky'],props:[['crates','s:1:1'],['crates','s:-1:1']],
  gift:{},giftT:'수평선에 검은 돛이 보여요',giftD:'내일은 아주 큰 배가 와요. 부술 곳은 셋이에요',giftPic:'galleon',cap:'norm',
  goal:{t:'하늘에서 열기구 여든 개 터뜨리기',ok:()=>(S.st.ball||0)>=80,n:()=>`${Math.min(80,S.st.ball||0)} / 80`},
  hours:[
   {h:'밤 9시',mul:1.6,tip:'옥상에 친구를 올려요',w:[['balloon',6,'B',0,2],['barley',8,'B',4,.8]]},
   {h:'밤 10시',mul:2,w:[['balloon',14,'B',0,.85,'air:barley'],['grape',5,'L',5,1.4]]},
   {h:'밤 11시',mul:2.5,tip:'포도 병사가 하늘에서 내려와요',w:[['balloon',9,'R',0,1.3,'air:grape'],['balloon',7,'L',4,1.2],['barley',10,'B',7,.6]]},
   {h:'자정',mul:3.2,w:[['balloon',16,'L',0,.75,'air:barley'],['corn',4,'R',3,2],['balloon',8,'B',9,1,'air:grape']]},
   {h:'새벽 1시',mul:4,w:[['balloon',8,'B',0,1.5,'air:olives'],['grape',8,'B',3,1,1],['balloon',10,'R',8,1]]},
   {h:'새벽 2시',mul:4.9,w:[['balloon',14,'B',0,.9,'air:grape'],['canbot',1,'L',3,1],['balloon',14,'B',10,.7,'air:barley']]},
   {h:'새벽 3시',mul:5.8,tip:'하늘이 다 덮였어요!',w:[['balloon',13,'B',0,.9,'air:grape'],['balloon',9,'B',4,1.4,'air:olives'],['balloon',20,'B',8,.55,'air:barley'],['oak',2,'L',10,5],['grape',8,'B',16,1,1]]},
  ]},
});
// ---------- 원래 있던 밤에 더하는 것 ----------
const N7={
 0:{props:[]},
 1:{props:[['hyd','s:1:1'],['hyd','s:-1:1']],rumor:'비가 온대. 고구마가 비 냄새를 맡고 땅 위로 올라온다더라.',giftT:'발밑이 쿵쿵거려요',giftD:'내일은 다들 땅굴로 와요. 친구가 설 자리도 직접 지을 수 있어요',giftPic:'bi_lift'},
 2:{props:[['fire','s:1:1'],['fire','s:-1:1']],cap:'gold'},
 3:{props:[['crates','s:-1:1']],giftT:'깃발이 세차게 펄럭여요',giftD:'내일은 바람이 세요. 시간마다 바람이 바뀌어요',giftPic:'n_sock'},
 4:{props:[['fire','s:-1:1'],['fire','s:1:1']],giftT:'부두에 물이 차오르고 있어요',giftD:'내일은 물이 들어왔다 나가요',giftPic:'n_tide',cap:'norm'},
 5:{props:[['fire','s:1:1'],['crates','s:-1:1']],cap:'any'},
};
for(const n in N7)Object.assign(NIGHTS[n],N7[n]);
// 밤 이름은 차례에서 나와요. short는 지도와 위쪽 시간 글에 쓰여요
for(const h of HOODS)h.nights.forEach((n,i)=>{if(NIGHTS[n])NIGHTS[n].name=h.pre+ORD7[i]+' 밤'});
NIGHTS[0].short='조용한 밤';NIGHTS[2].short='대왕의 밤';
// ---------- 밤마다 하나씩 여는 것: 밤 번호 ----------
// ask 단골 부탁, keg 술통 굴리개, spot 자리 짓기, can 술 대포, junk 오늘의 고물, gun 총
const OPENN={ask:6,keg:1,spot:7,can:8,junk:9,gun:2};
const NEWS7={keg:{t:'술통 굴리개',s:'한 시간 버티면 바깥벽에 달 수 있어요',pic:'chu1'},can:{t:'술 대포',s:'좋아하는 술을 넣어 쏴요',pic:'can1'},junk:{t:'오늘의 고물',s:'지은 자리에 하나 달아요',pic:'bi_p_fire'},gun:{t:'든든 총',s:'바깥벽에서 쉬지 않고 쏴요',pic:'gun2'}};
// ---------- 세기 ----------
// 이어 온 친구가 있는 밤의 적 힘 [첫 시간, 마지막 시간], hp=체력에만 더 곱하는 값(벽을 때리는 힘은 그대로라 한 번 뚫려도 바로 무너지지 않아요), ref=그 밤에 이어 온 친구들의 보통 값어치, ease=편하게 할 때의 적 힘
const POW7={
 6:{pow:[3.6,3.2],hp:2.5,ref:2600,ease:.55},1:{pow:[2.9,2.4],hp:1.7,ref:5800,ease:.55},7:{pow:[4,3.6],hp:2.9,ref:11000,ease:.5},8:{pow:[6.4,6],hp:12,ref:15500,ease:.5},9:{pow:[4.6,4.2],hp:2.1,ref:19000,ease:.5},2:{pow:[4.8,4.4],hp:2.1,ref:22000,ease:.5},
 10:{pow:[2.5,2],hp:1.9,ref:4200,ease:.55},4:{pow:[4.4,3.9],hp:1.6,ref:10000,ease:.5},11:{pow:[4.4,3.8],hp:3.3,ref:14000,ease:.5},12:{pow:[5,4.6],hp:3.9,ref:16500,ease:.5},13:{pow:[7.4,6.8],hp:17,ref:18500,ease:.5},5:{pow:[4.7,4.1],hp:1.9,ref:22000,ease:.5},
};
// 한 밤 도전에서 미리 지어져 있는 방
const PREB7={6:{'2,1':'lounge'},7:{'2,1':'lounge','1,2':'onsen'},8:{'2,1':'lounge','1,2':'onsen'},9:{'2,1':'lounge','1,2':'onsen','0,1':'gym'},10:{'2,1':'lounge'},11:{'2,1':'lounge','1,2':'onsen'},12:{'2,1':'lounge','1,2':'onsen','0,1':'gym'},13:{'2,1':'lounge','1,2':'onsen','0,1':'gym'}};
// ---------- 규칙의 숫자 ----------
const RV={
 crates:{hi:1},fire:{burn:2.4,every:1,d:12,k:.18},hyd:{dmg:1.6,splash:1.25},
 patrol:{r:430,v:560,stay:5,each:1.5,most:13,slow:.5,off:9,cost:40,up:25},
 wanted:{dmg:.12,each:.18,most:1,hurt:4,mad:.11,madMax:1},sleepy:{at:2,cd:3.4,fresh:1.6},
 wind:{fast:1.55,slow:.6,kn:2.2,kn2:.5,flip:16,far:1.25,near:.68},
 tide:{good:1.9,bad:3,rise:96},
};
const SWIMS=['duck','capy','axo'],DRYS=['bab','cat'],WATERY=['duck','ele','axo'];
// 거리의 물건: 이름, 한 줄 설명
const PROPS={crates:{name:'술통 더미',d:'높은 자리라 멀리 쏴요'},fire:{name:'모닥불',d:'둘레 친구의 공격에 불이 붙어요'},hyd:{name:'터진 소화전',d:'물을 쓰는 친구가 훨씬 세져요'},hole:{name:'열린 맨홀',d:'거리와 땅굴을 함께 때려요'}};
// 별을 모으면 거는 간판도 늘어요
SIGNS.push({n:'꽃집',c:'#8a3a6a',w:'별 24개',ok:()=>starN()>=24},{n:'만두 가게',c:'#7a4a20',w:'별 30개',ok:()=>starN()>=30},{n:'기상청',c:'#2a6a8a',w:'별 36개',ok:()=>starN()>=36},{n:'별 박물관',c:'#3a2a6a',w:'별 42개',ok:()=>starN()>=42});
// 4단 한 마리마다 다음 4단이 비싸지는 비율. 여행은 일곱 밤이라 천천히 늘게, 한 밤 도전은 예전 값 그대로
const STEP7=.8;let step4=()=>S&&(S.solo||S.rich||TOWN>1)?STEP4:STEP7;
// 새 밤의 기본 힘 (0~5번은 feedback.js의 FB.hard에 있는 값 그대로). 한 밤 도전에도 곱해져요
const HARD7={3:.92,6:1.2,7:1.35,8:1.45,9:1.5,10:1.3,11:1.6,12:1.65,13:1.7};
