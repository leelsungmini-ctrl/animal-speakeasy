// v38: 방 그림을 단계마다 새로. 4단계와 5단계도 저마다 제 그림이 있어요.
// 그림 이름: r_방이름+단계 글자('' | 2 | 3a | 3b | 3ax .. 3by | 3ax5 .. 3by5), 앞쪽 카운터와 탕은 f_방이름+('' | 2 | 3a | 3b | 3a4 | 3b4 | 3a5 | 3b5)
for(const r of['bar','brew','kitchen','stage','onsen','gym','shop','empty'])for(const v of['','2','3a','3b','3ax','3ay','3bx','3by','3ax5','3ay5','3bx5','3by5'])ART['r_'+r+v]=[0,0,560,300];
for(const r of['bar','onsen'])for(const v of['','2','3a','3b','3a4','3b4','3a5','3b5'])ART['f_'+r+v]=[0,100,560,212];
roomImg=k=>{const r=S.rooms[k],v=S.rlv[k]||'';return IMG['r_'+r+v]?'r_'+r+v:IMG['r_'+rv(k)]?'r_'+rv(k):'r_'+r};
frontImg=k=>{const r=S.rooms[k],v=S.rlv[k]||'',q=v.length>2?v.slice(0,2)+(v.length>3?5:4):v;return IMG['f_'+r+q]?'f_'+r+q:IMG['f_'+rv(k)]?'f_'+rv(k):'f_'+r};
ART.aftp=[350,20,300,290]; // 이야기 장면의 창틀과 커튼 (art/after.cjs)
