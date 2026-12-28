// 이번에 바뀐 것: 하던 사람이 새 판을 처음 열면 첫 화면에 한 번 떠요. 첫 화면의 "바뀐 것" 단추로 다시 볼 수 있어요.
// 다음에 고칠 때는 NEWSV를 하나 올리고 NEWSL의 그림, 제목, 한 줄 설명만 바꾸면 돼요.
const NEWSV=20,NEWSK='animal-speakeasy-news',NEWSL=[
 {pic:'news_view',t:'더 넓게 보여요',s:'컴퓨터 화면에도 꽉 차요'},
 {pic:'news_wood',t:'나무가 잘 나와요',s:'나무꾼 손님도 하나 주고 가요'},
 {pic:'news_spot',t:'자리 짓기',s:'친구 자리를 직접 지어요',at:'spot',go:['배워 보기',()=>$('#tQ').onclick()]},
 {pic:'news_card',t:'단골의 카드',s:'버틸 때마다 친구가 세져요',at:'ask'},
 {pic:'news_still',t:'문 닫은 뒤 증류기',s:'술을 담가 다음 밤에 따요',at:'still'},
 {pic:'news_easy',t:'편하게 하기',s:'어려우면 적이 약해져요',go:['난이도 고르기',()=>$('#tZ').onclick()]},
];
const newsSeen=()=>{try{return+localStorage.getItem(NEWSK)||0}catch(e){return NEWSV}},newsDone=()=>{try{localStorage.setItem(NEWSK,NEWSV)}catch(e){}};
function newsUI(){newsDone();$('#tW').classList.remove('nw');const at={ask:'둘째 밤부터 열려요',spot:'셋째 밤부터 열려요',still:'셋째 밤을 버티면 열려요'},ok=k=>!k||(k=='still'?wonN(STILL.from):OPENAT[k]<1||wonN(OPENAT[k]-1));
 box(`<h1>새로 바뀌었어요!</h1><div class="news">${NEWSL.map((q,i)=>`<div><img src="ui/${q.pic}.webp" alt=""><b>${q.t}</b><span>${q.s}</span>${q.at&&!ok(q.at)?`<em>${at[q.at]}</em>`:''}${q.go?`<button data-n="${i}">${q.go[0]}</button>`:''}</div>`).join('')}</div><p>하던 기록은 그대로예요. 금빛 주문과 술 담그기는 없어졌어요</p>`,[['알겠어요',closeD]]);$('#dlg .bx').classList.add('newsbx');
 for(const b of document.querySelectorAll('.news [data-n]'))b.onclick=()=>{Snd.init();closeD();NEWSL[+b.dataset.n].go[1]()}}
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tW">바뀐 것</button>');$('#tW').onclick=()=>{Snd.init();trip=getTrip();newsUI()};
const nw_title=titleUI;titleUI=function(){nw_title();const fresh1=$('#title').classList.contains('new');$('#tW').hidden=fresh1;if(window.BOT)return;if(fresh1)return newsDone();if(newsSeen()<NEWSV&&!started&&$('#dlg').hidden)newsUI()};
