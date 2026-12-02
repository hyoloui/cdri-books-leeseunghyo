# CERTICOS BOOKS

CDRI 프런트엔드 사전과제로 만든 도서 검색 앱입니다(지원자 이승효).

## 1. 프로젝트 개요

카카오 책 검색 API로 책을 찾고, 마음에 드는 책을 찜해 두는 앱입니다. 화면은 두 개입니다.

- **도서 검색 (`/`)**: 전체 검색과 상세 검색(제목·저자명·출판사)을 하고, 결과를 10건씩 무한 스크롤로 봅니다. 최근 검색어는 8개까지 남고, 각 책은 상세보기로 펼쳐 소개와 가격을 보거나 구매하기로 도서 상세 페이지를 새 탭에서 엽니다.
- **내가 찜한 책 (`/wishlist`)**: 찜한 책을 최근에 찜한 순서로 10개씩 보여 줍니다. 찜한 시점의 책 정보를 브라우저에 저장해 브라우저를 다시 열어도 남습니다.

없는 경로는 `/`로 보냅니다.

| 구분 | 사용 (`package.json` 기준) |
|---|---|
| UI | React `^19.3.1`, TypeScript `~7.0.2` |
| 빌드 | Vite `^8.4.0` |
| 서버 상태 | TanStack Query `^5.108.4` |
| 라우팅·URL 상태 | React Router `^8.5.3`, nuqs `^2.10.3` |
| 브라우저 상태 | Zustand `^5.1.0` (`persist`) |
| 스타일 | Tailwind CSS `^4.3.5`, clsx `^2.1.1`, tailwind-merge `^3.7.2` |
| 테스트·린트 | Vitest `^5.1.2`, oxlint `^1.94.0` |

## 2. 실행 방법 및 환경 설정

Node 26이 필요합니다(`.nvmrc`).

```bash
nvm install       # nvm을 쓰는 경우, .nvmrc의 버전을 설치하고 전환
npm install
cp .env.example .env
```

