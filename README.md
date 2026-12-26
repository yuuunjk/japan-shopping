# 일본 쇼핑 리스트 (japan-shopping)

도쿄·후쿠오카 여행 쇼핑 리스트 PWA — 판매처별 섹션 체크리스트(2안) · 사진 자동 인식 · ☁️ 구글 드라이브 자동 저장 · 🗾 설정에서 여행 지역 선택 · 🏨 내 호텔 위치·호텔 근처 매장 검색 · **v1.2.0**

- 주소: https://yuuunjk.github.io/japan-shopping/
- 화면: 412×915 폰 세로 최적화, 회전은 기기 설정을 따름(매니페스트에 `orientation` 없음)
- 글꼴: 부산단디고딕(로컬 `fonts/`), 아이콘: 틸 바탕에 크림색 쇼핑백 + 빨간 원

## 화면

- 상단: **🏨 호텔 배지** — 현재 여행 지역을 은은하게 함께 표시(`🏨 도쿄 · 신주쿠 프린스 호텔` — 누르면 설정 열림, 미등록이면 `🗼 도쿄 · 호텔 위치를 등록해 보세요`). 홈 화면의 도쿄/후쿠오카 전환 탭은 r3에서 제거하고 **⚙ 설정 → 🗾 여행 지역**에서 고른 한 지역만 보여줌 · 쇼핑 진행률(`X/N 완료` + 항목 수만큼의 세그먼트 바) · 우측 `v1.2.0` 배지 + `⚙️` 설정 버튼(키 또는 드라이브가 연결되면 초록 점)
- 진행률 아래 **`전체 | 살 것만 | 샀어요` 필터 칩** (v1.2.0) — 각 칩에 항목 수 배지
  - `살 것만`: 아직 체크하지 않은 항목만 · `샀어요`: 체크한 항목만
  - 필터 중에는 보여 줄 항목이 있는 섹션만 펼쳐서 보이고, 항목이 0개인 섹션은 숨김. 남는 항목이 없으면 안내 문구
  - `전체`: 기존처럼 12개 판매처 섹션 모두 표시(물건 없는 섹션은 접힘 + 빈 안내)
  - 필터 선택은 이번 창에서만 유지(새로 열면 `전체`)
- 판매처 섹션 12개 (v1.2.0): `칼디 ☕` · `돈키호테 🐧` · `드럭스토어 💊` · `세븐일레븐 7️⃣` · `로손 🏪` · `패밀리마트 🍙` · `무인양품 🧺` · `다이소 💯` · `스탠다드 프로덕츠 🌿` · `유니클로 👕` · `로프트 ✏️` · `기타 🎁`
  - v1.1.0 의 `편의점(conv)` 은 세븐일레븐·로손·패밀리마트 3사로 분리. 예전에 `conv` 로 저장해 둔 직접 추가 항목은 불러올 때 `기타(etc)` 로 옮겨 깨지지 않음
  - 섹션 헤더: 도시별 지점 수(`도쿄 3곳`), 완료/전체 카운트 배지, 접기/펼치기
  - 지점 칩: 앞 2곳 + `+N`(펼치면 전 지점, `접기`로 다시 접힘) · 칩을 탭하면 **구글 지도**에서 그 지점이 열림(일본어 공식 매장명 + 도시 검색, 새 탭·핀/외부링크 아이콘)
  - `🗺️ 칼디 주변` 같은 **주변 검색** 칩: 지금 고른 도시(도쿄/후쿠오카)에서 그 판매처 매장을 구글 지도로 바로 검색 (12개 판매처 모두)
  - `🏨 호텔 근처` 칩(r2): 현재 도시의 호텔 위치가 설정에 저장돼 있으면 `🗺️ OO 주변` 바로 옆에 자동으로 표시 — `mapUrl(nb.q + ' near ' + hotel + ' ' + city.ja)` 로 구글 지도에서 그 호텔 주변의 해당 판매처를 바로 검색. 호텔이 비어 있으면 칩은 숨김
  - 도시 선택(r3): 홈 탭 대신 설정에서 고른 여행 지역 하나만 표시
  - 물건이 없는 섹션은 처음에 접혀 있고, 물건이 있는 섹션은 펼쳐져 열림
