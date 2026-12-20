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
screenGame.addEventListener('load',()=>{try{screenGame.contentWindow.focus()}catch(e){}})
for(const type of ['keydown','keyup'])addEventListener(type,e=>{
 try{screenGame.contentWindow.dispatchEvent(new KeyboardEvent(type,{key:e.key,code:e.code,repeat:e.repeat}))}catch(err){}
})
screenGame.src=(location.hash.startsWith('#m')||location.hash==='#assembly'?'repair-board.html':screenGame.dataset.page)+location.search+location.hash
