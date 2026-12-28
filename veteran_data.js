// 빌런의 2단계와 3단계. 1단계(옛 빌런)는 그대로 나오고, 뒤로 갈수록 윗단계가 섞여요. 규칙과 그리기는 veteran.js에 있어요.
// 공격의 종류: shot 콕콕 쏘기(코르크, 총), blow 묵직한 타격(카피바라, 만두, 코끼리), fire 불, ice 얼음, wine 와인에 젖음, beer 맥주 거품
const HITS={shot:'콕콕 쏘기',blow:'묵직한 타격',fire:'불',ice:'얼음',wine:'와인',beer:'맥주'};
// 단계마다 약한 공격과 막는 공격의 피해 배수
const VETX={2:{weak:1.75,res:.65},3:{weak:2.5,res:.35}},KINGX={2:{weak:1.25,res:.75},3:{weak:1.5,res:.5}},KINGAT={2:2/3,3:1/3};
Object.assign(ENEMY,{
 barley2:{name:'병뚜껑 씽씽이',hp:60,speed:70,dmg:6,cd:1,s:.112,w:38,coin:6,drop:{barley:2}},
 barley3:{name:'맥주잔 폭주족',hp:150,speed:58,dmg:9,cd:1.1,s:.15,w:66,coin:14,drop:{barley:3}},
 grape2:{name:'코르크 방패병',hp:150,speed:38,dmg:12,cd:1.3,s:.14,w:44,coin:11,drop:{grape:2}},
 grape3:{name:'샴페인 포병 대장',hp:250,speed:36,dmg:13,cd:1.5,s:.178,w:58,coin:16,drop:{grape:3}},
 potato2:{name:'손드릴 광부',hp:140,speed:36,wall:.16,dmg:8,cd:.6,s:.138,w:46,coin:13,drop:{barley:1,grape:2}},
 potato3:{name:'굴착 반장',hp:215,speed:36,wall:.15,dmg:6,cd:.38,s:.15,w:58,coin:18,drop:{barley:2,grape:2}},
 yam2:{name:'밀짚모자 덩굴꾼',hp:340,speed:39,dmg:14,cd:1.2,s:.145,w:45,coin:18,drop:{barley:1,grape:2}},
 yam3:{name:'덩굴 거미 두목',hp:440,speed:44,dmg:15,cd:1.2,s:.175,w:70,coin:24,drop:{barley:2,grape:2}},
 oak2:{name:'테 두른 참나무',hp:620,speed:22,dmg:33,cd:2,s:.2,w:62,coin:33,drop:{wood:3},big:1},
 oak3:{name:'술통 골렘',hp:820,speed:21,dmg:34,cd:2.1,s:.235,w:100,coin:42,drop:{wood:4},big:1}});
// 막는 공격과 약점은 한 집안이 같아요. 한 번 배우면 다음 단계에도 통해요
const VFAM={
 barley:{res:'beer',weak:'ice',rt:'마시고 더 빨라져요',wt:'미끄러져 멈춰요',wt3:'잔이 와장창 깨져요',d2:'씽씽이로 짧게 돌진해요',d3:'부릉부릉 달려와 줄줄이 들이받아요'},
 grape:{res:'shot',weak:'beer',rt:'코르크로 튕겨 내요',wt:'방패를 놓쳐요',wt3:'대포가 뻥 터지고 투구가 빠져요',d2:'방패로 밀쳐 어지럽게 해요',d3:'등의 샴페인 대포를 쏘고 창으로 꿰뚫어요'},
 potato:{res:'ice',weak:'fire',rt:'잘 얼지 않아요',wt:'뜨거워서 멈춰요',wt3:'증류통이 펑 터져요',d2:'손드릴로 빠르게 파요',d3:'드릴로 파고 술병 폭탄을 던져요'},
 yam:{res:'blow',weak:'wine',rt:'날렵하게 피해요',wt:'젖으면 덩굴을 놓쳐요',wt3:'젖으면 올가미를 놓쳐요',d2:'덩굴을 더 빨리 걸어요',d3:'친구를 둘씩 끌어내려요'},
 oak:{res:'fire',weak:'blow',rt:'잘 안 타요',wt:'쇠테가 덜컹거려요',wt3:'쇠테가 풀려 부서져요',d2:'통나무 팔로 앞을 내려쳐요',d3:'두 주먹으로 거리를 내려쳐요'},
 king:{res:'wine',weak:'shot',rt:'벌컥벌컥 마셔 버려요',wt:'갈라진 배를 맞으면 아파요',wt3:'화덕 입속을 맞으면 아파요',d2:'통나무 팔과 뿌리를 번갈아 써요',d3:'술통 망치와 뿌리를 번갈아 써요'}};