- 항목 행: 구매 체크(원) · 썸네일(탭하면 사진 크게 보기) · 제품명(한국어 정확한 명칭)/일본어 공식 명칭/영문·용량/내 메모 · 가격
  - 구매 팁(`tip`)이 있으면 항목 아래 작은 `💡 ...` 박스로 보이고(줄바꿈한 여러 줄 그대로 표시), 상세 시트에도 보임
- `＋ 추가`(우측 하단): 사진 · 제품명 · 일본어 이름(선택) · 영문/메모 · 예상 가격 · 판매처(12종 3열×4줄 칩 그리드) · 구매 팁(선택) · 갤러리 사진(자동 리사이즈)
- 항목 이름을 탭하면 상세 시트: 기본 항목은 정보 + `내 메모`, 직접 추가한 항목은 수정·삭제

## 🗾 여행 지역 (v1.2.0-r3)

- 홈 상단의 `.citybar`(도쿄 | 후쿠오카 탭)는 없애고, `⚙️ 설정` 시트 맨 위 **🗾 여행 지역** 섹션의 두 버튼(`🗼 도쿄` / `🍜 후쿠오카`, `role="radio"`)으로 고른 한 지역만 홈에 표시
  - 누르면 **바로 적용** — 홈의 섹션 헤더(`도쿄 3곳`), 지점 칩, `🗺️ 주변` 검색(東京/福岡), `🏨 호텔 근처` 검색, 헤더 호텔 배지가 그 지역으로 바뀜
  - 선택은 `localStorage` **`jp_shop_city_v1`** (`'tokyo'` | `'fukuoka'`, 기본 `tokyo`)에 영구 저장 → 새로고침·다시 열어도 유지 (r2의 sessionStorage 값은 한 번만 이어받음)
  - 드라이브 백업 데이터에도 **`city`** 로 포함·복원됨 (병합 시 이 기기에서 고른 적이 있으면 이 기기 값, 없으면 원격 값)

## 🏨 내 호텔 위치 (v1.2.0-r2 · r3 보완)

- `⚙️ 설정` 시트 **🏨 내 호텔 위치** 섹션 (지금 고른 지역의 호텔 등록 여부 배지 `미등록/등록됨`)
  - 지금 고른 여행 지역의 호텔 입력칸만 보임 — `도쿄 호텔` `#s-hotel-tokyo` / `후쿠오카 호텔` `#s-hotel-fukuoka` (지역을 바꾸면 그 지역 칸으로 교체, 두 도시 값 모두 보관)
  - 안내·placeholder는 **지점명·주소 중심**(r3) — `지점명·주소 권장`, `예: 도미인 프리미엄 시부야 진구마에`, 아래 안내 `체인이 여러 곳이면 지점명이나 주소를 적어 주세요 (예: 도미인 프리미엄 시부야 진구마에)`
  - 입력칸 옆 **`📍 지도에서 확인`** 링크(`#map-hotel-tokyo` / `#map-hotel-fukuoka`, `target="_blank" rel="noopener noreferrer"`) — 입력칸에 값이 있으면 `mapUrl(호텔 + ' ' + 도시 일본어명)`(東京/福岡)으로 구글 지도를 열어 위치를 바로 확인. 비어 있으면 `aria-disabled="true"`(회색)이고 누르면 입력칸으로 포커스 + `호텔 이름·지점을 먼저 적어 주세요` 토스트
  - 설정 `저장` 을 누를 때 함께 저장 → 이 기기 `localStorage` `jp_shop_hotels_v1` (`{ tokyo:'...', fukuoka:'...' }`, 앞뒤 공백 정리·최대 80자)
  - 호텔이 바뀌면 판매처 카드의 `🏨 호텔 근처` 칩과 헤더 배지를 다시 그리고, 드라이브 자동 저장이 켜져 있으면 1.5초 뒤 자동 백업
  - 드라이브 백업 데이터 `{ checks, memos, userItems, hotels, city }` 에 포함되어 재설치·새 기기에서도 복원됨 (병합 시 도시별로 이 기기 값이 있으면 이 기기 값, 비어 있으면 원격 값)
