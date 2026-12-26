# 일본 쇼핑 리스트 (japan-shopping)

도쿄·후쿠오카 여행 쇼핑 리스트 PWA — 판매처별 섹션 체크리스트(2안) · **v1.0.0**

- 주소: https://yuuunjk.github.io/japan-shopping/
- 화면: 412×915 폰 세로 최적화, 회전은 기기 설정을 따름(매니페스트에 `orientation` 없음)
- 글꼴: 부산단디고딕(로컬 `fonts/`), 아이콘: 틸 바탕에 크림색 쇼핑백 + 빨간 원

## 화면

- 상단: `도쿄 / 후쿠오카` 전환 · 쇼핑 진행률(`X/N 완료` + 항목 수만큼의 세그먼트 바)
- 판매처 섹션 5개: `칼디 ☕` · `돈키호테 🐧` · `드럭스토어 💊` · `편의점 🏪` · `기타 🎁`
  - 섹션 헤더: 도시별 지점 수(`도쿄 3곳`), 완료/전체 카운트 배지, 접기/펼치기
  - 지점 칩: 앞 2곳 + `+N`(펼치면 전 지점, `접기`로 다시 접힘) · 칩을 탭하면 **구글 지도**에서 그 지점이 열림(일본어 공식 매장명 + 도시 검색, 새 탭·핀/외부링크 아이콘)
  - `🗺️ 칼디 주변` 같은 **주변 검색** 칩: 지금 고른 도시(도쿄/후쿠오카)에서 그 판매처 매장을 구글 지도로 바로 검색
  - 물건이 없는 섹션은 처음에 접혀 있고, 물건이 있는 섹션은 펼쳐져 열림
- 항목 행: 구매 체크(원) · 썸네일(탭하면 사진 크게 보기) · 제품명(한국어 정확한 명칭)/일본어 공식 명칭/영문·용량/내 메모 · 가격
- `＋ 추가`(우측 하단): 제품명 · 일본어 이름(선택) · 영문/메모 · 예상 가격 · 판매처 · 갤러리 사진(자동 리사이즈)
- 항목 이름을 탭하면 상세 시트: 기본 항목은 정보 + `내 메모`, 직접 추가한 항목은 수정·삭제

## 데이터 구조

- `index.html` 안 `DEFAULT_ITEMS` — 공식 목록(내가 캡처를 받아 추가해 푸시하는 항목)
  - 필드: `id, cat(kaldi|donki|drug|conv|etc), name(한국어 정확한 명칭), nameJa(일본어 공식 명칭, 매장에서 찾기용), sub(영문/용량), price, img, thumb`
  - 첫 항목: `스위츠 & 캔디 초콜릿 크림즈 (바닐라)` / `スウィーツ＆キャンディ チョコレートクリームズ（バニラ）` / `Belgian Chocolate Creams Vanilla · 100g` / `¥645`
  - 새 항목을 넣을 때: 캡처를 `assets/items/<id>.jpg`(+ `-thumb.jpg`)로 넣고 `sw.js`의 `CACHE` r번호와 `ASSETS`를 올린다
- `BRANCHES` — 도시별 판매처 주요 지점: `{ name(칩 표기), q(구글 지도 검색어 = 일본어 공식 매장명 + 도시) }` (섹션 헤더 칩)
  - 링크 형식: `https://www.google.com/maps/search/?api=1&query=<encodeURIComponent(q)>`, `target="_blank" rel="noopener noreferrer"`
- `NEARBY` — 판매처별 주변 검색: `{ label(예: '칼디 주변'), q('カルディコーヒーファーム' 등) }` → 쿼리는 `q + ' ' + 도시 일본어명(東京/福岡)`
- localStorage(이 기기 저장):
  - `jp_shop_checked_v1` — `{ [id]: true }` 구매 체크 (id 기준이라 공식 목록이 늘어도 유지)
  - `jp_shop_user_items_v1` — 직접 추가한 물건 배열(사진은 800px 이하 JPEG dataURL)
  - `jp_shop_memo_v1` — `{ [id]: '메모' }`
- sessionStorage(창을 닫으면 사라짐 → 새로 열면 도쿄·기본 섹션부터):
  - `jp_shop_city_v1`, `jp_shop_open_v1`

## 파일

- `index.html` — 앱 본체(HTML+CSS+JS 한 파일)
- `manifest.webmanifest`, `sw.js` (캐시 `japan-shopping-v1.0.0-r3`), 아이콘 4종, `fonts/`, `assets/items/`
