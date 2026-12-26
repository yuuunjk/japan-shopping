# 일본 쇼핑 리스트 (japan-shopping)

도쿄·후쿠오카 여행 쇼핑 리스트 PWA — 판매처별 섹션 체크리스트(2안) · 사진 자동 인식 · **v1.1.0**

- 주소: https://yuuunjk.github.io/japan-shopping/
- 화면: 412×915 폰 세로 최적화, 회전은 기기 설정을 따름(매니페스트에 `orientation` 없음)
- 글꼴: 부산단디고딕(로컬 `fonts/`), 아이콘: 틸 바탕에 크림색 쇼핑백 + 빨간 원

## 화면

- 상단: `도쿄 / 후쿠오카` 전환 · 쇼핑 진행률(`X/N 완료` + 항목 수만큼의 세그먼트 바) · 우측 `v1.1.0` 배지 + `⚙️` 설정 버튼(키가 연결되면 초록 점)
- 판매처 섹션 5개: `칼디 ☕` · `돈키호테 🐧` · `드럭스토어 💊` · `편의점 🏪` · `기타 🎁`
  - 섹션 헤더: 도시별 지점 수(`도쿄 3곳`), 완료/전체 카운트 배지, 접기/펼치기
  - 지점 칩: 앞 2곳 + `+N`(펼치면 전 지점, `접기`로 다시 접힘) · 칩을 탭하면 **구글 지도**에서 그 지점이 열림(일본어 공식 매장명 + 도시 검색, 새 탭·핀/외부링크 아이콘)
  - `🗺️ 칼디 주변` 같은 **주변 검색** 칩: 지금 고른 도시(도쿄/후쿠오카)에서 그 판매처 매장을 구글 지도로 바로 검색
  - 물건이 없는 섹션은 처음에 접혀 있고, 물건이 있는 섹션은 펼쳐져 열림
- 항목 행: 구매 체크(원) · 썸네일(탭하면 사진 크게 보기) · 제품명(한국어 정확한 명칭)/일본어 공식 명칭/영문·용량/내 메모 · 가격
  - 구매 팁(`tip`)이 있으면 항목 아래 작은 `💡 ...` 박스로 보이고(줄바꿈한 여러 줄 그대로 표시), 상세 시트에도 보임
- `＋ 추가`(우측 하단): 사진 · 제품명 · 일본어 이름(선택) · 영문/메모 · 예상 가격 · 판매처 · 구매 팁(선택) · 갤러리 사진(자동 리사이즈)
- 항목 이름을 탭하면 상세 시트: 기본 항목은 정보 + `내 메모`, 직접 추가한 항목은 수정·삭제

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
- 응답 JSON 필드: `name`(한국어 공식 제품명) · `nameJa`(일본어 공식 제품명) · `sub`(영문/용량) · `price`(`¥645`) · `cat`(`kaldi|donki|drug|conv|etc`) · `tip`(구매 팁 — 짧은 1~3줄, `\n` 줄바꿈 허용, 없으면 `""`)

## 데이터 구조

- `index.html` 안 `DEFAULT_ITEMS` — 공식 목록(내가 캡처를 받아 추가해 푸시하는 항목)
  - 필드: `id, cat(kaldi|donki|drug|conv|etc), name(한국어 정확한 명칭), nameJa(일본어 공식 명칭, 매장에서 찾기용), sub(영문/용량), price, tip(선택), img, thumb`
  - 첫 항목: `스위츠 & 캔디 초콜릿 크림즈 (바닐라)` / `スウィーツ＆キャンディ チョコレートクリームズ（バニラ）` / `Belgian Chocolate Creams Vanilla · 100g` / `¥645`
  - 새 항목을 넣을 때: 캡처를 `assets/items/<id>.jpg`(+ `-thumb.jpg`)로 넣고 `sw.js`의 `CACHE` r번호와 `ASSETS`를 올린다
- `BRANCHES` — 도시별 판매처 주요 지점: `{ name(칩 표기), q(구글 지도 검색어 = 일본어 공식 매장명 + 도시) }` (섹션 헤더 칩)
  - 링크 형식: `https://www.google.com/maps/search/?api=1&query=<encodeURIComponent(q)>`, `target="_blank" rel="noopener noreferrer"`
- `NEARBY` — 판매처별 주변 검색: `{ label(예: '칼디 주변'), q('カルディコーヒーファーム' 등) }` → 쿼리는 `q + ' ' + 도시 일본어명(東京/福岡)`
- localStorage(이 기기 저장):
  - `jp_shop_checked_v1` — `{ [id]: true }` 구매 체크 (id 기준이라 공식 목록이 늘어도 유지)
  - `jp_shop_user_items_v1` — 직접 추가한 물건 배열(`tip` 선택 필드 포함, 사진은 800px 이하 JPEG dataURL)
  - `jp_shop_memo_v1` — `{ [id]: '메모' }`
  - `jp_shop_gemini_key_v1` — 사용자가 넣은 Gemini API 키 (v1.1.0)
- sessionStorage(창을 닫으면 사라짐 → 새로 열면 도쿄·기본 섹션부터):
  - `jp_shop_city_v1`, `jp_shop_open_v1`

## 파일

- `index.html` — 앱 본체(HTML+CSS+JS 한 파일)
- `manifest.webmanifest`, `sw.js` (캐시 `japan-shopping-v1.1.0-r4`), 아이콘 4종, `fonts/`, `assets/items/`
