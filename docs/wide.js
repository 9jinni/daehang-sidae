const screenGame=document.querySelector('iframe')
// 게임 화면 틀 = 휴대폰 가로 19.5:9 고정 (844×390, 요즘 휴대폰 기준). PC에서도 이 틀 안에 그리고 남는 곳은 여백.
const FRAME_W=844,FRAME_H=390
function layout(){
 const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight
 const vertical=h>w, width=Math.max(w,h),height=Math.min(w,h)
 const scale=Math.min(width/FRAME_W,height/FRAME_H)
 Object.assign(screenGame.style,{
   width:FRAME_W+'px',height:FRAME_H+'px',
   transform:'translate(-50%,-50%) rotate('+(vertical?90:0)+'deg) scale('+scale+')'
 })
}
layout()
addEventListener('resize',layout)
window.visualViewport?.addEventListener('resize',layout)
// Keyboard goes to the game page even before it has been clicked.
// 파일을 더블클릭해 열 때(file://)는 창끼리 직접 못 건드리므로 postMessage로 키를 넘김
screenGame.addEventListener('load',()=>{screenGame.focus();try{screenGame.contentWindow.focus()}catch(e){};freshen()})
// GitHub Pages는 파일을 10분 동안 저장해 둠 → 화면을 열 때 서버에 더 새 판이 있으면 받아서 다시 엶 (인터넷 주소로 열 때만)
const freshChecked=new Set()
async function freshen(){
 if(!/^https?:$/.test(location.protocol))return
 try{
  const doc=screenGame.contentDocument, url=screenGame.contentWindow.location.href.split('#')[0]
  if(!doc||freshChecked.has(url))return
  freshChecked.add(url)
  const head=await fetch(url,{method:'HEAD',cache:'no-store'})
  const lm=Date.parse(head.headers.get('last-modified')||'')
  if(lm>Date.parse(doc.lastModified)+1000){
   await fetch(url,{cache:'reload'})          // 저장해 둔 옛 판을 새 판으로 바꿔 둠
   screenGame.contentWindow.location.reload()
  }
 }catch(e){}
}
for(const type of ['keydown','keyup'])addEventListener(type,e=>{
 screenGame.contentWindow?.postMessage({wideKey:type,key:e.key,code:e.code,repeat:e.repeat},'*')
 if(e.key===' '||e.key.startsWith('Arrow'))e.preventDefault()
})
screenGame.src=(location.hash.startsWith('#m')||location.hash==='#assembly'?'repair-board.html':screenGame.dataset.page)+location.search+location.hash
