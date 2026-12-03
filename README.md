# CERTICOS BOOKS

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?style=flat-square&logo=typescript&logoColor=white)](package.json)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-5.108.4-FF4154?style=flat-square&logo=reactquery&logoColor=white)](package.json)
[![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=flat-square&logo=vite&logoColor=white)](package.json)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](package.json)
[![Vitest](https://img.shields.io/badge/Vitest-5.1.2-6E9F18?style=flat-square&logo=vitest&logoColor=white)](package.json)
[![Node.js](https://img.shields.io/badge/Node.js-26-339933?style=flat-square&logo=nodedotjs&logoColor=white)](.nvmrc)

CDRI 프런트엔드 사전과제로 만든 도서 검색 앱입니다(지원자 이승효).

[1. 프로젝트 개요](#1-프로젝트-개요) · [2. 실행 방법 및 환경 설정](#2-실행-방법-및-환경-설정) · [3. 폴더 구조 및 주요 코드](#3-폴더-구조-및-주요-코드) · [4. 라이브러리 선택 이유](#4-라이브러리-선택-이유) · [5. 강조하고 싶은 기능](#5-강조하고-싶은-기능) · [6. 한계와 절충](#6-한계와-절충)

---

## 1. 프로젝트 개요

카카오 책 검색 API로 책을 찾고, 마음에 드는 책을 찜해 두는 앱입니다.

| 화면 | 경로 | 주요 기능 |
|---|---|---|
| 도서 검색 | `/` | 전체 검색·상세 검색(제목, 저자명, 출판사), 10건씩 무한 스크롤, 항목을 펼쳐 소개·가격 확인, 구매하기로 도서 상세 페이지를 새 탭에서 열기 |
| 내가 찜한 책 | `/wishlist` | 최근 찜한 순서대로 10개씩 표시, `localStorage`에 저장해 브라우저를 다시 열어도 유지 |

<details>
<summary>사용 기술 스택 (<code>package.json</code> 기준)</summary>

| 구분 | 라이브러리 및 버전 |
|---|---|
| UI | React `^19.3.1`, TypeScript `~7.0.2` |
| 빌드 | Vite `^8.4.0` |
| 서버 상태 | TanStack Query `^5.108.4` |
| 라우팅·URL 상태 | React Router `^8.5.3`, nuqs `^2.10.3` |
| 브라우저 상태 | Zustand `^5.1.0` (`persist`) |
| 스타일 | Tailwind CSS `^4.3.5`, clsx `^2.1.1`, tailwind-merge `^3.7.2` |
| 테스트·린트 | Vitest `^5.1.2`, oxlint `^1.94.0` |

</details>

> [!NOTE]
> 화면별 구성과 동작 흐름은 정적 페이지 가이드 문서에 정리했습니다. 여는 방법은 [2절](#2-실행-방법-및-환경-설정)의 "페이지 가이드 열기"에 있습니다.

---

## 2. 실행 방법 및 환경 설정

Node 26이 필요합니다([`.nvmrc`](.nvmrc)).

### 빠른 시작

1. Node 26과 패키지를 설치합니다.
2. `.env` 파일을 만들고 `VITE_KAKAO_REST_API_KEY`를 입력합니다.
3. 개발 서버를 실행하고 `http://localhost:5173`에 접속합니다.

```bash
nvm install       # nvm을 쓰는 경우, .nvmrc의 버전을 설치하고 전환
npm install
cp .env.example .env
```

[Kakao Developers](https://developers.kakao.com)에서 만든 앱의 REST API 키를 `.env`에 입력합니다.

```bash
VITE_KAKAO_REST_API_KEY=<카카오 REST API 키>
```

```bash
npm run dev       # http://localhost:5173
```

> [!IMPORTANT]
> API 키가 없으면 검색 결과 자리에 키를 넣으라는 안내 문구가 나옵니다. `.env`를 고친 뒤에는 개발 서버를 다시 시작해야 반영됩니다.

### 실행 스크립트

포트는 따로 설정하지 않아 Vite 기본값(5173)입니다.

| 명령어 | 실행 내용 | 설명 |
|---|---|---|
| `npm run dev` | `vite` | 개발 서버 실행 |
| `npm test` | `vitest run` | 단위 테스트 실행 |
| `npm run lint` | `oxlint` | 린트 검사 |
| `npm run build` | `tsc -b && vite build` | 타입 검사 후 배포 빌드 |
| `npm run preview` | `vite preview` | 빌드 결과 미리 보기 |

<details>
<summary>페이지 가이드 열기 (개발 서버 전용)</summary>

개발 서버를 켠 상태에서 아래 주소로 엽니다. 터미널에 다른 포트가 표시되면 그 포트를 씁니다.

- 도서 검색: `http://localhost:5173/page-guide/search.html`
- 내가 찜한 책: `http://localhost:5173/page-guide/wishlist.html`

가이드는 `public/page-guide/`의 정적 HTML이라 앱과 따로 열리며, 디자인 시안을 지키기 위해 앱 화면에는 가이드로 가는 버튼을 두지 않았습니다. 개발 서버에서만 열리고, 배포 빌드에서는 `vite.config.ts`의 플러그인이 `dist/page-guide`를 지워 배포된 사이트에서는 접근할 수 없습니다.

</details>

---

## 3. 폴더 구조 및 주요 코드

`src/`는 기능과 책임을 기준으로 나눴습니다.

| 경로 | 역할 |
|---|---|
| `src/api/` | 카카오 책 검색 요청과 오류 구분, 응답을 앱 전용 타입으로 바꾸는 변환 |
| `src/features/<기능>/` | 한 기능(검색, 찜)에서만 쓰는 코드(UI·훅·상태·순수 함수) |
| `src/components/` | 두 기능이 함께 쓰거나 특정 기능에 묶이지 않는 범용 UI |
| `src/lib/` | 화면과 무관한 공용 유틸리티 (`cn`, `persist`, `useIntersection`) |
| `src/pages/` | 라우트 단위 화면 (`Layout`, `SearchPage`, `WishlistPage`) |

### 데이터·상태 흐름

```mermaid
flowchart LR
  Search["SearchPage / SearchForm"] <-->|"q, target 동기화"| URL["URL 쿼리 (nuqs)"]
  Search -->|"queryKey: books, query, target"| RQ["useBookSearch (TanStack Query)"]
  RQ --> API["searchBooks / kakaoGet"]
  API -->|"fetch GET"| Kakao["카카오 책 검색 API"]
  Search --> Recent["recentSearchStore (persist)"]
  Search --> WishItem["WishBookItem"]
  WishPage["WishlistPage"] --> WishItem
  WishPage -->|"건수 구독, 들어올 때 목록 한 번 읽기"| WishStore
  WishItem <-->|"selector 구독"| WishStore["wishlistStore (persist)"]
  Recent <--> LS["localStorage"]
  WishStore <--> LS
```

### 주요 파일

- [`src/api/books.ts`](src/api/books.ts): 카카오 책 검색을 요청하는 `searchBooks`와, 응답 문서를 앱 전용 `Book` 타입으로 바꾸는 `toBook`이 있습니다.
- [`src/features/search/useBookSearch.ts`](src/features/search/useBookSearch.ts): 검색 조건을 `queryKey`로 쓰는 무한 스크롤 쿼리(`useInfiniteQuery`) 훅입니다.
- [`src/features/wishlist/wishlistStore.ts`](src/features/wishlist/wishlistStore.ts): 찜 목록을 `localStorage`에 저장하는 Zustand 저장소입니다.
- [`src/main.tsx`](src/main.tsx): React Query 기본 옵션(`staleTime`, 창 포커스 재요청)을 정하고, 재시도 조건으로 [`src/api/client.ts`](src/api/client.ts)의 `shouldRetry`를 연결합니다.

<details>
<summary>폴더 트리 요약 보기 (전체 설명은 STRUCTURE.md)</summary>

```text
src/
├── api/                 # client.ts, books.ts (+ 테스트)
├── assets/              # 아이콘 SVG 7개
├── components/          # BookItem, EmptyState, Header, ResultCount, Select, bookPrice, buttonStyles
├── features/
│   ├── search/          # SearchForm, SearchBox, DetailSearch, DetailSearchPopup, useSearchConditions, useBookSearch, bookPages, recentKeywords, 스토어
│   └── wishlist/        # wishlist, wishlistStore, WishBookItem
├── lib/                 # cn, persist, useIntersection
├── pages/               # Layout, SearchPage, WishlistPage
├── App.tsx              # 라우트와 nuqs 어댑터
├── main.tsx             # QueryClient 기본 옵션
├── index.css            # @theme 토큰, 커서와 포커스 링
└── vite-env.d.ts        # 환경 변수 타입 선언
public/page-guide/       # 개발 서버 전용 정적 페이지 가이드
```

전체 트리와 나머지 파일 설명은 [STRUCTURE.md](STRUCTURE.md)에 있습니다.

</details>

---

## 4. 라이브러리 선택 이유

| 라이브러리 | 역할 | 선택 이유 |
|---|---|---|
| **React, React DOM, TanStack Query** | UI·서버 상태 | 과제가 정한 스택입니다. 검색 조건 전체를 `queryKey`에 넣어 조건이 바뀌면 이전 조건의 페이지가 섞이지 않게 했습니다. |
| **React Router** | 라우팅 | 검색 조건을 주소에 두기로 해서 두 화면도 주소로 나눴습니다. TanStack Router는 화면 2개짜리 앱에 비해 설정과 개념이 많아 고르지 않았습니다. |
| **nuqs** | URL 상태 | React Router만 쓰면 쿼리스트링 파싱·검증 함수를 직접 관리해야 해서 그 일을 nuqs에 맡겼습니다. |
| **Zustand (`persist`)** | 브라우저 상태 | 찜과 최근 검색어를 브라우저에 저장하고 selector로 필요한 값만 구독합니다. Context + `useReducer`로는 찜 하나가 바뀔 때 Context를 쓰는 모든 도서 항목이 다시 그려집니다. |
| **Tailwind CSS v4, `@tailwindcss/vite`** | 스타일·빌드 | 시안의 색상과 글자 크기를 `@theme` 토큰으로 정의해 모든 컴포넌트가 같은 값을 씁니다. `@tailwindcss/vite`는 Tailwind를 Vite 빌드에 연결하는 플러그인입니다. |
| **clsx, tailwind-merge** | 클래스 병합 | 조건에 따라 클래스를 합치고(`clsx`) 겹치는 Tailwind 클래스는 뒤의 것만 남기려고(`tailwind-merge`) 넣었습니다. 둘을 묶은 `cn()`은 클래스를 합치거나 바꾸는 곳에서만 씁니다. |

린트는 프로젝트를 만들 때 함께 설정된 `oxlint`를 그대로 썼고, API 요청이 GET 하나뿐이라 `axios` 없이 `fetch`를 씁니다.

---

## 5. 강조하고 싶은 기능

### 검색·탐색 흐름

- **검색 조건을 주소에 반영** (`useSearchConditions.ts`, `SearchForm.tsx`, `lastSearchStore.ts`): `/?q=한강&target=person`처럼 주소에 조건이 담겨 있어 새로고침이나 뒤로가기에도 같은 결과가 나옵니다. 찜 화면에 다녀오면 헤더의 "도서 검색" 탭이 마지막 검색 주소로 돌아갑니다.
- **무한 스크롤** (`useBookSearch.ts`, `bookPages.ts`, `lib/useIntersection.ts`): `useInfiniteQuery`와 `IntersectionObserver`로 10건씩 받습니다. 카카오 문서의 `page` 상한은 50이지만 50페이지에서 `is_end`가 어떻게 오는지는 문서에 없어, `is_end`가 `true`이거나 50페이지에 닿으면 멈춥니다. 같은 책이 다시 오면 `id`로 중복을 지웁니다.
- **검색 기록** (`recentKeywords.ts`): 최근 검색어를 8개까지 브라우저에 남기고, 같은 검색어는 맨 앞으로 옮기며, 하나씩 지울 수 있습니다.

### 찜·상태 동기화

- **찜 저장 및 탭 동기화** (`wishlistStore.ts`, `lib/persist.ts`): 카카오 API에 찜 저장 기능이 없어 찜한 시점의 책 정보를 Zustand `persist`로 `localStorage`에 저장합니다. 하트는 자기 책의 찜 여부만 구독하고, 다른 탭의 변경은 `storage` 이벤트로 다시 읽으며, 불러올 때 책 데이터 형식에 맞지 않거나 `id`가 겹치는 항목만 버립니다.
- **찜 화면에서 해제한 책** (`WishlistPage.tsx`): 하트를 눌러 찜을 해제해도 그 책은 화면을 떠날 때까지 목록에 남아, 다시 누르면 되살릴 수 있고 다시 찜한 책이 맨 위로 튀어 오르지 않습니다. 건수는 바로 줄고, 다른 탭에서 새로 찜한 책은 화면에 다시 들어와야 보입니다.

### UI·접근성·성능

- **검색 영역 상단 고정** (`SearchPage.tsx`): 스크롤하면 검색 줄이 화면 위에 붙고 붙었을 때만 그림자가 생깁니다. <kbd>Shift</kbd> + <kbd>Tab</kbd>으로 위쪽 항목에 포커스가 가도 고정 영역에 가려지지 않습니다.
- **접근성** (`index.css`, `Select.tsx`, `SearchPage.tsx`): 기본 포커스 링과 커서는 `index.css` 한 곳에서 주고, 모양이 다른 검색창과 셀렉트만 따로 그립니다. 셀렉트는 WAI-ARIA select-only combobox 패턴으로 직접 만들어 <kbd>↑</kbd> · <kbd>↓</kbd> · <kbd>Enter</kbd> · <kbd>Space</kbd> · <kbd>Esc</kbd>로 다루고, "다시 시도" 버튼은 다시 불러오는 동안 `aria-disabled` 상태로 두어 포커스를 잃지 않게 합니다.
- **긴 목록 대응** (`BookItem.tsx`): 이전 회사에서 목록 항목이 약 10,000개 수준으로 늘었을 때 브라우저가 버벅이는 일을 겪어 가상 스크롤을 검토했습니다. 이 앱은 카카오 API 제한으로 10건씩 최대 500건까지만 늘어 그 규모에 이르지 않으므로, 가상 스크롤은 과하다고 판단해 적용하지 않았습니다. 대신 도서 항목에 `content-visibility: auto`를 줘서 화면 밖 항목의 레이아웃과 그리기를 브라우저가 건너뛰게 했습니다.

<details>
<summary>렌더링 측정 조건과 수치</summary>

더미 데이터(썸네일 없음)를 넣고, 개발 빌드에서 120Hz 기기 1대로 측정한 값입니다.

| 조건 | 측정 결과 |
|---|---|
| 500건일 때 다음 10건 추가 | 약 30ms |
| 500건일 때 스크롤 프레임 중앙값 | 8.3ms (120Hz의 한 프레임 간격) |
| 한 번에 400건씩 붙여 늘렸을 때 10,000건부터 | 프레임 시간 17~28ms로 증가 |

</details>

### 오류 대응·테스트

- **오류·로딩·빈 상태** (`SearchPage.tsx`): 검색 중, 오프라인, 네트워크 오류, 읽지 못한 응답마다 한글 문구를 보여 줍니다. 다음 페이지가 실패하면 받은 목록은 그대로 두고 "다시 시도" 버튼을 보여 줍니다.
- **단위 테스트 (7개 파일, 56개)**: 버그가 나기 쉬운 규칙(응답 변환, 가격 표시, 최근 검색어, 다음 페이지와 중복 제거, 찜 토글과 저장값 검증, 오류 문구와 재시도 조건, `cn`)은 순수 함수로 빼서 Vitest로 테스트하고, 요청 함수가 네트워크 오류·취소·실패 응답·읽지 못한 응답을 구분하는지는 `fetch`를 모킹해 테스트합니다. 화면 흐름은 브라우저에서 수동으로 확인했습니다.

<details>
<summary>테스트 파일별 구성 (7개 파일, 56개)</summary>

| 테스트 파일 | 검증 대상 | 테스트 수 |
|---|---|---:|
| [`src/api/client.test.ts`](src/api/client.test.ts) | `ApiError`, `shouldRetry`, `kakaoGet` (`fetch` 모킹) | 13 |
| [`src/api/books.test.ts`](src/api/books.test.ts) | `toBook`, `searchBooks` 응답 형식 검증 | 5 |
| [`src/components/bookPrice.test.ts`](src/components/bookPrice.test.ts) | `hasDiscount`, `displayPrice`, `formatPrice` | 9 |
| [`src/features/search/bookPages.test.ts`](src/features/search/bookPages.test.ts) | `getNextPage`, `uniqueById` | 6 |
| [`src/features/search/recentKeywords.test.ts`](src/features/search/recentKeywords.test.ts) | `addKeyword`, `removeKeyword`, `toKeywords` | 10 |
| [`src/features/wishlist/wishlist.test.ts`](src/features/wishlist/wishlist.test.ts) | `toggleWish`, `toWishlist` | 9 |
| [`src/lib/cn.test.ts`](src/lib/cn.test.ts) | `cn` 커스텀 토큰 병합·우선순위 | 4 |

</details>

### 페이지 가이드

- **화면별 가이드** (`public/page-guide/`): 도서 검색과 내가 찜한 책 화면마다 한 장씩 있고, "페이지 소개", "화면 구성", "동작 흐름" 탭으로 나뉩니다. 코드를 읽기 전에 화면 단위로 구조를 볼 수 있습니다.
- **화면 구성** (`search.html`, `wishlist.html`, `guide.js`): 재현한 화면의 번호와 오른쪽 설명이 짝지어 있어, 한쪽을 누르면 다른 쪽이 강조됩니다. 설명마다 동작 조건과 근거 코드 위치(`src/pages/SearchPage.tsx:44-53`처럼 파일과 줄 번호)를 적었습니다.
- **동작 흐름** (`flow/search.html`, `flow/wishlist.html`): 사용자 동작에서 시작한 요청과 상태 변경이 화면 코드에서 API나 브라우저 저장소까지 오가는 순서를 시퀀스 다이어그램으로 보여 줍니다.

개발 서버에서만 열리며, 여는 방법은 [2절](#2-실행-방법-및-환경-설정)의 "페이지 가이드 열기"에 있습니다.

---

## 6. 한계와 절충

| 영역 | 현재 동작과 이유 |
|---|---|
| 화면 크기 | 1920 폭 데스크톱 시안에 맞춘 화면만 지원합니다. 반응형 시안이 없어 좁은 화면 대응은 하지 않았습니다. |
| 검색 건수 | "총 N건"은 시안 문구대로 `total_count`를 그대로 보여 줍니다. 목록은 50페이지(최대 500건)에서 멈추므로 실제로 볼 수 있는 건수보다 클 수 있습니다. |
| 스크롤 복원 | 새로 검색한 뒤 뒤로가기를 누르면 스크롤이 맨 위로 갑니다. 검색 없이 두 화면만 오갈 때는 스크롤 위치가 복원됩니다. |
| 캐시 재요청 | 여러 페이지를 본 뒤 `staleTime`(5분)이 지나 다시 가져오면, 받아 둔 페이지를 1페이지부터 전부 다시 요청합니다. TanStack Query 소스에서 확인한 동작입니다. |
| 찜 데이터 갱신·버전 | 찜은 찜한 시점의 정보라 갱신되지 않고, `migrate`가 없어 `version`을 올리면 저장된 찜을 읽지 못해 빈 목록으로 시작합니다. |
| API 키 노출 | API 키가 빌드된 JS와 요청 헤더에 드러납니다. 배포하지 않는 로컬 과제라 프록시 없이 구현했습니다. |