const VET={};for(const f in VFAM)for(const t of[2,3]){const F=VFAM[f];VET[f+t]={f,t,res:F.res,weak:F.weak,d:F['d'+t],rt:F.rt,wt:t==3?F.wt3:F.wt,name:f=='king'?(t==2?'단풍 대왕':'나이테 대왕'):ENEMY[f+t].name}}
const vetK=k=>k in VET;
Object.assign(KCOL,{barley:['#e8c25a','#b9862a']});for(const[f,c]of Object.entries({barley:['#e8c25a','#fff8e0','#c8e6e0'],grape:['#74407f','#a878b4','#d8b07a'],potato:['#c87a3a','#f0c050','#8a9aa0'],yam:['#a8405e','#6c9436','#f0c060'],oak:['#7b5334','#bd8b5a','#5a5560']}))KCOL[f+2]=KCOL[f+3]=c;
Object.assign(RAGE,{barley2:['씽씽!','비켜요 비켜!'],barley3:['부릉부릉!','비켜, 원샷이다!'],grape2:['방패 들어!','안 아프지롱!'],grape3:['찌르고 또 찔러!','투구 똑바로 써!'],potato2:['돌려라, 돌려!'],potato3:['발파 준비!','여기 파면 술 나온다!'],yam2:['내려와 볼래?'],yam3:['둘 다 내 거야','올가미 받아라!'],oak2:['이 쇠테 좀 풀어 줘!'],oak3:['내 배 속에서 술이 끓는다!','쿵!']});
// 공격 숫자 [2단계, 3단계]. 시간은 초, 거리는 게임 속 길이. D는 ENEMY의 피해에 곱해요
const VA={
 dash:{2:{r:420,t:.6,v:900,D:1.3,W:1.6,cd:5,all:0},3:{r:760,t:.9,v:1150,D:1.7,W:3,cd:4.5,all:1}},
 jab:{2:{r:130,n:1,D:1.1,cd:1.7,stun:.7},3:{r:240,n:3,D:.62,cd:1.9,stun:0}},
 gun:{cd:6.5,r:900,min:260,t:.8,n:2,D:1.5,s:115},
 bomb:{cd:6,t:.95,r:150,D:3.2,W:14},
 rope:{2:{x:.25,cd:6.5,n:1},3:{x:.5,cd:7,n:2}},tie:{r:430,t:.8,stun:2,cd:6},
 slam:{2:{r:210,t:1.05,D:1.5,W:1.4,stun:.7,cd:7.5},3:{r:330,t:.95,D:2.3,W:2.1,stun:1.2,cd:6.5}},
 ham:{2:{r:420,t:1.9,D:75,W:18,stun:1.1},3:{r:600,t:2,D:115,W:26,stun:1.6}}};
