// 듀얼센스로 하기 (v42). 스틱으로 손을 움직이고, 메뉴에서는 단추 사이를 건너다녀요.
// 게임은 그대로 두고, 패드가 하는 일을 마우스가 하는 일로 바꿔서 보내요. 그래서 마우스로 되는 것은 패드로도 돼요.
const PAD42={dead:.18,speed:1180,near:.45,magnet:78,edge:70,hold:.17,room:.4,rep:[.34,.12],pan:1500,take:330}; // 스틱 죽은 구간, 손 빠르기, 물건 위에서 느려지는 정도, 달라붙는 거리, 화면 끝 거리, 꾹 누르는 초, 십자 단추 되풀이, 둘러보기 빠르기, 술 던질 때 적을 찾는 거리
const Pad=(()=>{
 const B={x:0,o:1,s:2,t:3,l1:4,r1:5,l2:6,r2:7,cr:8,op:9,l3:10,r3:11,u:12,d:13,l:14,r:15,ps:16,tp:17};
 let on=false,gp=null,idx=-1,why='',sony=true,prev=[],now={},rep={},C={x:innerWidth/2,y:innerHeight/2},lock=null,foc=null,root=null,carry=false,press=null,last=0,dk=1,cand=[],candT=0,lx=0,ly=0,rx=0,ry=0,pull=[],skipF=false,tipT=0,lastSnd=0,ret=null,nB=0,mv44=1,ht=0,pid=null,pfk=null,plk=0,sm=null,smB=null;const busyT={};
 const el=(id,h='')=>{const e=document.createElement('div');e.id=id;e.innerHTML=h;e.hidden=true;document.body.append(e);return e};
 // ---------- 단추 그림 ----------
 const SH={x:['#7fb4ff','<path d="M10 10L22 22M22 10L10 22"/>','A'],o:['#ff7d78','<circle cx="16" cy="16" r="7"/>','B'],s:['#f59ad0','<path d="M9.500 9.500h13v13h-13z"/>','X'],t:['#63d8a8','<path d="M16 8.500l8 13.500H8z"/>','Y']};
 const WD={l1:['L1','LB'],r1:['R1','RB'],l2:['L2','LT'],r2:['R2','RT'],op:['☰','☰'],cr:['⧉','⧉'],l3:['L3','L3'],r3:['R3','R3'],tp:['패드','']};
 const gl=k=>SH[k]?(sony?`<svg class="g42" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14.500" fill="#1d1a24" stroke="#fff6dc" stroke-width="2"/><g fill="none" stroke="${SH[k][0]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${SH[k][1]}</g></svg>`:`<i class="k42" style="color:${SH[k][0]}">${SH[k][2]}</i>`):k=='op'?'<svg class="g42" viewBox="0 0 32 32"><rect x="1.500" y="6" width="29" height="20" rx="10" fill="#1d1a24" stroke="#fff6dc" stroke-width="2"/><path d="M10 12h12M10 16h12M10 20h12" stroke="#fff6dc" stroke-width="2"/></svg>':k=='cr'?'<svg class="g42" viewBox="0 0 32 32"><rect x="1.500" y="6" width="29" height="20" rx="10" fill="#1d1a24" stroke="#fff6dc" stroke-width="2"/><path d="M16 10v4M10 13l2 2.500M22 13l-2 2.500M11 20h10" stroke="#fff6dc" stroke-width="2"/></svg>':k=='ls'||k=='rs'?`<svg class="g42" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14.500" fill="#1d1a24" stroke="#fff6dc" stroke-width="2"/><circle cx="16" cy="16" r="8" fill="#4a4656" stroke="#fff6dc" stroke-width="1.500"/><text x="16" y="20.500" font-size="12" font-family="Num,Sign" text-anchor="middle" fill="#fff6dc">${k=='ls'?'L':'R'}</text></svg>`:k=='dp'?'<svg class="g42" viewBox="0 0 32 32"><path d="M12 2h8v10h10v8H20v10h-8V20H2v-8h10z" fill="#1d1a24" stroke="#fff6dc" stroke-width="2" stroke-linejoin="round"/></svg>':`<i class="k42">${WD[k][sony?0:1]}</i>`;
 const cur=el('pc42','<svg viewBox="0 0 64 76"><path d="M20 34V11q0-6 6-6t6 6v18q8-3 12 1q7-1 9 4q7 1 7 9v9q0 20-21 20q-13 0-19-10L7 46q-3-6 2-9q5-2 11 5z" fill="#fff6dc" stroke="#17110c" stroke-width="4.500" stroke-linejoin="round"/></svg><p></p>'),ring=el('pf42'),bad=el('pb42'),hint=el('ph42'),toast=el('pt42');
 const setH=(e,h)=>{if(e.h42!==h){e.h42=h;e.innerHTML=h}},tip=cur.querySelector('p');
 const say=(t,s=3.2)=>{setH(toast,t);toast.hidden=false;tipT=performance.now()+s*1000};
 // ---------- 진동 ----------
 const vib=(a,b,ms)=>{if(!on||!gp||typeof set35=='function'&&set35().vib===0)return;const v=gp.vibrationActuator;try{if(v&&v.playEffect){const p=v.playEffect('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:a,weakMagnitude:b});p&&p.catch&&p.catch(()=>{})}}catch(e){}};
 const VB={wall:[.75,.3,170],whoomph:[.7,.5,220],burst:[.45,.5,150],thump:[.5,.2,120],rumble:[.9,.3,420],roots:[.55,.25,220],charge:[.25,.55,320],toast:[.5,.8,360],evolve:[.3,.8,420],combo:[.5,.7,260],pick:[0,.28,28],no:[.35,0,90],ko:[.8,.2,260],lose:[.9,.4,600],win:[.4,.8,420],start:[.2,.5,160],clink:[0,.35,60],bell:[.2,.5,160]};
 {const o=Snd.play;Snd.play=function(n,...a){const v=VB[n],t=performance.now();if(on&&v&&(t-lastSnd>90||v[0]>.6)){lastSnd=t;vib(...v)}return o.call(this,n,...a)}}
 // ---------- 좌표 ----------
 const c2s=(x,y)=>{const a=ROT?y:x,b=ROT?innerWidth-x:y;return[(a-OXY[0])/SC,(b-OXY[1])/SC]},s2c=(x,y)=>{const a=x*SC+OXY[0],b=y*SC+OXY[1];return ROT?[innerWidth-b,a]:[a,b]},w2c=(x,y)=>{const p=toS(x,y);return s2c(p.x,p.y)};
 const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
 const send=(t,o={})=>{const e=o.to||document.elementFromPoint(C.x,C.y)||stage;e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,composed:true,clientX:C.x,clientY:C.y,pointerId:77,pointerType:'mouse',isPrimary:true,button:t=='pointermove'?-1:0,buttons:t=='pointerup'||t=='pointercancel'?0:press||carry?1:0}));return e};
 const key=(k,t='keydown')=>dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true}));
 const tapAt=(x,y)=>{[C.x,C.y]=[x,y];press={};const e=send('pointerdown');press=null;send('pointerup',{to:e});e.click&&e.click()};
 const P2=()=>{const[x,y]=c2s(C.x,C.y),w=toW(x,y);Object.assign(ptr,{x,y,wx:w.x,wy:w.y})};
 // ---------- 지금 어떤 화면인지 ----------
 const shown=e=>!!e&&!e.hidden&&e.getClientRects().length>0;
 function where(){if(typeof Pour!='undefined'&&Pour.active)return'pour';if(typeof Still!='undefined'&&Still.on)return'still';const s=$('#set35');if(shown(s))return s;if(shown($('#intro')))return $('#intro');if(shown($('#aft')))return $('#aft');if(shown($('#dlg')))return $('#dlg');
  const n={};for(const[a,b]of[[.5,.5],[.5,.3],[.3,.6],[.7,.6],[.5,.75]]){let e=document.elementFromPoint(innerWidth*a,innerHeight*b);while(e&&e.parentElement&&e.parentElement!==stage&&e.parentElement!==document.body)e=e.parentElement;if(e&&e!==cv&&e.id!='hud'&&e.id!='view'&&e!==stage&&e!==document.body)n[e.id||'z']=[(n[e.id||'z']||[0])[0]+1,e]}
  const b=Object.values(n).sort((a,b)=>b[0]-a[0])[0];if(b&&b[0]>2)return b[1];if(!started)return $('#title');if(paused&&!over&&shown($('#contB')))return'pause';return'field'}
 const SEL='button,a[href],input,select,summary,textarea,[role=button],[onclick]',TOPB='#contB,#howB,#homeB,#keyH button,#bm,#bs,#tourB36,#tour36 button';
 const hit=e=>{const[x,y]=mid(e),q=document.elementFromPoint(x,y);return!!q&&(q===e||e.contains(q)||q.closest&&q.closest('label')===e.closest('label')&&!!e.closest('label'))};
 const vis42=e=>{if(e.disabled||e.type=='file'||e.closest('#pg42')&&0)return false;const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const c=getComputedStyle(e);return c.visibility!='hidden'&&c.pointerEvents!='none'};
 function menuC(w){if(w=='pause')return[...document.querySelectorAll(TOPB)].filter(e=>vis42(e)&&hit(e));const L=[...w.querySelectorAll(SEL)].filter(vis42),b=PH&&longOf();const O=L.filter(e=>hit(e)||b&&b.contains(e));if(w.id!='set35'&&w.id!='intro'&&w.id!='aft')for(const e of document.querySelectorAll('#tourB36,#tour36 button'))if(!w.contains(e)&&vis42(e)&&hit(e))O.push(e);return O}
 const first=(w,L)=>{if(w.id=='aft'){const o=L.filter(e=>!/skip|quit/.test(e.className));return o[0]||L[0]}if(w=='pause')return L.find(e=>e.id=='contB')||L.find(e=>e.closest('#tour36'))||L[0];const r=L.find(e=>e.classList.contains('red')&&!e.closest('#tour36'));return r||L.find(e=>!/^(x|sk|skip)$/.test(e.className))||L[0]};
 // 그 방향에 있는 것 가운데 가장 가까운 것
 function toward(from,L,dx,dy,box){let b=null,bd=1e9;for(const q of L){const r=q.r,ex=box?Math.max(r[0]-from[0],0,from[0]-r[2]):(r[0]+r[2])/2-from[0],ey=box?Math.max(r[1]-from[1],0,from[1]-r[3]):(r[1]+r[3])/2-from[1],cx=(r[0]+r[2])/2-from[0],cy=(r[1]+r[3])/2-from[1],al=cx*dx+cy*dy,sd=dx?(box?Math.min(Math.abs(ey),Math.abs(cy)):Math.abs(cy)):(box?Math.min(Math.abs(ex),Math.abs(cx)):Math.abs(cx));if(al<8)continue;const d=al+sd*2.4+(dx?Math.abs(cy):Math.abs(cx))*.12;if(sd>al*3+60&&box!=2)continue;if(d<bd){bd=d;b=q}}return b}
 const rc=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.right,r.bottom]};
 function focus(e){foc=e;if(!e)return;const b=PH&&typeof longOf=='function'&&longOf();if(b&&b.contains(e)){const[,y]=c2s(...mid(e));if(y<90||y>H-90)slide(b,(b.scY||0)+(H/2-y))}}
 // ---------- 싸움판에서 손이 달라붙는 것들 ----------
 const MSG={f:'보기',g:'술 주기',l:'방 짓기',r:'방 보기',s:'여기에 놓기',e:'',star:'별 줍기',gh:'여기에 짓기',d:'굴 파기',gun:'무기 보기',dom:''};
 function domC(){const t=performance.now();if(t-candT>140){candT=t;cand=[...document.querySelectorAll('#hud button,#hud .fc,#hud .dr,#hud [onclick],#tourB36,#atk39 button')].filter(e=>vis42(e)&&hit(e)&&!e.closest('#keyH'))}return cand.filter(e=>e.isConnected)}
 // 그 방의 손님: g는 ×로 술을 줄 손님(손에서 가장 가까운), b는 손님이 있거나 방금까지 있었는지. 그럴 때 방 창은 꾹 눌러야 열려요 (v47)
 function inRoom(k){let g=null,bd=1e9,b=false;const t=performance.now();for(const id in S.guests){if(!id.startsWith(k+':'))continue;const q=S.guests[id];if(q.out)continue;b=true;if(q.wait||q.in<.6)continue;const p=gpos(id),a=w2c(p.x,p.y-90),d=Math.hypot(a[0]-C.x,a[1]-C.y)+(S.stock[q.want]<1?1e5:0);if(d<bd){bd=d;g=id}}if(b)busyT[k]=t;return{g,b:b||t-(busyT[k]||-1e9)<1500}}
 const openR=k=>{ret=ret||[C.x,C.y];sel={room:k};held=null;Snd.play('pick');panel()};
 function targets(){const L=[],ad=(k,id,x,y,o)=>{const[a,b]=w2c(x,y);if(a>0&&b>0&&a<innerWidth&&b<innerHeight)L.push({k,id:k+id,c:[a,b],r:[a-20,b-20,a+20,b+20],...o})};
  const ar=(k,id,c,f,h,o)=>{const a=w2c(colX(c),topY(f)),b=w2c(colX(c)+RW,topY(f)+h),r=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],[x,y]=w2c(colX(c)+RW/2,topY(f)+56);if(r[2]<20||r[3]<20||r[0]>innerWidth-20||r[1]>innerHeight-20)return;const X=clamp(x,Math.max(r[0],0)+12,Math.min(r[2],innerWidth)-12),Y=clamp(y,Math.max(r[1],0)+8,Math.min(r[3],innerHeight)-8);L.push({k,id:k+id,c:[X,Y],r:[X-20,Y-20,X+20,Y+20],a:r,...o})};
  if(carry||press&&press.up){const f=drag&&drag.f;for(const s of SL)if(vis(s.x))ad('s',s.id,s.x,s.y-50,{s,free:!at(s.id)||!!f});return L.filter(q=>q.free)}
  if(pickM){for(const id of ghosts()){const q=pickM.junk?SM['x:'+id]:geo(id);if(q)ad('gh',id,q.x,q.y-60)}return L}
  for(const e of domC()){const r=rc(e);L.push({k:'dom',id:'d'+(e.id||e.dataset.k||e.dataset.d||e.textContent.slice(0,9)),c:mid(e),r,e})}
  if(!S||!S.an)return L;
  for(const f of S.an){if(f.ko)continue;const p=pos(f);ad('f',f.id,p.x,p.y-Math.min(hOf(f)*.5,90),{f})}
  for(const id in S.guests){const q=S.guests[id];if(q.out||q.wait||q.in<.6)continue;const p=gpos(id);ad('g',id,p.x,p.y-100,{g:id})}
  if(Eye44.m=='fight')for(const e of en)if(onMap(e))ad('e',e.id??(e.i42=e.i42||Math.random()),e.x,e.y-e.h*.5,{en:e});
  if(typeof sky!='undefined'&&sky&&sky.star)for(const q of sky.star)if(!q.hit)ad('star',q.i42=q.i42||Math.random(),q.x,q.y);
  if(!N||N.clear>0){for(const[c,f]of lots())if(!Lesson.hides('room'))ar('l',c+','+f,c,f,FH-(f>0?50:0),{lot:[c,f]});if(DP()&&typeof closedT=='function')for(const[l,s]of closedT()){const p=plugAt(l,s);ad('d',l+','+s,p.x,p.y-120)}}
  for(const k in S.rooms){const[c,f]=k.split(',').map(Number);ar('r',k,c,f,FH-16,{room:k,...inRoom(k)})}
  if(typeof mounts=='function')for(const m of mounts())if(S.guns&&S.guns[m.id])ad('gun',m.id,m.x+m.side*26,m.y);return L}
 // 손이 있는 곳에서 고를 것. 친구와 손님은 몸에 닿았을 때만, 나머지 방 안은 모두 그 방이에요 (v46)
 const inA=(q,x=C.x,y=C.y)=>x>q.a[0]&&x<q.a[2]&&y>q.a[1]&&y<q.a[3],R42={dom:24,star:70,gun:40,d:70,gh:200,s:480};
 function pick(L,au){let b=null,bd=1e9,z=null;for(const q of L){if(au&&q.k!='e')continue;if(q.a){if(!z&&inA(q))z=q;continue}const bx=q.k=='dom'||q.k=='s',d=bx?Math.hypot(Math.max(q.r[0]-C.x,0,C.x-q.r[2]),Math.max(q.r[1]-C.y,0,C.y-q.r[3])):Math.hypot(q.c[0]-C.x,(q.c[1]-C.y)*.7),m=(q.k=='f'||q.k=='g'?clamp(64*cam.z,20,90):R42[q.k]||PAD42.magnet)*SC;if(d<m&&d*(q.k=='g'?.6:1)<bd){bd=d*(q.k=='g'?.6:1);b=q}}return b||z}
 // □로 맞힐 적: 손에서 가장 가까운 적
 function foe(){if(!N||N.clear>0)return null;const[x,y]=c2s(C.x,C.y);if(y>H-150)return null;const w=toW(x,y);let b=null,bd=PAD42.take;for(const e of en)if(onMap(e)&&!e.dead){const z=Math.hypot(e.x-w.x,(e.y-e.h/2-w.y)*.6);if(z<bd){bd=z;b=e}}return b}
 const label=q=>{if(!q)return carry||pickM||!foe()?'':gl('s')+DRINKS[dkey()].name+' 던지기';if(q.k=='r'&&q.b||q.k=='g'){const w=q.g&&S.guests[q.g];return gl('x')+(w?`${DRINKS[w.want]?DRINKS[w.want].name:'술'} 주기<small>꾹 누르면 방</small>`:'꾹 눌러 방 보기')}if(q.k=='r')return gl('x')+(S.rooms[q.room]=='empty'?'빈방 꾸미기':roomName(q.room)+' 키우기');if(carry)return q.k=='s'?gl('x')+'여기에 놓기 '+gl('o')+'그만':gl('o')+'그만';if(q.k=='dom'){const e=q.e;if(e.classList.contains('fc'))return gl('x')+FRIENDS[e.dataset.k].name+' 데려오기';if(e.classList.contains('dr'))return gl('x')+DRINKS[e.dataset.d].name+' 던지기';if(e.dataset.p)return gl('x')+'진화';if(e.dataset.r)return gl('x')+'짓기';return gl('x')+(e.getAttribute('aria-label')||(e.innerText||'').trim().split('\n')[0]).slice(0,14)}
  if(q.k=='f')return gl('x')+(inside(q.f)||!N||N.clear>0?'보기':'보기 '+gl('s')+'먹이기');if(q.k=='g'){const w=S.guests[q.g].want;return gl('x')+(DRINKS[w]?DRINKS[w].name+' 주기':'보기')}if(q.k=='e')return gl('s')+DRINKS[dkey()].name+' 던지기';return gl('x')+(MSG[q.k]||'고르기')};
 const dkey=()=>{const K=Object.keys(DRINKS);return K[(dk%K.length+K.length)%K.length]};
 const okGo=()=>{const g=$('#go');return shown(g)&&!g.disabled&&(!N||N.clear>0)};
 // ---------- 단추 ----------
 const hitB=k=>now[k]&&!prev[B[k]],offB=k=>!now[k]&&prev[B[k]];
 function dirs(dt){let o=null;const sx=Math.abs(lx)>.6&&Math.abs(lx)>Math.abs(ly)?Math.sign(lx):0,sy=Math.abs(ly)>.6&&!sx?Math.sign(ly):0;for(const[k,x,y]of[['l',-1,0],['r',1,0],['u',0,-1],['d',0,1]]){const d=now[k]||rep.stick&&(x&&sx==x||y&&sy==y);if(!d){rep[k]=0;continue}if(!rep[k]){rep[k]=PAD42.rep[0];o=[x,y]}else if((rep[k]-=dt)<=0){rep[k]=PAD42.rep[1];o=[x,y]}}return o}
 function field(dt){if(sm&&!carry&&!press&&!sel&&!pickM&&!cut&&!(typeof SHOW!='undefined'&&(SHOW||WATCH))){Eye44.step(dt,true);if(shopM(dt))return}
  const sh=typeof SHOW!='undefined'&&(SHOW||WATCH)||cut;if(!sel)pid=null;if(sel&&!sh&&!carry&&!press&&!pickM&&shown($('#panel'))){Eye44.step(dt,true);return panelM(dt)}
  rep.stick=0;foc=null;ring.hidden=true;
  if(typeof SHOW!='undefined'&&(SHOW||WATCH)||cut||typeof FU!='undefined'&&FU){cur.hidden=true;setH(hint,gl('x')+'넘기기');hint.hidden=false;if(hitB('x')||hitB('o'))tapAt(innerWidth/2,innerHeight*.4);return}
  const L=targets(),mag=Math.hypot(lx,ly),st0=c2s(C.x,C.y);let T0=lock&&L.find(q=>q.id==lock);if(lock&&(!T0||T0.a&&!inA(T0))){lock=null;T0=null}
  // 싸움터로 가서 보기 (eye44.js)
  const ey0=Eye44.step(dt,!!(carry||press||sel||pickM||paused));if(ey0=='go')mid44();
  ht=mag>.35?ht+dt:0;if(Eye44.on&&(ht>.1||now.l||now.r||now.u||now.d||hitB('l2')))Eye44.hand();
  // 손 움직이기
  const frozen=press&&!press.f&&!carry||press&&press.f&&press.t<PAD42.hold;
  if(mag>.01&&!frozen){lock=null;mv44=1;const k=mag*mag*PAD42.speed*SC*dt/mag,slow=mag<.75&&L.some(q=>C.x>q.r[0]-8&&C.x<q.r[2]+8&&C.y>q.r[1]-8&&C.y<q.r[3]+8)?PAD42.near:1,dx=lx*k*slow,dy=ly*k*slow;C.x+=dx;C.y+=dy;
   const e=PAD42.edge*SC,ex=C.x<e?-1:C.x>innerWidth-e?1:0,ey=C.y<e*.6?-1:0;if(Eye44.m=='fight'&&!carry);else if(ex&&Math.sign(lx)==ex||ey&&ly<0){const[a,b]=ROT?[ey?-1:0,-ex]:[ex,ey];cam.tx+=a*PAD42.pan*.55*dt/cam.z;cam.ty+=b*PAD42.pan*.55*dt/cam.z}T0=pick(L)
  }else if(!frozen){const au=Eye44.m=='fight'&&!mv44&&!carry&&!press;if(au&&T0&&(T0.k!='e'||Math.hypot(T0.c[0]-innerWidth/2,T0.c[1]-innerHeight*.44)>300*SC)){mid44();T0=null}if(!lock){const b=pick(L,au);if(b){lock=b.id;T0=b}}if(T0&&!T0.a){const u=Math.min(1,dt*16);C.x+=(T0.c[0]-C.x)*u;C.y+=(T0.c[1]-C.y)*u}}
  C.x=clamp(C.x,4,innerWidth-4);C.y=clamp(C.y,4,innerHeight-4);
  const d=dirs(dt);if(d&&!frozen){const q=toward([C.x,C.y],L,...d,0);if(q){lock=q.id;T0=q;mv44=1;[C.x,C.y]=q.c;Snd.play('pick')}else if(Eye44.m!='fight'||carry){cam.tx+=d[0]*260/cam.z;cam.ty+=d[1]*160/cam.z}}
  if(Eye44.m=='fight'&&!carry&&!sel&&!pickM){const q=Eye44.stick(...(ROT?[ry,-rx]:[rx,ry]),dt);if(q=='next'){mid44();Snd.play('pick')}else if(q=='one')say('지금은 싸움터가 여기뿐이에요',1.2)}
  else if(Math.hypot(rx,ry)>.01){const[a,b]=ROT?[ry,-rx]:[rx,ry];cam.tx+=a*PAD42.pan*dt/cam.z;cam.ty+=b*PAD42.pan*dt/cam.z;if(lock&&lock[0]!='d'&&!carry)lock=null}
  if(!T0&&!lock)T0=L.find(q=>q.k=='dom'&&C.x>q.r[0]&&C.x<q.r[2]&&C.y>q.r[1]&&C.y<q.r[3])||null;
  if(press)press.t+=dt;if((carry||press&&!press.rm)&&(mag>.01||d||T0))send('pointermove',{to:stage});
  // 누르기
  if(hitB('x')){if(carry){if(T0&&T0.k=='s'){[C.x,C.y]=T0.c;send('pointermove',{to:stage});send('pointerup',{to:stage});carry=false;lock=null;smB=null}else no('자리에 가져가서 놓아요')}
   else if(T0&&T0.k=='dom'){const e=T0.e;if(e.classList.contains('fc'))grab(e);
     else if(e.classList.contains('dr')){dk=Object.keys(DRINKS).indexOf(e.dataset.d);tapDrink(e.dataset.d)}else e.click()}
   else if(T0&&(T0.k=='g'||T0.k=='r'&&T0.b)){press={t:0,rm:T0.room||T0.g.split(':')[0],g:T0.g}}
   else if(T0&&T0.a){if(T0.k=='r')openR(T0.room);else{ret=ret||[C.x,C.y];sel={lot:T0.lot};held=null;Snd.play('pick');panel()}return}
   else{if(T0)[C.x,C.y]=T0.c;press={t:0,f:T0&&T0.k=='f'?T0.f:null};press.el=send('pointerdown')}}
  if(press&&press.rm){const q=press;if(q.t>=PAD42.room){press=null;vib(0,.5,50);openR(q.rm);return}if(!now.x){press=null;if(q.g&&S.guests[q.g])serveClick(q.g);else say('손님이 마시는 중이에요. 방은 꾹 눌러서 열어요',1.6)}return paint(T0)}
  if(press&&press.f&&!press.up&&now.x&&press.t>=PAD42.hold&&mag>.3){press.up=1;lock=null}
  if(offB('x')&&press){const q=press;if(q.up&&T0)[C.x,C.y]=T0.c;send('pointermove',{to:stage});press=null;const s0=sel,at0=[C.x,C.y];send('pointerup',{to:q.el&&q.el.isConnected?q.el:stage});if(q.up)lock=null;else if(sel&&sel!==s0)ret=ret||at0}
  if(hitB('o')){if(carry||press){send('pointercancel',{to:stage});carry=false;press=null;drag=null;hov=null;Snd.play('pick');if(smB){sm={...smB,t:performance.now()+900};smB=null;return}}else if(pickM)stopPick();else if(sel){sel=null;panel();Snd.play('pick')}else if(!$('#tcard').hidden)$('#tcard').hidden=true;else if(!$('#hud').classList.contains('sc26')&&N&&!N.clear)shopOpen(false);else if(Eye44.on){Eye44.off();Snd.play('pick')}}
  if(ret&&!sel&&!press){[C.x,C.y]=ret;ret=null;lock=null}
  if(carry||press)return paint(T0);
  if(hitB('l1')||hitB('r1')){const n=Object.keys(DRINKS).length;dk=(dk+(now.r1&&!prev[B.r1]?1:n-1))%n;Snd.play('clink');P2();const q=DRINKS[dkey()];say(`<b>${q.name}</b>`,.9)}
  if(hitB('s')&&!over&&!paused){const k=dkey();P2();if(T0&&(T0.k=='f'||T0.k=='g')){if(S.stock[k]<1)no('다 떨어졌어요. 재료를 모으면 저절로 빚어요');else useDrink(k)}else if(N&&!N.clear){const b=T0&&T0.k=='e'&&!T0.en.dead?T0.en:foe();if(!b||S.stock[k]<1)tapDrink(k);else{throwDrink(k,b.x,b.route=='t'?G+322:b.y);if(S.coach==3)coach(4);ui()}}else tapDrink(k)}
  if(hitB('t')){if(okGo())$('#go').click();else if(shown($('#toast')))cheers()}
  if(hitB('l2')){goShop();return}
  if(hitB('r2')){const k=ultKinds().find(k=>S.an.some(f=>f.k==k&&ultOf(f)&&(f.u||0)>=1&&!inside(f)&&!f.ko));if(k)ultFire(k);else if(N&&!N.clear)no(ultKinds().length?'필살기가 아직 덜 찼어요':'4단 친구가 있으면 필살기를 써요')}
  if(hitB('l3')&&shown($('#fix'))&&!$('#fix').disabled)fix();if(hitB('r3')){if(Lesson.on)wideView();else{P2();const q=Eye44.press(ptr.wx,ptr.wy);if(q=='go'||q=='free')mid44();Snd.play('pick');vib(.2,.5,60)}}if(hitB('op')||hitB('tp')&&0)pause();
  if(hitB('cr')||hitB('tp')){if(DP())blastGo();else if(SK())helm();else if(typeof fogOn=='function'&&fogOn())flipBeam();else if(shown($('#bs')))$('#bs').click()}
  paint(T0)}
 // 손을 싸움터 한가운데로
 const mid44=()=>{[C.x,C.y]=s2c((W-(PH?PHW:0))/2,H*.44);lock=null;mv44=0};
 // ---------- L2 친구 고르기: 찬장이 나오자마자 손이 카드로 가고, 카드 사이만 건너다녀요 (v47) ----------
 const grab=e=>{press={t:0};send('pointerdown',{to:e});press=null;if(drag&&drag.k){carry=true;const t=TRAIT[e.dataset.k],q=SL.filter(s=>!at(s.id)&&vis(s.x)).map(s=>({s,c:w2c(s.x,s.y-50)})).filter(q=>q.c[0]>0&&q.c[0]<innerWidth).sort((a,b)=>(a.s.ty==t.at?0:900)+Math.abs(a.c[0]-innerWidth/2)-(b.s.ty==t.at?0:900)-Math.abs(b.c[0]-innerWidth/2))[0];if(q){[C.x,C.y]=q.c;lock='s'+q.s.id}else{C.x=innerWidth/2;C.y=innerHeight/2}send('pointermove',{to:stage})}else if(!capOn()||!capped())send('pointerup',{to:e})};
 const goShop=()=>{window.flip35&&flip35(0);shopOpen(true);sm={t:performance.now()+900,k:null,c:[C.x,C.y]};smB=null;lock=null;foc=null;Snd.play('pick')};
 function shopM(dt){const end=()=>{[C.x,C.y]=sm.c;sm=null;ring.hidden=true;if(N&&!N.clear)shopOpen(false)},t=performance.now();
  if(carry||$('#hud').classList.contains('sc26')){sm=null;return false}
  const L=[...document.querySelectorAll('#shop .fc,#shop button:not(#shopX)')].filter(e=>vis42(e)&&hit(e));cur.hidden=true;rep.stick=1;hint.classList.remove('ey44');
  if(['t','s','l1','r1','r2','r3','l3'].some(hitB)){end();return false}
  if(hitB('o')||hitB('l2')&&sm.on){end();Snd.play('pick');return true}sm.on=1;
  if(!L.length||t<sm.t&&!L.some(e=>e.classList.contains('fc'))){ring.hidden=true;hint.hidden=true;if(t>sm.t)end();return true}
  const K=e=>e.dataset.k||e.id||e.textContent;let e=sm.k&&L.find(e=>K(e)==sm.k)||L.find(e=>e.dataset.k&&S.coins>=price(e.dataset.k))||L[0];
  const d=dirs(dt);if(d){const q=toward(mid(e),L.filter(q=>q!==e).map(e=>({e,r:rc(e)})),...d,1);if(q){e=q.e;Snd.play('pick')}}sm.k=K(e);foc=e;ringB(e);
  const fc=e.classList.contains('fc');setH(hint,gl('x')+(fc?FRIENDS[e.dataset.k].name+' 데려오기':'고르기')+gl('o')+'닫기');hint.hidden=false;
  if(hitB('x')){if(fc){const s=sm;[C.x,C.y]=mid(e);grab(e);if(carry){smB=s;sm=null;ring.hidden=true}}else e.click();candT=0}
  if(hitB('op'))pause();return true}
 // 고른 것 둘레의 선. 단추는 얇은 금빛 선, 거리와 방은 점선
 const ringB=e=>{const r=e.getBoundingClientRect(),p=3;ring.hidden=false;ring.classList.remove('dot');Object.assign(ring.style,{left:r.left-p+'px',top:r.top-p+'px',width:r.width+p*2+'px',height:r.height+p*2+'px'})};
 const ringD=a=>{const l=Math.max(a[0],4),t=Math.max(a[1],4);ring.hidden=false;ring.classList.add('dot');Object.assign(ring.style,{left:l+'px',top:t+'px',width:Math.max(0,Math.min(a[2],innerWidth-4)-l)+'px',height:Math.max(0,Math.min(a[3],innerHeight-4)-t)+'px'})};
 const box4=(x0,y0,x1,y1)=>{const a=w2c(x0,y0),b=w2c(x1,y1);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]};
 const ringT=q=>{if(q.g&&S.guests[q.g]){const p=gpos(q.g);return ringD(box4(p.x-56,p.y-178,p.x+56,p.y+6))}if(q.a)return ringD(q.a);if(q.k=='f'){const p=pos(q.f),w=Math.max(44,bodyOf(q.f));return ringD(box4(p.x-w,p.y-hOf(q.f)-6,p.x+w,p.y+8))}};
 // ---------- 진화 창, 방 창: 단추 사이를 건너다녀요. 누른 뒤에도 같은 단추에 남아서 이어 누를 수 있어요 (v46) ----------
 const pathI=e=>{const c=e.closest('.path');const v=c&&c.querySelector('canvas[data-i]');return v?+v.dataset.i:-1},isUp=e=>e.dataset.p!=null||e.classList.contains('lrn'),keyOf=e=>{const d=e.dataset;if(e.classList.contains('lrn'))return'p'+pathI(e);for(const k of['p','u','r','v','i'])if(d[k]!=null)return k+d[k];return e.id||e.className.replace(/ ?(on|poor|sure)/g,'')||e.textContent.slice(0,8)};
 const best=L=>{const P=L.filter(isUp);return P.find(e=>e.closest('.main'))||P[0]||L.find(e=>e.dataset.u!=null||e.dataset.r!=null)||L.find(e=>!/^(x|wat|inf)/.test(e.className)&&!/^(sellb|shut33)$/.test(e.id)&&!e.closest('.aim28,.fav'))||L.find(e=>e.className=='x')||L[0]};
 function panelM(dt){const w=$('#panel'),L=menuC(w),t=performance.now(),id=sel.f?'f'+sel.f.id:'z'+JSON.stringify([sel.room,sel.lot,sel.gun,sel.sp,sel.wall]);rep.stick=1;cur.hidden=true;hint.classList.remove('ey44');
  if(id!=pid){pid=id;pfk=null;foc=null}
  if(!L.length){ring.hidden=true;if(hitB('o')){sel=null;panel()}return}
  if(!foc||!L.includes(foc)){let e=pfk&&L.find(e=>keyOf(e)==pfk);if(!e&&pfk){if(pfk[0]=='p'){const w=sel.f?canUp(sel.f,+pfk[1]):'',nx=L.some(isUp);plk=t+450;say((w==LOCK28?'이 갈래는 경험치를 더 모아야 해요':'이 갈래는 끝까지 키웠어요')+(nx?'. 다음 갈래로 옮겼어요':''),2)}else if(pfk[0]=='u'&&L.filter(e=>e.dataset.u!=null).length>1)plk=t+600}focus(e||best(L))}
  const d=dirs(dt);if(d){const Q=L.filter(e=>e!==foc).map(e=>({e,r:rc(e)})),q=toward(mid(foc),Q,...d,1)||toward(mid(foc),Q,...d,2);if(q){focus(q.e);Snd.play('pick')}}
  pfk=keyOf(foc);
  if(PH){const b=longOf();if(b&&Math.abs(ry)>.1)slide(b,(b.scY||0)-ry*900*dt)}else if(Math.hypot(rx,ry)>.01){const[a,b]=ROT?[ry,-rx]:[rx,ry];cam.tx+=a*PAD42.pan*dt/cam.z;cam.ty+=b*PAD42.pan*dt/cam.z}
  ringB(foc);
  setH(hint,gl('x')+(foc.classList.contains('lrn')?'배우기':foc.dataset.p!=null?'진화 (이어 누르기)':foc.dataset.u!=null?'방 키우기':'고르기')+gl('o')+'닫기');hint.hidden=false;
  if(hitB('x')){if(t<plk)return;const e=foc;e.click();vib(0,.35,35);candT=0;return}
  if(hitB('o')){sel=null;panel();Snd.play('pick');return}
  if(hitB('l2')){sel=null;panel();if(ret){[C.x,C.y]=ret;ret=null}goShop();return}
  if(hitB('op'))pause()}
 function paint(T0){cur.hidden=false;cur.style.transform=`translate(${C.x}px,${C.y}px)`;cur.classList.toggle('dn',!!press||carry);setH(tip,label(T0));if(T0&&!carry)ringT(T0);tip.classList.toggle('lf',C.x>innerWidth*.72);tip.classList.toggle('up',C.y>innerHeight*.8);const y=Eye44.m;hint.classList.toggle('ey44',y!='off');hint.hidden=y=='off'||carry||!!sel;if(y=='fight')setH(hint,`<b>싸움터 ${Eye44.n>1?Math.max(1,Eye44.i)+' / '+Eye44.n:''}</b>`+gl('rs')+(Eye44.n>1?'좌우 다른 싸움터, 위아래 크기':'위아래 크기')+gl('r3')+'넓게');else if(y=='wait')setH(hint,'<b>다음 싸움을 기다려요</b>'+gl('r3')+'그만 보기');else if(y=='free')setH(hint,'<b>화면 멈춤</b>'+gl('rs')+'둘러보기'+(Eye44.more?gl('r3')+'다시 싸움터로'+gl('o')+'넓게':gl('r3')+'넓게'))}
 // ---------- 메뉴 ----------
 function menu(w,dt){cur.hidden=true;rep.stick=1;if(w!==root){root=w;foc=null;skipF=false}const L=menuC(w),d=dirs(dt),aft=w.id=='aft',talk=aft&&AF&&AF.mode=='talk'&&aftKey&&!L.some(e=>!/skip|quit/.test(e.className));
  if(talk&&!skipF){if(d&&L.length){skipF=true;foc=L[0];Snd.play('pick')}else{ring.hidden=true;setH(hint,gl('x')+'다음');hint.hidden=false;if(hitB('x')||hitB('o'))aftKey('Enter');return}}
  if(!foc||!L.includes(foc)){focus(first(w,L));}
  if(!L.length){ring.hidden=true;setH(hint,gl('x')+'다음');hint.hidden=false;if(hitB('x'))tapAt(innerWidth/2,innerHeight/2);if(hitB('o'))key('Escape');return}
  if(d){if(foc&&foc.type=='range'&&d[0]){foc.value=+foc.value+d[0]*5;foc.dispatchEvent(new Event('input',{bubbles:true}));foc.dispatchEvent(new Event('change',{bubbles:true}));vib(0,.3,30)}else{const Q=L.filter(e=>e!==foc).map(e=>({e,r:rc(e)})),q=toward(mid(foc),Q,...d,1)||toward(mid(foc),Q,...d,2);if(q){focus(q.e);if(talk&&q.e!==L[0])skipF=false;Snd.play('pick')}else if(talk)skipF=false}}
  const b=PH&&longOf();if(b&&Math.abs(ry)>.1)slide(b,(b.scY||0)-ry*900*dt);
  if(foc){ringB(foc);foc.dispatchEvent(new PointerEvent('pointerenter',{pointerType:'mouse'}))}
  const back=L.find(e=>e.matches('.x,[data-x]:not([data-x=sit]):not([data-x=res]),.quit')&&!e.classList.contains('skip'))||L.find(e=>/^(닫기|돌아가기|취소|나중에|아니요|그만|뒤로|계속하기|안 할래요)/.test((e.innerText||'').trim()));
  setH(hint,(foc&&foc.type=='range'?gl('dp')+'좌우로 크기':gl('x')+'고르기')+(back?gl('o')+'돌아가기':''));hint.hidden=false;
  if(hitB('x')&&foc){const e=foc;if(e.type!='range'){e.click();vib(0,.35,35)}candT=0;return}
  if(hitB('o')){if(back)back.click();else key('Escape');return}
  if(hitB('op')&&w=='pause')pause()}
 // ---------- 술 따르기: ×로 따르고, 왼쪽 스틱을 뒤로 당겼다 놓아 보내요 ----------
 let pa=null,ps=0;function mini(q,dt){if(hitB('x'))Pour.press(' ',true);if(offB('x'))Pour.press(' ',false);if(hitB('o'))return Pour.press('Escape',true);const m=Math.hypot(lx,ly),dx=(now.r?1:0)-(now.l?1:0);
  if(q.k=='rum'){for(const[n,s]of[['l1',-1],['l',-1],['s',-1],['r1',1],['r',1]]){if(hitB(n)){const a=s<0?'ArrowLeft':'ArrowRight';Pour.press(a,true);Pour.press(a,false)}}const s=lx<-.6?-1:lx>.6?1:0;if(s&&s!=ps){const a=s<0?'ArrowLeft':'ArrowRight';Pour.press(a,true);Pour.press(a,false)}ps=Math.abs(lx)<.35?0:s||ps}
  else if(q.k=='wine'){if(m>.55){const a=Math.atan2(ly,lx);if(pa!=null)q.turn+=Math.atan2(Math.sin(a-pa),Math.cos(a-pa));pa=a}else pa=null}
  else if(q.k=='mak'){q.stick=m>.06;q.ax=dx||(m>.06?lx:0)}else if(q.k=='bour'||q.k=='teq'){q.stick=1;q.ax=dx||(m>.06?lx:0)}
  setH(hint,({rum:gl('l1')+gl('r1')+'번갈아 누르기',wine:gl('ls')+'둥글게 돌리기',mak:gl('ls')+'천천히 기울이기',bour:gl('ls')+'통 움직이기',teq:gl('ls')+'따라가기'+gl('x')+'라임 얹기'}[q.k]||gl('x')+'때맞춰 누르기')+gl('o')+'그만');hint.hidden=q.st!='play'}
 function pour(dt){cur.hidden=ring.hidden=true;const q=Pour.cur;if(!q)return;if(q.mode=='mini'){mini(q,dt);return}if(hitB('x'))Pour.press(' ',true);if(offB('x'))Pour.press(' ',false);if(hitB('o'))return Pour.press('Escape',true);
  const v=Math.hypot(lx,ly),can=q.mode=='order'&&q.st=='pour'&&q.pg!=null&&!q.redo&&!q.hold;if(can&&lx<-.35){Pour.press('Enter',true);q.kp=0;q.px=0;q.pad=1;pull=[]}
  if(q.st=='pull'&&q.pad){const m=Math.max(0,-lx);pull.push([performance.now(),m]);pull=pull.filter(p=>performance.now()-p[0]<160);const top=Math.max(...pull.map(p=>p[1]));if(m<top-.22||m<.08){q.pull=300*top;Pour.press('Enter',false);q.pad=0}else q.pull=300*m}
  setH(hint,q.mode!='order'||!can&&q.st!='pull'?gl('x')+'꾹 누르기'+(q.mode=='order'?'':'')+gl('o')+'그만':gl('x')+'더 따르기'+gl('ls')+'뒤로 당겼다 놓아 보내기');hint.hidden=q.st!='pour'&&q.st!='pull'&&q.st!='play'}
 // ---------- 증류기처럼 캔버스에 그린 화면 ----------
 function still(dt){ring.hidden=true;rep.stick=0;const t=Still._t,c=t.cv(),L=t.btns().map((b,i)=>{const p=t.toC(b.x,b.y),q=t.toC(b.x+b.w,b.y+b.h);return{k:'b',r:[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]}}),d=dirs(dt),m=Math.hypot(lx,ly);if(root!='still'){root='still';nB=0}if(L.length!=nB){nB=L.length;if(nB>2){const A=q=>(q.r[2]-q.r[0])*(q.r[3]-q.r[1]),r=L.slice().sort((a,b)=>A(b)-A(a))[0].r;C.x=(r[0]+r[2])/2;C.y=(r[1]+r[3])/2;send('pointermove',{to:c})}}
  if(m>.01){C.x=clamp(C.x+lx*m*PAD42.speed*SC*dt,4,innerWidth-4);C.y=clamp(C.y+ly*m*PAD42.speed*SC*dt,4,innerHeight-4)}if(d){const q=toward([C.x,C.y],L,...d,1);if(q){C.x=(q.r[0]+q.r[2])/2;C.y=(q.r[1]+q.r[3])/2;Snd.play('pick')}}
  if(m>.01||d)send('pointermove',{to:c});if(hitB('x')){press={t:0};send('pointerdown',{to:c})}if(offB('x')&&press){press=null;send('pointerup',{to:c})}if(hitB('o'))key('Escape');cur.hidden=false;cur.style.transform=`translate(${C.x}px,${C.y}px)`;cur.classList.toggle('dn',!!press);setH(tip,'');setH(hint,gl('ls')+'움직이기'+gl('x')+'누르기');hint.hidden=false}
 // ---------- 단추 옆의 작은 표시 ----------
 let bT=0;function badges(w){const t=performance.now();if(t-bT<120)return;bT=t;const L=[];if(w=='field'&&!sel&&!sm&&!(typeof SHOW!='undefined'&&(SHOW||WATCH))&&!cut){const a=(q,k,px=.5,py=0)=>{const e=typeof q=='string'?$(q):q;if(!e||!vis42(e)||!hit(e))return;const r=e.getBoundingClientRect();L.push(`<span style="left:${(r.left+r.width*px).toFixed(1)}px;top:${(r.top+r.height*py).toFixed(1)}px">${gl(k)}</span>`)};
   if(okGo())a('#go','t',.08,.12);else a('#toast','t',.1,.16);a('#fix','l3',.5,0);a('#shopT','l2',-.02,.5);a('#ultT','r2',.1,.06);if(!$('#ultT')||$('#ultT').hidden)a('#ults button','r2',.1,.06);a('#bp','op',.5,1.1);a('#zw','r3',.5,1.1);const d=document.querySelector(`.dr[data-d=${dkey()}]`);a(d,'s',.5,.02);a('.dr[data-d=wine]','l1',-.02,.5);a('.dr[data-d=whiskey]','r1',1.04,.5)}
  for(const e of document.querySelectorAll('.dr'))e.classList.toggle('pk42',on&&w=='field'&&e.dataset.d==dkey());setH(bad,L.join(''));bad.hidden=!L.length;const m=$('#lesson em');if(on&&m&&/끌어서 /.test(m.textContent))m.textContent=m.textContent.replace('끌어서 ','집어서 ')}
 // ---------- 켜고 끄기, 연결 ----------
 function use(v){if(on==v)return;on=v;document.body.classList.toggle('pad42',v);if(!v){if(carry||press)send('pointercancel',{to:stage});carry=false;press=null;for(const e of[cur,ring,bad,hint])e.hidden=true;for(const e of document.querySelectorAll('.pk42'))e.classList.remove('pk42')}else{lock=null;root=null;candT=0;Snd.init();setTimeout(()=>{if(on&&Snd.ctx&&Snd.ctx.state!='running')say('소리를 켜려면 화면을 마우스로 한 번 눌러 주세요',5)},700)}helpH()}
 const off=e=>{if(e.isTrusted&&on&&(e.type!='pointermove'||Math.abs(e.movementX)+Math.abs(e.movementY)>3))use(false)};for(const n of['pointermove','pointerdown','keydown'])addEventListener(n,off,true);
 function read(){let L=[];why='';try{if(!navigator.getGamepads)why='none';else L=[...navigator.getGamepads()].filter(Boolean)}catch(e){why='blocked'}
  const pol=document.permissionsPolicy||document.featurePolicy;if(!why&&pol&&pol.allowsFeature&&pol.features&&pol.features().includes('gamepad')&&!pol.allowsFeature('gamepad'))why='blocked';
  const busy=p=>p.buttons.some(b=>b.pressed)||p.axes.slice(0,4).some(a=>Math.abs(a)>.5);let p=L.find(busy)||L.find(p=>p.index==idx)||L[0]||null;return p}
 const ax=(a,b)=>{const m=Math.hypot(a,b);if(m<PAD42.dead)return[0,0];const k=Math.min(1,(m-PAD42.dead)/(.96-PAD42.dead))/m;return[a*k,b*k]};
 function tick(dt){const p=read();if(tipT&&performance.now()>tipT){tipT=0;toast.hidden=true}
  if(!p){if(gp){gp=null;idx=-1;use(false);say('패드 연결이 끊겼어요');if(started&&N&&!paused&&!over&&$('#dlg').hidden)pause();helpH()}return}
  if(!gp||p.index!=idx){idx=p.index;sony=!/xbox|045e|xinput/i.test(p.id);prev=p.buttons.map(b=>b.pressed);gp=p;say(`<b>${/dualsense|0ce6|0df2/i.test(p.id)?'듀얼센스':'패드'}가 연결됐어요</b>`);helpH()}
  gp=p;now={};for(const k in B){const b=p.buttons[B[k]];now[k]=!!b&&(b.pressed||b.value>.5)}[lx,ly]=ax(p.axes[0]||0,p.axes[1]||0);[rx,ry]=ax(p.axes[2]||0,p.axes[3]||0);
  if(!on){if(Object.keys(B).some(hitB)||Math.hypot(lx,ly)>.5){use(true)}if(!on||Object.keys(B).some(hitB)){prev=Object.keys(B).reduce((o,k)=>(o[B[k]]=now[k],o),[]);return}}
  try{const w=where();if(w!='field'&&(carry||press)&&w!='still'){send('pointercancel',{to:stage});carry=false;press=null}if(w!==root&&w=='field')root='field';if(w!='field'){hint.classList.remove('ey44');sm=null}w=='field'?field(dt):w=='pour'?pour(dt):w=='still'?still(dt):menu(w,dt);badges(w)}finally{prev=Object.keys(B).reduce((o,k)=>(o[B[k]]=now[k],o),[])}}
 const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!document.hidden&&!window.BOT&&window.READY!==undefined)tick(dt);requestAnimationFrame(loop)};if(!window.PADTEST)requestAnimationFrame(loop);
 document.addEventListener('visibilitychange',()=>{prev=Array(18).fill(true)});
 // ---------- 안내 ----------
 const KEY=[['ls','손 움직이기. 창이 열리면 단추 고르기'],['dp','옆의 것으로 건너뛰기'],['x','고르기, 손님에게 술 주기. 꾹 누르면 방 보기, 친구 옮기기'],['o','그만두기, 닫기'],['s','고른 술 던지기, 먹이기'],['t','영업 시작, 다음 시간, 건배'],['l1','술 바꾸기','r1'],['l2','친구 데려오기'],['r2','필살기'],['r3','가장 치열한 싸움터로 가서 따라가기. 왼쪽 스틱을 움직이면 그 자리에 멈춰요'],['rs','둘러보기. 싸움터에서는 좌우로 다른 싸움, 위아래로 크기'],['l3','벽 고치기'],['cr','동네 장치 (등대, 키, 발파), 빠르게'],['op','멈춤']];
 const keyL=()=>`<div class="kl42">${KEY.map(([k,t,k2])=>`<div><u>${gl(k)}${k2?gl(k2):''}</u><span>${t}</span></div>`).join('')}</div>`;
 const pic=()=>`<svg class="ds42" viewBox="0 0 640 330" aria-hidden="true"><g stroke="#17110c" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M150 58Q196 34 232 46H408Q444 34 490 58Q548 80 578 190Q598 274 566 300Q530 318 494 268Q470 232 436 230H204Q170 232 146 268Q110 318 74 300Q42 274 62 190Q92 80 150 58Z" fill="#f4efe4"/><path d="M212 230Q206 176 236 160H404Q434 176 428 230Z" fill="#2a2630"/><path d="M230 50H410L398 146Q396 156 384 156H256Q244 156 242 146Z" fill="#fffaf0"/><path d="M150 96h26v22h22v26h-22v22h-26v-22h-22v-26h22z" fill="#2a2630"/><circle cx="246" cy="208" r="33" fill="#3a3644"/><circle cx="246" cy="208" r="19" fill="#57526a" stroke-width="5"/><circle cx="394" cy="208" r="33" fill="#3a3644"/><circle cx="394" cy="208" r="19" fill="#57526a" stroke-width="5"/>${[['t',477,92],['x',477,170],['s',438,131],['o',516,131]].map(([k,x,y])=>`<circle cx="${x}" cy="${y}" r="20" fill="#2a2630" stroke-width="5"/><g transform="translate(${x-16} ${y-16})" fill="none" stroke="${SH[k][0]}" stroke-width="3.500">${SH[k][1]}</g>`).join('')}<path d="M206 74v20M434 74v20" stroke-width="9"/></g><path d="M120 210Q100 250 108 282M520 210Q540 250 532 282" stroke="#d8cfbc" stroke-width="12" fill="none" stroke-linecap="round"/></svg>`;
 const state=()=>gp?`<b class="ok">${/dualsense|0ce6|0df2/i.test(gp.id)?'듀얼센스':'패드'}가 연결돼 있어요</b>`:why=='blocked'?'<b class="bad">이 화면에서는 패드를 못 써요. 브라우저가 막고 있어요</b>':why=='none'?'<b class="bad">이 브라우저는 패드를 몰라요. 크롬으로 열어 주세요</b>':'<b>아직 안 보여요. 연결한 뒤 패드의 아무 단추나 눌러 주세요</b>';
 function guide(){const H0=()=>`<h1>듀얼센스로 하기</h1><div id="pg42"><div>${pic()}<p id="ps42">${state()}</p><p class="sm42">맥에 연결하기: 만들기 단추와 PS 단추를 불빛이 깜박일 때까지 함께 누르고, 맥의 블루투스 설정에서 고르세요. 선으로 꽂아도 돼요.</p></div>${keyL()}</div>`;box(H0(),[['닫기',closeD]],1)}
 function helpH(){const k=$('#keyH');if(k){let e=k.querySelector('#kh42');if(!e){e=document.createElement('div');e.id='kh42';k.append(e)}if(on)setH(e,keyL())}const p=$('#ps42');if(p)p.innerHTML=state()}
 return{get on(){return on},get why(){return why},get pad(){return gp},get cur(){return C},get carry(){return carry},get foc(){return foc},get lock(){return lock},where,tick,guide,vib,use,_set(o){if(o.c)[C.x,C.y]=o.c;lock=null}}})();
window.Pad=Pad;
// 첫 화면과 설정에 안내 단추
$('#title .sm').insertAdjacentHTML('beforeend','<button id="tP42">패드로 하기</button>');$('#tP42').onclick=()=>{Snd.init();Pad.guide()};
