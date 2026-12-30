// 이번에 바뀐 것: 하던 사람이 새 판을 처음 열면 첫 화면에 한 번 떠요. 첫 화면의 "바뀐 것" 단추로 다시 볼 수 있어요.
// 다음에 고칠 때는 NEWSV를 하나 올리고 NEWSL의 그림, 제목, 한 줄 설명만 바꾸면 돼요.
const NEWSV=28,NEWSK='animal-speakeasy-news',NEWSL=[
 {pic:'news_grow',t:'많이 쓴 친구가 자라요',s:'경험치로 3단, 4단을 배워요'},
 {pic:'news_book',t:'친구 수첩',s:'레벨이 오르면 새 친구가 와요'},
 {pic:'news_tip',t:'비법 노트',s:'레벨마다 하나씩 배워요'},
 {pic:'news_aim',t:'노릴 적 고르기',s:'친구를 누르면 정할 수 있어요'},
 {pic:'news_pour',t:'술 따르기',s:'쉬는 때에 가끔, 직접 따라 줘요'},
 {pic:'news_light',t:'더 또렷하게',s:'후반에도 덜 버벅여요'},
];
const newsSeen=()=>{try{return+localStorage.getItem(NEWSK)||0}catch(e){return NEWSV}},newsDone=()=>{try{localStorage.setItem(NEWSK,NEWSV)}catch(e){}};
function newsUI(){newsDone();$('#tW').classList.remove('nw');const at={ask:'둘째 밤부터 열려요',spot:'넷째 밤부터 열려요',still:'셋째 밤을 버티면 열려요',sky:'항구를 지키면 열려요',deep:'하늘을 지키면 열려요'},ok=k=>!k||(k=='sky'?!$('#tK').hidden:k=='deep'?!$('#tD').hidden:k=='still'?wonN(STILL.from):HOODS.some(h=>h.nights.some(m=>wonN(m)&&farOf(m)>=farOf(OPENN[k])-1)));
 box(`<h1>새로 바뀌었어요!</h1><div class="news">${NEWSL.map((q,i)=>`<div><img src="ui/${q.pic}.webp" alt=""><b>${q.t}</b><span>${q.s}</span>${q.at&&!ok(q.at)?`<em>${at[q.at]}</em>`:''}${q.go?`<button data-n="${i}">${q.go[0]}</button>`:''}</div>`).join('')}</div><p>게임이 크게 바뀌어서 모두 첫째 밤부터 다시 시작해요</p>`,[['알겠어요',closeD]]);$('#dlg .bx').classList.add('newsbx');
 for(const b of document.querySelectorAll('.news [data-n]'))b.onclick=()=>{Snd.init();closeD();NEWSL[+b.dataset.n].go[1]()}}
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tW">바뀐 것</button>');$('#tW').onclick=()=>{Snd.init();trip=getTrip();newsUI()};
const nw_title=titleUI;titleUI=function(){nw_title();const fresh1=$('#title').classList.contains('new');$('#tW').hidden=fresh1;if(window.BOT)return;if(fresh1&&!window.RESET29)return newsDone();if(newsSeen()<NEWSV&&!started&&$('#dlg').hidden)newsUI()};