`.env`에 카카오 REST API 키를 넣습니다. 키는 [Kakao Developers](https://developers.kakao.com)에서 만든 앱의 REST API 키입니다.

```bash
VITE_KAKAO_REST_API_KEY=<카카오 REST API 키>
```

키가 없으면 검색할 때 결과 자리에 키를 넣으라는 안내 문구가 나옵니다. `.env`를 고친 뒤에는 개발 서버를 다시 시작해야 합니다.

```bash
npm run dev       # 개발 서버 (vite)
npm test          # 단위 테스트 (vitest run)
npm run lint      # 린트 (oxlint)
npm run build     # 타입 검사 후 빌드 (tsc -b && vite build)
npm run preview   # 빌드 결과 미리 보기 (vite preview)
```

`npm run dev`를 실행한 뒤 `http://localhost:5173`을 엽니다(포트를 따로 설정하지 않아 Vite 기본값입니다).

## 3. 폴더 구조 및 주요 코드

```
src/
  api/
    client.ts              카카오 요청 공통: 키 확인, 인증 헤더, 쿼리스트링, ApiError
    books.ts               책 검색: 응답 타입, toBook, searchBooks
    books.test.ts
  assets/                  아이콘 SVG 7개
  components/              공용 UI
    BookItem.tsx
    bookPrice.ts           할인 판별, 표시 가격, 가격 표기
    bookPrice.test.ts
    buttonStyles.ts        버튼 클래스 묶음
    EmptyState.tsx
    Header.tsx
    ResultCount.tsx
    Select.tsx             재사용 셀렉트 (select-only combobox)
  features/
    search/
      SearchForm.tsx       전체·상세 검색이 함께 쓰는 runSearch
      SearchBox.tsx        입력창과 최근 검색어 패널
      DetailSearch.tsx     상세 검색 버튼, 팝업 열림·임시 입력값
      DetailSearchPopup.tsx
      useSearchConditions.ts
      useBookSearch.ts
      bookPages.ts
      bookPages.test.ts
      recentKeywords.ts    최근 검색어 추가·삭제·저장값 검증
      recentKeywords.test.ts
      recentSearchStore.ts
      lastSearchStore.ts   헤더 "도서 검색" 탭이 돌아갈 마지막 검색 주소
    wishlist/
      wishlist.ts          찜 토글, 저장값 검증
      wishlist.test.ts
      wishlistStore.ts
      WishBookItem.tsx
  lib/                     화면과 무관한 공용 코드
    cn.ts                  clsx + tailwind-merge, 커스텀 토큰 등록
    cn.test.ts
    persist.ts
    useIntersection.ts
  pages/
    Layout.tsx
    SearchPage.tsx
    WishlistPage.tsx
  App.tsx                  라우트와 nuqs 어댑터
  main.tsx                 QueryClient 기본 옵션
  index.css                @theme 토큰, 커서와 포커스 링
  vite-env.d.ts            환경 변수 타입 선언
```

폴더 규칙은 이렇습니다. 두 기능이 함께 쓰거나 특정 기능에 묶이지 않는 범용 UI(`Select`)는 `components/`, 한 기능만 쓰면 `features/<기능>/`, 화면과 무관한 코드는 `lib/`에 둡니다. 다른 폴더의 파일은 `@/`로, 같은 폴더의 파일은 `./`로 가져옵니다.

- **`api/client.ts`, `api/books.ts`**: 요청은 `fetch` 하나로 하고, 카카오 응답은 `toBook()`에서 앱 전용 `Book` 타입으로 한 번 바꿉니다. 화면과 저장소는 카카오 응답 형식을 모릅니다. `id`는 `isbn` 문자열이고, 비어 있으면 `url`로 대신합니다.
- **`features/search/useSearchConditions.ts`**: nuqs로 주소의 `q`와 `target`을 읽고 검증합니다. 허용하지 않은 `target`은 없는 값으로 읽습니다.
- **`features/search/useBookSearch.ts`**: 검색 결과를 받는 `useInfiniteQuery` 훅입니다(5절 "무한 스크롤").
- **`features/search/bookPages.ts`**: 다음 페이지 판정(`getNextPage`)과 id 중복 제거(`uniqueById`)를 순수 함수로 뺐습니다.
- **`features/search/SearchForm.tsx`**: 전체 검색과 상세 검색이 같은 `runSearch`를 씁니다. 하나를 실행하면 다른 쪽 조건은 초기화됩니다.
- **`features/wishlist/wishlistStore.ts`**: 찜 목록 저장소입니다(5절 "찜").
- **`features/wishlist/WishBookItem.tsx`**: 자기 책의 찜 여부(boolean)만 구독해 `BookItem`에 넘깁니다. `components/`가 `features/`를 가져오지 않게 하려고 둔 래퍼입니다.
- **`components/BookItem.tsx`**: 검색 결과와 찜 목록이 함께 쓰는 도서 항목입니다. 펼침 상태는 항목 안에 두어 여러 항목을 함께 펼칠 수 있습니다.
- **`lib/useIntersection.ts`**: 목록 끝의 감시 요소가 화면 200px 앞에 들어오면 콜백을 부르는 훅으로, 검색과 찜 화면이 함께 씁니다.
- **`lib/persist.ts`**: 찜과 최근 검색어 저장소가 함께 쓰는 localStorage 보조 코드입니다(5절 "찜").
- **`main.tsx`**: QueryClient 기본 옵션입니다. `staleTime` 5분, 창 포커스 때 자동 재요청 끔, 4xx 응답은 재시도하지 않고 그 밖의 오류(500대·네트워크 등)는 1번만 재시도합니다(하루 호출 한도를 아끼려는 설정).

## 4. 라이브러리 선택 이유

- **React, React DOM, TanStack Query**: 과제가 정한 스택입니다. 서버에서 온 검색 결과는 TanStack Query가 맡고, 조건 전체를 queryKey에 넣어 조건이 바뀌면 다른 캐시를 보게 했습니다. 그래서 이전 조건의 페이지가 새 결과에 섞이지 않습니다.
- **React Router**: 검색 조건을 주소에 두기로 해서 두 화면도 주소로 나눴습니다. TanStack Router는 화면 2개짜리 앱에는 설정과 개념이 많아 고르지 않았습니다.
- **nuqs**: 검색 조건을 컴포넌트 상태에 두면 새로고침이나 다른 화면에 다녀온 뒤 결과가 사라져서 주소에 두었습니다. React Router만 쓰면 쿼리스트링 파싱·검증 함수를 직접 관리해야 해서, 이 일을 nuqs에 맡겼습니다. 의존성이 하나 늘어나는 비용은 감수했습니다.
- **Zustand (`persist`)**: 찜과 최근 검색어처럼 브라우저에만 있는 데이터를 둡니다. selector로 필요한 값만 구독할 수 있어 골랐습니다. Context + useReducer는 찜이 바뀔 때 Context를 쓰는 모든 도서 항목이 다시 그려지고, 직접 만든 useLocalStorage 훅은 같은 탭의 두 컴포넌트가 서로의 변경을 몰라서 고르지 않았습니다.
- **Tailwind CSS v4**: 시안의 색상과 글자 크기를 `@theme` 토큰으로 먼저 정의해 모든 컴포넌트가 같은 값을 쓰게 했습니다. CSS Modules는 토큰을 CSS 변수로 직접 관리해야 하고 파일 수가 늘어나며, 런타임 CSS-in-JS는 실행 중에 스타일을 만드는 비용이 있어 고르지 않았습니다.
- **@tailwindcss/vite**: Tailwind CSS v4를 Vite 빌드에 연결하는 플러그인입니다.
- **clsx, tailwind-merge**: 클래스를 조건에 따라 합치고(clsx), 겹치는 Tailwind 클래스는 뒤의 것만 남기려고(tailwind-merge) 넣었습니다. 둘을 묶은 `cn()`은 클래스를 합치거나 바꾸는 곳에서만 쓰고, 고정 문자열은 그대로 둡니다. 커스텀 글자 크기 토큰(`text-title3`)을 글자색으로 착각해 지우는 문제가 있어 토큰을 `extendTailwindMerge`에 등록했고, 이 설정을 빼면 실패하는 테스트를 두었습니다.

린트는 프로젝트를 만들 때 함께 설정된 oxlint를 그대로 썼습니다. 요청이 GET 하나뿐이라 axios는 넣지 않았습니다.

## 5. 강조하고 싶은 기능

**검색 조건을 주소에 반영**
`/?q=한강&target=person`처럼 주소가 조건을 들고 있어, 새로고침이나 뒤로가기에도 같은 결과가 나옵니다. nuqs 기본값(replace)으로는 뒤로가기로 이전 검색에 돌아갈 수 없어 push로 바꿨고, 같은 조건을 다시 검색할 때만 replace하고 `resetQueries`로 1페이지부터 다시 받습니다. 찜 화면에 다녀오면 헤더의 "도서 검색" 탭이 마지막 검색 주소로 돌아갑니다.
(`useSearchConditions.ts`, `SearchForm.tsx`, `lastSearchStore.ts`)

**무한 스크롤**
`useInfiniteQuery`로 10건씩 받습니다. queryKey에 조건 전체(`['books', { query, target }]`)를 넣어 조건이 바뀌면 다른 캐시를 봅니다. 목록 끝의 빈 요소를 `IntersectionObserver`로 감지해 다음 페이지를 요청합니다. `is_end`가 true이거나 50페이지에 닿으면 멈춥니다. 카카오 문서에 page 상한은 50이지만 50페이지에서 `is_end`가 어떻게 오는지는 없어서 두 조건을 모두 둡니다. 같은 책이 다시 오면 React key가 겹치고 하트 두 개가 함께 바뀌므로 `select`에서 페이지를 합칠 때 id로 중복을 지웁니다. 요청 중이거나 다음 페이지가 실패한 뒤에는 감시 요소를 관찰하지 않아 실패한 요청을 되풀이하지 않습니다. 새 검색은 주소를 바꾸기 전에 맨 위로 올려, 이전 결과의 스크롤 위치 때문에 2페이지가 바로 요청되지 않게 했습니다.
(`useBookSearch.ts`, `bookPages.ts`, `lib/useIntersection.ts`, `SearchPage.tsx`, `SearchForm.tsx`)

**검색 기록**
최근 검색어를 최대 8개까지 브라우저에 남깁니다. 앞뒤 공백을 지우고, 같은 검색어는 맨 앞으로 옮기며, 하나씩 지울 수 있습니다. 입력창에 포커스가 있을 때 펼칩니다. 상세 검색어는 넣지 않습니다. 검색은 `<form onSubmit>`으로 처리해 한글 조합 중 Enter를 직접 다루지 않습니다.
(`recentKeywords.ts`, `recentSearchStore.ts`, `SearchBox.tsx`)

**찜**
카카오 API에는 찜을 저장하는 기능이 없어, 찜한 시점의 `Book`을 Zustand `persist`로 localStorage(`cdri-wishlist`)에 저장합니다.
- 각 하트는 자기 책의 찜 여부만 구독하고, 찜 화면의 건수는 목록 길이만 구독해 찜 하나에 목록 전체가 다시 그려지지 않습니다.
- 다른 탭에서 저장값이 바뀌면 `storage` 이벤트로 다시 읽어, 이 탭의 예전 값으로 덮어쓰지 않습니다(`lib/persist.ts`, 최근 검색어도 같음).
- 불러올 때 `merge`에서 저장값을 검증해, 책 모양이 아닌 항목과 id가 겹치는 항목만 버리고 나머지는 살립니다. 저장 공간이 부족해 쓰기가 실패해도 앱은 동작합니다(`lib/persist.ts`).
- 찜 화면에서 해제한 책은 화면을 떠날 때까지 자리에 남아, 다시 누르면 되살릴 수 있습니다.

(`wishlistStore.ts`, `wishlist.ts`, `WishBookItem.tsx`, `WishlistPage.tsx`, `lib/persist.ts`)

**검색 영역 상단 고정**
스크롤하면 검색 줄이 화면 위에 붙고, 붙었을 때만 아래쪽 그림자가 생깁니다. CSS만으로는 붙었는지 알 수 없어 영역 바로 위의 1px 감시 요소로 판단합니다. 목록 안 요소에 `scroll-margin-top` 92px을 줘서 Shift+Tab으로 위쪽 항목에 포커스가 갈 때 고정 영역 밑에 숨지 않게 했습니다.
(`SearchPage.tsx`)

**접근성**
- 기본 포커스 링(`:focus-visible`)과 커서는 `index.css` 한 곳에서 주고, 모양이 다른 검색창과 셀렉트만 따로 그립니다.
- 상세보기를 누르면 버튼이 새로 만들어지므로 새 버튼에 포커스를 다시 줍니다(`BookItem.tsx`).
- 셀렉트는 WAI-ARIA select-only combobox 패턴으로 직접 만들어 화살표·Enter·Space·Esc로 다룹니다(`Select.tsx`).
- 상세 검색 팝업은 X, 바깥 클릭, Esc로 닫고, 키보드로 팝업 밖에 나가도 닫습니다(`DetailSearch.tsx`).
- "다시 시도" 버튼은 다시 받는 동안 `disabled` 대신 `aria-disabled`로 남겨 키보드 포커스를 지킵니다. 다음 페이지의 로딩·실패 문구는 늘 있는 `role="status"` 영역에서 바꿉니다(`SearchPage.tsx`).
- 하트는 `aria-pressed`, 상세보기는 `aria-expanded`로 상태를 알립니다.

**긴 목록 대응**
이전 회사에서 목록 항목이 약 10,000개 수준으로 늘었을 때 브라우저가 버벅이는 현상을 겪어, 이번에도 가상 스크롤(`@tanstack/react-virtual`) 적용을 검토했습니다. 하지만 카카오 API의 결과 수 제한 때문에 이 앱은 10건씩 최대 500건(50페이지 × 10건)까지만 늘어 그 규모에 이르지 않으므로, 이 프로젝트에는 과하다고 판단해 적용하지 않았습니다.
대신 도서 항목에 `content-visibility: auto`를 줘서 화면 밖 항목의 레이아웃과 그리기를 브라우저가 건너뛰게 했습니다(`BookItem.tsx`).
가짜 응답(썸네일 없음), 개발 빌드, 120Hz 기기 1대에서 잰 값으로, 500건에서는 다음 10건을 붙이는 데 약 30ms, 스크롤 프레임 중앙값은 120Hz의 한 프레임 간격인 8.3ms였습니다. 한 번에 400건씩 붙여 늘려 본 측정에서는 10,000건부터 프레임 시간이 17~28ms로 늘어, 그 규모라면 가상 스크롤이 필요하다고 봅니다.

**오류·로딩·빈 상태**
- 검색 전과 결과 없음은 시안대로 같은 화면("총 0건", "검색된 결과가 없습니다.")입니다.
- 첫 요청 중에는 "검색 중입니다."를 보이고, 건수 줄은 자리만 남기고 숨겨 "총 0건"이 비치지 않게 했습니다.
- 오프라인이면 "인터넷에 연결되어 있지 않습니다.", 네트워크 오류는 영문 브라우저 메시지 대신 한글 문구를 보입니다.
- 다음 페이지가 실패하면 받은 목록은 그대로 두고 목록 아래에 "다시 시도" 버튼을 보입니다. 화면 전체를 오류로 바꾸는 분기는 `isError` 대신 첫 요청 실패(`isLoadingError`)에만 씁니다.
- 주소가 빈 책의 구매하기는 같은 모양의 비활성 버튼으로 바꿉니다(`href=""`는 지금 화면을 새 탭으로 열기 때문).

(`SearchPage.tsx`, `WishlistPage.tsx`, `BookItem.tsx`)

**테스트**
버그가 나기 쉬운 규칙을 컴포넌트 밖 순수 함수로 빼서 Vitest로 테스트합니다. 응답 변환, 할인 판별과 표시 가격, 최근 검색어 규칙, 다음 페이지 판정과 중복 제거, 찜 토글과 저장값 검증, `cn`의 토큰 처리입니다(6개 파일, 41개). 화면 흐름은 시간 대비 효과를 고려해 테스트 대신 브라우저에서 수동으로 확인했습니다.

## 6. 알려진 한계

- **"총 N건"이 실제로 볼 수 있는 수보다 클 수 있습니다.** 건수는 `total_count`를 쓰지만, 목록은 50페이지(최대 500건)에서 멈춥니다.
- **새 검색 뒤 뒤로 가면 스크롤이 맨 위입니다.** 조건이 바뀌면 "검색 중입니다."가 먼저 그려져 문서 높이가 줄어든 뒤 기록이 저장되기 때문입니다. 이전 결과는 캐시에서 다시 요청 없이 나오고, 검색 없이 두 화면만 오갈 때는 스크롤 위치가 복원됩니다.
- **여러 페이지를 본 뒤 `staleTime`(5분)이 지나 다시 가져오면, 받아 둔 페이지를 1페이지부터 전부 다시 요청합니다.** TanStack Query 소스에서 확인한 동작이고(화면에서 재현하지는 않았습니다), 막는 설정은 넣지 않았습니다.
- **찜은 찜한 시점의 정보를 그대로 둡니다.** 책 정보가 바뀌어도 갱신하지 않습니다. 저장 형식을 바꿀 때 쓸 `migrate`가 아직 없어, `version`을 올리면 저장된 찜을 읽지 못해 빈 목록으로 시작합니다.
- **API 키가 브라우저에 포함됩니다.** `VITE_` 변수는 빌드된 JS와 요청 헤더에 드러납니다. 배포하지 않는 로컬 과제라 프록시 없이 이 점을 받아들였습니다.
