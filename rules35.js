// 규칙을 지켜야 이기는 밤 (v35): 길 막힌 밤, 순찰 밤, 수배 밤. 숫자는 RULE35에.
const RULE35={
 block:{hp:1.9,sp:1.1,each:.22,most:4},  // 한쪽으로 몰려오는 시간에는 식물이 더 튼튼해요. 대신 열린 쪽 길에 선 친구 하나마다 거기 선 모두가 each만큼 세져요
 patrol:{slow:.92,each:2,most:16,at:5,mad:.08,madMax:1.6,calm:.04}, // 불빛 속에서도 식물은 거의 안 느려져요. 한 친구가 at초 넘게 비치면 들켜서 적이 mad만큼 거세져요. 아무도 안 비치면 1초에 calm만큼 가라앉아요
 wanted:{mad:.8,madMax:3.2},
 wall:1,run:.18,                         // 거세진 만큼 벽도 더 아프고(wall), 발도 빨라져요(run)
 // 수배된 친구가 밖에 있을 때마다 적이 거세지는 몫
};
Object.assign(RV.patrol,{slow:RULE35.patrol.slow,each:RULE35.patrol.each,most:RULE35.patrol.most});Object.assign(RV.wanted,RULE35.wanted);
{const R=RULES.wanted,o=R.hour;R.hour=function(...a){o(...a);if(N.mad>1)N.mad=1+(N.mad-1)*easeOf()}} // 이 밤에 진 적이 있으면 덜 거세져요
const mad35=()=>N&&!N.clear&&N.mad>1&&!demo?N.mad-1:0;
{const o=hitWall;hitWall=function(e,D){return o(e,D*(1+mad35()*RULE35.wall))}}
{const o=stepEnemy;stepEnemy=function(e,dt){const m=mad35(),b=N&&N.D&&N.D.block&&!demo&&ruleOn('block')?RULE35.block.sp:1;return o(e,dt*(1+Math.min(2,m)*RULE35.run)*b)}}
{const o=spawn;spawn=function(k,s,c){const e=o(k,s,c);if(e&&!demo&&N&&N.D&&N.D.block&&ruleOn('block')){const h=k.startsWith('potato')?1:RULE35.block.hp;e.hp*=h;e.max*=h;if(e.armAt)e.armAt*=h}return e}}
{const R=RULES.patrol,o=R.step;R.step=function(dt){o(dt);if(!N||N.clear)return;const V=RULE35.patrol;if((N.mad||1)>1&&!S.an.some(f=>f.lit&&!(f.ko>0)))N.mad=Math.max(1,N.mad-V.calm*dt);for(const f of S.an){if(!f.lit||f.ko>0||inside(f)){f.lt35=Math.max(0,(f.lt35||0)-dt*.5);continue}f.lt35=(f.lt35||0)+dt;if(f.lt35>V.at){f.lt35=0;S.st.lit35=(S.st.lit35||0)+1;const m=Math.min(1+V.madMax,(N.mad||1)+V.mad*easeOf());if(m>(N.mad||1)){N.mad=m;if(!window.BOT){const p=pos(f);say(p.x,p.y-hOf(f)-20,'들켰다!',{c:'#ff9a7a',size:36,t:1.4});Snd.play('no',.3);if(!S.found.lit35){S.found.lit35=1;bn={a:'들켰어요! 적이 거세져요. 간식을 주거나 친구를 옮겨요',b:'',t:0,max:3.4,sm:1}}}}}}}}
NIGHTS[6].rule='막힌 쪽에서는 아무도 안 와요. 대신 열린 쪽 적이 훨씬 튼튼해요. 열린 쪽 길에 친구들이 모일수록 다 같이 세져요';
NIGHTS[8].rule='불빛 속 친구는 시치미를 떼느라 못 싸우고, 오래 비치면 들켜서 적이 거세져요. 순찰차에 간식을 주거나 옥상, 땅굴로 옮겨요';
NIGHTS[9].rule='가장 많이 자란 동물이 수배돼요. 밖에 두면 적이 훨씬 거세지고, 술집 안에 숨길 때마다 나머지 친구들이 세져요. 자정에 전단이 바뀌어요';
// 밤마다 땅굴로도 조금씩 와요 (땅굴 적이 없던 두 밤에 감자를 더함)
NIGHTS[6].hours[3].w.push(['potato',1,'L',6,4]);NIGHTS[6].hours[5].w.push(['potato',2,'B',6,3]);
NIGHTS[8].hours[2].w.push(['potato',2,'R',5,4]);NIGHTS[8].hours[4].w.push(['potato2',2,'B',6,4]);NIGHTS[8].hours[6].w.push(['potato2',3,'B',8,4]);
// 길 막힌 밤: 열린 쪽 길에 모일수록 서로 힘이 나요 (어깨동무)
const pal35=()=>{const b=N&&!N.clear&&N.D&&N.D.block&&!demo&&ruleOn('block')&&N.D.block;if(!b)return null;const s=b=='L'?1:-1;return{s,n:Math.min(RULE35.block.most,S.an.filter(f=>{const p=SM[f.slot];return p&&p.ty=='s'&&p.side==s&&!(f.ko>0)&&!f.mv}).length)}};
{const o=st;st=function(f,T3){const s=o(f,T3);if(T3||!N||!N.D||!N.D.block)return s;const p=SM[f.slot];if(!p||p.ty!='s')return s;const q=pal35();if(q&&p.side==q.s&&q.n>1)s.dmg*=1+RULE35.block.each*q.n;return s}}
