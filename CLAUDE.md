# 대항의시대 (웹 2D/3D 우주선 게임) — 작업 기억 파일

- **응답 언어: 한국어.**
- 시작: 2026-12-20. 원래 Codex 앱(ChatGPT 계정 클라우드) 채팅 "대항의시대"에서 만들던 게임을 이어받음.
- **역할 분담 (사용자 결정 2026-12-20):** Claude Code = 주 코딩. Codex = 이미지 생성·컨셉. Codex 채팅은 클라우드에 있어서 `codex exec/queue`로는 연결 안 됨(이 PC 기록에 없음).
- **새 공개 주소 (2026-12-20~, GitHub Pages): https://9jinni.github.io/daehang-sidae/** — 저장소 https://github.com/9jinni/daehang-sidae (공개). **게임 파일은 `docs\`**, main 브랜치에 push하면 1분 안팎에 자동 배포.
  - gh 로그인 정보는 `C:\Users\USER\.config\gh`(환경 변수 `GH_CONFIG_DIR`) + Windows 자격 증명. Claude 앱 안에서는 %APPDATA%가 따로 보여서 기본 위치를 쓰지 않음. 이 저장소의 git 인증 도우미도 그 설정을 씀(`.git/config`).
- 옛 공개 주소(ChatGPT Sites, Codex만 올릴 수 있음): https://orbit-reina-43.goo9.chatgpt.site
- `site\` = 2026-12-20에 공개 주소에서 받은 원본 그대로(이미지가 base64로 HTML 안에 들어 있음). `*.nodata.txt`는 이미지 데이터를 뺀 읽기용 사본.

## 작업 방식 (사용자 결정 2026-12-20)
- Codex가 만든 그림을 받아서 게임에 넣는 일은 **묻지 말고 Claude가 알아서** 한다(다운로드 → docs에 넣기 → 코드 연결 → 시험 → 올리기). 사용자에게는 결과만 알린다.
- **그림은 Codex CLI로 받는다(2026-12-20 사용자 결정): 화면 조작(Codex 앱 채팅) 쓰지 말 것** — 사용자가 컴퓨터를 못 쓰게 됨.
  `codex exec --skip-git-repo-check --sandbox workspace-write --color never -o <기록>.txt '$imagegen <영어 프롬프트>. Save the image as <경로>.png. ...' < /dev/null` (작업 폴더 C:\SeaTrade, 1장 약 1분, 백그라운드로 돌림)
- **작업이 끝나면(올리기·배포 확인 뒤) Claude 앱 옆 브라우저 창에 최신 게임을 자동으로 연다**: 공개 주소 https://9jinni.github.io/daehang-sidae/ (바꾼 페이지가 있으면 그 화면으로, 캐시는 강제 새로고침). 사용자가 묻지 않아도 매번.

## 화면 글씨 (사용자 결정 2026-12-20)
- 게임 안(플레이어가 보는 화면) 글씨만 영어. 만드는 쪽(대화·주석·커밋·이 문서)은 한국어 그대로. 아주 쉬운 영어 단어(BRIDGE, REPAIR, MINE, SELL, NEXT…)나 아이콘으로. 레이나 대사도 쉬운 영어.
- 2026-12-20 채굴반·정제반·함교·수리 화면 모두 영어로 바꿈. 레이나 대사도 영어(reina-layers.html 안 STATES 대사는 무전 모드에서 안 보여서 그대로).

## 그림 컨셉 (사용자 결정 2026-12-20)
- **캐릭터(레이나)만 빼고 게임 전체 그림은 함교(cockpit-frame.png) 컨셉으로 통일**: 반실사 회화풍 SF, 짙은 남색·건메탈 금속판(가는 판 이음선·볼트), 청록 홀로그램 빛, 작은 주황 표시등, 어둡고 영화 같은 조명. 만화체·평면 벡터·굵은 검은 외곽선·노랑검정 경고 줄무늬 금지. 글자 없음. 우주는 실제처럼(별 많고 은하, 가까운 것은 드문드문).
- Codex CLI에 그림을 맡길 때 `-i docs/cockpit-frame.png`로 함교 그림을 붙여 그림체 기준으로 줌(예: `art-in/make-salvage-art.sh`).

## 바로 실행 (2026-12-20)
- 바탕화면 바로가기 `대항의시대 게임 시작` → `C:\SeaTrade\docs\index.html`(작업 폴더를 그대로 엶). 폴더 안 `C:\SeaTrade\▶ 게임 시작.html`도 같은 곳으로 감. 고친 뒤 브라우저 새로고침(F5)이면 바로 반영 — 복사본 zip 만들지 말 것.
- 파일로 열어도(file://) 돌아가게 창끼리는 postMessage만 씀(키 전달 `wideKey`, 레이나 통신 `reina`). 직접 contentWindow 속을 건드리는 코드 새로 넣지 말 것.

## 화면 규칙 (사용자 결정 2026-12-20)
- **휴대폰 조작(터치 등)은 나중에.** 지금은 PC에서 개발하되 **화면 틀은 휴대폰 가로 19.5:9 = 844×390(CSS px)로 고정**. `wide.js`가 모든 페이지를 이 크기의 iframe으로 그리고 창에 맞춰 확대, 남는 곳은 여백. 새 화면·UI도 844×390 기준으로 배치할 것.
- 함교 화면은 Codex 그림 `cockpit-frame.png`(2532×1170, 19.5:9, 앞 유리 투명)를 틀 전체에 깔고, 뒤 WebGL canvas `#sky`에 원경 = 우주 구(360°, 코드로 그린 옅은 별 하늘, 천체 없음 — 사용자 요청. `space-bg.png`는 안 씀), 그 위 2D canvas(1600×739)에 가까운 별·소행성 `asteroid-1~4.png`을 그림. 무전 얼굴 `reina-comm.png`, 아이콘 `hud-icons.png`(4칸). 옛 `bridge.png`는 안 씀. (Codex zip 원본: `cockpit-docs\`, git 제외)