- 헤더 호텔 배지 — 등록 시 `🏨 도쿄 · 신주쿠 프린스 호텔`(누르면 설정 열림 · 옆에 `변경`), 미등록 시 `🗼 도쿄 · 호텔 위치를 등록해 보세요`(`설정`). 여행 지역이 후쿠오카면 🍜/후쿠오카로 바뀜
- 여행 지역을 바꾸면 그 도시의 호텔로 배지·칩이 바뀜 (도쿄 호텔만 있고 후쿠오카 호텔이 비면 후쿠오카에서는 칩이 보이지 않음)

## ☁️ 구글 드라이브 자동 저장 & 복원 (v1.2.0)

- `⚙️ 설정` 시트 아래쪽 **☁️ 구글 드라이브 자동 저장** 섹션
  - 입력칸: `Apps Script 웹앱 주소 (/exec)`, `백업 비밀번호`(선택 — 비워두어도 됨, `보기/숨기기` 토글)
  - 버튼: `지금 드라이브에 저장`, `드라이브에서 불러오기` · 상태 배지(`미설정 / 연결됨 / 비밀번호 오류 / 연결 오류`) · `마지막 저장 · 마지막 복원` 시각 표시
  - `저장` 버튼은 Gemini API 키(비우면 기존 키 유지)와 드라이브 주소·비밀번호를 함께 저장하고 ping 으로 연결·비밀번호를 확인
- **자동 동작**: 주소가 저장돼 있으면 물건 추가·수정·삭제·체크·메모·호텔 위치·여행 지역 변경 시 **1.5초 디바운스**로 자동 저장
  - 저장은 `fetch(url, { method:'POST', mode:'no-cors', body: JSON.stringify({action:'push', pw, savedAt, data}) })` — 사진(base64)이 여러 장 들어가도 되도록 응답을 읽지 않는 no-cors 로 보냄
  - 앱을 새로 열면 0.5초 뒤 최신 백업을 확인 — 로컬이 비었거나 백업이 더 새로우면 불러오고, 로컬에 아직 안 올라간 변경이 있으면 **합쳐서(항목 id 합집합·체크 합집합·메모는 비어 있지 않은 쪽·같은 id 는 updatedAt 이 최신인 쪽)** 복원 후 다시 저장
  - 불러오기는 CORS `fetch`(GET `?action=pull&pw=…`) 를 먼저 시도하고, 실패하면 **JSONP**(script 태그, `callback=…`) 폴백
  - 백업 비밀번호는 이 기기에만 저장하고, 요청에는 SHA-256 해시(`sha256:…`)만 보냄. 백업 파일에는 그 해시가 `pw` 로 저장되어 다른 기기에서 같은 비밀번호를 넣어야 열림 (한 번 걸린 비밀번호는 앱에서 바꿀 수 없고, 편집기에서 `resetBackupPassword()` 를 실행하면 지워짐)
  - 백업 내용: `{ checks, memos, userItems, hotels, city }`(직접 추가한 물건의 사진 `img` dataURL·도시별 호텔 위치·여행 지역 포함, `city` 는 r3)
- **Apps Script 코드**: 앱 저장소의 `apps-script.gs` (= `downloads/japan_apps-script.txt`) — 통째로 복사해 script.google.com 새 프로젝트에 붙여넣고 [배포] → [새 배포] → [웹 앱] · 실행: 나 · 액세스: 모든 사용자 → `/exec` 주소를 앱 설정에 붙여넣음
  - 드라이브의 `japan-shopping-backup/japan_shopping_backup.json` 에 저장·조회 (`doGet` ping/pull · `doPost` push · 비밀번호 검증 · LockService · `checkBackup()` · `resetBackupPassword()`)
  - 접속: `GET ?action=ping&pw=…`, `GET ?action=pull&pw=…`, `POST {action:'push', pw, savedAt, data}` (+ `&callback=…` JSONP)

