// 연주한 곡과 새 효과음 (v36). 소리 파일은 p/mus_*.js, p/fx36.js. 만드는 법은 저장소 밖 snd/ 폴더(songs.py, fx.py).
// 다 받기 전이나 못 받았을 때는 audio.js의 코드 소리가 대신 나와요.
const SND36={towns:['alley','harbor','sky','deep'],
 len:{alley:[36.923077,48.607595],harbor:[25.945946,34.285714],sky:[27.692308,33.488372],deep:[45.714286,60.952381]}, // 고리 길이(초)
 pad:.1,            // 파일 앞뒤에 더 들어 있는 길이
 mus:1,fx:.75,      // 크기
 trim:{pop:.75,glass:.65,wave:.65,win:.8,start:.8,hit:.8,nice:.85,pick:.8,no:.8}, // 효과음마다 따로
 boss:1.06,         // 대장이 나오면 이만큼 빨라져요
 fade:[.5,1.1]};    // 새 곡이 커지는 시간, 옛 곡이 작아지는 시간
let snd36=()=>{};
{const raw={},buf={},want={},M=SND36;let fxB=null,fxT=null,fxD=0,cur=null,failed={};
 const bin=b=>{const s=atob(b),n=s.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=s.charCodeAt(i);return u.buffer};
 const dec=(c,a)=>new Promise((ok,no)=>{const p=c.decodeAudioData(a,ok,no);if(p&&p.catch)p.catch(no)});
 snd36=(id,L,t)=>{raw[id]=[L,t]};
 async function get(id,f){if(want[id])return;want[id]=1;const c=Snd.ctx;try{if(!raw[id])await new Promise((ok,no)=>{const s=document.createElement('script');s.src=`p/${f}.js`+(window.VER?'?v='+VER:'');s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();no()};document.head.append(s)});
   const[L,t]=raw[id];delete raw[id];const B=[];for(const b of L)B.push(await dec(c,bin(b)));
   if(id=='fx'){const d=B[0].getChannelData(0);let i=0;while(i<4e4&&Math.abs(d[i])<.25)i++;fxD=i<4e4?i/B[0].sampleRate-.02:0;fxB=B[0];fxT=t}
   else{for(const k in buf)if(k!=id&&k!=(cur&&cur.id)){delete buf[k];want[k]=0}buf[id]=B}
  }catch(e){failed[id]=(failed[id]||0)+1;if(failed[id]<3)setTimeout(()=>{want[id]=0},8000)}}
 const ready=()=>typeof Load=='undefined'||!Load.st||Load.st.all; // 그림을 다 받은 뒤에 받아요
 Snd.hook.fx=n=>{const c=Snd.ctx;if(!c)return false;if(!fxB){if(ready())get('fx','fx36');return false}const L=fxT[n];if(!L)return false;const[a,d]=L[Math.random()*L.length|0],s=c.createBufferSource(),g=c.createGain();s.buffer=fxB;s.playbackRate.value=L.length>1?.95+Math.random()*.1:1;g.gain.value=M.fx*(M.trim[n]||1);s.connect(g);g.connect(Snd.out);s.start(c.currentTime,Math.max(0,a+fxD),d+.02);return true};
 const stop=(q,f)=>{const c=Snd.ctx,t=c.currentTime;q.g.gain.cancelScheduledValues(t);q.g.gain.setValueAtTime(q.g.gain.value,t);q.g.gain.linearRampToValueAtTime(0,t+f);try{q.s.stop(t+f+.05)}catch(e){}};
 const town=()=>{try{return started?TOWN:0}catch(e){return 0}};
 Snd.hook.mus=mode=>{const c=Snd.ctx,id=M.towns[town()]||'alley';if(!fxB&&ready())get('fx','fx36');const B=buf[id];if(!B){if(ready())get(id,'mus_'+id);if(cur&&cur.id!=id){stop(cur,M.fade[1]);cur=null}return false}
  const k=mode=='day'?0:1,rate=mode=='boss'?M.boss:1;if(cur&&cur.id==id&&cur.k==k){if(cur.r!=rate){cur.r=rate;cur.s.playbackRate.linearRampToValueAtTime(rate,c.currentTime+.8)}return true}
  if(cur)stop(cur,M.fade[1]);const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime;s.buffer=B[k];s.loop=true;s.loopStart=M.pad;s.loopEnd=M.pad+M.len[id][k];s.playbackRate.setValueAtTime(rate,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(M.mus,t+M.fade[0]);s.connect(g);g.connect(Snd.mus);s.start(t,M.pad);cur={id,k,s,g,r:rate};return true};
 M.st=()=>({fx:!!fxB,delay:fxD,cur:cur&&[cur.id,cur.k,cur.r],have:Object.keys(buf),failed})}