## 게임 구성 (공개 주소 기준)
- `index.html` + `wide.js`: 800×544 화면을 창 크기에 맞춰 키우고 휴대폰 세로면 돌림.
- `salvage-board.html` "궤도 자원 회수소": 광석 벨트 정리 퍼즐(맨 아래부터 같은 광석 5개 연속·가로 한 줄 맞추기), 임시 보관함, 레이저 발사로 분자 연쇄 충돌, 정제·창고·시장 판매, 고장(100건이면 생산 정지)·수리팀, 함선 에너지, 레이나 통신.
- `repair-board.html` "Ship Repair · 3D"(three.js): 기계장치 수리 퍼즐 30문제(기어·벨트·크랭크·베벨 기어·풀리 등). 유튜브 기계장치 영상 3개를 참고해 만듦.
- `reina-layers.html` "REINA 함선 안내원": 안내원 캐릭터 표정·입 모양 레이어(상황 0~8).
- **최신본 = `orbit-bridge\`** (2026-12-20 Codex 채팅의 "게임 파일 다운로드" → `orbit-bridge.zip`, 12파일). 공개판에 더해 `bridge.html`(함교 메인, 시작 화면) + `bridge.png`, 각 페이지에 "‹ 함교" 돌아가기. 함선 아이콘은 `localStorage.voyage1.faults` 개수로 빨간 경고. 로컬 실행: `orbit-bridge` 폴더에서 `python -m http.server 8765` → http://127.0.0.1:8765/ (확인됨).
- 2026-12-20 Claude 작업: 함교 조종석 비행 — 마우스 조준(조준점이 마우스를 따라가고 가운데 원 밖이면 그쪽으로 기수 회전)·왼쪽 클릭/Space 발사(과열 있음)·W/S 속도·A/D 선회, 소행성 맞히기·충돌 시 선체 내구도 감소, 조종석 HUD(내구도·레이나 무전·추진·광선포). 타이탄폴류 조종석 '요소'만 참고, 디자인은 우리 것 (떼면 순항까지 감속)·A 상승·S 하강·Q/E(←→) 선회, W·D는 비어 있음 (`bridge.html` 아래쪽 스크립트, 창밖 우주는 코드로 그림). 함교 "정제실" 버튼 → `salvage-board.html#refinery`(입항 연출 건너뛰고 `warehouse()` 정제실 창을 바로 엶, 스크립트 맨 끝).
- Codex 채팅 마지막 상태: 메인 화면을 우주선 함교로 만든 버전(전면 유리창=별 이동, 중앙 홀로그램 지구본=지도, 왼쪽 화물 상자=자원 회수소, 오른쪽 함선=수리실)은 **다운로드 파일로만 있고 공개 주소에는 미배포**.

