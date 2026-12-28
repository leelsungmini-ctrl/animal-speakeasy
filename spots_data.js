// 짓는 자리, 오늘의 고물, 등에 태우기의 글과 숫자. 규칙과 그림은 spots.js에 있어요.
// cost=[오렌지, 나무], fit=그 자리에 들어가는 가장 큰 [너비, 높이], hi=옥상 몇 층 높이로 칠지(사거리)
const BSPOT={
 tank:{name:'물탱크',at:'옥상',d:'가장 높아요. 맞은 적이 술에 흠뻑 젖어요',cost:[110,2],fit:[250,225],hi:2.6},
 balc:{name:'발코니',at:'바깥벽',d:'벽을 타는 적을 막고 두 배로 때려요',cost:[80,2],fit:[205,200],hi:1},
 tower:{name:'망루',at:'길 앞쪽',d:'가장 멀리 쏴요. 적을 먼저 막아 줘요',cost:[130,3],fit:[240,225],hi:3},
 gon:{name:'곤돌라',at:'길 위',d:'적이 몰린 곳 위로 저절로 옮겨 다녀요',cost:[150,3],fit:[165,165],hi:1.4},
 lift:{name:'승강기',at:'벽 옆',d:'거리와 땅굴 가운데 바쁜 곳으로 가요',cost:[100,2],fit:[230,205],hi:0},
};
const SPOTMAX=3,SPOTBACK=.7; // 동네마다 셋까지, 허물 때 돌려받는 오렌지 (여는 밤은 ease.js의 OPENAT)
const SPOTV={wet:2.5,wetEvery:3,climb:2,towerHp:1.6,gonV:120,liftV:260,liftStay:2.5,minRange:640};
// 오늘의 고물: 밤마다 둘 가운데 하나를 골라 지은 자리에 달아요. 그 밤에만 있어요
const JUNK={
 fire:{name:'구리 화로',d:'맞은 적에게 불이 붙어요'},
 pump:{name:'소방 펌프',d:'맞은 적이 밀려나고 느려져요'},
 lid:{name:'맨홀 방패',d:'밖에 있는 모두에게 가끔 방패를 줘요'},
 horn:{name:'축음기',d:'둘레 친구들의 손이 빨라져요'},
};
const JUNKV={fire:{d:14,k:.25,burn:2.5,every:.9},pump:{knock:75,slow:.5,t:1.6,every:1.1},lid:{every:11,v:55,r:1000},horn:{r:560,k:1.3}};
// 등에 자리가 있는 4단 넷. [동물][갈래]
const SEATS={
 capy:{1:{id:'capy_b3',name:'오크통 전차',d:'탄 친구가 1.4배 세게 때려요',dmg:1.4},0:{id:'capy_a3',name:'걸어다니는 노천탕',d:'탄 친구의 손이 1.35배 빨라요',as:1.35}},
 ele:{1:{id:'ele_b3',name:'술 창고',d:'탄 친구에게 맞으면 취해서 비틀거려요',drunk:.45}},
 duck:{0:{id:'duck_a3',name:'소방차',d:'탄 친구가 1.45배 멀리 쏴요',range:1.45}},
};
const RIDERFIT=[128,112],NORIDE=['capy','ele'];
