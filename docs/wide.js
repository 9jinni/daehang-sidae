const screenGame=document.querySelector('iframe')
function layout(){
 const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight
 const vertical=h>w, width=Math.max(w,h),height=Math.min(w,h)
 // Give the game its own landscape viewport, including touch and WebGL coordinates.
 const scale=Math.max(height/600,Math.min(1,width/580))
 const innerW=Math.round(width/scale),innerH=Math.min(600,Math.round(height/scale),Math.round(innerW/1.47))
 Object.assign(screenGame.style,{
   width:innerW+'px',height:innerH+'px',
   transform:'translate(-50%,-50%) rotate('+(vertical?90:0)+'deg) scale('+Math.min(width/innerW,height/innerH)+')'
 })
}
layout()
addEventListener('resize',layout)
window.visualViewport?.addEventListener('resize',layout)
screenGame.src=(location.hash.startsWith('#m')||location.hash==='#assembly'?'repair-board.html':screenGame.dataset.page)+location.search+location.hash
