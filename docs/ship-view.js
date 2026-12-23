// 회색 더미 전함 그리기 (업그레이드 창). 긴 프레임에 상자가 붙는 모습. 언리얼에서는 상자만 진짜 모형으로 바꾸면 됨
// 칸 이름: 옆 = 's:층:마디:면'(면 0 = 보이는 쪽, 1 = 뒤쪽), 위 = 't:마디'(늘 맨 위층). 마디 0 = 머리 바로 뒤
const SHIP_TONE={hull:['#4a6b7d','#2f4a5a','#223846'],dark:['#2f4654','#1d303c','#15242e'],fire:['#d6fbff','#7ff6ff','#2fc6e6'],gun:['#8a7466','#6b4a38','#4c3326'],
 hangar:['#4f7ea3','#2f5f86','#214661'],cabin:['#a58a55','#86692f','#634c20'],cell:['#4c9484','#2a7060','#1d5246'],turret:['#a8705a','#884c36','#643625'],gen:['#7c7fc0','#5a5da0','#414478'],cooler:['#9fb7c2','#74909d','#546c78']}
const ENGINE_LOOK={std:{pods:2,l:1,s:1},racer:{pods:3,l:1.5,s:.9},agile:{pods:4,l:.7,s:.75},master:{pods:3,l:1.25,s:1.1}}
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
 const cls=(slot,has)=>(has?'part':'ghost')+(slot===o.sel?' sel':'')+(slot===o.fresh?(slot[0]==='t'?' drop':' clank'):'')
 // 격납고마다 안에 선 소형선 색(빨간 채굴선, 청록 전투기, 흰 정찰선)
 const bays=Object.keys(parts).filter(s=>parts[s]==='hangar').sort(slotOrder),shipIn=s=>({miner:'#d8412f',fighter:'#7ff6ff',scout:'#f2f7f9'})[g.fleet[1+bays.indexOf(s)]]
 // 뒤 엔진: 층수만큼 위로도 쌓임
 const E=ENGINE_LOOK[g.engine],el=54*k*E.l,ps=22*k*E.s;let eng=''
 for(let d=0;d<decks;d++)for(let i=0;i<E.pods;i++){const y=(i-(E.pods-1)/2)*(ps+8)-ps/2,z=d*D-ps/2
  eng+=box(-el-10,y+3,z+3,10,ps-6,ps-6,'fire')+box(-el,y,z,el-12,ps,ps,'hull')}
 eng+=box(-14,-30*k,-11*k,14,60*k,22*k+(decks-1)*D,'dark');group(eng,o.fresh==='len'?'back':o.fresh==='engine'?'back':'')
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
 // 앞머리 = 함교. 무기는 코끝에 달림
 const X=long,h=(decks-1)*D*.75
 group(box(X,-32*k,-14*k,28*k,64*k,28*k+h,'hull')+box(X+7*k,-13*k,14*k+h,18*k,26*k,10*k,'dark')+box(X+22*k,-10*k,17*k+h,4*k,20*k,5*k,'fire')
  +box(X+28*k,-23*k,-12*k,26*k,46*k,21*k+h*.5,'hull')
  +({laser:box(X+54*k,-3*k,-6*k,34*k,6*k,6*k,'fire'),scatter:[-15,-3,9].map(y=>box(X+54*k,y*k,-6*k,16*k,8*k,8*k,'gun')).join(''),missile:[-17,5].map(y=>box(X+48*k,y*k,-9*k,24*k,13*k,13*k,'turret')).join(''),homing:box(X+54*k,-11*k,-9*k,16*k,22*k,14*k,'gen')+box(X+70*k,-5*k,-5*k,5*k,10*k,6*k,'fire')})[g.weapon])
 const shield=shieldOf(g).hits?`<ellipse cx="${W/2}" cy="${H/2}" rx="${long*.5+105*k}" ry="${46+len*4+decks*17}" transform="rotate(9 ${W/2} ${H/2})" fill="none" stroke="#7ff6ff" stroke-width="1.2" stroke-dasharray="14 6" opacity=".45" pointer-events="none"/>`:''
 // 작은 배는 당겨서, 큰 배는 물러서서 봄(그래도 커지는 것은 보임)
 const zoom=1.4-.31*(len-3)/5-.23*(decks-1)/2,w=W/zoom,h2=H/zoom
 return `<svg class="ship" viewBox="${(W-w)/2} ${(H-h2)/2} ${w} ${h2}">${out}${shield}</svg>`
}
