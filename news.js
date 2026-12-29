// 이번에 바뀐 것: 하던 사람이 새 판을 처음 열면 첫 화면에 한 번 떠요. 첫 화면의 "바뀐 것" 단추로 다시 볼 수 있어요.
// 다음에 고칠 때는 NEWSV를 하나 올리고 NEWSL의 그림, 제목, 한 줄 설명만 바꾸면 돼요.
const NEWSV=22,NEWSK='animal-speakeasy-news',NEWSL=[
 {pic:'news_nights',t:'동네마다 일곱 밤',s:'밤마다 규칙이 달라요'},
 {pic:'news_sky',t:'하늘 동네',s:'기우뚱한 배에서 싸워요',at:'sky'},
 {pic:'news_deep',t:'땅속 동네',s:'굴을 직접 파며 싸워요',at:'deep'},
 {pic:'news_move',t:'움직이는 친구들',s:'진화하면 팔다리가 따로 움직여요'},
 {pic:'news_spot',t:'자리 짓기',s:'친구 자리를 직접 지어요',at:'spot',go:['배워 보기',()=>$('#tQ').onclick()]},
 {pic:'news_card',t:'단골의 카드',s:'버틸 때마다 친구가 세져요',at:'ask'},
 {pic:'news_still',t:'문 닫은 뒤 증류기',s:'술을 담가 다음 밤에 따요',at:'still'},
 {pic:'news_easy',t:'편하게 하기',s:'어려우면 적이 약해져요',go:['난이도 고르기',()=>$('#tZ').onclick()]},
];
const newsSeen=()=>{try{return+localStorage.getItem(NEWSK)||0}catch(e){return NEWSV}},newsDone=()=>{try{localStorage.setItem(NEWSK,NEWSV)}catch(e){}};
function newsUI(){newsDone();$('#tW').classList.remove('nw');const at={ask:'둘째 밤부터 열려요',spot:'넷째 밤부터 열려요',still:'셋째 밤을 버티면 열려요',sky:'항구를 지키면 열려요',deep:'하늘을 지키면 열려요'},ok=k=>!k||(k=='sky'?!$('#tK').hidden:k=='deep'?!$('#tD').hidden:k=='still'?wonN(STILL.from):HOODS.some(h=>h.nights.some(m=>wonN(m)&&farOf(m)>=farOf(OPENN[k])-1)));
 box(`<h1>새로 바뀌었어요!</h1><div class="news">${NEWSL.map((q,i)=>`<div><img src="ui/${q.pic}.webp" alt=""><b>${q.t}</b><span>${q.s}</span>${q.at&&!ok(q.at)?`<em>${at[q.at]}</em>`:''}${q.go?`<button data-n="${i}">${q.go[0]}</button>`:''}</div>`).join('')}</div><p>별과 친구, 하던 여행은 그대로예요</p>`,[['알겠어요',closeD]]);$('#dlg .bx').classList.add('newsbx');
 for(const b of document.querySelectorAll('.news [data-n]'))b.onclick=()=>{Snd.init();closeD();NEWSL[+b.dataset.n].go[1]()}}
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tW">바뀐 것</button>');$('#tW').onclick=()=>{Snd.init();trip=getTrip();newsUI()};
const nw_title=titleUI;titleUI=function(){nw_title();const fresh1=$('#title').classList.contains('new');$('#tW').hidden=fresh1;if(window.BOT)return;if(fresh1)return newsDone();if(newsSeen()<NEWSV&&!started&&$('#dlg').hidden)newsUI()};