// ---------- 어느 밤에 나올까: 밤, 시간, 줄일 무리, 몇, 새 무리... ----------
{const sw=(n,h,k,c,...q)=>{const w=NIGHTS[n].hours[h].w,v=w.find(v=>v[0]==k&&v[1]>c);if(v)v[1]-=c;else console.log('무리 없음',n,h,k);w.push(...q)},tip=(n,h,t)=>NIGHTS[n].hours[h].tip=t;
 sw(0,3,'barley',4,['barley2',2,'L',6,3]);
 sw(0,4,'barley',5,['barley2',2,'B',10,3]);
 sw(0,5,'barley',12,['barley2',3,'B',8,3],['barley3',1,'R',16,1]);
 tip(0,3,'병뚜껑 씽씽이가 와요. 얼리면 미끄러져요');tip(0,5,'맥주잔 폭주족! 부릉거릴 때 기절시켜요');
 sw(1,1,'barley',3,['barley2',2,'B',7,3]);
 sw(1,2,'grape',3,['grape2',2,'B',6,4]);sw(1,2,'barley',5,['barley3',1,'L',9,1]);
 sw(1,3,'potato',1,['potato2',1,'R',7,1]);
 sw(1,4,'yam',1,['yam2',1,'R',8,1]);sw(1,4,'grape',4,['grape2',2,'B',9,3]);
 sw(1,5,'potato',2,['potato2',2,'B',6,4]);sw(1,5,'grape',4,['grape3',1,'R',7,1]);
 sw(1,6,'yam',3,['yam2',2,'B',5,6]);sw(1,6,'potato',3,['potato2',1,'L',6,1],['potato3',1,'R',9,1]);sw(1,6,'barley',12,['barley2',3,'B',8,2],['barley3',1,'L',12,1]);
 tip(1,2,'코르크 방패병은 총알을 튕겨요. 맥주로 방패를 떨어뜨려요');tip(1,5,'번개가 쳐요. 샴페인 포병 대장은 맥주에 약해요');tip(1,6,'굴착 반장이 땅속에서 폭탄을 던져요. 불에 약해요');
 sw(2,0,'barley',4,['barley2',3,'B',5,2]);
 sw(2,1,'grape',3,['grape2',2,'B',6,3]);
 sw(2,2,'potato',2,['potato2',2,'L',5,4]);
 sw(2,3,'oak',1,['oak2',1,'R',5,1]);sw(2,3,'grape',5,['grape2',1,'L',8,1],['grape3',1,'R',9,1]);
 sw(2,4,'yam',2,['yam3',1,'R',6,1]);sw(2,4,'potato',3,['potato3',1,'L',9,1]);sw(2,4,'barley',10,['barley2',2,'B',8,3],['barley3',1,'R',13,1]);
 sw(2,5,'oak',2,['oak3',1,'L',6,1]);sw(2,5,'grape',7,['grape2',2,'B',7,3],['grape3',1,'R',11,1]);sw(2,5,'yam',1,['yam2',1,'L',12,1]);
 sw(2,6,'oak',2,['oak2',1,'R',5,1]);sw(2,6,'potato',3,['potato3',1,'R',8,1]);sw(2,6,'barley',14,['barley2',3,'B',7,2],['barley3',2,'B',12,5]);sw(2,6,'yam',2,['yam3',1,'L',14,1]);
 sw(2,7,'oak',2,['oak3',1,'L',32,1]);sw(2,7,'grape',4,['grape2',1,'L',15,1],['grape3',1,'L',19,1]);sw(2,7,'potato',3,['potato2',2,'B',20,3]);sw(2,7,'barley',10,['barley3',2,'B',12,6]);
 tip(2,3,'쇠테 두른 참나무는 잘 안 타요. 묵직하게 때려요');tip(2,4,'덩굴 거미 두목! 와인에 젖으면 올가미를 놓쳐요');tip(2,5,'술통 골렘이 두 주먹으로 거리를 내려쳐요');
 // 항구: 둘째 시간부터 2단계, 넷째 시간부터 3단계가 큰 무리의 일부를 대신해요
 const R={2:{barley:[8,3],grape:[4,2],potato:[3,1]},3:{barley:[12,6],grape:[5,3],potato:[4,3]}};
 for(const n of[3,4,5])NIGHTS[n].hours.forEach((H,h)=>{let c=0;for(const q of[...H.w]){if(h<1||c>1)break;const t=h>(q[0]=='potato'?5:2)?3:2,r=R[t][q[0]];if(!r||q[1]<r[0])continue;q[1]-=r[1];c++;H.w.push([q[0]+t,1,q[2]=='B'?(h%2?'L':'R'):q[2],q[3]+3,1])}});
}
