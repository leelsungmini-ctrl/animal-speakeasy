// 동네의 차례. 동네를 더할 때는 HOODSET에 한 줄, 밤은 NIGHTS에 번호로 더해요. 밤의 수는 자유예요.
// 밤의 차례와 이웃 동네는 nights_data.js의 HOODS가 정하고, 여기 HOODSET은 이사할 때의 글과 새 술집의 모습이에요. 두 목록의 순서는 같아야 해요
const HOODSET=[{name:'골목'},{name:'항구'}];
const TNAME={}; // 동네마다 다른 길 이름 (예고판)
// hoodI, townOf, posOf, lastOf, nextOf는 nights.js에 있어요
const HOODNAME=n=>n==null?'':hoodOf(n).name;
const MOVET=n=>hoodI(n)==0?'짐을 싸서 이사해요. 친구들은 함께 가고, 술집은 항구에 새로 지어요':HOODSET[hoodI(n)+1].move;
const ENDT=n=>HOODSET[hoodI(n)].end||'항구를 지켜 냈어요!';
// 이사: 앞 동네의 마지막 밤을 이기면
function moveOn(s){const i=hoodI(s.night)+1;if(i==1){trip.harbor=1;trip.run=harborRun(s)}else{HOODSET[i].enter();trip.run=townRun(i,s)}}
const townRun=(i,s)=>({...harborRun(s),night:HOODS[i].nights[0],rooms:{...HOODSET[i].rooms},...(HOODSET[i].run||{})});
function startTown(i){if(i<2)return i?startHarbor():newTrip();trip=getTrip();const H=HOODSET[i],go2=()=>{trip.harbor=trip.duck=1;H.enter();trip.run=townRun(i,null);setTrip(trip);wipe();trip.caps&&trip.caps.length?gacha(rumor):rumor()};
 if((trip.run||load())&&!started)dialog(`<h1>${H.name}로 갈까요?</h1><p>지금 하던 여행은 사라져요. 모은 친구와 도감은 그대로예요</p>`,[[H.name+'로 가기',go2],['그만두기',closeD]]);else go2()}
const goldLeft=()=>PETS.filter(k=>!pets().includes(k)).length-capN('gold');
