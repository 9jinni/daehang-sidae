// 함선 장비 표 (함교·업그레이드 창·채굴·정제가 함께 씀. 언리얼로 옮길 숫자도 여기)
// 처음 엔진의 속도 1, 선회 1 = "중간". 엔진·무기는 사서 갈아 끼움. 저장: voyage1.gear
const ENGINES={
 std:{name:'STANDARD',speed:1,turn:1,fuel:1,price:0,note:'Middle speed, middle turn'},
 racer:{name:'RACER',speed:1.4,turn:.7,fuel:1.2,price:20000,note:'Very fast, slow to turn'},
 agile:{name:'AGILE',speed:.75,turn:1.5,fuel:.85,price:20000,note:'Turns quick, flies slow'},
 master:{name:'MASTER',speed:1.3,turn:1.3,fuel:1,price:70000,note:'Fast and quick'}
}
// cool = 쏘는 간격(초), heat = 한 발 열(100이면 과열), dmg = 한 발(조각) 피해
const WEAPONS={
 laser:{name:'LASER',cool:.12,heat:7,dmg:1,price:0,note:'Quick shots, one rock'},
 scatter:{name:'SCATTER',cool:.36,heat:17,dmg:2,pellets:12,spread:120,range:2.6,price:12000,note:'Wide shot, only near'},
 missile:{name:'MISSILE',cool:.6,heat:28,dmg:6,speed:4,blast:.8,price:25000,note:'Flies straight, big blast'},
 homing:{name:'HOMING',cool:.32,heat:14,dmg:3,speed:4,blast:.14,price:45000,note:'Follows the rock'}
}
const CREW={
 engineer:{name:'ENGINEER',note:'Less break: 15% to 10%'},
 refiner:{name:'REFINER',note:'Ore money +10%'},
 miner:{name:'MINER',note:'Bomb robots +2'},
 pilot:{name:'PILOT',note:'Fly energy -15%'}
}
const CREW_PRICE=8000
// n번째 값 = base × n
const LEVELS={cabin:{max:3,base:10000}}
// 선착장: 자리 수만큼 소형선을 세움. 첫 자리 = 처음 받은 1인승 채굴선(못 팖). n번째로 늘리는 값 = base × n
const DOCK={start:1,max:5,base:15000},SELL_RATE=.5
// energy = 채굴 한 번 나갈 때마다 드는 에너지
// 전투기는 선착장에서 기다리다 출격 명령(F)을 받을 때만 나감: sortie = 출격 한 번 에너지(한 대), stay = 나가 있는 초, rest = 돌아와 준비하는 초
const SMALL={
 miner:{name:'MINER',energy:50,ore:10,price:40000,note:'Digs by itself: +10 ore each trip'},
 fighter:{name:'FIGHTER',energy:0,sortie:20,stay:25,rest:20,cool:.9,dmg:1,price:30000,note:'Press F: it flies out and shoots rocks'},
 scout:{name:'SCOUT',energy:20,price:20000,note:'Finds stars sooner, more time to reach'}
}
const HULL_FIX=100   // 선체 0일 때 응급 수리에 드는 에너지
// 보호막: hits = 막는 횟수, sec = 한 칸 다시 차는 시간(초), need = 먹는 출력
const SHIELDS={
 none:{name:'NO SHIELD',hits:0,sec:0,need:0,price:0,note:'All output cools the weapon'},
 light:{name:'LIGHT',hits:1,sec:7,need:3,price:10000,note:'One hit, comes back fast'},
 guard:{name:'GUARD',hits:2,sec:14,need:6,price:20000,note:'Good for all trips'},
 heavy:{name:'HEAVY',hits:4,sec:26,need:10,price:40000,note:'Four hits, slow and hungry'},
 burst:{name:'BURST',hits:2,sec:16,need:8,burst:1.3,price:45000,note:'A hit breaks rocks near us'}
}
// 배터리: energy = 최대 에너지, output = 출력(보호막과 무기 냉각이 나눠 씀)
const BATTERIES={
 basic:{name:'BASIC',energy:1000,output:5,price:0,note:'Middle energy, low output'},
 tank:{name:'BIG TANK',energy:2000,output:4,price:20000,note:'Long trips, weak output'},
 turbo:{name:'TURBO',energy:800,output:11,price:25000,note:'Strong output, small tank'},
 fusion:{name:'FUSION',energy:1700,output:11,price:80000,note:'Big tank, strong output'}
}
// 균형: 출력이 보호막이 먹는 양보다 모자라면 그만큼 늦게 참. 남는 출력은 무기를 식힘(남는 출력 5 = 보통, 1마다 ±6%)
function balance(g){
 const s=SHIELDS[g.shield],out=BATTERIES[g.battery].output,spare=Math.max(0,out-s.need)
 return{out,need:s.need,spare,sec:s.hits?s.sec/Math.min(1,out/s.need):0,cool:1+.06*(spare-5)}
}
const readSave=()=>{try{return JSON.parse(localStorage.voyage1||'{}')||{}}catch{return {}}}
function gearOf(v){
 const g=v.gear||{},lv=k=>Math.max(0,Math.min(LEVELS[k].max,g[k]||0)),own=new Set(['std','laser','none','basic',...(g.own||[])])
 // 단계로 사던 옛 저장(숫자) → 비슷한 물건으로 바꿔 줌
 const old={shield:['none','light','guard','heavy'][g.shield],battery:g.battery>0?'tank':'basic'}
 if(typeof g.shield==='number')own.add(old.shield);if(typeof g.battery==='number')own.add(old.battery)
 const pick=(k,set,base)=>{const id=typeof g[k]==='number'?old[k]:g[k];return own.has(id)&&set[id]?id:base}
 const dock=Math.max(DOCK.start,Math.min(DOCK.max,g.dock||1)),fleet=['miner',...(g.fleet||[]).slice(1).filter(k=>SMALL[k])].slice(0,dock)
 const cabin=lv('cabin'),hired=(g.hired||[]).filter(k=>CREW[k])
 return{engine:own.has(g.engine)&&ENGINES[g.engine]?g.engine:'std',weapon:own.has(g.weapon)&&WEAPONS[g.weapon]?g.weapon:'laser',own:[...own],dock,fleet,cabin,battery:pick('battery',BATTERIES,'basic'),shield:pick('shield',SHIELDS,'none'),hired,crew:(g.crew||[]).filter(k=>hired.includes(k)).slice(0,cabin)}
}
const fleetCount=(g,k)=>g.fleet.filter(x=>x===k).length
const fleetEnergy=g=>g.fleet.reduce((s,k)=>s+SMALL[k].energy,0)
const hasCrew=(v,k)=>gearOf(v).crew.includes(k)
const maxPower=v=>BATTERIES[gearOf(v).battery].energy
const powerNow=v=>Math.min(maxPower(v),v.ev?v.power||0:Math.max(500,v.power||0))   // 처음 500
