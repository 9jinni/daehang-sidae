// 함선 장비 표 (함교·업그레이드 창·채굴·정제가 함께 씀. 언리얼로 옮길 숫자도 여기)
// 엔진은 한 개씩 사서 계속 붙임(섞어도 됨). 처음 2개. 속도·선회는 붙은 엔진들의 평균에 개수 보너스. 값 = price × (지금 개수 - 1)
// 무기는 사서 갈아 끼움. 저장: voyage1.gear
const ENGINE_MAX=12
const ENGINES={
 std:{name:'STANDARD',speed:1,turn:1,fuel:1,price:4000,note:'Middle speed and turn'},
 racer:{name:'RACER',speed:1.4,turn:.7,fuel:1.2,price:7000,note:'Very fast, slow to turn'},
 agile:{name:'AGILE',speed:.75,turn:1.5,fuel:.85,price:7000,note:'Turns quick, flies slow'},
 master:{name:'MASTER',speed:1.3,turn:1.3,fuel:1,price:14000,note:'Fast and quick'}
}
// cool = 쏘는 간격(초), heat = 한 발 열(100이면 과열), dmg = 한 발(조각) 피해
const WEAPONS={
 laser:{name:'LASER',cool:.12,heat:7,dmg:1,price:0,note:'Quick shots, one rock'},
 scatter:{name:'SCATTER',cool:.36,heat:17,dmg:2,pellets:12,spread:120,range:2.6,price:12000,note:'Wide shot, only near'},
 missile:{name:'MISSILE',cool:.6,heat:28,dmg:6,speed:4,blast:.8,price:25000,note:'Flies straight, big blast'},
 homing:{name:'HOMING',cool:.32,heat:14,dmg:3,speed:4,blast:.14,price:45000,note:'Follows the rock'}
}
// 전함 몸: 긴 프레임. 뒤로 한 마디(len), 위로 한 층(deck)씩 돈으로 늘림. n번째 값 = base × n
// 한 마디·한 층마다 옆 칸 2개, 맨 위층에만 마디마다 위 칸 1개
const FRAME={len:{start:3,max:8,base:12000},decks:{start:1,max:3,base:40000}}
// 부품: at = 붙는 자리(s 옆, t 위, b 아래), 값 = base + step × 이미 붙은 개수(step 없으면 base), max = 최대 개수
const PARTS={
 hangar:{name:'HANGAR',at:'s',base:10000,max:9,note:'+1 place for a small ship'},
 cabin:{name:'CABIN',at:'s',base:8000,max:4,note:'Room for 1 more person'},
 cell:{name:'POWER CELL',at:'s',base:4000,step:1000,max:48,energy:200,note:'+200 max energy'},
 turret:{name:'TURRET',at:'t',base:8000,max:8,cool:2.4,dmg:1,note:'Shoots near rocks by itself'},
 gen:{name:'SHIELD CORE',at:'t',base:9000,max:8,hits:1,need:1,note:'+1 shield hit, needs 1 output'},
 cooler:{name:'COOLER',at:'t',base:7000,max:8,cool:.12,note:'Weapon cools 12% faster'},
 storage:{name:'ORE STORAGE',at:'b',base:3000,max:8,ore:50,note:'Carry 50 more ore'}
}
const HOLD=100   // 창고가 없을 때 전함이 싣는 광석 수(내리기 전까지 쌓이는 양)
const SELL_RATE=.5
const slotOrder=(a,b)=>{const k=s=>{const p=s.split(':').map(Number);return s[0]==='b'?2e6+p[1]:s[0]==='t'?1e6+p[1]:p[1]*1e4+p[2]*10+p[3]};return k(a)-k(b)}
// 지금 프레임의 모든 칸 이름: 아래층부터, 머리 쪽부터
const frameSlots=f=>{const r=[];for(let d=0;d<f.decks;d++)for(let i=0;i<f.len;i++)r.push(`s:${d}:${i}:0`,`s:${d}:${i}:1`);for(let i=0;i<f.len;i++)r.push('t:'+i);for(let i=0;i<f.len;i++)r.push('b:'+i);return r}
const partCount=(g,k)=>Object.values(g.frame.parts).filter(x=>x===k).length
const oreRoom=g=>HOLD+PARTS.storage.ore*partCount(g,'storage')
// 덩치 대가: 1 = 처음 배. 클수록 회전은 나누고 이동 에너지는 곱함
const shipWeight=g=>1+.04*(g.frame.len-3)+.08*(g.frame.decks-1)+.006*Object.keys(g.frame.parts).length
// energy = 채굴 한 번 나갈 때마다 드는 에너지
// 전투기는 선착장에서 기다리다 출격 명령(F)을 받을 때만 나감: sortie = 출격 한 번 에너지(한 대), stay = 나가 있는 초, rest = 돌아와 준비하는 초
const SMALL={
 miner:{name:'MINER',energy:80,ore:10,price:30000,note:'Digs by itself: +10 ore each trip'},
 fighter:{name:'FIGHTER',energy:0,sortie:20,stay:25,rest:20,cool:.9,dmg:1,price:20000,note:'Press F: it flies out and shoots rocks'},
 scout:{name:'SCOUT',energy:20,price:15000,note:'Finds stars sooner, more time to reach'}
}
const POWER_SELL=10   // 정제하다 가득 차서 남는 에너지 1을 파는 값(CR)
const HULL_FIX=100   // 선체 0일 때 응급 수리에 드는 에너지
// 보호막: hits = 막는 횟수, sec = 한 칸 다시 차는 시간(초), need = 먹는 출력
const SHIELDS={
 none:{name:'NO SHIELD',hits:0,sec:0,need:0,price:0,note:'All output cools the weapon'},
 light:{name:'LIGHT',hits:1,sec:7,need:3,price:10000,note:'One hit, comes back fast'},
 guard:{name:'GUARD',hits:2,sec:14,need:6,price:20000,note:'Good for all trips'},
 heavy:{name:'HEAVY',hits:4,sec:26,need:10,price:40000,note:'Four hits, slow and hungry'},
 burst:{name:'BURST',hits:2,sec:16,need:8,burst:1.3,price:45000,note:'A hit breaks rocks near us'}
}
// 코끝의 보호막 기계 단계: 한 단계마다 8% 빨리 차고, 3단계와 5단계에 막는 횟수 +1. n번째 값 = base × n
const SHIELD_UP={max:5,base:9000,fast:.08}
const shieldBonus=lv=>(lv>=3)+(lv>=5)
// 배터리: energy = 최대 에너지, output = 출력(보호막과 무기 냉각이 나눠 씀)
const BATTERIES={
 basic:{name:'BASIC',energy:1000,output:5,price:0,note:'Middle energy, low output'},
 tank:{name:'BIG TANK',energy:2000,output:4,price:20000,note:'Long trips, weak output'},
 turbo:{name:'TURBO',energy:800,output:11,price:25000,note:'Strong output, small tank'},
 fusion:{name:'FUSION',energy:1700,output:11,price:80000,note:'Big tank, strong output'}
}
const enginePrice=(g,k)=>ENGINES[k].price*Math.max(1,g.engines.length-1)
// 엔진 전체 힘: 2개가 보통. 하나 더 붙을 때마다 속도 +4%, 선회 +7%. 덩치는 속도를 절반만큼, 선회는 그대로 깎음
function engineOf(g){
 const n=g.engines.length,avg=k=>g.engines.reduce((s,e)=>s+ENGINES[e][k],0)/n,w=shipWeight(g)
 return{speed:avg('speed')*(1+.04*(n-2))/(1+(w-1)*.5),turn:avg('turn')*(1+.07*(n-2))/w,fuel:avg('fuel')*w*(1+.03*(n-2))}
}
// 속도와 배터리 효율: 같은 거리를 가도 빨리 날수록 많이 먹음. 속도 1 = 1배, 0.5 = 0.63배, 1.4 = 1.48배
const speedCost=s=>.5+.5*s*s
// 별 하나까지(보통 45칸) 전속력으로 갈 때: 드는 에너지, 걸리는 시간(초), 가득 찬 배터리로 갈 수 있는 횟수
function starTrip(g){
 const E=engineOf(g),use=45*E.fuel*speedCost(E.speed)
 return{use,sec:45/(1.6*E.speed),max:maxPower({gear:g}),trips:maxPower({gear:g})/use}
}
// 보호막 물건 + 위에 붙인 보호막 장치. 보호막 물건이 없어도 장치만으로 14초짜리 보호막이 생김
function shieldOf(g){const s=SHIELDS[g.shield],n=partCount(g,'gen');const hits=s.hits+n*PARTS.gen.hits,lv=g.shieldLv;return{...s,hits:hits?hits+shieldBonus(lv):0,need:s.need+n*PARTS.gen.need,sec:(s.sec||(n?14:0))*(1-SHIELD_UP.fast*lv)}}
// 균형: 출력이 보호막이 먹는 양보다 모자라면 그만큼 늦게 참. 남는 출력은 무기를 식힘(남는 출력 5 = 보통, 1마다 ±6%)
function balance(g){
 const s=shieldOf(g),out=BATTERIES[g.battery].output,spare=Math.max(0,out-s.need)
 return{out,need:s.need,spare,sec:s.hits?s.sec/Math.min(1,out/s.need):0,cool:1+.06*(spare-5)+PARTS.cooler.cool*partCount(g,'cooler')}
}
const readSave=()=>{try{return JSON.parse(localStorage.voyage1||'{}')||{}}catch{return {}}}
// 저장된 프레임 확인. 프레임이 없던 옛 저장은 사 둔 선착장 자리·선실을 부품으로 바꾸고, 모자라면 마디를 늘려 줌
function frameOf(g){
 const c=(n,F)=>Math.max(F.start,Math.min(F.max,n||F.start)),parts={}
 if(!g.frame){
  const have=[...Array(Math.max(0,Math.min(4,(g.dock||1)-1))).fill('hangar'),...Array(Math.max(0,Math.min(3,g.cabin||0))).fill('cabin')]
  const f={len:Math.max(3,Math.ceil(have.length/2)),decks:1};frameSlots(f).slice(0,have.length).forEach((s,i)=>parts[s]=have[i]);return{...f,parts}
 }
 const f={len:c(g.frame.len,FRAME.len),decks:c(g.frame.decks,FRAME.decks)},n={}
 for(const s of frameSlots(f)){const k=(g.frame.parts||{})[s];if(PARTS[k]&&PARTS[k].at===s[0]&&(n[k]=(n[k]||0)+1)<=PARTS[k].max)parts[s]=k}
 return{...f,parts}
}
function gearOf(v){
 const g=v.gear||{},own=new Set(['laser','none','basic',...(g.own||[])])
 // 단계로 사던 옛 저장(숫자) → 비슷한 물건으로 바꿔 줌
 const old={shield:['none','light','guard','heavy'][g.shield],battery:g.battery>0?'tank':'basic'}
 if(typeof g.shield==='number')own.add(old.shield);if(typeof g.battery==='number')own.add(old.battery)
 const pick=(k,set,base)=>{const id=typeof g[k]==='number'?old[k]:g[k];return own.has(id)&&set[id]?id:base}
 const frame=frameOf(g),count=k=>partCount({frame},k),dock=1+count('hangar'),fleet=['miner',...(g.fleet||[]).slice(1).filter(k=>SMALL[k])].slice(0,dock)
 // 엔진 하나만 고르던 옛 저장 → 그 엔진을 층마다 2개씩, 사 두고 안 쓰던 엔진도 하나씩 붙여 줌
 const main=ENGINES[g.engine]&&(g.own||[]).includes(g.engine)?g.engine:'std'
 let engines=Array.isArray(g.engines)?g.engines.filter(k=>ENGINES[k]):[...Array(2*frame.decks).fill(main),...['racer','agile','master'].filter(k=>k!==main&&(g.own||[]).includes(k))]
 engines=engines.slice(0,ENGINE_MAX);if(!engines.length)engines=['std']
 return{engines,weapon:own.has(g.weapon)&&WEAPONS[g.weapon]?g.weapon:'laser',own:[...own],frame,dock,fleet,battery:pick('battery',BATTERIES,'basic'),shield:pick('shield',SHIELDS,'none'),shieldLv:Math.max(0,Math.min(SHIELD_UP.max,g.shieldLv|0))}
}
const fleetCount=(g,k)=>g.fleet.filter(x=>x===k).length
// 부품 값, 뗄 때 돌려받는 돈(마지막 값의 절반)
const partPrice=(g,k,n=partCount(g,k))=>PARTS[k].base+(PARTS[k].step||PARTS[k].base)*n
const partBack=(g,k)=>partPrice(g,k,partCount(g,k)-1)*SELL_RATE
// 소형선 값: 같은 배를 살수록 절반씩 더 비쌈(처음 받은 채굴선은 안 셈). 팔면 마지막 값의 절반
const smallHave=(g,k)=>g.fleet.slice(1).filter(x=>x===k).length
const smallPrice=(g,k,n=smallHave(g,k))=>SMALL[k].price*(1+.5*n)
const smallBack=(g,k)=>smallPrice(g,k,smallHave(g,k)-1)*SELL_RATE
// 채굴 한 번에 배가 쓰는 기본 에너지: 큰 배일수록 많이 듦(부품 하나마다 3)
const shipBase=g=>30+3*Object.keys(g.frame.parts).length
const fleetEnergy=g=>g.fleet.reduce((s,k)=>s+SMALL[k].energy,0)
const maxPower=v=>{const g=gearOf(v);return BATTERIES[g.battery].energy+PARTS.cell.energy*partCount(g,'cell')}
const powerNow=v=>Math.min(maxPower(v),v.ev?v.power||0:Math.max(500,v.power||0))   // 처음 500
// 선원 고용(정비사·채굴사 등)은 없앰(사용자 결정 2026-12-23). 선실은 남음 = 몇 명 태우나. 옛 저장에 고용한 선원이 있으면 한 명 8,000씩 돌려주고 지움
{const v=readSave(),g=v.gear;if(g&&(g.hired||g.crew)){
 v.credits=(v.credits||0)+8000*(g.hired||[]).length;delete g.hired;delete g.crew;v.revision=(v.revision||0)+1;try{localStorage.voyage1=JSON.stringify(v)}catch{}}}
