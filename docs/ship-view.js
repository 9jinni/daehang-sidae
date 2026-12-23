// 회색 더미 전함 그리기 (업그레이드 창). 긴 프레임에 상자가 붙는 모습. 언리얼에서는 상자만 진짜 모형으로 바꾸면 됨
// 칸 이름: 옆 = 's:층:마디:면'(면 0 = 보이는 쪽, 1 = 뒤쪽), 위 = 't:마디'(늘 맨 위층). 마디 0 = 머리 바로 뒤
const SHIP_TONE={hull:['#4a6b7d','#2f4a5a','#223846'],dark:['#2f4654','#1d303c','#15242e'],fire:['#d6fbff','#7ff6ff','#2fc6e6'],f_std:['#d6fbff','#7ff6ff','#2fc6e6'],f_racer:['#ffe2b8','#ffb057','#e07a1f'],f_agile:['#d8ffe0','#7dffb0','#2fbf77'],f_master:['#f3e4ff','#d09bff','#9a5fe0'],
 gun:['#8a7466','#6b4a38','#4c3326'],
 hangar:['#4f7ea3','#2f5f86','#214661'],cabin:['#a58a55','#86692f','#634c20'],cell:['#4c9484','#2a7060','#1d5246'],turret:['#a8705a','#884c36','#643625'],gen:['#7c7fc0','#5a5da0','#414478'],cooler:['#9fb7c2','#74909d','#546c78']}
