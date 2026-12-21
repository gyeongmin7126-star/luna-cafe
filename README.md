# ☕ 루나 카페

메뉴를 둘러보고, 장바구니에 담아 주문하는 카페 주문 웹앱입니다. (Next.js App Router)

- 배포 URL: https://luna-cafe-tan.vercel.app

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/` | 메뉴 목록 (검색 · 카테고리 필터 · 스탬프 쿠폰) |
| `/menu/[id]` | 메뉴 상세 (없는 id는 404 페이지) |
| `/cart` | 장바구니 (수량 변경 · 합계 · 주문) |
| `/api/menus` | 메뉴 데이터 API (JSON) |

## 주요 기능

- **데이터 불러오기**: `MenuBoard`가 `/api/menus`를 `fetch`로 불러옴
- **로딩 / 빈 데이터 / 오류 처리**: 불러오는 중 표시, 검색 결과 없음 · 장바구니 비었음 안내, 요청 실패 메시지
- **장바구니**: Context로 여러 페이지가 같은 state를 공유하고 localStorage에 저장 (새로고침해도 유지)
- **재사용 컴포넌트**: `MenuCard`, `OrderButton`, `LikeButton`을 목록과 상세 페이지에서 함께 사용

## 컴포넌트

```
components/
├─ Header.js        네비게이션 + 장바구니 개수 배지
├─ CartProvider.js  장바구니 state (Context + localStorage)
├─ MenuBoard.js     데이터 fetch + 검색/카테고리 state
├─ MenuCard.js      메뉴 카드 (props: menu)
├─ OrderButton.js   장바구니 담기 (품절이면 비활성화)
├─ LikeButton.js    좋아요 카운트 state
└─ StampCard.js     스탬프 쿠폰 (배열 state)
```

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
```
