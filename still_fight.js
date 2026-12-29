// 문 닫은 뒤 증류기를 본 게임에 잇는 곳: 이긴 창의 단추, 저장, 싸움 중에 술병 따기
// 맨 마지막에 불러와요. 옛 파일은 고치지 않고 함수를 감싸기만 해요
const STILL={mid:0,   // 1로 바꾸면 싸움 중 금빛 주문과 쉬는 시간 술 담그기가 다시 나와요
 from:1,              // 이 밤(0=첫째 밤, 2=골목 마지막 밤)부터 밤이 끝나면 증류기 단추가 나와요
 max:3,               // 들고 갈 수 있는 술병 수
 dmg:[0,95,190,380]}; // 별 하나, 둘, 셋의 세기(적 하나가 받는 피해의 기준)
const stl=()=>(trip=getTrip(),trip.still=trip.still||{},trip.still.btls=trip.still.btls||[],trip.still);
const btlN=b=>Still.kinds[b.k].n;
// ---------- 싸움 중에 끼어들던 놀이 끄기(v19부터는 코드에서 빠져 있어서 할 일이 없어요) ----------
if(!STILL.mid){if(typeof goldOrder!='undefined')goldOrder=function(){};if(typeof tubMenu!='undefined')tubMenu=function(){};if(typeof OPENAT!='undefined'){delete OPENAT.gold;delete OPENAT.tub}
 if(typeof TWIST!='undefined'&&TWIST.gold)Object.defineProperty(TWIST,'gold',{enumerable:false});
 if(typeof ARC!='undefined')for(const id in ARC)for(const c of ARC[id].ch)if(c.need&&/금빛 주문/.test(c.need[0]))c.need[0]='내가 담근 술을 싸움에서 따기'}
// ---------- 오늘 쓰러뜨린 재료 ----------
const HVK=k=>(/^(barley|grape|potato|yam|oak)/.exec(k)||[])[1]||(/^olive/.test(k)?'grape':/^(corn|can|hop|bal)/.test(k)?'barley':/^(boss|boat)/.test(k)?'oak':'yam');
const sl_kill=kill;kill=function(e,by,o){sl_kill(e,by,o);if(e.dead&&!e.hvd&&S){e.hvd=1;const h=S.hv=S.hv||{},k=HVK(e.k);h[k]=(h[k]||0)+1}};
// 많이 쓰러뜨린 것이 잘 나오되, 되도록 여러 가지로 네 개
function harvest(){const h=S&&S.hv||{},L=Object.keys(h).sort((a,b)=>h[b]*Math.random()-h[a]*Math.random()),o=L.slice(0,4);while(o.length<4)o.push(L.length?pick(L):pick(['barley','grape','potato']));return o}
// ---------- 밤이 끝난 창 ----------
function stillBtn(){const w=$('#dlg .bx>div:last-child');if(!w||$('#dlg').hidden||$('#stillB'))return;const b=document.createElement('button');b.id='stillB';b.innerHTML='문 닫은 뒤 증류기'+(stl().n?'':' <small>새로 열렸어요</small>');b.onclick=()=>openStill(()=>b.remove());const a=$('#aftB');a?a.after(b):w.prepend(b)}
function openStill(done){Snd.init();const s=stl();Still.open({run:s.n?s:null,hv:s.hv,muted:muteOn(),onExit(){},onDone(r,b){if(!r)return;const o=stl(),L=o.btls;if(b)L.push({k:b.k,g:b.g,who:b.who});while(L.length>STILL.max){L.sort((x,y)=>y.g-x.g);L.pop()}delete r.btl;trip.still={...r,btls:L,due:0};setTrip(trip);done&&done()}})}
const muteOn=()=>{try{return typeof muted!='undefined'?!!muted:typeof mute!='undefined'?!!mute:false}catch(e){return false}};
const stillEnd=(f,win)=>function(...a){const was=over;f(...a);if(window.BOT||!over||was||!S||S.rich||S.solo)return;if(!win&&!(S.hour>=3||S.endless))return;const s=stl();if(farOf(S.night)<farOf(STILL.from)&&!s.n)return;if(s.nid===S.nid&&S.nid!=null)return;s.nid=S.nid;s.due=1;s.hv=harvest();setTrip(trip);stillBtn()};
nightWon=stillEnd(nightWon,true);lose=stillEnd(lose,false);
// 다음 밤 준비 창에도 아직 안 했으면 단추를 남겨 둬요
const sl_rumor=rumor;rumor=function(...a){sl_rumor(...a);if(window.BOT||!getTrip().still)return;if(stl().due)stillBtn()};
// ---------- 싸움 중에 술병 따기 ----------
const SBT=document.createElement('div');SBT.id='btls';$('#dock').append(SBT);let sbKey='';
const btlsOn=()=>started&&S&&!demo&&!over&&N&&!S.rich&&!window.BOT?((trip&&trip.still||{}).btls||[]):[];
function btlUI(){const L=btlsOn();SBT.hidden=!L.length;const key=L.map(b=>b.k+b.g).join();if(key!=sbKey){sbKey=key;SBT.innerHTML='';L.forEach((b,i)=>{const e=document.createElement('button');e.setAttribute('aria-label',btlN(b)+' 따기');e.innerHTML=`<canvas width="200" height="240"></canvas>`;e.title=btlN(b);e.onclick=()=>{e.blur();popBtl(i)};SBT.append(e);Still.thumb(e.firstChild,b.k,b.g)});if(L.length)SBT.insertAdjacentHTML('beforeend','<i>담근 술 따기</i>')}SBT.classList.toggle('ready',!!inNight()&&en.filter(onMap).length>5)}
const sl_ui=ui;ui=function(){sl_ui();if(!STILL.mid&&$('#tubB'))$('#tubB').hidden=true;if(S&&started)btlUI()};
let sbT=0;const sl_update=update;update=function(dt){sl_update(dt);if((sbT-=dt)<0){sbT=.4;if(S&&started&&!SBT.hidden)SBT.classList.toggle('ready',!!inNight()&&en.filter(onMap).length>5)}};
addEventListener('keydown',e=>{if((e.key=='b'||e.key=='B'||e.key=='ㅠ')&&started&&S&&!e.repeat&&!paused&&!over&&!demo&&$('#dlg').hidden&&btlsOn().length)popBtl(0)});
function popBtl(i){const L=btlsOn(),b=L[i];if(!b||paused||typeof Pour!='undefined'&&Pour.active)return false;if(!inNight()){no('싸움이 시작되면 딸 수 있어요');return false}if(!en.some(onMap)){no('적이 보이면 딸 수 있어요');return false}
 const s=stl();s.btls.splice(i,1);setTrip(trip);S.st.poured=1;S.st.btl=(S.st.btl||0)+1;slowmo=Math.max(slowmo,.25);shake=Math.max(shake,14);Snd.play('toast');Snd.play('foam');banner(btlN(b)+'!',(b.who?b.who+((b.who.charCodeAt(b.who.length-1)-44032)%28?'과':'와')+' 담근 술':''),{t:1.5});const y=G-260;puff(CX,y,40,[...FOAM,Still.kinds[b.k].c],{v:620,r:20,t:1.1,g:300,k:'foam'});flash(CX,y,900,Still.kinds[b.k].c,.5);zones.push({k:'sbBtl',b,x:CX,y,t:0,max:1.1});
 BFX[b.k](b.g,STILL.dmg[b.g]*MU());ui();return true}
