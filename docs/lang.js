// 언어와 옵션 창 (모든 화면이 함께 씀). 게임 코드는 영어로만 쓰고, 여기서 화면에 나온 영어를 사전으로 바꿔 보여 줌.
// 글씨를 새로 넣거나 고치면 lang-words.js 에도 한 줄 넣기. 빠진 글씨는 영어 그대로 나오고 LANG.miss 에 모임
// 사전 규칙: 영어|한국어|日本語|中文. # = 숫자(나온 순서대로), @ = 다른 낱말(이것도 번역됨). 대소문자는 상관없음
const LANG=(()=>{
 const NAMES={en:'English',ko:'한국어',ja:'日本語',zh:'中文'},COL={ko:1,ja:2,zh:3},NUM=/\d[\d,.]*\d|\d/g
 let cur='en';try{cur=NAMES[localStorage.lang]?localStorage.lang:'en'}catch{}
 const dict=new Map(),wild=[],miss=new Set(),esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 for(const l of LANG_WORDS.split('\n')){const w=l.split('|').map(s=>s.trim());if(w.length<4)continue
  if(w[0].includes('@'))wild.push([new RegExp('^'+esc(w[0]).replace(/@/g,'([^·→›|]+?)').replace(/#/g,'(\\d[\\d,.]*\\d|\\d)')+'$','i'),[...w[0].matchAll(/[@#]/g)].map(m=>m[0]),w])
  else dict.set(w[0].toUpperCase(),w)}
 const letters=/[A-Za-z]{2}|\ds\b/
 function one(t){
  if(!letters.test(t))return t
  const nums=[],hit=dict.get(t.replace(NUM,x=>(nums.push(x),'#')).toUpperCase());let i=0
  if(hit)return hit[COL[cur]].replace(/#/g,()=>nums[i++]??'')
  for(const [re,kind,w] of wild){const m=t.match(re);if(!m)continue
   const got={'@':[],'#':[]};kind.forEach((k,j)=>got[k].push(k==='@'?one(m[j+1]):m[j+1]));return w[COL[cur]].replace(/[@#]/g,k=>got[k].shift()??'')}
  // 통째로 없으면 가운뎃점·화살표 → 다른 기호 → 괄호·쌍점 → 숫자 순서로 잘라서 조각마다 찾음
  for(const re of [/(\s*[·　|›→◎▶□⚠✓]+\s*)/u,/(\s*[^\p{L}\p{N}\s'.,!?:()%+\-&#/…]+\s*)/u,/(\s*[:()/]\s*|\s+[-=+]\s+|^[+-]\s*)/,/(\s*[+-]?\d[\d,.]*%?\s*)/]){const p=t.split(re);if(p.length>1&&p.some(x=>x&&x!==t))return p.map((x,j)=>j%2?x:one(x)).join('')}
  if(t!=='CR'&&miss.size<500)miss.add(t);return t
 }
 let cache=new Map()
 function tr(s){
  if(cur==='en'||typeof s!=='string'||!letters.test(s))return s
  let o=cache.get(s);if(o===undefined){if(cache.size>4000)cache.clear();const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);o=m[1]+one(m[2].replace(/\s+/g,' '))+m[3];cache.set(s,o)}
  return o
 }
 // 화면의 글씨: 원래 영어를 기억해 두고 바꿈. 언어를 바꾸면 다시 열지 않고 그 자리에서 바뀜
 const src=new WeakMap(),SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1}
 function text(n){const p=n.parentElement;if(!p||SKIP[p.tagName.toUpperCase()]||p.closest('[translate=no]'))return
  const o=src.get(n);if(!o||n.data!==o[1])src.set(n,[n.data,n.data]);const s=src.get(n),t=tr(s[0]);s[1]=t;if(n.data!==t)n.data=t}
 function attrs(e){for(const a of ['title','aria-label']){const v=e.getAttribute(a);if(v===null)continue;const m=src.get(e)||{};src.set(e,m);if(!m[a]||m[a][1]!==v)m[a]=[v,v];const t=tr(m[a][0]);m[a][1]=t;if(v!==t)e.setAttribute(a,t)}}
 function walk(n){if(n.nodeType===3)return text(n);if(n.nodeType!==1||SKIP[n.tagName.toUpperCase()])return;attrs(n);for(let c=n.firstChild;c;c=c.nextSibling)walk(c)}
 let watching=false
 function start(){font();if(watching||cur==='en')return;watching=true;walk(document.documentElement)
  new MutationObserver(l=>{for(const m of l)if(m.type==='characterData')text(m.target);else if(m.type==='attributes')attrs(m.target);else m.addedNodes.forEach(walk)}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','aria-label']})}
 // 한·일·중 글씨는 픽셀 글꼴(monospace)로 작게 나오면 못 읽으므로 또렷한 글꼴로 바꿈
 const FONT={ko:"'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',system-ui,sans-serif",ja:"'Yu Gothic UI',Meiryo,'Hiragino Sans','Noto Sans JP',system-ui,sans-serif",zh:"'Microsoft YaHei UI','PingFang SC','Noto Sans SC',system-ui,sans-serif"}
 const css=document.createElement('style');function font(){css.textContent=cur==='en'?'':`html body,html body *{font-family:${FONT[cur]}!important}#go,#mode3{white-space:nowrap!important;padding-left:2px!important;padding-right:2px!important;font-size:12px!important}`;(document.head||document.documentElement).append(css);document.documentElement.lang=cur}
 // 캔버스에 그리는 글씨
 const C=CanvasRenderingContext2D.prototype;for(const f of ['fillText','strokeText','measureText']){const old=C[f];C[f]=function(s,...a){if(cur!=='en'&&this.font.includes('monospace'))this.font=this.font.replace('monospace',FONT[cur]);return old.call(this,tr(s),...a)}}
 function set(l){cur=l;try{localStorage.lang=l}catch{}cache.clear();start();font();walk(document.documentElement);dispatchEvent(new Event('langchange'))}
 // 옵션 창: data-options 단추로 엶
 let box=null
 function open(){
  if(box)return;box=document.createElement('div');box.id='options'
  box.innerHTML=`<style>#options{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:#010810c9;font:600 13px system-ui,sans-serif;color:#dff9ff}#options>div{width:380px;max-width:92vw;padding:14px 18px 18px;border:1px solid #7cf4ff;border-radius:10px;background:#061a28;box-shadow:0 0 30px #29cff455}
#options span,#options h3{all:unset}#options h3{display:block}#options header{all:unset;display:flex;align-items:center;justify-content:space-between;font-size:17px;font-weight:800;letter-spacing:.06em}#options h3{margin:12px 0 7px;font-size:12px;color:#8fdcec}
#options button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:11px 8px;border:1px solid #3f8ba6;border-radius:7px;background:#07202f;font-size:15px;font-weight:700}#options button:hover{border-color:#7cf4ff}#options button:focus-visible{outline:2px solid #fff}#options .on{border-color:#ffd36b;background:#5a3b12;color:#fff}
#options .close{padding:5px 11px;font-size:14px}#options .langs{display:grid;grid-template-columns:1fr 1fr;gap:8px}</style>
<div role=dialog aria-modal=true aria-label="OPTIONS"><header><span>OPTIONS</span><button class=close aria-label="Close">✕</button></header><h3>LANGUAGE</h3><div class=langs translate=no>${Object.entries(NAMES).map(([k,n])=>`<button data-l=${k} lang=${k}>${n}</button>`).join('')}</div></div>`
  const mark=()=>box.querySelectorAll('[data-l]').forEach(b=>{b.className=b.dataset.l===cur?'on':'';b.setAttribute('aria-pressed',b.dataset.l===cur)})
  box.onclick=e=>{const l=e.target.dataset?.l;if(l){set(l);mark()}else if(e.target===box||e.target.closest('.close'))close()}
  mark();document.body.append(box);box.querySelector('.on').focus()
 }
 function close(){if(!box)return;box.remove();box=null;document.activeElement?.blur?.()}
 addEventListener('click',e=>{if(e.target.closest?.('[data-options]')){e.preventDefault();open()}},true)
 // 옵션 창이 열려 있으면 키는 게임으로 가지 않음
 addEventListener('keydown',e=>{if(!box)return;e.stopImmediatePropagation();if(e.key==='Escape')close()},true)
 start()
 return{tr,set,open,close,miss,get now(){return cur},get opened(){return !!box}}
})()
