// 이번에 바뀐 것: 하던 사람이 새 판을 처음 열면 첫 화면에 한 번 떠요. 첫 화면의 "바뀐 것" 단추로 다시 볼 수 있어요.
// 다음에 고칠 때는 NEWSV를 하나 올리고 NEWSL의 그림, 제목, 한 줄 설명만 바꾸면 돼요.
const NEWSV=32,NEWSK='animal-speakeasy-news',NEWSL=[
 {pic:'news_five',t:'5단 합체',s:'4단 셋이 모이면 하나가 돼요'},
 {pic:'news_room',t:'새로 짠 방',s:'방마다 하는 일이 달라졌어요'},
 {pic:'news_near',t:'이웃 보너스',s:'어울리는 방을 붙여 지어 보세요'},
];
const newsSeen=()=>{try{return+localStorage.getItem(NEWSK)||0}catch(e){return NEWSV}},newsDone=()=>{try{localStorage.setItem(NEWSK,NEWSV)}catch(e){}};
function newsUI(){newsDone();$('#tW').classList.remove('nw');const at={ask:'둘째 밤부터 열려요',spot:'넷째 밤부터 열려요',still:'셋째 밤을 버티면 열려요',sky:'항구를 지키면 열려요',deep:'하늘을 지키면 열려요'},ok=k=>!k||(k=='sky'?!$('#tK').hidden:k=='deep'?!$('#tD').hidden:k=='still'?wonN(STILL.from):HOODS.some(h=>h.nights.some(m=>wonN(m)&&farOf(m)>=farOf(OPENN[k])-1)));
 box(`<h1>새로 바뀌었어요!</h1><div class="news">${NEWSL.map((q,i)=>`<div><img src="ui/${q.pic}.webp" alt=""><b>${q.t}</b><span>${q.s}</span>${q.at&&!ok(q.at)?`<em>${at[q.at]}</em>`:''}${q.go?`<button data-n="${i}">${q.go[0]}</button>`:''}</div>`).join('')}</div><p>${window.RESET29?'게임이 크게 바뀌어서 모두 첫째 밤부터 다시 시작해요':'별과 친구, 하던 여행은 그대로예요'}</p>`,[['알겠어요',closeD]]);$('#dlg .bx').classList.add('newsbx');
 for(const b of document.querySelectorAll('.news [data-n]'))b.onclick=()=>{Snd.init();closeD();NEWSL[+b.dataset.n].go[1]()}}
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tW">바뀐 것</button>');$('#tW').onclick=()=>{Snd.init();trip=getTrip();newsUI()};
const nw_title=titleUI;titleUI=function(){nw_title();const fresh1=$('#title').classList.contains('new');$('#tW').hidden=fresh1;if(window.BOT)return;if(fresh1&&!window.RESET29)return newsDone();if(newsSeen()<NEWSV&&!started&&$('#dlg').hidden)newsUI()};
