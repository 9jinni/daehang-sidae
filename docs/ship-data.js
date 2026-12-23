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
const LEVELS={cabin:{max:3,base:10000},battery:{max:5,base:5000},shield:{max:3,base:8000}}
const SHIELD_SEC=15,HULL_FIX=100   // 보호막 한 칸 다시 차는 시간(초), 선체 0일 때 응급 수리에 드는 에너지
const readSave=()=>{try{return JSON.parse(localStorage.voyage1||'{}')||{}}catch{return {}}}
function gearOf(v){
 const g=v.gear||{},lv=k=>Math.max(0,Math.min(LEVELS[k].max,g[k]||0)),own=new Set(['std','laser',...(g.own||[])])
 const cabin=lv('cabin'),hired=(g.hired||[]).filter(k=>CREW[k])
 return{engine:own.has(g.engine)&&ENGINES[g.engine]?g.engine:'std',weapon:own.has(g.weapon)&&WEAPONS[g.weapon]?g.weapon:'laser',own:[...own],cabin,battery:lv('battery'),shield:lv('shield'),hired,crew:(g.crew||[]).filter(k=>hired.includes(k)).slice(0,cabin)}
}
const hasCrew=(v,k)=>gearOf(v).crew.includes(k)
const maxPower=v=>1000+200*gearOf(v).battery
const powerNow=v=>Math.min(maxPower(v),v.ev?v.power||0:Math.max(500,v.power||0))   // 처음 500