## ✨ AI 사진 자동 인식 (v1.1.0)

- `⚙️` 설정 시트에서 본인의 **Gemini API 키**를 입력·저장·삭제 (`localStorage` `jp_shop_gemini_key_v1`, 이 기기에만 저장)
  - 입력 칸은 `type="password"` + `보기/숨기기` 토글, 상태 배지 `연결됨` / `미설정`, 저장된 키는 마스킹 표시(`AIza••••••••1234`)
  - 키 발급 링크: https://aistudio.google.com/apikey
- `＋ 추가` 모달에서 사진을 고르면:
  - 키가 있으면 바로 (또는 `✨ AI로 자동 채우기` 버튼으로) **Gemini API** 호출 → 폼의 `제품명`·`일본어 이름`·`영문/메모`·`예상 가격`·`판매처`·`구매 팁` 자동 입력. 확인·수정 후 `추가하기`만 누르면 됨
  - 구매 팁 입력칸은 여러 줄 `textarea` — 내용 양에 따라 높이가 자동으로 늘고(최소 66px·최대 160px, 그 이상은 칸 안 스크롤), AI가 채운 팁은 빈 줄·앞뒤 공백만 정리하고 줄바꿈 그대로(최대 240자) 넣는다
  - 키가 없으면 "설정에서 Gemini API 키를 넣으면 사진만으로 자동 입력돼요" 안내 + `설정으로 이동` 버튼(그 자리에서 키를 저장하고 닫으면 이어서 분석)
- 호출 방식 (v1.1.0-r4):
  - 먼저 `GET https://generativelanguage.googleapis.com/v1beta/models?key=…` 로 **이 키가 쓸 수 있는 모델 목록**을 조회 (`supportedGenerationMethods`에 `generateContent`가 있는 `gemini-*`만, 키별 세션 내 캐시). 2026-12 기준 새 Google AI Studio 키에서는 `gemini-2.5-flash`가 404(`no longer available to new users`)로 막혀 있어 고정 모델명을 쓰지 않는다
  - 후보 순서: `gemini-3.5-flash` → `gemini-3-flash` → `gemini-3.5-flash-lite` → `gemini-flash-latest` → `gemini-flash-lite-latest` → `gemini-2.5-flash` → `gemini-2.5-flash-lite` → `gemini-2.0-flash` 중 목록에 있는 것(+ 그 밖의 generateContent 가능 `gemini-*`는 뒤에). 목록 조회가 실패하면 이 우선순위 리스트 전체를 후보로 쓴다
  - 후보마다 `tools: [{ google_search: {} }]`(그라운딩)로 먼저 호출 → 실패 시 같은 모델을 그라운딩 없이(`responseMimeType: application/json` + 스키마) 호출. 그라운딩 요청은 `responseMimeType`과 함께 쓰지 않고 프롬프트로 순수 JSON을 요청한 뒤 응답 텍스트에서 `{...}`를 안전하게 추출
  - 404(모델 없음·새 키 차단)면 응답문의 대체 모델 힌트(`models/(gemini-[a-z0-9.-]+)`)를 꺼내 **그 모델을 다음 차례로 즉시 시도**한 뒤, 나머지 후보로 순차 폴백
  - **429(무료 사용 한도) 폴백**: 그라운딩 호출이 429면 같은 모델을 그라운딩 없이 다시 시도하고, 그것도 429면 다음 후보 모델(`flash-lite` 계열 포함)로 계속 넘어간다. 모든 후보가 전부 429(또는 실패)일 때만 마지막 429 안내를 띄운다
  - 키 오류(400·401) · 권한(403)만 폴백 없이 바로 한국어 안내. 오류 문구 끝에는 진단용 짧은 코드가 붙는다 — 예: `(429 · gemini-2.0-flash)`
- 응답 JSON 필드: `name`(한국어 공식 제품명) · `nameJa`(일본어 공식 제품명) · `sub`(영문/용량) · `price`(`¥645`) · `cat`(`kaldi|donki|drug|seven|lawson|famima|muji|daiso|standard|uniqlo|loft|etc`, v1.2.0) · `tip`(구매 팁 — 짧은 1~3줄, `\\n` 줄바꿈 허용, 없으면 `""`)
  - `applyAiResult` 는 새 12개 키와 함께 흔한 동의어(일본어 매장명·영문·한국어 이름, 예전 `conv`)를 매핑한다