const sbL=()=>en.filter(onMap),sbY=e=>e.route=='t'?G+322:e.fly?e.y:G+8,sbAll=(d,o)=>{for(const e of sbL())hurt(e,d,o)};
const sbFall=(i,e,d,r,o={},t=.34)=>{const x=e.x,y=sbY(e),lv=e.route=='t'?'t':'g';zones.push({k:'sbFall',i,x,y:y-40,h:lv=='t'?200:760,t:0,max:t,z:o.z||84});after([[t,()=>{shake=Math.max(shake,8);puff(x,y-30,12,[Still.kinds[i].c,'#fff3cf'],{v:340,r:14});ring(x,y-30,r,Still.kinds[i].c,.35,14);Snd.play(o.s||'splat',.05);boom(x,y-40,r,d,{...o.h,lv})}]])};
const sbRoll=(i,d,z,o)=>{Snd.play('wall');for(const s of[1,-1]){const sp=900;zones.push({k:'sbRoll',i,s,x:CX,y:G+8,t:0,max:WW/2/sp,sp,z});for(const e of sbL())if((e.x-CX)*s>0)after([[Math.abs(e.x-CX)/sp,()=>{if(!e.dead){hurt(e,d,o);Snd.play('punch',.05);shake=Math.max(shake,7)}}]])}};
const sbTop=n=>sbL().sort((a,b)=>b.hp-a.hp).slice(0,n);
const BFX={
 split(g,D){after([...Array(5)].map((_,i)=>[.15+i*.24,()=>{Snd.play('foam',.1);for(const e of sbL())if(Math.random()<.55){hurt(e,D*.38,{brew:1,stun:.6,c:'#ffe88a'});puff(e.x,e.y-e.h/2,9,FOAM,{v:330,r:18,k:'foam'})}shake=Math.max(shake,9)}]))},
 fire(g,D){for(const e of sbL())zones.push({k:'fire',x:e.x,y:sbY(e),r:70,m:0,t:0,max:2.2,tick:9,ex:{}});after([[.15,.4],[.8,.3],[1.5,.3]].map(([t,m])=>[t,()=>{Snd.play('fire',.1);sbAll(D*m,{fire:1,burn:3,c:'#ffb03c'})}]))},
 ice(g,D){Snd.play('freeze');zones.push({k:'winter',t:0,max:2.4});after([[.18,()=>{sbAll(D*.25,{cold:1,ice:2.6,slow:.35,slowT:5,c:'#a8ecff'});for(const e of sbL())puff(e.x,e.y-e.h/2,5,['#d8fbff','#fff'],{v:200,r:10,k:'shard'})}],[1.7,()=>{Snd.play('glass');shake=Math.max(shake,18);sbAll(D*.45,{smash:1})}]])},
 orange(g,D){after([...Array(6+g*4)].map((_,i)=>[.1+i*.11,()=>{const L=sbL();if(L.length)sbFall('orange',pick(L),D*.42,120,{h:{knock:20,stun:.3}})}]))},
 honey(g,D){Snd.play('splat');zones.push({k:'sbHoney',t:0,max:3.4});after([...Array(7)].map((_,i)=>[.2+i*.45,()=>sbAll(D*.16,{slow:.2,slowT:3,stun:.3,c:'#ffd050'})]))},
 olive(g,D){sbRoll('olive',D*.85,130+g*14,{smash:1,lift:.8,stun:.8,knock:40})},
 cherry(g,D){after([...Array(2+g)].map((_,i)=>[.1+i*.36,()=>{const L=sbL();if(!L.length)return;const e=L.map(e=>[e,near(e.x,e.y-40,240,e.route=='t'?'t':'g').length+Math.random()]).sort((a,b)=>b[1]-a[1])[0][0];sbFall('cherry',e,D*.62,250,{z:120,s:'burst',h:{stun:.8,knock:40}},.4)}]))},
 bell(g,D){after([...Array(3)].map((_,i)=>[.1+i*.5,()=>{Snd.play('bell');zones.push({k:'sbWave',x:CX,y:G-240,t:0,max:.8});sbAll(D*.33,{stun:.9,fear:i==2?1.4:0,c:'#ffe070'})}]))},
 lime(g,D){after([...Array(4+g*3)].map((_,i)=>[.1+i*.13,()=>{const L=sbTop(6);if(!L.length)return;const e=L[i%L.length],x=e.x,y=e.y-e.h/2;zones.push({k:'sbBolt',x,y:sbY(e),t:0,max:.26,p:[...Array(6)].map(()=>rnd(-46,46))});Snd.play('laser',.03);flash(x,y,360,'#e8ff9a',.2);hurt(e,D*.7,{stun:.6,c:'#d8ff6a'});for(const q of near(x,y,120,e.route=='t'?'t':'g'))if(q!==e)hurt(q,D*.3,{c:'#d8ff6a'})}]))},
 barrel(g,D){sbRoll('barrel',D*.75,150+g*14,{knock:210,stun:1.2})},
};
const sbI={},sbIcon=k=>sbI[k]||(sbI[k]=Still.icon(k,180));
const sl_zones=drawZones;drawZones=function(){sl_zones();for(const z of zones){if(!z.k.startsWith('sb'))continue;const u=Math.min(1,z.t/z.max);g.save();
 if(z.k=='sbFall'){g.translate(z.x-(1-u)*120,z.y-(1-u)*z.h);g.rotate(u*7);g.drawImage(sbIcon(z.i),-z.z/2,-z.z/2,z.z,z.z)}
 if(z.k=='sbRoll'){g.translate(z.x+z.s*z.t*z.sp,z.y-z.z*.42);g.rotate(z.s*z.t*z.sp/(z.z*.45));g.drawImage(sbIcon(z.i),-z.z*.58,-z.z*.58,z.z*1.16,z.z*1.16)}
 if(z.k=='sbBtl'){const v=u<.2?1.7*u/.2:1.7-(u-.2)*.4;g.globalAlpha=u>.75?(1-u)*4:1;g.translate(z.x,z.y-u*50);g.rotate(Math.sin(u*26)*.12*(1-u));g.scale(v,v);if(!z.c){z.c=document.createElement('canvas');z.c.width=200;z.c.height=240;Still.thumb(z.c,z.b.k,z.b.g)}g.drawImage(z.c,-100,-150)}
 if(z.k=='sbHoney'){const h=46*Math.min(1,u*6,(1-u)*6);g.fillStyle='#f0a51ed8';g.strokeStyle=INK;g.lineWidth=9;for(const y0 of[G+30,G+344]){g.beginPath();g.moveTo(-50,y0+10);for(let x=-50;x<=WW+50;x+=60)g.lineTo(x,y0-h+Math.sin(T*3+x*.02)*7);g.lineTo(WW+50,y0+10);g.closePath();g.stroke();g.fill()}}
 if(z.k=='sbWave'){g.globalAlpha=1-u;g.beginPath();g.arc(z.x,z.y,u*WW*.55,0,7);g.lineWidth=34;g.strokeStyle=INK;g.stroke();g.lineWidth=20;g.strokeStyle='#ffd23c';g.stroke();g.globalAlpha=1;g.translate(z.x,z.y);g.rotate(Math.sin(u*30)*.25);g.drawImage(sbIcon('bell'),-90,-90,180,180)}
 if(z.k=='sbBolt'){g.lineJoin='round';g.lineCap='round';for(const[w,c]of[[28,INK],[17,'#c8f04a'],[7,'#fff']]){g.beginPath();g.moveTo(z.x+z.p[0]*2,z.y-900);for(let i=1;i<6;i++)g.lineTo(z.x+z.p[i],z.y-900+i*160);g.lineTo(z.x,z.y);g.lineWidth=w*(1-u*.6);g.strokeStyle=c;g.stroke()}}
 g.restore()}};
