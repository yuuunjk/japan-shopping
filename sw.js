/* 일본 쇼핑 리스트 · japan-shopping v1.2.0
   앱 껍데기(HTML·폰트·아이콘·기본 제품 사진)는 캐시하고, 화면(navigation)은 항상 네트워크를 먼저 본다.
   → 새 목록을 올리면 다음에 열 때 바로 반영되고, 오프라인에서는 마지막 화면이 열린다.
   v1.0.0-r1 — 첫 배포: 2안 트래블 컬러 섹션 체크리스트 · 칼디 초콜릿크림 첫 항목
   v1.0.0-r2 — 일본어 공식 명칭(nameJa) 필드 추가: 카드·상세·사진 모달에 일본어 표기, 첫 항목 정확한 명칭(스위츠 & 캔디 초콜릿 크림즈)
   v1.0.0-r3 — 지점 칩 → 구글 지도 검색 링크(일본어 공식 매장명), 판매처별 '주변 검색' 칩 추가
   v1.1.0-r1 — ⚙️ 설정(Gemini API 키) 모달 · 사진 자동 분석 '✨ AI로 자동 채우기'(gemini-2.5-flash + Google 검색 그라운딩) · 구매 팁(tip) 필드
   v1.1.0-r2 — Gemini 새 키 404 수정: /v1beta/models 로 이 키가 쓸 수 있는 모델 목록을 조회해 우선순위(3.5 Flash → …) 모델 선택 · 404 대체 모델 힌트 폴백
   v1.1.0-r3 — 429 무료 한도 폴백: 그라운딩 429 → 같은 모델 그라운딩 없이 → 다음 후보 모델(flash-lite 포함), 전부 429일 때만 한도 안내
   v1.1.0-r4 — 구매 팁 입력칸을 여러 줄 textarea로(자동 높이 조절 66~160px)·목록 카드/상세 여러 줄 표시·AI 팁 240자+줄바꿈 보존
   v1.2.0-r1 — 판매처 12종(편의점 3사 seven·lawson·famima 분리 + 무인양품·다이소·스탠다드 프로덕츠·유니클로·로프트 추가, conv 마이그레이션) · 상단 전체|살 것만|샀어요 필터 · ☁️ 구글 드라이브 자동 저장·복원(Apps Script 웹앱)
   v1.2.0-r2 — 🏨 내 호텔 위치(도쿄·후쿠오카, jp_shop_hotels_v1) 설정 · 판매처 카드 '🏨 호텔 근처' 구글 지도 검색 칩 · 헤더 도시 호텔 배지 · 드라이브 백업에 hotels 포함
   v1.2.0-r3 — 홈 상단 도시 탭 제거(한 지역만 표시) · ⚙ 설정에서 여행 지역 선택(🗼 도쿄/🍜 후쿠오카, jp_shop_city_v1 영구 저장·드라이브 백업 city) · 호텔 입력칸 지점명·주소 안내 + '📍 지도에서 확인'
   v1.2.0-r4 — 헤더 🧾 면세 팁 버튼 + #tax-sheet: 2026.11.01 개편 일본 사후 면세 환급 안내(핵심 변경·6단계·주의점·카드 vs 현금 팁)
   v1.2.0-r5 — 💱 원화 가격 보조 표기('약 ○○원'): 항목·카테고리 소계·전체 예상 합계·상세·사진 캡션·추가/수정 가격 미리보기 · 오늘 환율 자동(open.er-api → jsdelivr → localStorage 캐시 → 내장 825원) · ⚙ 설정에서 100엔당 원 직접 입력·오늘 환율 다시 불러오기 */
const CACHE = 'japan-shopping-v1.2.0-r5';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png?v=1',
  './icon-512.png?v=1',
  './icon-maskable-512.png?v=1',
  './apple-touch-icon.png?v=1',
  './fonts/BusanDandiL.woff2',
  './fonts/BusanDandiM.woff2',
  './fonts/BusanDandiB.woff2',
  './assets/items/kaldi-chocolate-creams.jpg',
  './assets/items/kaldi-chocolate-creams-thumb.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