## 데이터 구조

- `index.html` 안 `DEFAULT_ITEMS` — 공식 목록(내가 캡처를 받아 추가해 푸시하는 항목)
  - 필드: `id, cat(kaldi|donki|drug|seven|lawson|famima|muji|daiso|standard|uniqlo|loft|etc), name(한국어 정확한 명칭), nameJa(일본어 공식 명칭, 매장에서 찾기용), sub(영문/용량), price, tip(선택), img, thumb`
  - 첫 항목: `스위츠 & 캔디 초콜릿 크림즈 (바닐라)` / `スウィーツ＆キャンディ チョコレートクリームズ（バニラ）` / `Belgian Chocolate Creams Vanilla · 100g` / `¥645`
  - 새 항목을 넣을 때: 캡처를 `assets/items/<id>.jpg`(+ `-thumb.jpg`)로 넣고 `sw.js`의 `CACHE` r번호와 `ASSETS`를 올린다
- `BRANCHES` — 도시별 판매처 주요 지점(12개 판매처 × 도쿄/후쿠오카 2~3곳): `{ name(칩 표기), q(구글 지도 검색어 = 일본어 공식 매장명 + 도시) }` (섹션 헤더 칩)
  - 링크 형식: `https://www.google.com/maps/search/?api=1&query=<encodeURIComponent(q)>`, `target="_blank" rel="noopener noreferrer"`
- `NEARBY` — 판매처별 주변 검색(12개 모두): `{ label(예: '칼디 주변'), q('カルディコーヒーファーム' 등) }` → 쿼리는 `q + ' ' + 도시 일본어명(東京/福岡)`
- **`🏨 호텔 근처` 칩 (r2)** — `NEARBY[cat].q + ' near ' + hotel + ' ' + city.ja` (hotel = `hotels[state.city]`) → 같은 구글 지도 링크 형식, `class="bchip hotel-near"`, 주변 칩 바로 다음에 위치
- localStorage(이 기기 저장):
  - `jp_shop_checked_v1` — `{ [id]: true }` 구매 체크 (id 기준이라 공식 목록이 늘어도 유지)
  - `jp_shop_user_items_v1` — 직접 추가한 물건 배열(`tip` 선택 필드 포함, 사진은 800px 이하 JPEG dataURL, `updatedAt` 은 수정 시)
  - `jp_shop_memo_v1` — `{ [id]: '메모' }`
  - `jp_shop_hotels_v1` — `{ tokyo:'호텔', fukuoka:'호텔' }` 도시별 내 호텔 위치 (r2 · 드라이브 백업에도 포함)
  - `jp_shop_city_v1` — `'tokyo'` | `'fukuoka'` 여행 지역 (r3 · 설정에서 고르고 영구 저장 · 드라이브 백업 `city` 에도 포함)
  - `jp_shop_gemini_key_v1` — 사용자가 넣은 Gemini API 키 (v1.1.0)
  - `jp_shop_drive_v1` — `{ url, pw, lastSaveAt, lastLoadAt, lastSyncAt, lastLocalChangeAt, connected, lastErr }` 드라이브 자동 저장 설정·상태 (v1.2.0)
- sessionStorage(창을 닫으면 사라짐 → 새로 열면 필터·기본 섹션부터):
  - `jp_shop_open_v1`, `jp_shop_filter_v1`(v1.2.0)

## 파일

- `index.html` — 앱 본체(HTML+CSS+JS 한 파일)
- `apps-script.gs` — ☁️ 구글 드라이브 자동 백업용 Google Apps Script 코드(같은 내용: `downloads/japan_apps-script.txt`)
- `manifest.webmanifest`, `sw.js` (캐시 `japan-shopping-v1.2.0-r3`), 아이콘 4종, `fonts/`, `assets/items/`
