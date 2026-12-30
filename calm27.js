// 덜 재촉하고, 첫 밤의 뱁새가 제 몫을 하게 (v27)
// ---------- "다음 모습" 구름: 시간마다 한 마리만, 잠깐, 같은 모습은 한 번만 ----------
const DREAM={wait:2,stay:4}; // 쉬는 때가 시작되고 뜨기까지의 초, 떠 있는 초
let D27=null;const dream27=L=>{const h=S.night+'/'+S.hour;if(!D27||D27.h!==h||D27.S!==S)D27={h,S,t:T,f:null};if(T<D27.t)D27.t=T;if(!D27.f){if(T-D27.t<DREAM.wait)return[];const z=S.dz=S.dz||{},f=L.find(f=>!z[f.id+':'+f.t.join('')]);if(!f)return[];D27.f=f;D27.t=T;z[f.id+':'+f.t.join('')]=1}
 return T-D27.t<DREAM.stay&&L.includes(D27.f)?[D27.f]:[]};
// 키울 수 있다는 작은 화살표와 무기 자리는 쉬는 때만 보여요
const calm27=()=>!N||N.clear>0;
// ---------- 첫 밤 배우기: 뱁새가 먼저 쏘고, 만두는 가까이 온 적만 막아요 ----------
const FIRST27={bab:200,dmg:1.6,cat:150}; // 배우는 동안 뱁새 사거리에 더하는 값, 첫 시간의 뱁새 힘과 만두 사거리
{const a=st;st=function(f,t){const s=a(f,t);if(!t&&S&&S.les!=null&&S.les<LES.length){if(f.k=='bab'){s.range+=FIRST27.bab;if(S.hour==0)s.dmg*=FIRST27.dmg}if(f.k=='cat'&&S.hour==0)s.range=Math.min(s.range,FIRST27.cat)}return s};
 let said=0;const b=kill;kill=function(e,by,o){b(e,by,o);if(e.dead&&by&&by.k=='bab'&&S.les!=null&&S.les<LES.length&&S.hour==0&&(by.kills==1||by.kills==4)&&!window.BOT){talk(by,by.kills==1?'맞혔다!':'내가 다 잡는다!');Snd.play('heart')}}}
