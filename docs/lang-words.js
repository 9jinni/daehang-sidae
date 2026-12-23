// 번역 사전: 영어|한국어|日本語|中文   (규칙은 lang.js 맨 위)
const LANG_WORDS=`
OPTIONS|옵션|オプション|选项
LANGUAGE|언어|言語|语言
CLOSE|닫기|閉じる|关闭
BRIDGE|함교|ブリッジ|舰桥
MINE|채굴|採掘|采矿
UNLOAD|짐 내리기|荷おろし|卸货
UNLOAD #|짐 내리기 #|荷おろし #|卸货 #
REFINE|정제|精製|精炼
REFINE #/#|정제 #/#|精製 #/#|精炼 #/#
REFINE FULL #/#|정제 가득 #/#|精製 満杯 #/#|精炼已满 #/#
UPGRADE|업그레이드|強化|升级
SHIP UPGRADE|함선 업그레이드|船の強化|飞船升级
MAP|지도|地図|地图
REPAIR|수리|修理|维修
STAR MAP|별 지도|星図|星图
SOL|태양|太陽|太阳
MERCURY|수성|水星|水星
VENUS|금성|金星|金星
EARTH|지구|地球|地球
YOU ARE HERE|지금 여기|現在地|你在这里
MARS|화성|火星|火星
JUPITER|목성|木星|木星
BACK|뒤로|戻る|返回
SAVING|아끼는 중|節約中|省电
STEADY|보통|ふつう|正常
NORMAL|보통|ふつう|正常
HUNGRY|많이 먹음|大食い|耗电
STOPPED|멈춤|停止|停机
STOP|멈춤|停止|停机
LOW|부족|不足|不足
ENERGY|에너지|エネルギー|能量
HULL|선체|船体|船体
SPARE|남음|余り|剩余
#S|#초|#秒|#秒
#D SHIP. DRAG TO TURN IT.|#D 함선. 끌어서 돌리기|#Dの船。ドラッグで回す|#D 飞船，拖动旋转
-# / S|-# / 초|-# / 秒|-# / 秒
-# / S SAVING|-#/초 절약|-#/秒 節約|-#/秒 省电
-# / S HUNGRY|-#/초 과소비|-#/秒 大食い|-#/秒 耗电
CLICK: SKIP >>|클릭: 건너뛰기 >>|クリック: スキップ >>|点击：跳过 >>
BACK TO SHIP >|배로 돌아가기 >|船に戻る >|返回飞船 >
TAKE OFF >|이륙 >|離陸 >|起飞 >
RIGHT HOLD: LASER|오른쪽 꾹: 레이저|右長押し: レーザー|按住右键：激光
LEFT HOLD: ARM|왼쪽 꾹: 로봇 팔|左長押し: アーム|按住左键：机械臂
GRAB GLOWING ORE, SKIP GRAY JUNK|빛나는 광석만 잡기, 회색은 무시|光る鉱石をつかみ、灰色は無視|抓发光矿石，别碰灰色废料
ORE OFF SCREEN = LOST|화면 밖으로 나가면 잃음|画面の外に出たら失う|飞出屏幕就丢失
SALVAGE|광석 정리|鉱石の仕分け|矿石分类
ORE, SPEED, MONEY, ENERGY|광석, 속도, 돈, 에너지|鉱石、速度、お金、エネルギー|矿石、速度、钱、能量
OH NO, SOMETHING BROKE! POWER #%.|이런, 고장 났어요! 출력 #%.|大変、故障だ! 出力 #%。|糟糕，坏了！功率 #%。
CAM|캠|カム|凸轮
CAM-#|카메라-#|カメラ-#|摄像头-#
OFF|꺼짐|停止|关闭
CRANK S|크랭크 S|クランク S|曲柄 S
CRANK L|크랭크 L|クランク L|曲柄 L
SPLIT|나누기|分ける|分开
CYCLE|왕복|往復|往复
STEPS|씩|ずつ|步
CORE TEMP|중심 온도|中心温度|核心温度
NO ORE. GO TO A GLOWING STAR AND MINE!|광석이 없어요. 빛나는 별로 가서 캐세요!|鉱石がない。光る星へ行って掘ろう!|没有矿石，去发光的星星采矿！
SWING RATCHET SWING|흔들기 · 래칫 흔들기|揺れ · ラチェット 揺れ|摆动 · 棘轮 摆动
SWING ROCKER SWING|흔들기 · 로커 흔들기|揺れ · ロッカー 揺れ|摆动 · 摇杆 摆动
NO ROOM|자리 없음|空きなし|没有位置
DRAG TO TURN THE SHIP. PICK A PART ON THE RIGHT TO TRY IT.|끌면 배가 돌아가요. 오른쪽에서 부품을 골라 끼워 보세요.|ドラッグで船が回る。右のパーツを選んで試そう。|拖动旋转飞船，在右侧选部件试装。
LIGHT SPEED|빛의 속도|光速|光速
ALT|고도|高度|高度
ALT #|고도 #|高度 #|高度 #
ALT -#|고도 -#|高度 -#|高度 -#
HITS|맞힘|命中|命中
READY|준비됨|準備OK|就绪
LOCKED|조준됨|ロック|已锁定
HOT! COOLING|과열! 식히는 중|過熱! 冷却中|过热！冷却中
SHIELD|보호막|シールド|护盾
MOUSE AIM|마우스 조준|マウス 照準|鼠标 瞄准
CLICK FIRE|클릭 발사|クリック 発射|点击 开火
W/S SPEED|W/S 속도|W/S 速度|W/S 速度
A/D TURN|A/D 회전|A/D 旋回|A/D 转向
SPACE FIRE|스페이스 발사|スペース 発射|空格 开火
REINA|레이나|レイナ|蕾娜
REINA:|레이나:|レイナ:|蕾娜：
RADIO|무전|無線|通讯
REINA RADIO|레이나 무전|レイナの無線|蕾娜通讯
NAVIGATOR|항해사|航海士|领航员
PLANET SHARD|행성 조각|惑星のかけら|行星碎片
SPACE ISLE|우주 섬|宇宙の島|太空岛
OLD WRECK|낡은 난파선|古い難破船|旧残骸
ENERGY IS LOW! REFINE ORE TO GET MORE.|에너지가 부족해요! 광석을 정제해서 채우세요.|エネルギーが少ない! 鉱石を精製して補給して。|能量不足！精炼矿石来补充。
NO ENERGY! WE CAN ONLY FLY SLOWLY.|에너지가 없어요! 천천히만 날 수 있어요.|エネルギー切れ! ゆっくりしか飛べない。|没有能量了！只能慢慢飞。
CAPTAIN! A GLOWING SIGNAL! FLY TO IT BEFORE IT FADES!|선장님! 빛나는 신호예요! 사라지기 전에 가요!|船長! 光る信号です! 消える前に向かって!|船长！有发光信号！趁它消失前飞过去！
SIGNAL LOST… TOO SLOW.|신호가 사라졌어요… 늦었네요.|信号が消えた…遅かった。|信号消失了……太慢了。
WE ARE HERE! SEND OUT THE MINING SHIP!|도착했어요! 채굴선을 내보내요!|到着! 採掘船を出して!|到了！派出采矿船！
CAPTAIN, ROCKS AHEAD! AIM AND PRESS SPACE TO FIRE!|선장님, 앞에 운석이에요! 조준하고 스페이스로 쏘세요!|船長、前方に隕石! 狙ってスペースで発射!|船长，前方有陨石！瞄准后按空格开火！
HIT! NICE.|명중! 좋아요.|命中! いいね。|命中！漂亮。
ONE MORE DOWN!|하나 더 부쉈어요!|もう一つ撃破!|又打掉一个！
CLEAN SHOT, CAPTAIN.|깔끔해요, 선장님.|お見事、船長。|打得好，船长。
CRASH! THE HULL GOT HIT.|쾅! 선체가 맞았어요.|ドカン! 船体に当たった。|撞上了！船体受损。
OUCH, A BIG ONE HIT US!|아야, 큰 게 부딪혔어요!|痛い、大きいのが当たった!|哎哟，被大块撞到了！
CAREFUL, THE HULL IS GETTING WEAK.|조심해요, 선체가 약해지고 있어요.|気をつけて、船体が弱っている。|小心，船体越来越弱了。
WEAPON IS TOO HOT! LET IT COOL.|무기가 너무 뜨거워요! 식혀 주세요.|武器が熱すぎる! 冷まして。|武器过热！让它冷却。
FIGHTERS, COME BACK!|전투기, 돌아와!|戦闘機、戻れ!|战斗机，返航！
FIGHTERS NEED # MORE SECONDS.|전투기는 #초 더 쉬어야 해요.|戦闘機はあと#秒必要。|战斗机还需要#秒。
NOT ENOUGH ENERGY TO LAUNCH.|출격할 에너지가 부족해요.|発進するエネルギーが足りない。|能量不够，无法出击。
FIGHTERS, GO GO GO!|전투기, 모두 출격!|戦闘機、全機発進!|战斗机，全体出击！
FIGHTER, GO!|전투기 출격!|戦闘機、発進!|战斗机，出击！
FIGHTERS ARE COMING HOME.|전투기가 돌아오고 있어요.|戦闘機が帰ってくる。|战斗机正在返航。
FIGHTERS ARE READY! PRESS F.|전투기 준비 끝! F를 누르세요.|戦闘機の準備完了! Fを押して。|战斗机就绪！按 F。
LAUNCH FIGHTER [F]|전투기 출격 [F]|戦闘機発進 [F]|战斗机出击 [F]
LAUNCH FIGHTERS ×# [F] ⚡#|전투기 ×# 출격 [F] ⚡#|戦闘機 ×# 発進 [F] ⚡#|战斗机 ×# 出击 [F] ⚡#
LAUNCH FIGHTER [F] ⚡#|전투기 출격 [F] ⚡#|戦闘機発進 [F] ⚡#|战斗机出击 [F] ⚡#
COME BACK [F] · #S|돌아오기 [F] · #초|帰還 [F] · #秒|返航 [F] · #秒
FIGHTER REST · #S|전투기 휴식 · #초|戦闘機 休憩 · #秒|战斗机休整 · #秒
SHIELD HELD! # LEFT.|보호막이 막았어요! #번 남음.|シールドが防いだ! 残り#。|护盾挡住了！剩#次。
SHIELD IS DOWN! BE CAREFUL.|보호막이 꺼졌어요! 조심해요.|シールドが切れた! 気をつけて。|护盾没了！小心。
HULL BROKE! THE FIX TAKES # ENERGY.|선체가 부서졌어요! 고치는 데 에너지 #이 들어요.|船体が壊れた! 修理にエネルギー#使う。|船体坏了！修理要用#能量。
# LS|# 광초|# 光秒|# 光秒
SHIP|함선|船|飞船
POWER|동력|動力|动力
FIGHT|전투|戦闘|战斗
TEAM|팀|チーム|队伍
BATTERY|배터리|バッテリー|电池
SPEED|속도|速度|速度
TURN|회전|旋回|转向
FLY TO A STAR|별까지|星まで|到星星
ENERGY FOR IT|드는 에너지|使うエネルギー|所需能量
FULL TANK|가득 채우면|満タンで|满电可飞
# STARS|별 #개|星 #個|#颗星
PARTS|부품|パーツ|部件
LEFT|왼쪽|左|左
RIGHT|오른쪽|右|右
ENGINE|엔진|エンジン|引擎
WEAPON|무기|武器|武器
SHIPS|소형선|小型船|小型船
CREW|승무원|乗員|船员
HANGAR|격납고|格納庫|机库
CABIN|선실|船室|船舱
POWER CELL|전지|電池|电池组
TURRET|포탑|砲塔|炮塔
SHIELD CORE|보호막 장치|シールド装置|护盾核心
COOLER|냉각기|冷却器|冷却器
+# PLACE FOR A SMALL SHIP|소형선 자리 +#|小型船の場所 +#|小型船位 +#
+# SEAT FOR THE CREW|승무원 자리 +#|乗員の席 +#|船员座位 +#
+# MAX ENERGY|최대 에너지 +#|最大エネルギー +#|最大能量 +#
SHOOTS NEAR ROCKS BY ITSELF|가까운 운석을 알아서 쏨|近い隕石を自動で撃つ|自动射击附近陨石
+# SHIELD HIT, NEEDS # OUTPUT|보호막 +#번, 출력 # 사용|シールド +#回、出力#使用|护盾 +#次，用#输出
WEAPON COOLS #% FASTER|무기가 #% 빨리 식음|武器が#%早く冷える|武器冷却快#%
LONGER|더 길게|長くする|加长
HIGHER|더 높게|高くする|加高
+# PART OF FRAME|뒤로 #마디 늘림|後ろに#区画追加|向后加#节
+# FRAME ON TOP|위로 #층 올림|上に#段追加|向上加#层
THE SHIP IS LONGER NOW!|배가 길어졌어요!|船が長くなった!|飞船变长了！
A NEW FRAME IS ON TOP!|위층이 생겼어요!|上の段ができた!|上面多了一层！
TAKE OFF @|@ 떼기|@を外す|拆下@
TAKE OFF|떼기|外す|拆下
SELL A SMALL SHIP FIRST|먼저 소형선을 파세요|先に小型船を売って|先卖一艘小型船
IN USE|쓰는 중|使用中|使用中
USE|쓰기|使う|使用
SURE?|정말?|本当に?|确定？
MAX #|최대 #|最大 #|最多 #
MAX|최대|最大|最大
LAST ENGINE|마지막 엔진|最後のエンジン|最后一台引擎
NO ROOM. MAKE THE SHIP LONGER|자리가 없어요. 배를 늘리세요|空きがない。船を長くして|没有位置了，请加长飞船
@ IS ON THE SHIP!|@ 장착 완료!|@を付けた!|@已装上！
@ IS ON THE SHIP.|@ 장착 완료.|@を付けた。|@已装上。
@ IS OFF.|@ 떼어 냈어요.|@を外した。|@已拆下。
@ BOUGHT AND READY!|@ 샀어요! 바로 쓸 수 있어요.|@を買った! すぐ使える。|已买下@，可以用了！
@ ENGINE ADDED!|@ 엔진을 붙였어요!|@エンジンを付けた!|装上了@引擎！
@ ENGINE IS OFF.|@ 엔진을 떼어 냈어요.|@エンジンを外した。|@引擎已拆下。
@ ENGINE|@ 엔진|@エンジン|@引擎
@ SOLD.|@ 팔았어요.|@を売った。|@已卖出。
@ IS IN THE HANGAR!|@ 격납고에 들어왔어요!|@が格納庫に入った!|@已进机库！
@ TAKES A REST.|@ 쉬러 갔어요.|@は休憩中。|@去休息了。
@ IS BACK!|@ 돌아왔어요!|@が戻った!|@回来了！
WELCOME, @!|반가워요, @!|ようこそ、@!|欢迎，@！
STANDARD|표준|標準|标准
RACER|레이서|レーサー|竞速
AGILE|날쌘|軽快|灵巧
MASTER|마스터|マスター|大师
MIDDLE SPEED AND TURN|속도와 회전이 보통|速度も旋回もふつう|速度转向都中等
VERY FAST, SLOW TO TURN|아주 빠름, 회전은 느림|とても速い、旋回は遅い|非常快，转向慢
TURNS QUICK, FLIES SLOW|회전이 빠름, 속도는 느림|旋回が速い、飛行は遅い|转向快，飞得慢
FAST AND QUICK|속도와 회전 모두 빠름|速度も旋回も速い|速度转向都快
SPEED #|속도 #|速度 #|速度 #
TURN #|회전 #|旋回 #|转向 #
BASIC|기본|基本|基本
BIG TANK|큰 탱크|大型タンク|大电池
TURBO|터보|ターボ|涡轮
FUSION|핵융합|核融合|聚变
MIDDLE ENERGY, LOW OUTPUT|에너지 보통, 출력 낮음|エネルギー中、出力低|能量中等，输出低
LONG TRIPS, WEAK OUTPUT|멀리 감, 출력 약함|長旅向き、出力弱|航程远，输出弱
STRONG OUTPUT, SMALL TANK|출력 강함, 용량 작음|出力強、容量小|输出强，容量小
BIG TANK, STRONG OUTPUT|용량 크고 출력 강함|大容量で出力強|容量大，输出强
ENERGY #|에너지 #|エネルギー #|能量 #
OUTPUT #|출력 #|出力 #|输出 #
OUTPUT|출력|出力|输出
LASER|레이저|レーザー|激光
SCATTER|산탄|散弾|散弹
MISSILE|미사일|ミサイル|导弹
HOMING|유도탄|誘導弾|追踪弹
QUICK SHOTS, ONE ROCK|빠른 연사, 하나씩|連射、一つずつ|射速快，单个目标
WIDE SHOT, ONLY NEAR|넓게 퍼짐, 가까이만|広範囲、近くだけ|范围广，仅近处
FLIES STRAIGHT, BIG BLAST|곧게 날아가 크게 폭발|まっすぐ飛んで大爆発|直线飞行，大爆炸
FOLLOWS THE ROCK|운석을 따라감|隕石を追う|追踪陨石
POWER #|위력 #|威力 #|威力 #
RATE #|연사 #|連射 #|射速 #
SHIELD MACHINE|보호막 기계|シールド装置本体|护盾机
SHIELD MACHINE · LEVEL #|보호막 기계 · #단계|シールド装置本体 · Lv #|护盾机 · #级
PICK A SHIELD FIRST|먼저 보호막을 고르세요|先にシールドを選んで|请先选护盾
+# HIT, FILLS FASTER|+#번 막음, 더 빨리 참|+#回防ぐ、早く回復|多挡#次，恢复更快
FILLS #% FASTER|#% 빨리 참|#%早く回復|恢复快#%
LEVEL # / #|#단계 / #|Lv # / #|#级 / #
LEVEL UP|단계 올리기|レベルアップ|升级
SHIELD MACHINE IS LEVEL #!|보호막 기계가 #단계가 됐어요!|シールド装置がLv #に!|护盾机升到#级！
NO SHIELD|보호막 없음|シールドなし|无护盾
LIGHT|가벼운 보호막|軽量|轻型
GUARD|방패|ガード|守卫
HEAVY|두꺼운 보호막|重装|重型
BURST|폭발 보호막|バースト|爆裂
ALL OUTPUT COOLS THE WEAPON|출력을 모두 무기 냉각에|出力は全部武器の冷却へ|输出全用于武器冷却
ONE HIT, COMES BACK FAST|한 번 막고 빨리 다시 참|一回防ぎ、すぐ回復|挡一次，恢复快
GOOD FOR ALL TRIPS|어디서나 쓸 만함|どこでも使える|适合所有航行
FOUR HITS, SLOW AND HUNGRY|네 번 막음, 느리고 많이 먹음|四回防ぐ、遅くて大食い|挡四次，慢且耗电
A HIT BREAKS ROCKS NEAR US|맞으면 가까운 운석이 부서짐|当たると近い隕石が砕ける|被撞时击碎附近陨石
HITS #|막기 #번|防御 #回|抵挡 #次
# HITS|#번|#回|#次
NEEDS #|출력 # 사용|出力 #使用|需输出 #
- SHIELD|- 보호막|- シールド|- 护盾
, REFILL|, 다시 차는 시간|、回復|，恢复
WEAPON COOLING|무기 냉각|武器の冷却|武器冷却
#S (SLOW)|#초 (느림)|#秒 (遅い)|#秒（慢）
OFF. BUY A SHIELD|꺼짐. 보호막을 사세요|停止中。シールドを買って|未启动，请买护盾
MINER|채굴선|採掘船|采矿船
FIGHTER|전투기|戦闘機|战斗机
SCOUT|정찰선|偵察船|侦察船
@ IS INSIDE|@이 들어 있음|@が入っている|里面是@
NO SHIP INSIDE|비어 있음|空き|里面没有船
DIGS BY ITSELF: +# ORE EACH TRIP|알아서 캠: 갈 때마다 광석 +#|自動で掘る: 毎回鉱石+#|自动采矿：每趟矿石+#
PRESS F: IT FLIES OUT AND SHOOTS ROCKS|F를 누르면 출격해 운석을 쏨|Fで発進して隕石を撃つ|按 F 出击射击陨石
FINDS STARS SOONER, MORE TIME TO REACH|별을 빨리 찾고 여유 시간이 늘어남|星を早く見つけ、余裕が増える|更早发现星星，时间更充裕
LAUNCH ENERGY #|출격 에너지 #|発進エネルギー #|出击能量 #
TRIP ENERGY #|채굴 에너지 #|採掘エネルギー #|出航能量 #
+# PLACE|자리 +#|場所 +#|位置 +#
+# SEAT|좌석 +#|席 +#|座位 +#
HANGAR FOR ONE SMALL SHIP|소형선 한 대용 격납고|小型船1隻用の格納庫|停一艘小型船的机库
CABIN FOR ONE CREW|승무원 한 명용 선실|乗員1人用の船室|住一名船员的船舱
NO PLACE|자리 없음|場所なし|没有位置
NO SEAT|좌석 없음|席なし|没有座位
SELL @|@ 팔기|@を売る|卖出@
ONE SHIP LEAVES|한 대를 내보냄|1隻手放す|卖掉一艘
ENGINEER|정비사|整備士|工程师
REFINER|정제사|精製士|精炼师
DIGGER|채굴사|採掘士|矿工
PILOT|조종사|操縦士|飞行员
LESS BREAK: #% TO #%|고장이 줄어듦: #%에서 #%|故障が減る: #%から#%|故障减少：#%到#%
ORE MONEY +#%|광석 값 +#%|鉱石の売値 +#%|矿石收入 +#%
BOMB ROBOTS +#|폭탄 로봇 +#|爆弾ロボ +#|炸弹机器人 +#
FLY ENERGY -#%|이동 에너지 -#%|飛行エネルギー -#%|飞行能量 -#%
ON BOARD · REST?|타고 있음 · 쉬게 할까요?|乗船中 · 休ませる?|在船上 · 休息？
COME ON BOARD|태우기|乗せる|上船
DRAG TO TURN THE SHIP. CLICK A PLACE TO TRY A PART.|끌면 배가 돌아가요. 칸을 누르고 부품을 끼워 보세요.|ドラッグで船が回る。場所を押してパーツを試そう。|拖动旋转飞船，点击位置试装部件。
MORE ENGINES ARE FASTER, BUT THEY EAT MORE ENERGY.|엔진이 많으면 빠르지만 에너지를 더 먹어요.|エンジンが多いと速いが、エネルギーも多く使う。|引擎越多越快，但更耗能量。
EACH MINING TRIP USES # ENERGY.|채굴 한 번에 에너지 #을 써요.|採掘1回でエネルギー#使う。|每次采矿用#能量。
EMPTY|빈칸|空き|空位
CLICK TO PUT A PART HERE|눌러서 부품 끼우기|押してパーツを付ける|点击安装部件
TRYING|끼워 보는 중|お試し中|试装中
BUY · # CR|구매 · # CR|購入 · # CR|购买 · # CR
SELL · +# CR|팔기 · +# CR|売る · +# CR|卖出 · +# CR
NEED # CR MORE|# CR 모자라요|あと # CR 必要|还差 # CR
CANCEL|취소|キャンセル|取消
IRON|철|鉄|铁
RHENIUM|레늄|レニウム|铼
OSMIUM|오스뮴|オスミウム|锇
IRIDIUM|이리듐|イリジウム|铱
GEM|보석|宝石|宝石
GEMS|보석|宝石|宝石
ORE|광석|鉱石|矿石
BOTS|로봇|ロボ|机器人
LOST|잃음|ロスト|丢失
JUNK|쓰레기|くず|废料
HAUL|수확|収穫|收获
SIGNAL|신호|信号|信号
MINING|채굴|採掘|采矿
CAPTURE|회수|回収|回收
TRAINING #/#|연습 #/#|練習 #/#|练习 #/#
GROUND RADAR|땅속 레이더|地中レーダー|地下雷达
TAKE OFF ›|이륙 ›|離陸 ›|起飞 ›
SPACE|스페이스|スペース|空格
NO ROBOTS LEFT!|로봇이 없어요!|ロボがもうない!|没有机器人了！
NO ROBOTS LEFT|로봇을 다 썼어요|ロボを使い切った|机器人用完了
TOO HOT!|너무 뜨거워!|熱すぎる!|太热了！
LOW ENERGY|에너지 부족|エネルギー不足|能量不足
LOW ENERGY! ONLY SMALL BLASTS. REFINE ORE TO GET MORE!|에너지가 부족해 작게만 터져요. 광석을 정제해 채우세요!|エネルギー不足で小さな爆発だけ。鉱石を精製して!|能量不足，只能小爆炸。去精炼矿石吧！
MAX!|최대!|最大!|最大！
TOO HARD|너무 단단해|硬すぎる|太硬了
GRAY ROCK NEVER BREAKS! GO AROUND IT.|회색 바위는 안 부서져요! 돌아가세요.|灰色の岩は壊れない! よけて進んで。|灰色岩石打不碎！绕过去。
GOT IT!|잡았다!|やった!|打中了！
A CREATURE WOKE UP! IT EATS ORE. BLOW IT UP!|괴물이 깨어났어요! 광석을 먹어요. 터뜨리세요!|生き物が起きた! 鉱石を食べる。爆破して!|怪物醒了！它会吃矿石，炸掉它！
LAVA IS LOOSE! IT BURNS ORE!|용암이 흘러요! 광석이 타요!|溶岩が流れた! 鉱石が燃える!|岩浆流出来了！会烧掉矿石！
BURNED|타버림|燃えた|烧掉了
THE PATH IS OPEN! UP IT COMES!|길이 뚫렸어요! 올라옵니다!|道が開いた! 上がってくる!|通道打开了！上来了！
EATEN|먹힘|食べられた|被吃了
IT ATE OUR ORE! BLOW IT UP!|우리 광석을 먹었어요! 터뜨려요!|鉱石を食べられた! 爆破して!|它吃了我们的矿石！炸掉它！
BITE! -#⚡|물림! -#⚡|かまれた! -#⚡|被咬！-#⚡
OUCH! IT BIT THE HOSE!|아야! 호스를 물었어요!|痛い! ホースをかまれた!|哎哟！它咬了软管！
ALL ORE IS GONE FROM THE GROUND|땅속 광석을 모두 정리했어요|地中の鉱石がなくなった|地下没有矿石了
GREAT HAUL!|대박!|大収穫!|大丰收！
GOOD WORK!|잘했어요!|よくやった!|干得好！
GOOD HAUL!|잘 캤어요!|いい収穫!|收获不错！
SMALL HAUL|조금 캤어요|少しだけ|收获不多
EMPTY TANK|빈손이에요|タンクは空|空手而归
EMPTY HANDS|빈손이에요|手ぶら|空手而归
GOT # OF #|#/# 캠|#/# 獲得|获得 #/#
LOST #|잃음 #|ロスト #|丢失 #
GRADE @|@ 등급|ランク @|@ 级
# ORE ON BOARD|광석 #개 실음|鉱石#個を積んだ|装载矿石#个
BONUS +#|보너스 +#|ボーナス +#|奖励 +#
HELPERS +#|도우미 +#|お手伝い +#|帮手 +#
PRESS UNLOAD|짐 내리기를 누르세요|荷おろしを押して|请按卸货
MAKE A PATH FROM THE ORE TO THE HOSE!|광석에서 호스까지 길을 뚫으세요!|鉱石からホースまで道を作ろう!|从矿石到软管打通一条路！
HOLD ON THE GROUND: A BOMB ROBOT GOES THERE AND CHARGES. LET GO: BOOM!|땅을 꾹 누르면 폭탄 로봇이 가서 힘을 모아요. 놓으면 쾅!|地面を長押し: 爆弾ロボが行って力をためる。離すとドカン!|按住地面：炸弹机器人过去蓄力。松开：轰！
ORANGE IS LAVA. KEEP IT AWAY FROM THE ORE!|주황색은 용암이에요. 광석에 닿지 않게 하세요!|オレンジは溶岩。鉱石に近づけないで!|橙色是岩浆，别让它碰到矿石！
PINK DOTS ARE CREATURES. BIG BOOMS WAKE THEM UP!|분홍 점은 괴물이에요. 크게 터뜨리면 깨어나요!|ピンクの点は生き物。大爆発で起きるよ!|粉点是怪物，大爆炸会吵醒它们！
LONGER HOLD = BIGGER BOOM. MAKE A PATH FROM THE ORE TO OUR HOSE!|오래 누를수록 크게 터져요. 광석에서 호스까지 길을 뚫으세요!|長く押すほど大爆発。鉱石からホースまで道を作ろう!|按得越久爆炸越大。从矿石到软管打通一条路！
HOLD|꾹 누르기|長押し|按住
BACK TO BRIDGE|함교로 돌아가기|ブリッジに戻る|返回舰桥
RIGHT CLICK: LASER THE ROCK. LEFT CLICK: GRAB THE GLOWING ORE WITH THE ARM!|오른쪽 클릭: 바위에 레이저. 왼쪽 클릭: 빛나는 광석을 팔로 잡기!|右クリック: 岩にレーザー。左クリック: 光る鉱石をアームでつかむ!|右键：激光打岩石。左键：用机械臂抓发光的矿石！
GRAY PIECES ARE JUNK. THEY CLOG THE ARM. SKIP THEM!|회색 조각은 쓰레기예요. 팔이 막혀요. 잡지 마세요!|灰色はくず。アームが詰まるから無視して!|灰色的是废料，会堵住机械臂，别抓！
BOOM! GAS POCKET! CATCH THE FLYING ORE!|쾅! 가스예요! 날아가는 광석을 잡으세요!|ドカン! ガスだ! 飛ぶ鉱石をつかんで!|轰！是气穴！抓住飞出的矿石！
ORE #|광석 #|鉱石 #|矿石 #
GEMS #|보석 #|宝石 #|宝石 #
JUNK #|쓰레기 #|くず #|废料 #
ENERGY USED #|쓴 에너지 #|使ったエネルギー #|用掉能量 #
CATCH RATE #%|잡은 비율 #%|回収率 #%|回收率 #%
+# CR (SELL AT REFINE)|+# CR (정제실에서 팔기)|+# CR (精製室で売る)|+# CR（在精炼处出售）
CLOGGED|막힘|詰まった|堵住了
TIME UP|시간 끝|時間切れ|时间到
ALL CLEARED|모두 정리함|全部片付いた|全部清完
NO ENERGY FOR THE LASER!|레이저 쏠 에너지가 없어요!|レーザーのエネルギーがない!|没有能量发射激光！
THE CRYSTAL BURST! GRAB THE GEMS, FAST!|수정이 터졌어요! 보석을 빨리 잡아요!|水晶が割れた! 宝石を急いでつかんで!|水晶爆开了！快抓宝石！
THE CRYSTAL! LASER IT, THEN CATCH THE GEMS!|수정이에요! 레이저로 쏘고 보석을 잡아요!|水晶だ! レーザーで割って宝石をつかんで!|是水晶！用激光打碎，再抓宝石！
JUNK -#⚡|쓰레기 -#⚡|くず -#⚡|废料 -#⚡
THAT WAS JUNK! GRAY ROCK CLOGS THE ARM. GRAB ONLY GLOWING ORE.|쓰레기예요! 회색 돌은 팔을 막아요. 빛나는 광석만 잡으세요.|それはくず! 灰色の石はアームが詰まる。光る鉱石だけつかんで。|那是废料！灰石会堵住机械臂，只抓发光的矿石。
GEM LOST!|보석 놓침!|宝石を逃した!|宝石丢了！
NO! A GEM GOT AWAY!|안 돼! 보석이 날아갔어요!|だめ! 宝石が逃げた!|不！宝石飞走了！
ORE ESCAPED! CATCH IT BEFORE IT FLIES OFF SCREEN!|광석을 놓쳤어요! 화면 밖으로 나가기 전에 잡으세요!|鉱石が逃げた! 画面の外に出る前につかんで!|矿石跑了！在飞出屏幕前抓住！
SKIP|건너뛰기|スキップ|跳过
NO ORE|광석 없음|鉱石なし|没有矿石
FLY TO A GLOWING STAR AND MINE!|빛나는 별로 날아가 캐세요!|光る星へ飛んで掘ろう!|飞到发光的星星去采矿！
GO|가기|行く|出发
DUMP|버리기|捨てる|丢弃
DUMP BOTTOM ROW|맨 아랫줄 버리기|一番下の列を捨てる|丢弃底行
GET ORE|광석 받기|鉱石をもらう|获取矿石
SHIP STORE|함선 창고|船の倉庫|飞船仓库
AUTO BOX|자동 포장|自動箱詰め|自动装箱
STACK #-# SAME: +#, +#, +#, +# · CLEAR A TYPE: X#|같은 것 #-#개 쌓기: +#, +#, +#, +# · 한 종류 다 치우기: x#|同じ物を#-#個: +#, +#, +#, +# · 一種類を全部消す: x#|叠#-#个相同：+#, +#, +#, +# · 清空一种：x#
STACK #+ SAME ORES FROM THE BOTTOM, OR FILL THE BOTTOM ROW.|아래부터 같은 광석 #개 이상 쌓거나 맨 아랫줄을 채우세요.|下から同じ鉱石を#個以上積むか、一番下の列をうめよう。|从底部叠#个以上相同矿石，或填满底行。
CLEAR A TYPE EVERYWHERE: X#!|한 종류를 모두 치우면 x#!|一種類を全部消すと x#!|清空一种矿石：x#！
WOW, LUCKY!|와, 운이 좋아요!|わあ、ラッキー!|哇，真幸运！
BOXES|박스|箱|箱子
BOXES FULL|박스 가득|箱が満杯|箱子已满
SELL|팔기|売る|出售
SELL #|# 팔기|#個売る|出售 #
REFINERY|정제소|精製所|精炼厂
CAPTAIN, RADIO IS ON.|선장님, 무전 연결됐어요.|船長、無線つながりました。|船长，通讯已接通。
BOXES ARE FULL. LET'S GO REFINE!|박스가 가득해요. 정제하러 가요!|箱が満杯。精製しに行こう!|箱子满了，去精炼吧！
NICE! ORE BOXED UP.|좋아요! 광석을 포장했어요.|いいね! 鉱石を箱に詰めた。|很好！矿石装箱了。
OUR MINING SHIP IS BACK!|채굴선이 돌아왔어요!|採掘船が戻った!|采矿船回来了！
MINED ORE|캔 광석|掘った鉱石|采到的矿石
LOOK AT ALL THIS ORE! SORT IT!|광석이 이렇게 많아요! 정리해요!|こんなに鉱石が! 仕分けよう!|好多矿石！来分类吧！
DOCKED! OPENING THE GATES.|도착! 문을 열어요.|ドッキング! ゲートを開く。|已停靠！正在开门。
PICK ANOTHER LANE.|다른 줄을 고르세요.|別のレーンを選んで。|换一条通道。
TAP FROM → TO · # SAME FROM BOTTOM, OR FULL BOTTOM ROW|옮길 줄 → 놓을 줄 · 아래부터 같은 것 #개, 또는 맨 아랫줄 채우기|元 → 先を押す · 下から同じ物#個か一番下の列をうめる|点起点 → 终点 · 底部#个相同，或填满底行
WAITING · BOXES FULL. REFINE ONE FIRST.|기다리는 중 · 박스가 가득해요. 먼저 정제하세요.|待機中 · 箱が満杯。先に精製して。|等待中 · 箱子已满，先精炼一个。
ALL CLEAR X#! '@' GONE! (+#)|모두 정리 x#! '@' 끝! (+#)|全消し x#! '@' なし! (+#)|全清 x#！'@' 没了！(+#)
LANE # · '@' ×# DONE! (+#)|#번 줄 · '@' ×# 완성! (+#)|レーン# · '@' ×# 完成! (+#)|通道# · '@' ×# 完成！(+#)
ROW DONE! (+#)|줄 완성! (+#)|列完成! (+#)|整行完成！(+#)
LANE # FULL (#/#)!|#번 줄 가득 (#/#)!|レーン# 満杯 (#/#)!|通道# 已满 (#/#)！
'@' ×# → LANE #|'@' ×# → #번 줄|'@' ×# → レーン#|'@' ×# → 通道#
LANE #: '@' ×# PICKED. TAP A LANE.|#번 줄: '@' ×# 집음. 놓을 줄을 누르세요.|レーン#: '@' ×# を選択。レーンを押して。|通道#：'@' ×# 已选，点一条通道。
AUX FULL (#/#)!|임시 칸 가득 (#/#)!|予備 満杯 (#/#)!|备用已满 (#/#)！
'@' ×# → AUX|'@' ×# → 임시 칸|'@' ×# → 予備|'@' ×# → 备用
AUX: '@' ×# PICKED. TAP LANE #-#.|임시 칸: '@' ×# 집음. #-#번 줄을 누르세요.|予備: '@' ×# を選択。レーン#-#を押して。|备用：'@' ×# 已选，点通道#-#。
AUX|임시|予備|备用
CANCELED.|취소했어요.|キャンセルした。|已取消。
LANE # @ ×# WAIT|#번 줄 @ ×# 대기|レーン# @ ×# 待機|通道# @ ×# 等待
ROW WAIT|줄 대기|列 待機|整行等待
MORE ROOM MAKES SORTING EASY.|자리가 많으면 정리가 쉬워요.|広いほど仕分けが楽。|空间越大越好分类。
LANES|줄 수|レーン数|通道数
LANE SIZE|줄 길이|レーンの長さ|通道长度
BOX SLOTS|박스 칸|箱の枠|箱位
LANES #|줄 수 #|レーン数 #|通道数 #
LANE SIZE #|줄 길이 #|レーンの長さ #|通道长度 #
BOX SLOTS #|박스 칸 #|箱の枠 #|箱位 #
LANE +#|줄 +#|レーン +#|通道 +#
EACH LANE +#|줄마다 +#|各レーン +#|每条通道 +#
MORE ROOM|자리가 늘어남|広くなる|空间更大
HOLD # MORE BOX|박스 #개 더 보관|箱をもう#個置ける|多放#个箱子
@ # DONE|@ # 완료|@ # 完了|@ # 完成
STOPPED · # FAULTS|멈춤 · 고장 #|停止 · 故障#|停机 · 故障#
# FAULTS|고장 #|故障#|故障#
JOB ##|작업 ##|作業 ##|任务 ##
FIX # TO RESTART|#개 고치면 다시 켜짐|#つ直せば再起動|修好#个即可重启
FIT OR REMOVE: # CR EACH|끼우거나 떼기: 한 번에 # CR|付け外し: 1回 # CR|安装或拆除：每次 # CR
SPENT # CR|쓴 돈 # CR|使った額 # CR|已花 # CR
MONEY # CR|가진 돈 # CR|所持金 # CR|现有 # CR
PAY LATER BY SELLING.|나중에 팔아서 갚아요.|後で売って返す。|以后卖货偿还。
NOTHING TO SELL|팔 것이 없음|売る物なし|没有可卖的
NO BOX|박스 없음|箱なし|没有箱子
NEED REPAIR|수리 필요|修理が必要|需要维修
NO BOXES YET. GO MINE SOME ORE!|아직 박스가 없어요. 광석을 캐 오세요!|まだ箱がない。鉱石を掘ってこよう!|还没有箱子，去采矿吧！
THE MACHINE STOPPED! CALL REPAIR FIRST.|기계가 멈췄어요! 먼저 수리하세요.|機械が止まった! 先に修理して。|机器停了！先维修。
SOLD! +# CR|팔았어요! +# CR|売れた! +# CR|卖出！+# CR
FULL|가득|満杯|已满
ENERGY IS FULL! SOLD THE REST: +# CR|에너지가 가득해요! 남은 건 팔았어요: +# CR|エネルギー満タン! 残りは売った: +# CR|能量满了！剩余已卖出：+# CR
ENERGY IS FULL!|에너지가 가득해요!|エネルギー満タン!|能量满了！
@ BOX IN! PACK ×#. HOLD TO AIM. LET GO TO FIRE!|@ 박스 도착! 묶음 ×#. 꾹 눌러 조준하고 놓으면 발사!|@の箱が来た! パック ×#。長押しで狙い、離して発射!|@ 箱子到了！×#。按住瞄准，松开发射！
PACK ×#|묶음 ×#|パック ×#|打包 ×#
HOLD TO AIM|꾹 눌러 조준|長押しで狙う|按住瞄准
S RANK! AMAZING!|S 등급! 굉장해요!|Sランク! すごい!|S 级！太厉害了！
A RANK! GREAT JOB!|A 등급! 아주 잘했어요!|Aランク! よくできた!|A 级！干得漂亮！
B RANK. NOT BAD!|B 등급. 괜찮아요!|Bランク。悪くない!|B 级。不错！
C RANK. MORE HITS NEXT TIME.|C 등급. 다음엔 더 맞혀 봐요.|Cランク。次はもっと当てよう。|C 级。下次多打中几次。
D RANK. AIM BETTER!|D 등급. 더 잘 조준해요!|Dランク。よく狙って!|D 级。瞄准一点！
E RANK... NEXT TIME!|E 등급... 다음에 잘해요!|Eランク… 次こそ!|E 级……下次加油！
OH NO, SOMETHING BROKE! POWER #%|이런, 고장 났어요! 출력 #%|大変、故障だ! 出力 #%|糟糕，坏了！功率 #%
BROKEN|고장|故障|故障
NEXT|다음|次へ|下一个
NEXT BOX|다음 박스|次の箱|下一箱
ALL DONE|모두 끝|全部完了|全部完成
MISS|빗나감|ミス|打偏
OOPS, A MISS. TRY AGAIN!|앗, 빗나갔어요. 다시 해요!|おっと、ミス。もう一度!|哎呀，打偏了，再来！
OUR MINING SHIP IS COMING|채굴선이 오고 있어요|採掘船が帰ってくる|采矿船正在返回
DOCKED|도착|ドッキング|已停靠
GATES OPEN|문 열림|ゲート開放|闸门打开
UNLOADING|짐 내리는 중|荷おろし中|卸货中
COMING|오는 중|接近中|接近中
SHIP REPAIR · #D|함선 수리 · #D|船の修理 · #D|飞船维修 · #D
SHIP REPAIR|함선 수리|船の修理|飞船维修
MODULES|부품|モジュール|模块
MISSION DETAILS|작업 설명|任務の詳細|任务详情
MISSION|작업|任務|任务
IN|입력|入力|输入
OUT|출력|出力|输出
LOADING…|불러오는 중…|読み込み中…|加载中…
DRONE|드론|ドローン|无人机
PREVIOUS|이전|前へ|上一个
MISSION NUMBER|작업 번호|任務番号|任务编号
RANDOM MISSION|아무 작업|ランダム任務|随机任务
MAX ##|최고 ##|最高 ##|最高 ##
FRONT|앞|前|前
REAR|뒤|後ろ|后
SIDE|옆|横|侧面
TOP|위|上|上面
MATCH LAYERS.|층을 맞추세요.|層を合わせて。|对齐层。
SIDE / TOP → CHECK CLEARANCE.|옆 / 위 → 틈 확인.|横 / 上 → すき間を確認。|侧面 / 上面 → 检查间隙。
CHECK CLEARANCE.|틈을 확인하세요.|すき間を確認。|检查间隙。
DRAG ↻ · SCROLL ± · RIGHT DRAG ↔|끌기 ↻ · 휠 ± · 오른쪽 끌기 ↔|ドラッグ ↻ · ホイール ± · 右ドラッグ ↔|拖动 ↻ · 滚轮 ± · 右键拖动 ↔
SELECT A PART → TAP A NUMBER · TAP TO REMOVE.|부품 고르기 → 번호 누르기 · 다시 누르면 빼기.|パーツを選ぶ → 番号を押す · もう一度で外す。|选部件 → 点编号 · 再点拆除。
HINT|힌트|ヒント|提示
REMOVE ALL PARTS|부품 모두 빼기|全部外す|拆除所有部件
CLEAR|비우기|クリア|清空
SHOW SOLUTION|정답 보기|答えを見る|显示答案
SOLVE|풀기|解く|解答
INSPECT|살펴보기|よく見る|查看
CENTER DISTANCE = R₁ + R₂|중심 거리 = r₁ + r₂|中心距離 = r₁ + r₂|中心距 = r₁ + r₂
+# GEAR → REVERSE|기어 +# → 반대로|歯車 +# → 逆回転|齿轮 +# → 反转
SAME SHAFT = SAME SPEED. MATCH LAYERS.|같은 축 = 같은 속도. 층을 맞추세요.|同じ軸 = 同じ速さ。層を合わせて。|同轴 = 同速。对齐层。
OPEN|평행|平行|平行
CROSSED|엇걸기|交差|交叉
CROSS|엇걸기|交差|交叉
# TURN → # CYCLE|#바퀴 → #왕복|#回転 → #往復|#圈 → #往复
STROKE = #R|움직임 = #r|ストローク = #r|行程 = #r
CHECK PIPE CLEARANCE FROM THE SIDE.|옆에서 파이프 틈을 확인하세요.|横からパイプのすき間を確認。|从侧面检查管道间隙。
GEAR PAIR|기어 한 쌍|歯車ペア|齿轮对
GEAR|기어|歯車|齿轮
GEARS|기어|歯車|齿轮
BELT|벨트|ベルト|皮带
IDLER|중간 기어|中間歯車|惰轮
#-LAYER GEAR|#층 기어|#層歯車|#层齿轮
BEVEL|베벨 기어|かさ歯車|锥齿轮
CRANK|크랭크|クランク|曲柄
CRANK / GEAR|크랭크 / 기어|クランク / 歯車|曲柄 / 齿轮
YOKE|요크|ヨーク|轭架
TWIN CAM|쌍둥이 캠|ツインカム|双凸轮
DWELL CAM|멈춤 캠|停留カム|停歇凸轮
BELL CRANK|꺾쇠 크랭크|ベルクランク|直角曲柄
REVERSE|반대로|逆転|反向
LEVER|지렛대|レバー|杠杆
RACK|랙 기어|ラック|齿条
ROCKER|로커|ロッカー|摇杆
GENEVA|제네바|ゼネバ|槽轮
RATCHET|래칫|ラチェット|棘轮
SWING|흔들기|揺れ|摆动
#° STEPS|#°씩|#°ずつ|每次#°
PAUSE|멈춤|停止|停顿
+ PAUSE|+ 멈춤|+ 停止|+ 停顿
PROP|프로펠러|プロペラ|螺旋桨
VENT|환기구|通気口|通风口
GENERATOR|발전기|発電機|发电机
FAN|팬|ファン|风扇
RADAR|레이더|レーダー|雷达
PUMP|펌프|ポンプ|泵
COOLANT PUMP|냉각 펌프|冷却ポンプ|冷却泵
MOVE|움직이기|動かす|移动
BAY LOCK|격실 잠금장치|ベイロック|舱锁
REVERSE AT ½×|½배 속도로 반대로|½倍で逆転|½ 速反转
FUEL VALVE|연료 밸브|燃料バルブ|燃料阀
LIFT AND HOLD|올리고 멈추기|上げて止める|抬起并保持
RADIATOR|방열판|放熱器|散热器
SCANNER|스캐너|スキャナー|扫描仪
SLOW SWEEP|천천히 훑기|ゆっくり走査|慢速扫描
SAMPLE TRAY|시료 받침|試料トレイ|样品盘
CLAMP|집게|クランプ|夹具
MATCH PHASE AND SPEED|박자와 속도 맞추기|位相と速さを合わせる|匹配相位和速度
DOCK LATCH|도킹 걸쇠|ドックラッチ|对接锁扣
ADVANCE ONE TOOTH PER CYCLE|한 번에 톱니 하나씩|1周期で1歯ずつ|每周期前进一齿
TWIN PISTONS|쌍둥이 피스톤|ツインピストン|双活塞
LAUNCH PAD|발사대|発射台|发射台
SYNC LIFT AND TURNTABLE|승강기와 회전판 맞추기|昇降と回転台を同期|同步升降与转台
OBSERVATORY|관측소|観測所|观测台
SYNC BOTH OUTPUTS|두 출력 맞추기|両方の出力を同期|同步两个输出
MAIN DRIVE|주 엔진|主機関|主引擎
SYNC A + B|A + B 맞추기|A + B を同期|同步 A + B
ANTENNA|안테나|アンテナ|天线
REVERSE PUMP|역방향 펌프|逆転ポンプ|反向泵
REVERSE PHASE|박자 반대로|位相を逆に|反转相位
DUAL FEED|두 갈래 공급|二系統供給|双路供给
SPLIT AT #×|#배에서 나누기|#倍で分ける|在 #× 分开
FAST DOCK|빠른 도킹|高速ドック|快速对接
SPLIT NEEDS ↻ OUT|나누려면 ↻ 출력이 필요|分岐には ↻ 出力が必要|分路需要 ↻ 输出
MINT = TARGET|민트색 = 목표|ミント = 目標|薄荷色 = 目标
GOLD = OUTPUT|금색 = 출력|金色 = 出力|金色 = 输出
# SLOTS|#칸|#枠|#个位
PARTS:|부품:|パーツ:|部件：
DUE # CR|갚을 돈 # CR|返済 # CR|欠款 # CR
PRACTICE|연습|練習|练习
# CR/OP|한 번 # CR|1回 # CR|每次 # CR
LOW CR|돈 부족|CR不足|CR 不足
FIXING ON DEBT (SELL METAL TO PAY)|외상으로 수리 중 (금속을 팔아 갚기)|つけで修理中 (金属を売って返済)|赊账维修（卖金属偿还）
SAVE FAILED|저장 실패|保存失敗|保存失败
STOPPED.|멈췄어요.|停止した。|已停止。
OCCUPIED. TAP TO REMOVE.|이미 있어요. 눌러서 빼세요.|使用中。押して外して。|已占用，点击拆除。
JAM #×|걸림 #×|詰まり #×|卡住 #×
JAM|걸림|詰まり|卡住
OFF #×|꺼짐 #×|停止 #×|关闭 #×
TARGET|목표|目標|目标
NOW|지금|今|现在
GEAR OVERLAP|기어가 겹침|歯車が重なる|齿轮重叠
SHAFT COLLISION|축에 부딪힘|軸に衝突|碰到轴
@ PIPE COLLISION|@ 파이프에 부딪힘|@ パイプに衝突|@ 碰到管道
BELT COLLISION|벨트가 부딪힘|ベルトが衝突|皮带碰撞
ROTATION CONFLICT|회전이 안 맞음|回転が合わない|旋转冲突
REMOVE THE MARKED PART.|표시된 부품을 빼세요.|印のパーツを外して。|拆除标记的部件。
MOVES|번 움직임|手|步
TRY ANOTHER PART.|다른 부품을 써 보세요.|別のパーツを試して。|换个部件试试。
SELECT A PART FIRST.|먼저 부품을 고르세요.|先にパーツを選んで。|请先选部件。
CANNOT CLEAR ALL.|모두 뺄 수 없어요.|全部は外せない。|无法全部清除。
UNAVAILABLE. TRY ANOTHER ID.|없는 번호예요. 다른 번호를 넣으세요.|使えない番号。別の番号で。|不可用，请换个编号。
EMERGENCY CREDIT|비상 외상|緊急つけ|紧急赊账
REPAY ON SALE.|팔 때 갚아요.|売った時に返済。|出售时偿还。
#D UNAVAILABLE|#D를 쓸 수 없음|#Dが使えない|#D 不可用
USE A WEBGL BROWSER.|WebGL이 되는 브라우저를 쓰세요.|WebGL対応ブラウザを使って。|请使用支持 WebGL 的浏览器。
`
