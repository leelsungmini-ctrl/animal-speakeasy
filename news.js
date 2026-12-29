// 이번에 바뀐 것: 하던 사람이 새 판을 처음 열면 첫 화면에 한 번 떠요. 첫 화면의 "바뀐 것" 단추로 다시 볼 수 있어요.
// 다음에 고칠 때는 NEWSV를 하나 올리고 NEWSL의 그림, 제목, 한 줄 설명만 바꾸면 돼요.
const NEWSV=24,NEWSK='animal-speakeasy-news',NEWSL=[
 {pic:'news_rest',t:'느긋한 골목',s:'천천히 와요. 적은 친구를 크게 키워요'},
 {pic:'news_evo',t:'진화 구경',s:'새 모습과 새 기술을 바로 보여 줘요'},
 {pic:'news_far',t:'거리를 한눈에',s:'양 끝까지 넓게 보여요. 돋보기로 가까이 봐요'},
 {pic:'news_work',t:'술집 안 친구들',s:'안에 두면 누구나 술을 날라 줘요'},
 {pic:'news_flock',t:'떼 보너스',s:'같은 친구가 많을수록 모두 세져요'},
 {pic:'news_tap',t:'손님 누르기',s:'손님이 먼저 눌려요. 글씨도 새로 바꿨어요'},
];
const newsSeen=()=>{try{return+localStorage.getItem(NEWSK)||0}catch(e){return NEWSV}},newsDone=()=>{try{localStorage.setItem(NEWSK,NEWSV)}catch(e){}};
function newsUI(){newsDone();$('#tW').classList.remove('nw');const at={ask:'둘째 밤부터 열려요',spot:'넷째 밤부터 열려요',still:'셋째 밤을 버티면 열려요',sky:'항구를 지키면 열려요',deep:'하늘을 지키면 열려요'},ok=k=>!k||(k=='sky'?!$('#tK').hidden:k=='deep'?!$('#tD').hidden:k=='still'?wonN(STILL.from):HOODS.some(h=>h.nights.some(m=>wonN(m)&&farOf(m)>=farOf(OPENN[k])-1)));
 box(`<h1>새로 바뀌었어요!</h1><div class="news">${NEWSL.map((q,i)=>`<div><img src="ui/${q.pic}.webp" alt=""><b>${q.t}</b><span>${q.s}</span>${q.at&&!ok(q.at)?`<em>${at[q.at]}</em>`:''}${q.go?`<button data-n="${i}">${q.go[0]}</button>`:''}</div>`).join('')}</div><p>별과 친구, 하던 여행은 그대로예요</p>`,[['알겠어요',closeD]]);$('#dlg .bx').classList.add('newsbx');
 for(const b of document.querySelectorAll('.news [data-n]'))b.onclick=()=>{Snd.init();closeD();NEWSL[+b.dataset.n].go[1]()}}
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tW">바뀐 것</button>');$('#tW').onclick=()=>{Snd.init();trip=getTrip();newsUI()};
const nw_title=titleUI;titleUI=function(){nw_title();const fresh1=$('#title').classList.contains('new');$('#tW').hidden=fresh1;if(window.BOT)return;if(fresh1)return newsDone();if(newsSeen()<NEWSV&&!started&&$('#dlg').hidden)newsUI()};
