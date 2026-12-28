// 그림 묶음(p/*.js)을 받아요. 첫 화면에 쓸 것부터 받고, 나머지는 게임이 뜬 뒤에 뒤에서 받아요.
// 핸드폰 인터넷이 잠깐 끊겨도 묶음마다 네 번까지 다시 받고, 그래도 안 되면 "다시 받기" 단추를 보여 줘요.
const SPR={};window.SPR=SPR;
const Load=(()=>{const el=q=>document.querySelector(q);let queue=[],got=0,want=1,firstDone,restDone,waiting=null;
 const st={first:false,all:false},first=new Promise(r=>firstDone=r),all=new Promise(r=>restDone=r);
 const show=t=>{const e=el('#load');e.hidden=false;if(t)el('#load p').textContent=t},hide=()=>{el('#load').hidden=true};
 const bar=u=>{const n=Math.round(Math.min(1,u)*100);el('#load i').style.width=n+'%';el('#load b').textContent=n+'%'};
 const fail=again=>{show('그림을 다 받지 못했어요. 인터넷을 확인해 주세요');const b=el('#load button');b.hidden=false;b.onclick=()=>{b.hidden=true;show('다시 받는 중이에요');again()}};
 window.pack=o=>{queue.push(o)};
 // 묶음 하나 받기: 스크립트로 붙이고, 안의 그림을 모두 풀 때까지 기다려요
 const one=(f,n=0)=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=(f.includes('/')||f=='pour_art.js'?'':'p/')+f+(n?'?r='+n:'');s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();n<3?setTimeout(()=>one(f,n+1).then(ok,no),500*2**n):no(f)};document.head.append(s)});
 const open=()=>{const L=queue.flatMap(o=>Object.entries(o));queue=[];return Promise.all(L.map(([n,u])=>new Promise(r=>{SPR[n]=u;const i=new Image();i.onload=()=>{IMG[n]=i;r()};i.onerror=r;i.src=u})))};
 async function run(L,step){const todo=[...L],bad=[];await Promise.all([0,1,2,3].map(async()=>{let q;while(q=todo.shift()){try{await one(q[0]);await open();step(q[1])}catch(e){bad.push(q)}}}));if(bad.length)await new Promise(r=>{const go=()=>run(bad,step).then(r);waiting||!st.first?fail(go):addEventListener('online',go,{once:true});retry=()=>fail(go)});retry=null}
 let retry=null;const sum=L=>L.reduce((a,q)=>a+q[1],0);
 async function start(){want=sum(PACKS.first);bar(.3);await run(PACKS.first,n=>{got+=n;bar(.3+got/want*.68)});st.first=true;firstDone()}
 async function rest(){let g=0;const L=[...PACKS.rest.slice(0,3),['pour_art.js',PACKS.pour],...PACKS.rest.slice(3)],w=sum(L);await run(L,n=>{g+=n;if(waiting)bar(g/w);st.u=g/w});await Pour.art();st.all=true;if(window.onAllArt)onAllArt();restDone()}
 // 나머지 그림이 있어야 하는 화면은 다 받을 때까지 기다렸다가 열어요
 const need=fn=>function(...a){if(st.all||window.BOT)return fn.apply(this,a);if(waiting){waiting=()=>fn.apply(this,a);return}waiting=()=>fn.apply(this,a);show('친구들이 짐을 푸는 중이에요');bar(st.u||0);if(retry)retry();all.then(()=>{const f=waiting;waiting=null;hide();f&&f()})};
 return{start,rest,need,first,all,hide,bar,st}})();
