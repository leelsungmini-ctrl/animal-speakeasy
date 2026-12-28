// 통나무 간판 UI의 화면 배치. 다른 파일이 만든 단추를 옮기고 이름을 붙여요
(()=>{
 icon('#zw','zoom','전체 보기');icon('#zi','plus','확대');icon('#zo','minus','축소');icon('#bs','fast','1배');icon('#bp','pause','멈춤');icon('#bm','snd','소리');
 const T=$('#title'),old=[...T.children],h=T.querySelector('h1'),p=T.querySelector('p'),B=[...T.querySelectorAll('button')],by=(id,t)=>B.find(b=>b.id==id&&(!t||b.textContent.includes(t)));
 const post=document.createElement('div'),sm=document.createElement('div');post.className='post';sm.className='sm';
 post.append(by('tC'),by('tN'),by('tH'),by('tM'),by('tR','수첩'));sm.append(...B.filter(b=>!post.contains(b)));for(const e of old)if(e!==h&&e!==p)e.remove();T.append(post,sm);
 // 첫 화면의 친구들
 const c=document.createElement('div');c.className='cast';c.innerHTML='<canvas width="420" height="420"></canvas><canvas width="560" height="560"></canvas><canvas width="380" height="380"></canvas>';T.append(c);
 const _setup=setup;setup=function(){_setup();$('#shop').insertAdjacentHTML('afterbegin','<h3>친구 데려오기</h3>');['cat','capy','bab'].forEach((k,i)=>thumb(c.children[i],k,[0,0,0]))};
 // 밤이 얼마나 지났는지: 달이 왼쪽에서 오른쪽으로
 const _ui=ui;ui=function(){_ui();if(!S||!started)return;const n=S.endless?1:HR().length,q=N&&!N.clear&&N.tot?1-(N.q.length+en.length)/Math.max(N.tot,N.q.length+en.length):0,u=S.endless?q:clamp((S.hour+q*.98)/n,0,1);$('#nbar i').style.width=u*100+'%';$('#moon').style.left=102+316*u+'px'};
})();
