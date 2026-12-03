# 폴더 구조와 주요 코드

[README](README.md#3-폴더-구조-및-주요-코드)의 3절을 보충해, 전체 폴더 트리와 파일별 역할을 정리한 문서입니다.

[1. 폴더 배치와 가져오기 규칙](#1-폴더-배치와-가져오기-규칙) · [2. 전체 폴더 트리](#2-전체-폴더-트리) · [3. 폴더별 파일 설명](#3-폴더별-파일-설명) · [4. 아이콘과 정적 페이지 가이드](#4-아이콘과-정적-페이지-가이드)

---

## 1. 폴더 배치와 가져오기 규칙

`src/` 안의 코드는 쓰이는 범위에 따라 폴더를 나눕니다.

| 기준 | 위치 | 예시 |
|---|---|---|
| 한 기능(검색, 찜)에서만 쓰는 코드(UI·훅·상태·순수 함수) | `src/features/<기능>/` | `SearchForm`, `wishlistStore` |
| 두 기능이 함께 쓰거나 특정 기능에 묶이지 않는 범용 UI | `src/components/` | `BookItem`, `Select` |
| 화면과 무관한 공용 코드 | `src/lib/` | `cn`, `persist`, `useIntersection` |
| 라우트 단위 화면과 공통 틀 | `src/pages/` | `Layout`, `SearchPage`, `WishlistPage` |
| 카카오 API 요청과 응답 변환 | `src/api/` | `client.ts`, `books.ts` |

다른 폴더의 파일은 `@/`로, 같은 폴더의 파일은 `./`로 가져옵니다. `@/`는 `src/`를 가리키는 별칭으로, [tsconfig.app.json](tsconfig.app.json)의 `paths`에 정의하고 [vite.config.ts](vite.config.ts)가 `resolve.tsconfigPaths`로 그대로 읽습니다.

### 모듈 의존 방향

```mermaid
flowchart TB
  Entry["main.tsx / App.tsx"] --> Pages["pages/ (화면)"]
  Entry --> Client["api/client.ts"]
  Pages --> Search["features/search/"]
  Pages --> WishItem["features/wishlist/WishBookItem.tsx"]
  Pages --> WishStore["features/wishlist/wishlistStore.ts, wishlist.ts"]
  Pages --> Components["components/ (공용 UI)"]
  Pages --> Lib["lib/"]
  Search --> API["api/books.ts"]
  Search --> Components
  Search --> Lib
  Search --> Assets["assets/ (SVG 7개)"]
  WishItem --> WishStore
  WishItem --> Components
  WishItem -.->|타입| API
  WishStore --> Lib
  WishStore -.->|타입| API
  API --> Client
  Components --> Lib
  Components --> Assets
  Components -.->|타입| API
```

점선은 `Book` 같은 타입만 가져오는 의존입니다. 테스트 파일은 그림에서 뺐습니다.

> [!IMPORTANT]
> - `components/`가 `features/`를 가져오지 않도록 [`src/features/wishlist/WishBookItem.tsx`](src/features/wishlist/WishBookItem.tsx) 래퍼를 두어 스토어 구독과 [`src/components/BookItem.tsx`](src/components/BookItem.tsx) 렌더링을 분리했습니다.
> - [`src/api/books.ts`](src/api/books.ts)의 `toBook()`이 카카오 응답을 앱 전용 `Book` 타입으로 한 번 바꾸므로, 화면과 저장소는 카카오 응답 형식을 모릅니다.

---

## 2. 전체 폴더 트리

> [!NOTE]
> [README 3절](README.md#3-폴더-구조-및-주요-코드)에는 요약 트리만 두고, 이 문서에 `src/`와 `public/`의 전체 파일을 적었습니다. 단위 테스트 7개 파일(56개 테스트)의 검증 대상과 테스트 수는 [README 5절](README.md#5-강조하고-싶은-기능)에 있습니다.

```text
src/
├── api/
│   ├── books.ts                  # 책 검색: 응답 타입, toBook, searchBooks
│   ├── books.test.ts
│   ├── client.ts                 # 카카오 요청 공통: 키 확인, 인증 헤더, 쿼리스트링, 오류 클래스, 재시도 조건
│   └── client.test.ts
├── assets/                       # 아이콘 SVG 7개
│   ├── icon-book.svg
│   ├── icon-chevron.svg
│   ├── icon-close-gray.svg
│   ├── icon-close.svg
│   ├── icon-like-fill.svg
│   ├── icon-like-line.svg
│   └── icon-search.svg
├── components/                   # 공용 UI
│   ├── BookItem.tsx
│   ├── EmptyState.tsx
│   ├── Header.tsx
│   ├── ResultCount.tsx
│   ├── Select.tsx                # 재사용 셀렉트 (select-only combobox)
│   ├── bookPrice.ts              # 할인 판별, 표시 가격, 가격 표기
│   ├── bookPrice.test.ts
│   └── buttonStyles.ts           # 버튼 클래스 묶음
├── features/
│   ├── search/
│   │   ├── DetailSearch.tsx      # 상세 검색 버튼, 팝업 열림·임시 입력값
│   │   ├── DetailSearchPopup.tsx
│   │   ├── SearchBox.tsx         # 입력창과 최근 검색어 패널
│   │   ├── SearchForm.tsx        # 전체·상세 검색이 함께 쓰는 runSearch
│   │   ├── bookPages.ts
│   │   ├── bookPages.test.ts
│   │   ├── lastSearchStore.ts    # 헤더 "도서 검색" 탭이 돌아갈 마지막 검색 주소
│   │   ├── recentKeywords.ts     # 최근 검색어 추가·삭제·저장값 검증
│   │   ├── recentKeywords.test.ts
│   │   ├── recentSearchStore.ts
│   │   ├── useBookSearch.ts
│   │   └── useSearchConditions.ts
│   └── wishlist/
│       ├── WishBookItem.tsx
│       ├── wishlist.ts           # 찜 토글, 저장값 검증
│       ├── wishlist.test.ts
│       └── wishlistStore.ts
├── lib/                          # 화면과 무관한 공용 코드
│   ├── cn.ts                     # clsx + tailwind-merge, 커스텀 토큰 등록
│   ├── cn.test.ts
│   ├── persist.ts
│   └── useIntersection.ts
├── pages/
│   ├── Layout.tsx
│   ├── SearchPage.tsx
│   └── WishlistPage.tsx
├── App.tsx                       # 라우트와 nuqs 어댑터
├── index.css                     # @theme 토큰, 커서와 포커스 링
├── main.tsx                      # QueryClient 기본 옵션
└── vite-env.d.ts                 # 환경 변수 타입 선언

public/
├── favicon.svg                   # 브라우저 탭 파비콘
└── page-guide/                   # 개발 서버 전용 정적 페이지 가이드 (빌드 결과물에서는 제외)
    ├── guide.css
    ├── guide.js
    ├── search.html
    ├── wishlist.html
    └── flow/
        ├── LICENSE-flow-viewer.txt
        ├── flow-fonts.js
        ├── flow-viewer.css
        ├── flow-viewer.js
        ├── search.html
        └── wishlist.html
```

---

## 3. 폴더별 파일 설명

### API (`src/api/`)

| 파일 | 하는 일 |
|---|---|
| [`src/api/client.ts`](src/api/client.ts) | 요청은 `fetch` 하나로 보냅니다(`kakaoGet`). `VITE_KAKAO_REST_API_KEY` 확인, `Authorization: KakaoAK` 인증 헤더, 쿼리스트링 조립을 맡습니다. `ApiError`·`NetworkError`·`InvalidResponseError`를 구분해 던지고, 재시도 조건 `shouldRetry`를 둡니다. |
| [`src/api/books.ts`](src/api/books.ts) | `KakaoDocument`·`KakaoResponse`·`Book`·`SearchTarget`·`SearchResult` 타입과 `toBook()`, `searchBooks()`가 있습니다. `id`는 `isbn` 문자열이고, 비어 있으면 `url`을 씁니다. |
| [`src/api/client.test.ts`](src/api/client.test.ts), [`src/api/books.test.ts`](src/api/books.test.ts) | `ApiError` 안내 문구, 재시도 조건(`shouldRetry`), `toBook()` 변환을 검증합니다. `fetch`를 가짜로 바꿔 `kakaoGet`이 네트워크 오류·취소·실패 응답·읽지 못한 응답을 구분하는지와 `searchBooks`의 응답 형식 검증도 확인합니다. |

### 검색 기능 (`src/features/search/`)

| 파일 | 하는 일 |
|---|---|
| [`src/features/search/SearchForm.tsx`](src/features/search/SearchForm.tsx) | 전체 검색과 상세 검색이 함께 쓰는 `runSearch`를 둡니다. 한쪽을 실행하면 다른 쪽 조건은 초기화됩니다. |
| [`src/features/search/SearchBox.tsx`](src/features/search/SearchBox.tsx) | 검색어 입력창과 최근 검색어 목록 패널을 그립니다. |
| [`src/features/search/DetailSearch.tsx`](src/features/search/DetailSearch.tsx) | 상세 검색 버튼과 팝업 열림 상태, 팝업 안의 임시 입력값을 관리합니다. |
| [`src/features/search/DetailSearchPopup.tsx`](src/features/search/DetailSearchPopup.tsx) | 검색 조건(`제목`, `저자명`, `출판사`) 선택과 상세 검색어 입력 폼을 담은 다이얼로그 UI입니다. |
| [`src/features/search/useSearchConditions.ts`](src/features/search/useSearchConditions.ts) | `nuqs`로 주소의 `q`와 `target`을 읽고 검증합니다. 허용하지 않은 `target`은 없는 값으로 읽습니다. 상세 검색 조건 목록(`detailSearchTargets`)과 타입(`DetailSearchTarget`)도 여기 두어 팝업이 같은 목록을 씁니다. |
| [`src/features/search/useBookSearch.ts`](src/features/search/useBookSearch.ts) | `useInfiniteQuery`로 10건씩 받습니다. `queryKey`에 조건 전체(`['books', { query, target }]`)를 넣고, `select`에서 페이지를 합치며 `id`로 중복을 지웁니다. |
| [`src/features/search/bookPages.ts`](src/features/search/bookPages.ts) | 다음 페이지 판정(`getNextPage`)과 `id` 중복 제거(`uniqueById`)를 순수 함수로 분리했습니다. |
| [`src/features/search/recentKeywords.ts`](src/features/search/recentKeywords.ts) | 최근 검색어 추가(`addKeyword`), 삭제(`removeKeyword`), 저장값 검증(`toKeywords`) 함수를 둡니다. |
| [`src/features/search/recentSearchStore.ts`](src/features/search/recentSearchStore.ts) | 최근 검색어를 `localStorage`(`cdri-recent-searches`)에 저장하는 Zustand `persist` 저장소입니다. |
| [`src/features/search/lastSearchStore.ts`](src/features/search/lastSearchStore.ts) | 헤더 "도서 검색" 탭이 돌아갈 마지막 검색 주소를 메모리에 보관합니다(`persist` 없음). |
| [`src/features/search/bookPages.test.ts`](src/features/search/bookPages.test.ts), [`src/features/search/recentKeywords.test.ts`](src/features/search/recentKeywords.test.ts) | 다음 페이지 판정(50페이지 상한)과 `id` 중복 제거, 최근 검색어 추가·삭제·저장값 검증 규칙을 검증합니다. |

### 찜 기능 (`src/features/wishlist/`)

| 파일 | 하는 일 |
|---|---|
| [`src/features/wishlist/wishlist.ts`](src/features/wishlist/wishlist.ts) | 찜 토글(`toggleWish`)과 저장값 검증(`toWishlist`) 순수 함수를 둡니다. |
| [`src/features/wishlist/wishlistStore.ts`](src/features/wishlist/wishlistStore.ts) | 찜 목록을 Zustand `persist`로 `localStorage`(`cdri-wishlist`)에 저장하고, 불러올 때 `merge`에서 저장값을 검증합니다. |
| [`src/features/wishlist/WishBookItem.tsx`](src/features/wishlist/WishBookItem.tsx) | 자기 책의 찜 여부(`boolean`)만 구독해 [`src/components/BookItem.tsx`](src/components/BookItem.tsx)에 넘깁니다. |
| [`src/features/wishlist/wishlist.test.ts`](src/features/wishlist/wishlist.test.ts) | 찜 토글의 순서와 불변성, 깨진 저장값과 중복 `id`를 걸러내는 규칙을 검증합니다. |

### 공용 UI (`src/components/`)

| 파일 | 하는 일 |
|---|---|
| [`src/components/BookItem.tsx`](src/components/BookItem.tsx) | 검색 결과와 찜 목록이 함께 쓰는 도서 항목입니다. 펼침 상태를 항목 안에 두어 여러 항목을 함께 펼칠 수 있습니다. |
| [`src/components/bookPrice.ts`](src/components/bookPrice.ts) | 할인 판별(`hasDiscount`), 표시 가격(`displayPrice`), 가격 표기(`formatPrice`) 함수를 둡니다. |
| [`src/components/bookPrice.test.ts`](src/components/bookPrice.test.ts) | 할인 판별과 표시 가격의 경계 경우(판매가가 정가와 같을 때, 판매가 `-1`·`0`, 정가 `0`원)와 가격 표기를 검증합니다. |
| [`src/components/buttonStyles.ts`](src/components/buttonStyles.ts) | `구매하기`는 `<a>`, 나머지는 `<button>`이라 컴포넌트 대신 클래스 묶음으로 스타일을 공유합니다. |
| [`src/components/EmptyState.tsx`](src/components/EmptyState.tsx) | 책 아이콘과 안내 문구를 보여 주는 빈 상태 UI입니다. |
| [`src/components/Header.tsx`](src/components/Header.tsx) | 서비스 이름(`CERTICOS BOOKS`)과 두 화면(`도서 검색`, `내가 찜한 책`) 탭을 그립니다. |
| [`src/components/ResultCount.tsx`](src/components/ResultCount.tsx) | 목록 제목과 건수(`총 N건`)를 표시합니다. |
| [`src/components/Select.tsx`](src/components/Select.tsx) | WAI-ARIA `select-only combobox` 패턴으로 만든 재사용 셀렉트입니다. |

### 공용 유틸리티 (`src/lib/`)

| 파일 | 하는 일 |
|---|---|
| [`src/lib/cn.ts`](src/lib/cn.ts) | `clsx`와 `tailwind-merge`를 묶습니다. `@theme`에 만든 이름(`text-title3`, `shadow-popup` 등)을 등록해, `tailwind-merge`가 이를 색 클래스로 잘못 보고 지우지 않게 합니다. |
| [`src/lib/cn.test.ts`](src/lib/cn.test.ts) | 커스텀 토큰 병합과 우선순위를 검증합니다. |
| [`src/lib/persist.ts`](src/lib/persist.ts) | 쓰기가 실패해도 앱이 멈추지 않는 `safeLocalStorage`와, 다른 탭의 변경을 `storage` 이벤트로 다시 읽는 `rehydrateOnOtherTabChange`를 둡니다. 찜과 최근 검색어 저장소가 함께 씁니다. |
| [`src/lib/useIntersection.ts`](src/lib/useIntersection.ts) | 목록 끝의 감시 요소가 화면 `200px` 앞까지 오면 콜백을 부르는 훅입니다. 검색과 찜 화면이 함께 씁니다. |

### 화면과 진입 파일 (`src/pages/`, `src/`)

| 파일 | 하는 일 |
|---|---|
| [`src/pages/Layout.tsx`](src/pages/Layout.tsx) | [`Header`](src/components/Header.tsx)에 마지막 검색 주소를 넘기고, 각 화면(`Outlet`)을 본문 영역(`<main>`)으로 감쌉니다. |
| [`src/pages/SearchPage.tsx`](src/pages/SearchPage.tsx) | 도서 검색 화면(`/`)입니다. 상단 검색 영역 고정, 로딩·오류·빈 상태 분기, 무한 스크롤을 처리합니다. |
| [`src/pages/WishlistPage.tsx`](src/pages/WishlistPage.tsx) | 내가 찜한 책 화면(`/wishlist`)입니다. 화면에 들어온 시점의 찜 목록을 스크롤에 따라 10개씩 늘려 보여 주고, 건수(`WishCount`)만 스토어의 목록 길이를 따로 구독합니다. |
| [`src/App.tsx`](src/App.tsx) | 라우트(`/`, `/wishlist`, 그 밖의 주소 `*`는 `/`로 이동)와 `NuqsAdapter`를 설정합니다. |
| [`src/main.tsx`](src/main.tsx) | `QueryClient` 기본 옵션을 정합니다. `staleTime`은 5분이고 창 포커스 때 자동 재요청(`refetchOnWindowFocus`)을 껐습니다. 재시도 조건은 [`src/api/client.ts`](src/api/client.ts)의 `shouldRetry`로, 500대 응답과 네트워크 오류만 1번 재시도하고 4xx 응답과 키 없음 오류는 재시도하지 않습니다. 하루 호출 한도를 아끼려는 설정입니다. |
| [`src/index.css`](src/index.css) | Tailwind v4 `@theme` 토큰(색상, 글자 크기, `--container-content`, `--shadow-popup`)과 기본 커서·포커스 링을 정의합니다. |
| [`src/vite-env.d.ts`](src/vite-env.d.ts) | `VITE_KAKAO_REST_API_KEY` 환경 변수 타입과 `strictImportMetaEnv`를 선언합니다. |

---

## 4. 아이콘과 정적 페이지 가이드

<details>
<summary><code>src/assets/</code> 아이콘 SVG 7개 사용처 보기</summary>

| 파일 | 쓰이는 곳 |
|---|---|
| [`src/assets/icon-book.svg`](src/assets/icon-book.svg) | [`EmptyState.tsx`](src/components/EmptyState.tsx) |
| [`src/assets/icon-chevron.svg`](src/assets/icon-chevron.svg) | [`BookItem.tsx`](src/components/BookItem.tsx), [`Select.tsx`](src/components/Select.tsx) |
| [`src/assets/icon-close-gray.svg`](src/assets/icon-close-gray.svg) | [`DetailSearchPopup.tsx`](src/features/search/DetailSearchPopup.tsx) |
| [`src/assets/icon-close.svg`](src/assets/icon-close.svg) | [`SearchBox.tsx`](src/features/search/SearchBox.tsx) |
| [`src/assets/icon-like-fill.svg`](src/assets/icon-like-fill.svg) | [`BookItem.tsx`](src/components/BookItem.tsx) |
| [`src/assets/icon-like-line.svg`](src/assets/icon-like-line.svg) | [`BookItem.tsx`](src/components/BookItem.tsx) |
| [`src/assets/icon-search.svg`](src/assets/icon-search.svg) | [`SearchBox.tsx`](src/features/search/SearchBox.tsx) |

</details>

- [`public/favicon.svg`](public/favicon.svg): 앱 파비콘으로 [`index.html`](index.html)에서 불러옵니다.
- `public/page-guide/`: 화면별 페이지 가이드([`search.html`](public/page-guide/search.html), [`wishlist.html`](public/page-guide/wishlist.html), [`guide.css`](public/page-guide/guide.css), [`guide.js`](public/page-guide/guide.js))와 `flow/`([`search.html`](public/page-guide/flow/search.html), [`wishlist.html`](public/page-guide/flow/wishlist.html))의 동작 흐름 다이어그램이 들어 있습니다. 개발 서버 전용이라 [`vite.config.ts`](vite.config.ts)의 `excludePageGuide` 플러그인이 빌드 결과물(`dist/page-guide`)에서 지웁니다.

> [!NOTE]
> `public/page-guide/flow/`의 다이어그램 뷰어([`flow-viewer.js`](public/page-guide/flow/flow-viewer.js), [`flow-viewer.css`](public/page-guide/flow/flow-viewer.css))에는 MIT 라이선스 코드가 들어 있고, 고지는 같은 폴더의 [`LICENSE-flow-viewer.txt`](public/page-guide/flow/LICENSE-flow-viewer.txt)에 있습니다.
