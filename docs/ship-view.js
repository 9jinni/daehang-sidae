// 회색 더미 전함 3D (WebGL, 외부 도구 없음). 끌면 360도 회전, 휠 = 가까이/멀리. 언리얼에서는 덩어리만 진짜 모형으로 바꾸면 됨
// 좌표: x = 앞(머리 쪽 +), y = 오른쪽 옆구리 +, z = 위. 칸 이름: 옆 's:층:마디:면'(0 = 오른쪽, 1 = 왼쪽), 위 't:마디', 아래 'b:마디', 엔진 'e:번호', 무기 'w:0', 보호막 기계 'h:0'
const TONE={hull:'#5b7e92',hull2:'#456577',dark:'#263a48',black:'#0a141c',hangar:'#3f7db0',cabin:'#b08a3c',cell:'#35907f',turret:'#b0624a',gen:'#7276c8',cooler:'#93adb9',storage:'#8f9e4f',gun:'#8a6a52',
 cyan:'#7ff6ff',orange:'#ffb057',green:'#7dffb0',violet:'#cf9bff',warm:'#ffe9a8',red:'#e0452f',white:'#f2f7f9'}
const ENGINE_LONG={std:1,racer:1.45,agile:.72,master:1.25},ENGINE_FIRE={std:'cyan',racer:'orange',agile:'green',master:'violet'}
const ENGINE_ROWS=[[],[1],[2],[3],[2,2],[2,1,2],[3,3],[2,3,2],[3,2,3],[3,3,3],[3,4,3],[4,3,4],[4,4,4]]   // 아래 줄부터. 5개면 네 귀퉁이 + 가운데
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)
// ── 배 만들기: 덩어리 목록 ──
function buildShip(g){
 const {len,decks,parts}=g.frame,L=46,D=34,long=len*L,k=.72+len*.05+(decks-1)*.1,A=[];let slot='',ghost=false
 const box=(x,y,z,l,w,h,c,o)=>A.push({t:'box',x,y,z,l,w,h,c,slot,ghost,...o})                       // o.f = 앞면 줄임, o.e = 빛남
 const cyl=(x,y,z,l,r,c,o)=>A.push({t:'cyl',x,y,z,l,r,r2:r,c,slot,ghost,...o})                       // 앞뒤로 누운 통, y·z = 가운데
 const can=(x,y,z,h,r,c,o)=>A.push({t:'can',x,y,z,h,r,r2:r,c,slot,ghost,...o})                       // 세운 통, x·y = 가운데
 const E={e:1}
 // 엔진: 새로 산 것이 가운데로 가게 먼 자리부터 채움
 const rows=ENGINE_ROWS[g.engines.length],ps=(g.engines.length>9?20:g.engines.length>4?23:26)*k,gap=ps+4,mid=(decks-1)*D/2,spots=[]
 rows.forEach((c,r)=>{for(let i=0;i<c;i++)spots.push({y:(i-(c-1)/2)*gap,z:mid+(r-(rows.length-1)/2)*gap})})
 spots.sort((a,b)=>Math.hypot(b.y,b.z-mid)-Math.hypot(a.y,a.z-mid)||b.y-a.y)
 g.engines.forEach((e,i)=>{const {y,z}=spots[i],l=50*k*ENGINE_LONG[e],r=ps/2,f=ENGINE_FIRE[e];slot='e:'+i
  cyl(-l-14,y,z,l,r*.92,'hull',{r2:r*.8});cyl(-l*.5-14,y,z,l*.16,r,'dark');cyl(-l-22,y,z,9,r*.95,'dark',{r2:r*.62});cyl(-l-23,y,z,2,r*.72,f,E);cyl(-l-40,y,z,17,r*.12,f,{r2:r*.6,e:1})
  for(const s of [-1,1])box(-l*.95-14,y+s*r*.8-1.5,z-1.5,l*.4,3,3,f,E)})
 slot=''
 const wide=Math.max(60*k,Math.max(...rows)*gap),tall=Math.max(24*k+(decks-1)*D,rows.length*gap);box(-14,-wide/2,mid-tall/2,14,wide,tall,'dark');box(-6,-wide*.4,mid-tall*.4,7,wide*.8,tall*.8,'hull2')
 // 프레임(뼈대)과 칸
 const bays=Object.keys(parts).filter(s=>parts[s]==='hangar').sort(slotOrder)
 for(let n=0;n<len;n++){const x=(len-1-n)*L
  for(let d=0;d<decks;d++){const z=d*D;slot=''
   box(x,-5,z-4,L,10,9,'hull2');for(const y of [-11,8])for(const q of [-10,12])box(x,y,z+q,L,3,3,'hull');box(x-1.5,-12,z-11,4,24,27,'dark')
   for(const side of [0,1]){slot=`s:${d}:${n}:${side}`;const kind=parts[slot],s=side?-1:1,Y=(a,w)=>s>0?a:-a-w,bx=(x0,a,z0,l,w,h,c,o)=>box(x+x0,Y(a,w),z+z0,l,w,h,c,o)
    if(!kind){ghost=true;bx(4,13,-14,L-8,26,26,'cyan');ghost=false;continue}
    if(kind==='hangar'){bx(3,12,-15,40,3,28,kind);bx(3,12,-15,40,28,3,kind);bx(3,12,10,40,28,3,kind);bx(3,12,-15,4,28,28,kind);bx(39,12,-15,4,28,28,kind);bx(8,39.2,8,30,1,1.5,'cyan',E)
     const v=g.fleet[1+bays.indexOf(slot)]
     if(v==='miner'){bx(12,18,-6,20,16,9,'red');bx(29,22,-4,6,8,6,'dark');for(const q of [13,27])for(const p of [17,31])bx(q,p,-12,3,3,7,'dark')}
     if(v==='fighter'){bx(10,24,-5,26,5,5,'cyan',{f:.3});bx(13,16,-4,9,21,2,'hull')}
     if(v==='scout'){bx(12,21,-5,20,10,6,'white',{f:.4});bx(17,25,1,3,3,6,'cyan',E)}}
    if(kind==='cabin'){bx(3,12,-15,40,27,28,kind);bx(6,15,13,34,20,3,'dark');for(let r=0;r<2;r++)for(let c=0;c<4;c++)bx(7+c*8.5,38.6,-9+r*11,5.5,1,6,'warm',E)}
    if(kind==='cell'){bx(3,12,-15,40,24,28,'dark');bx(3,12,-15,40,27,4,kind);bx(3,12,9,40,27,4,kind);for(let c=0;c<3;c++)can(x+11+c*12,s*34,z-11,20,4.5,'green',E)}}}
  slot='t:'+n;const z=(decks-1)*D+15,kind=parts[slot]
  if(!kind){ghost=true;box(x+6,-13,z,L-12,26,12,'cyan');ghost=false}
  else if(kind==='turret'){can(x+20,0,z,5,14,'dark');box(x+9,-11,z+5,22,22,10,kind,{f:.7});for(const y of [-6,6])cyl(x+30,y,z+10,24,2.2,'gun')}
  else if(kind==='gen'){can(x+23,0,z,6,17,'dark');can(x+23,0,z+6,9,14,kind,{r2:10});can(x+23,0,z+15,7,10,kind,{r2:4});can(x+23,0,z+22,13,2,'cyan',E)}
  else{box(x+6,-15,z,34,30,6,'dark');for(let c=0;c<6;c++)box(x+8+c*5.4,-14,z+6,2.6,28,12,kind)}
  slot='';if(kind)box(x+3,-12,z-1,L-6,24,1.5,'dark')
  // 아래 칸: 광물 창고(깔때기 통, 옆 창으로 광석이 보임)
  slot='b:'+n;const low=parts[slot]
  if(!low){ghost=true;box(x+5,-22,-39,L-10,44,21,'cyan');ghost=false}
  else{box(x+10,-12,-18,26,24,6,'dark');box(x+3,-26,-35,40,52,17,low);box(x+8,-20,-43,30,40,8,'dark');for(const s of [-1,1])for(let c=0;c<3;c++)box(x+7+c*11.5,s*26.3-.5,-31,9,1,9,'orange',E)}
  slot=''}
 // 앞머리: 첫 상자 = 함교, 두 번째 = 무기, 코끝 = 보호막 기계
 slot='';const X=long,h=(decks-1)*D*.75
 box(X,-32*k,-14*k,28*k,64*k,28*k+h,'hull',{f:.86});box(X+3*k,-14*k,13*k+h,19*k,28*k,10*k,'hull2',{f:.7});box(X+20*k,-9*k,16*k+h,3*k,18*k,4*k,'cyan',E);for(const s of [-1,1])box(X+4*k,s*31*k-1,2*k,16*k,2,2*k,'cyan',E)
 slot='w:0';const W=g.weapon,wx=X+28*k,wl=26*k,wh=21*k+h*.5,wt=-12*k+wh,wc={laser:'hull2',scatter:'gun',missile:'turret',homing:'gen'}[W]
 box(wx,-23*k,-12*k,wl,46*k,wh,wc,{f:.88})
 if(W==='laser'){for(const s of [-1,1]){cyl(wx+8*k,s*25*k,-2*k,26*k,4*k,'dark');cyl(wx+34*k,s*25*k,-2*k,24*k,2.2*k,'cyan',E)}box(wx+5*k,-4*k,wt,18*k,8*k,4*k,'cyan',E)}
 if(W==='scatter')for(const s of [-1,1])for(let i=0;i<3;i++)cyl(wx+10*k,s*(24+(i%2)*4)*k,(-8+i*7)*k,26*k,3*k,'dark')
 if(W==='missile')for(const y of [-14,0,14]){box(wx+2*k,(y-6)*k,wt,20*k,12*k,10*k,'hull2');cyl(wx+20*k,y*k,wt+5*k,9*k,4*k,'orange',{r2:.5,e:1})}
 if(W==='homing'){can(wx+13*k,0,wt,6*k,12*k,'dark');can(wx+13*k,0,wt+6*k,8*k,8*k,'violet',{r2:3*k,e:1});for(const s of [-1,1]){cyl(wx+16*k,s*24*k,-2*k,16*k,5*k,'dark');cyl(wx+32*k,s*24*k,-2*k,4*k,3*k,'violet',E)}}
 slot='h:0';const on=shieldOf(g).hits>0,lv=g.shieldLv,sc=on?{none:'cyan',light:'cyan',guard:'green',heavy:'violet',burst:'orange'}[g.shield]:'dark',nx=X+54*k
 cyl(nx,0,-2*k,8*k,11*k,'hull2',{r2:8*k});cyl(nx+8*k,0,-2*k,(10+lv*6)*k,3*k,'dark')
 for(let i=0;i<=lv;i++)cyl(nx+(10+i*6)*k,0,-2*k,3*k,(10-i*.9)*k,sc,on?E:{})
 cyl(nx+(18+lv*6)*k,0,-2*k,6*k,4*k,on?sc:'dark',{r2:.6*k,...(on?E:{})})
 const x0=-70*k,x1=nx+(24+lv*6)*k
 return{items:A,box:{x0,x1,zc:mid,size:x1-x0,tall:tall+30},shield:on?TONE[sc]:null}
}
// ── 화면에 그리기 ──
function shipScene(cv,on){
 const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false});if(!gl)return null
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram()
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p,n;attribute vec4 c;attribute float e;uniform vec3 eye,r,u,d,off;uniform vec2 f;varying vec4 v;uniform float flash;
 void main(){vec3 q=p+off-eye;float w=-dot(q,d);float l=.38+.42*max(0.,dot(n,normalize(d+u*.9-r*.5)))+.22*max(0.,n.z);v=vec4(mix(c.rgb*l,c.rgb,e)+flash,c.a);gl_Position=vec4(dot(q,r)*f.x,dot(q,u)*f.y,(w*4040.-320000.)/3960.,w);}`))
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}'));gl.linkProgram(pr);gl.useProgram(pr)
 const U={};for(const k of ['eye','r','u','d','off','f','flash'])U[k]=gl.getUniformLocation(pr,k);const at=['p','n','c','e'].map(k=>gl.getAttribLocation(pr,k))
 const buf=Array.from({length:10},()=>({b:gl.createBuffer(),n:0}))   // 0 덩어리 1 모서리 2·3 새로 붙는 것 4 빈칸 면 5 빈칸 선·보호막 6·7 가리킨 것(선·면) 8·9 끌고 있는 부품
 const cam=shipScene.cam||(shipScene.cam={yaw:.55,pitch:.38,zoom:1,spin:true});let S=null,G0=null,sel0=null,lift='',liftOff=[0,0,0],fresh='',t0=0,hover=null,raf=0,last=0
 const fill=(i,a)=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf[i].b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);buf[i].n=a.length/11}
 // 덩어리 하나를 면(tri)과 모서리(line)로
 const cross=(a,b,c)=>{const u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;return n.map(x=>x/l)}
 function mesh(q,T,G,col,lc){
  let rings
  if(q.t==='box'){const f=q.f||1,yc=q.y+q.w/2,zc=q.z,sq=(x,s)=>[[x,yc-q.w/2*s,zc],[x,yc+q.w/2*s,zc],[x,yc+q.w/2*s,zc+q.h*s],[x,yc-q.w/2*s,zc+q.h*s]];rings=[sq(q.x,1),sq(q.x+q.l,f)]}
  else{const N=14,R=(r,s)=>Array.from({length:N},(_,i)=>{const a=i/N*Math.PI*2,c=Math.cos(a)*r,d=Math.sin(a)*r;return q.t==='cyl'?[q.x+s*q.l,q.y+c,q.z+d]:[q.x+c,q.y+d,q.z+s*q.h]});rings=[R(q.r,0),R(q.r2,1)]}
  const [a,b]=rings,N=a.length,C=[0,1,2].map(i=>(a.reduce((s,p)=>s+p[i],0)+b.reduce((s,p)=>s+p[i],0))/(2*N)),e=q.e?1:0
  const tri=(p,s,t)=>{let n=cross(p,s,t);if(n[0]*(p[0]-C[0])+n[1]*(p[1]-C[1])+n[2]*(p[2]-C[2])<0)n=n.map(x=>-x);for(const v of [p,s,t])T.push(...v,...n,...col,e)}
  for(let i=0;i<N;i++){const j=(i+1)%N;tri(a[i],a[j],b[j]);tri(a[i],b[j],b[i]);if(i&&i<N-1){tri(a[0],a[i],a[i+1]);tri(b[0],b[i],b[i+1])}
   if(lc&&(q.t==='box'||lc[3]>.9)){const ln=(p,s)=>{for(const v of [p,s])G.push(...v,0,0,1,...lc,1)};ln(a[i],a[j]);ln(b[i],b[j]);if(q.t==='box')ln(a[i],b[i])}}
 }
 const inFresh=q=>fresh&&(q.slot===fresh||fresh==='weapon'&&q.slot==='w:0'||fresh==='shield'&&q.slot==='h:0'||fresh==='deck'&&(q.slot[0]==='t'||q.slot.startsWith(`s:${S.decks-1}:`))||fresh==='len'&&q.slot[0]==='e')
 function set(g,sel,fr){
  G0=g;sel0=sel;S={...buildShip(g),decks:g.frame.decks};fresh=fr||'';if(fresh)t0=performance.now();const B=Array.from({length:10},()=>[])
  for(const q of S.items){const s=q.slot&&q.slot===sel
   if(q.ghost){mesh(q,B[4],B[5],[...(s?[1,.7,.34]:[.16,.81,.96]),s?.4:.13],s?[1,.83,.42,1]:[.35,.87,1,.55]);continue}
   const f=lift&&q.slot===lift?8:inFresh(q)?2:0;mesh(q,B[f],B[f+1],[...rgb(TONE[q.c]),1],s?[1,.83,.42,1]:[.03,.08,.11,.9])}
  // 보호막: 배를 감싸는 줄 그물
  if(S.shield){const {x0,x1,zc,size,tall}=S.box,c=[...rgb(S.shield),.3],R=[size/2+26,78+tall*.12,tall/2+34],P=(a,b)=>[(x0+x1)/2+Math.cos(a)*Math.cos(b)*R[0],Math.sin(a)*Math.cos(b)*R[1],zc+Math.sin(b)*R[2]],ln=(p,s)=>{for(const v of [p,s])B[5].push(...v,0,0,1,...c,1)}
   for(let i=0;i<48;i++){const a=i/24*Math.PI,b=(i+1)/24*Math.PI;for(const q of [-.7,0,.7])ln(P(a,q),P(b,q));if(i<24)for(let m=0;m<4;m++)ln(P(m*Math.PI/4,a),P(m*Math.PI/4,b))}}
  B.forEach((a,i)=>fill(i,a));hover=null;fill(6,[]);fill(7,[]);render();if(fresh)kick()
 }
 const view=()=>{const {yaw:y,pitch:p}=cam,b=S.box,dist=1.36*(b.size*.95+110)/cam.zoom,d=[Math.sin(y)*Math.cos(p),Math.cos(y)*Math.cos(p),Math.sin(p)],c=[(b.x0+b.x1)/2,0,b.zc],w=cv.clientWidth||816,h=cv.clientHeight||240,f=Math.min(1,w*.31/h)/Math.tan(8*Math.PI/180)   // 화면이 높아져도 배가 옆 글씨를 덮지 않게
  return{d,r:[Math.cos(y),-Math.sin(y),0],u:[-Math.sin(p)*Math.sin(y),-Math.sin(p)*Math.cos(y),Math.cos(p)],eye:c.map((v,i)=>v+d[i]*dist+[Math.cos(y),-Math.sin(y),0][i]*.09*dist*w/(f*h)),f:[f*h/w,f]}}
 function render(){
  if(!S)return;const w=Math.round((cv.clientWidth||816)*2),h=Math.round((cv.clientHeight||240)*2);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const V=view(),q=fresh?Math.min(1,(performance.now()-t0)/600):1
  gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
  for(const k of ['eye','r','u','d'])gl.uniform3fv(U[k],V[k]);gl.uniform2fv(U.f,V.f)
  const go=(i,mode,off=[0,0,0],fl=0)=>{if(!buf[i].n)return;gl.bindBuffer(gl.ARRAY_BUFFER,buf[i].b);[3,3,4,1].reduce((o,n,j)=>{gl.enableVertexAttribArray(at[j]);gl.vertexAttribPointer(at[j],n,gl.FLOAT,false,44,o*4);return o+n},0);gl.uniform3fv(U.off,off);gl.uniform1f(U.flash,fl);gl.drawArrays(mode,0,buf[i].n)}
  // 새 부품은 바깥에서 날아와 철컥 붙고 번쩍임
  const m=q<.7?(1-q/.7)**2*110:0,fl=q>.68&&q<1?(1-q)*2.2:0,o=fresh[0]==='e'||fresh==='len'?[-m,0,0]:fresh==='shield'||fresh==='weapon'?[m,0,0]:fresh[0]==='s'&&fresh[1]===':'?[0,(fresh.endsWith('1')?-m:m),0]:[0,0,m]
  gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);go(0,gl.TRIANGLES);go(2,gl.TRIANGLES,o,fl);gl.disable(gl.POLYGON_OFFSET_FILL)
  go(8,gl.TRIANGLES,liftOff,.12);go(9,gl.LINES,liftOff);go(1,gl.LINES);go(3,gl.LINES,o);gl.depthMask(false);go(4,gl.TRIANGLES);go(5,gl.LINES);gl.disable(gl.DEPTH_TEST);go(7,gl.TRIANGLES);go(6,gl.LINES);gl.enable(gl.DEPTH_TEST);gl.depthMask(true)
  if(q>=1)fresh=''
 }
 function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
 function tick(t){raf=0;const dt=Math.min(.05,(t-last)/1000);last=t;if(cam.spin)cam.yaw+=dt*.25;render();if(cam.spin||fresh)raf=requestAnimationFrame(tick)}
 // 화면의 한 점에서 가장 가까운 칸 찾기
 function pick(px,py,skip){
  const b=cv.getBoundingClientRect(),V=view(),nx=((px-b.left)/b.width*2-1)/V.f[0],ny=(1-(py-b.top)/b.height*2)/V.f[1],D=[0,1,2].map(i=>-V.d[i]+V.r[i]*nx+V.u[i]*ny);let best=null,bt=1e9
  for(const q of S.items){if(skip&&q.slot===skip)continue;let lo,hi
   if(q.t==='box'){lo=[q.x,q.y,q.z];hi=[q.x+q.l,q.y+q.w,q.z+q.h]}else{const r=Math.max(q.r,q.r2);if(q.t==='cyl'){lo=[q.x,q.y-r,q.z-r];hi=[q.x+q.l,q.y+r,q.z+r]}else{lo=[q.x-r,q.y-r,q.z];hi=[q.x+r,q.y+r,q.z+q.h]}}
   let a=0,c=1e9;for(let i=0;i<3;i++){const p=(lo[i]-V.eye[i])/D[i],s=(hi[i]-V.eye[i])/D[i];a=Math.max(a,Math.min(p,s));c=Math.min(c,Math.max(p,s))}
   if(a<=c&&a<bt){bt=a;best=q.slot}}
  return best||null
 }
 function point(s){if(s===hover)return;hover=s;const has=Array.isArray(s)?x=>s.includes(x):x=>x===s;const T=[],G=[];if(s)for(const q of S.items)if(has(q.slot))mesh(q,T,G,[1,.9,.5,.2],[1,1,1,.95]);fill(6,G);fill(7,T);render()}
 // 부품을 잡고 끌기 = 옮기기(같은 종류의 칸에만), 다른 곳을 잡고 끌기 = 회전, 짧게 누르기 = 고르기, 두 손가락·휠 = 가까이/멀리
 const P=new Map();let moved=0,pinch=0,hold='',from=null,target=null
 const drop=()=>{if(lift){lift='';liftOff=[0,0,0];set(G0,sel0)}hold='';target=null}
 cv.onpointerdown=e=>{cam.spin=false;P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;pinch=0;drop();if(P.size===1){const s=pick(e.clientX,e.clientY);if(s&&on.canMove(s)){hold=s;from=[e.clientX,e.clientY]}}try{cv.setPointerCapture(e.pointerId)}catch{}}
 cv.onpointermove=e=>{const o=P.get(e.pointerId);if(!o){on.hover(pick(e.clientX,e.clientY),e);return}
  const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy)
  if(P.size>1){const [a,b]=[...P.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(l/pinch);pinch=l;return}
  if(hold){if(moved<=5)return;if(!lift){on.hover(null,e);lift=hold;set(G0,sel0)}
   // 화면에서 움직인 만큼 그 부품 깊이에서 같이 움직임. 놓을 수 있는 칸은 빛남
   const b=cv.getBoundingClientRect(),V=view(),q=S.items.find(q=>q.slot===lift),far=-[q.x,q.y,q.z].reduce((s,v,i)=>s+(v-V.eye[i])*V.d[i],0),a=(e.clientX-from[0])/b.width*2/V.f[0]*far,c=(from[1]-e.clientY)/b.height*2/V.f[1]*far
   liftOff=V.r.map((v,i)=>v*a+V.u[i]*c);const s=pick(e.clientX,e.clientY,lift);target=s&&s[0]===lift[0]&&/^[stb]:/.test(s)?s:null;point(target);render();return}
  if(moved>5){cam.yaw-=dx*.0095;cam.pitch=Math.max(-1.45,Math.min(1.45,cam.pitch+dy*.0095));on.hover(null,e);render()}}
 cv.onpointerup=e=>{const had=P.delete(e.pointerId),a=lift,b=target;drop();if(a){if(b)on.move(a,b);return}if(had&&moved<=5){const s=pick(e.clientX,e.clientY);if(s)on.pick(s,e)}}
 cv.onpointercancel=e=>{P.delete(e.pointerId);drop()};cv.onpointerleave=e=>{if(!P.size)on.hover(null,e)}
 const zoom=r=>{cam.zoom=Math.max(.7,Math.min(2.6,cam.zoom*r));render()}
 cv.onwheel=e=>{e.preventDefault();cam.spin=false;zoom(Math.exp(-e.deltaY*.0012))}
 addEventListener('resize',render);if(matchMedia('(prefers-reduced-motion: reduce)').matches)cam.spin=false
 return{set,point,pick,cam,render,kick,get scene(){return S}}
}