// 엔진 종류별 길이. 개수별 줄 배치(아래 줄부터): 5개면 네 귀퉁이 + 가운데
const ENGINE_LONG={std:1,racer:1.45,agile:.72,master:1.25}
const ENGINE_ROWS=[[],[1],[2],[3],[2,2],[2,1,2],[3,3],[2,3,2],[3,2,3],[3,3,3],[3,4,3],[4,3,4],[4,4,4]]
function drawShip(g,o){
 const {len,decks,parts}=g.frame,L=46,D=34,W=680,H=205,long=len*L,k=.72+len*.05+(decks-1)*.1,flip=o.flip?1:0
 const cx=W/2-(k*8),cy=H/2+22+(decks-1)*13-len*.8
 let out=''
 const P=(x,y,z)=>(cx+(x-long/2)*.94-y*.5).toFixed(1)+','+(cy+(x-long/2)*.17+y*.3-z*.88).toFixed(1)
 const poly=(p,f,s)=>`<polygon points="${p.join(' ')}" fill="${f}" ${s||''}/>`
 const box=(x,y,z,l,w,h,c)=>{const [t,s,f]=SHIP_TONE[c],X=x+l,Y=y+w,Z=z+h
  return poly([P(x,Y,z),P(X,Y,z),P(X,Y,Z),P(x,Y,Z)],s)+poly([P(X,y,z),P(X,Y,z),P(X,Y,Z),P(X,y,Z)],f)+poly([P(x,y,Z),P(X,y,Z),P(X,Y,Z),P(x,Y,Z)],t)}
 const face=(x,z,l,h,Y,c)=>poly([P(x,Y,z),P(x+l,Y,z),P(x+l,Y,z+h),P(x,Y,z+h)],c,'stroke="none"')
 const group=(html,cls,slot)=>out+=`<g class="${cls||''}"${slot?` data-slot="${slot}"`:''}>${html}</g>`
 const ghost=(x,y,z,l,w,h)=>{const X=x+l,Y=y+w,Z=z+h;return poly([P(x,Y,z),P(X,Y,z),P(X,Y,Z),P(x,Y,Z)],'#29cff41c')+poly([P(x,y,Z),P(X,y,Z),P(X,Y,Z),P(x,Y,Z)],'#29cff42b')+poly([P(X,y,z),P(X,Y,z),P(X,Y,Z),P(X,y,Z)],'#29cff414')}
 const cls=(slot,has)=>(has?'part':'ghost')+(slot===o.sel?' sel':'')+(has&&has===o.hot?' hot':'')+(slot===o.fresh?(slot[0]==='t'?' drop':' clank'):'')
 // 격납고마다 안에 선 소형선 색(빨간 채굴선, 청록 전투기, 흰 정찰선)
 const bays=Object.keys(parts).filter(s=>parts[s]==='hangar').sort(slotOrder),shipIn=s=>({miner:'#d8412f',fighter:'#7ff6ff',scout:'#f2f7f9'})[g.fleet[1+bays.indexOf(s)]]
 // 뒤 엔진: 산 개수만큼. 새로 산 것이 가운데로 가게 가운데에서 먼 자리부터 채움
 const rows=ENGINE_ROWS[g.engines.length],ps=(g.engines.length>9?20:g.engines.length>4?23:26)*k,gap=ps+4,midZ=(decks-1)*D/2,spots=[]
 rows.forEach((c,r)=>{for(let i=0;i<c;i++)spots.push({y:(i-(c-1)/2)*gap,z:midZ+(r-(rows.length-1)/2)*gap})})
 spots.sort((a,b)=>Math.hypot(b.y,b.z-midZ)-Math.hypot(a.y,a.z-midZ)||b.y-a.y)
 g.engines.map((e,i)=>({e,i,...spots[i]})).sort((a,b)=>a.z-b.z||a.y-b.y).forEach(q=>{const l=50*k*ENGINE_LONG[q.e],y=q.y-ps/2,z=q.z-ps/2,s='e:'+q.i
  group(box(-l-24,y+3,z+3,10,ps-6,ps-6,'f_'+q.e)+box(-l-14,y,z,l,ps,ps,'hull')+box(-l*.45-14,y-1.5,z-1.5,l*.16,ps+3,ps+3,'dark')+face(-l-9,q.z-2,l*.4,4,y+ps,SHIP_TONE['f_'+q.e][1]),'part'+(s===o.sel?' sel':'')+(s===o.fresh?' push':o.fresh==='len'?' back':''),s)})
 const wide=Math.max(60*k,Math.max(...rows)*gap),tall=Math.max(22*k+(decks-1)*D,rows.length*gap);group(box(-14,-wide/2,midZ-tall/2,14,wide,tall,'dark'),o.fresh==='len'?'back':'')
 for(let n=len-1;n>=0;n--){const x=(len-1-n)*L
  for(let d=0;d<decks;d++){const z=d*D,A=[1,0].map(near=>({y:near?-40:12,s:`s:${d}:${n}:${near^flip}`})),up=o.fresh==='deck'&&d===decks-1?'drop':o.fresh==='len'&&n===len-1?'back':''
   A.forEach((a,q)=>{const kind=parts[a.s],Y=a.y+28;let h
    if(!kind)h=ghost(x+4,a.y,z-15,L-8,28,27)
    else{h=box(x+3,a.y,z-15,L-6,28,28,kind)
     if(q){if(kind==='hangar'){const c=shipIn(a.s);h+=face(x+8,z-12,L-16,20,Y,'#04101a');if(c)h+=face(x+13,z-9,L-26,9,Y,c)+face(x+18,z,L-36,4,Y,c)}
      if(kind==='cabin')for(let r=0;r<2;r++)for(let c=0;c<4;c++)h+=face(x+8+c*8,z-9+r*10,5,5,Y,'#ffe9a8')
      if(kind==='cell')for(let c=0;c<3;c++)h+=face(x+9+c*11,z-11,6,19,Y,'#7dffd8')}}
    if(q===0){group(h,cls(a.s,kind),a.s);group(box(x,-11,z-7,L,22,15,'dark')+box(x+4,-4,z+8,6,8,6,'dark'),up)}
    else group(h,cls(a.s,kind),a.s)})
   group(box(x,-12,z+14,L,24,4,'hull'),up)}
  const s='t:'+n,z=(decks-1)*D+18,kind=parts[s]
  group(!kind?ghost(x+6,-13,z,L-12,26,12):kind==='turret'?box(x+8,-14,z,26,28,10,'turret')+box(x+30,-8,z+4,26,4,4,'gun')+box(x+30,4,z+4,26,4,4,'gun')
   :kind==='gen'?box(x+7,-14,z,32,28,10,'gen')+box(x+13,-9,z+10,20,18,13,'gen')+box(x+20,-3,z+23,6,6,15,'fire')
   :box(x+6,-15,z,34,30,15,'cooler')+[0,1,2].map(c=>face(x+10+c*10,z+3,6,9,15,'#12222c')).join(''),cls(s,kind),s)}
 // 앞머리 = 함교. 두 번째 상자 = 무기, 코끝 = 보호막 기계
 const X=long,h=(decks-1)*D*.75
 group(box(X,-32*k,-14*k,28*k,64*k,28*k+h,'hull')+box(X+7*k,-13*k,14*k+h,18*k,26*k,10*k,'dark')+box(X+22*k,-10*k,17*k+h,4*k,20*k,5*k,'fire'))
 // 무기: 두 번째 상자 전체. 무기를 바꾸면 상자째 바뀜. 양옆 포신은 보호막 기계를 사이에 두고 뒤쪽 → 기계 → 앞쪽 순서로 그림
 const W0=g.weapon,wx=X+28*k,wl=26*k,wh=21*k+h*.5,wt=-12*k+wh,wc='part'+(o.hot==='weapon'?' hot':'')+(o.fresh==='weapon'?' drop':'')
 const body={laser:'hull',scatter:'gun',missile:'turret',homing:'gen'}[W0],near=(x,z,l,q,c)=>face(wx+x*k,-12*k+z*wh,l*k,q*wh,23*k,c)
 const barrel=y=>({laser:box(wx+wl,y,-4*k,26*k,5*k,5*k,'fire')+box(wx+wl,y-1.5*k,-5.5*k,8*k,8*k,8*k,'dark'),scatter:[-9,-1,7].map(z=>box(wx+wl,y-1*k,z*k,11*k,6*k,6*k,'dark')).join(''),missile:'',homing:box(wx+wl,y-1*k,-5*k,9*k,8*k,9*k,'dark')+box(wx+wl+9*k,y+1*k,-3*k,3*k,4*k,5*k,'fire')})[W0]
 const top=({laser:box(wx+5*k,-4*k,wt,18*k,8*k,5*k,'fire'),scatter:[-15,-4,7].map(y=>box(wx+4*k,y*k,wt,26*k,8*k,6*k,'dark')).join(''),missile:[-19,-6,7].map(y=>box(wx+3*k,y*k,wt,20*k,11*k,9*k,'hull')+box(wx+23*k,(y+2)*k,wt+2*k,9*k,7*k,5*k,'f_racer')).join(''),homing:box(wx+5*k,-11*k,wt,16*k,22*k,6*k,'dark')+box(wx+8*k,-7*k,wt+6*k,10*k,14*k,8*k,'fire')})[W0]
 const mark={laser:near(4,.3,18,.12,'#7ff6ff')+near(4,.6,18,.12,'#7ff6ff'),scatter:[4,11,18].map(x=>near(x,.25,4,.5,'#1c110c')).join(''),missile:[4,11,18].map(x=>near(x,.2,5,.25,'#ffb057')+near(x,.55,5,.25,'#ffb057')).join(''),homing:near(6,.25,14,.5,'#1b1d3a')+near(10,.4,6,.2,'#7ff6ff')}[W0]
 group(barrel(-20*k)+box(wx,-23*k,-12*k,wl,46*k,wh,body)+mark+top,wc,'w:0')
 // 보호막 기계: 꺼짐이면 어두움. 단계가 오를수록 고리가 늘고 길어짐
 const on=shieldOf(g).hits>0,lv=g.shieldLv,c=on?{none:'fire',light:'fire',guard:'f_agile',heavy:'f_master',burst:'f_racer'}[g.shield]:'dark'
 let m=box(X+54*k,-9*k,-10*k,8*k,18*k,16*k,'hull')
 for(let i=0;i<=lv;i++){const x=X+(62+i*6)*k,r=(8-i*.7)*k;m+=box(x,-3*k,-5*k,3*k,6*k,6*k,'dark')+box(x+3*k,-r,-2*k-r,3*k,r*2,r*2,c)}
 m+=box(X+(68+lv*6)*k,-2.5*k,-4.5*k,6*k,5*k,5*k,on?'fire':'dark')
 group(m,'part'+(o.hot==='shield'?' hot':'')+(o.fresh==='shield'?' clank':''),'h:0')
 const front=barrel(15*k);if(front)group(front,wc,'w:0')
 const shield=shieldOf(g).hits?`<ellipse cx="${W/2}" cy="${H/2}" rx="${long*.5+105*k}" ry="${46+len*4+decks*17}" transform="rotate(9 ${W/2} ${H/2})" fill="none" stroke="#7ff6ff" stroke-width="${o.hot==='shield'?2.5:1.2}" stroke-dasharray="14 6" opacity="${o.hot==='shield'?.9:.45}" pointer-events="none"/>`:''
 // 작은 배는 당겨서, 큰 배는 물러서서 봄(그래도 커지는 것은 보임)
 const zoom=1.4-.31*(len-3)/5-.23*(decks-1)/2,w=W/zoom,h2=H/zoom
 return `<svg class="ship" viewBox="${(W-w)/2} ${(H-h2)/2} ${w} ${h2}">${out}${shield}</svg>`
}