## 채굴 미니게임 (2026-12-23, 지금 쓰는 것)
- 함교에서 빛나는 별에 닿으면 `mining.html?k=종류`. 흐름: 출격·착륙 연출(약 17초, 클릭·스페이스로 건너뜀) → 지층 레이더 퍼즐 → 이륙 → 결과. 시험: `mining.html?skip=1`(연출 건너뜀).
- 연출: `SHOTS` 배열(그림 이름·길이·그리기). 짧은 근접 장면을 빠르게 이어 붙이는 방식. 그림 `cut-*.webp`, `miner1-*.webp`, 원본·스크립트는 `art-in/make-mining-art.sh`, 줄이기는 `art-in/pack-mining-art.py`.
- 퍼즐: 12px 칸 126×32. 흙(폭발로 사라짐)·암반(안 부서짐)·빈 굴과 길·용암(뚫으면 흘러내려 광물을 태움)·생물(가까이 터지거나 굴이 뚫리면 깨어나 광물을 먹거나 흡입구를 묾, 폭발로 잡음. 큰 폭발일수록 멀리서도 깸).
  - 폭탄 로봇(2026-12-23, 광선 대신): 흡입구에서 떨어져 땅 위·이어진 굴의 벽을 타고 누른 곳에 가장 가까운 칸까지 기어감(`walkMap`/`route`). 누르고 있으면 충전(1.5초에 최대), 놓으면 폭발. 반지름 1.8~5.6칸, 에너지 4~18. 짧게 누르면 로봇만 옮김. 로봇 수는 `digCost`로 어림해 `f`배. 배는 A/D나 땅 위 클릭으로 옮김.
  - 퍼즐 중 채굴선(`drawHolo`)과 땅 위 풍경(`makeSky`)은 그림을 시안 레이더 색으로 바꿔 그림. 끝나면 함교로 돌아감(버튼, 또는 9초 뒤 자동).
  - 광물은 중력으로 떨어지다가, 흡입구 아래 구멍까지 빈칸이 이어지면(`flow`의 `dist`) 빨려 올라옴.
  - 단계 `localStorage.mineLevel`: 0 = 용암·생물 없음, 1 = 용암, 2 이상 = 용암+생물. 
- **1차 채굴선(1인승)은 사용자가 직접 디자인한 빨간 거미 다리 채굴선. 모양·색·글자를 바꾸거나 다시 그리지 말 것**(남색 컨셉의 예외). 원본 6방향 `art-in/miner1/*.webp` → `cut-miner1.py`로 배경만 오림 → `pack-mining-art.py`가 `docs/miner1-{right,back,front,top,bottom}.webp`로. 뒤쪽 큰 통이 흡입구(`MOUTH`), 구멍은 통 바로 뒤(`ship.nx`). 고정 장치 장면만 Codex로 이 배를 참고해 그림(`make-miner1-art.sh`).
- 분류 게임(`salvage-board.html`) 입항 장면(`dockShip`)도 화물선 대신 이 채굴선: 왼쪽에서 날아와 네 발로 착지 → 분류 칸이 올라옴. id는 옛 이름 `#freighter` 그대로.
- **채굴 → 분류 연결(2026-12-23)**: 캔 덩이 하나 = 분류 광석 5개. `mining.html`이 `capturePending.cargo`(광석 번호 배열)에 실음, 등급 보너스 A +5·S +10(가장 비싼 광석). 함교 MINE 버튼이 `UNLOAD n`으로 바뀜 → `salvage-board.html`의 `takeCargo()`가 칸에 있던 광석을 대기 줄로 돌리고 캔 광석부터 쏟음(저장 `voyage1.cargo`, `left`에 포함). 화물이 없으면 예전처럼 무작위 광석. 광석 번호·색·그림(`ores.webp`)은 두 게임이 같아야 함.
- 예전 채집 게임 `capture.html`은 파일만 남아 있고 함교에서 연결하지 않음.

## 채집 미니게임 (2026-12-20, 액션판)
- 함교(`bridge.html`)를 날다 보면 22초 뒤부터 45~70초마다 빛나는 신호(행성 조각·우주 섬·잔해)가 나타남. 시간 안에 닿으면 `capture.html?k=종류`. 시험: `bridge.html?signal=1`(3초 뒤 등장). 연습 중(성공 2번 전)엔 신호가 가깝고 85초.
- `capture.html`: 오른쪽 누르기 = 레이저로 겹겹 바위 부숨 → 파편이 사방으로 튐. 왼쪽 누르기 = 로봇 팔이 조준점을 따라가며 흡수 원 안의 파편을 빨아들임.
  - 파편: 돈 되는 광물(밝은 색: 시안 Iron·초록 Rhenium·보라 Osmium·금색 Iridium, 빛남) / 잡돌(칙칙한 회갈색, 빨아들이면 팔 0.8초 막힘 + 에너지 8 손해). 광물이 화면 밖(아래는 계기판 y610)으로 나가면 LOST.
  - 가운데 결정을 드러내고 레이저로 깨면 보석 4~6개가 빠르게 튐. 가스 주머니는 터지며 파편을 세게 날림.
  - 등급 = 잡은 비율(광물+보석)/(잡은+잃은). 결과는 `localStorage.capturePending`({energy, metals}) → 채굴반 열릴 때 저장에 합쳐 정제실에서 판매.
  - 단계 `localStorage.captureLevel`(성공 횟수): 0·1 연습(느린 파편·넓은 흡수·시간 넉넉·잡돌 적음), 2 이상 본게임.
- 그림(Codex CLI, `art-in/make-capture-art.sh`): `capture-ores.webp`(128칸 6개: 시안·초록·보라·금 광물, 보석, 잡돌), `capture-arm.webp`(흡수 손, 위가 손가락), `capture-rock.webp`(바위 무늬, 칸을 pattern으로 채우고 겹·빛만큼 어둡게), `capture-signal.webp`(함교 신호 몸체, 우주 섬·잔해는 hue-rotate로 색만 바꿈).
