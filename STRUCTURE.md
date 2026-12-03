# 폴더 구조와 주요 코드

[README](README.md)의 3절 "폴더 구조 및 주요 코드"를 자세히 적은 문서입니다.

## 폴더 규칙

한 기능만 쓰는 코드는 `features/<기능>/`에 둡니다. 두 기능이 함께 쓰거나 특정 기능에 묶이지 않는 범용 UI(`Select`)는 `components/`, 화면과 무관한 코드는 `lib/`에 둡니다. 다른 폴더의 파일은 `@/`로, 같은 폴더의 파일은 `./`로 가져옵니다.

## 트리

```
src/
  api/
    client.ts              카카오 요청 공통: 키 확인, 인증 헤더, 쿼리스트링, ApiError·NetworkError·InvalidResponseError, 재시도 조건
    client.test.ts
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
public/page-guide/         화면별 페이지 가이드 (정적 HTML, 업무 흐름 다이어그램 포함, 개발 서버 전용이라 빌드 결과물에서는 제외)
```

`public/page-guide/flow/`의 다이어그램 뷰어(`flow-viewer.js`, `flow-viewer.css`)에는 MIT 라이선스 코드가 들어 있고, 고지는 같은 폴더의 `LICENSE-flow-viewer.txt`에 있습니다.

## 주요 파일

- `api/client.ts`, `api/books.ts`: 요청은 `fetch` 하나로 보냅니다. 카카오 응답은 `toBook()`에서 앱 전용 `Book` 타입으로 한 번 바꾸므로, 화면과 저장소는 카카오 응답 형식을 모릅니다. `id`는 `isbn` 문자열이고, 비어 있으면 `url`을 씁니다.
- `features/search/useSearchConditions.ts`: nuqs로 주소의 `q`와 `target`을 읽고 검증합니다. 허용하지 않은 `target`은 없는 값으로 읽습니다. 상세 검색 조건 목록(`detailSearchTargets`)과 타입도 여기 두어 팝업이 같은 목록을 씁니다.
- `features/search/useBookSearch.ts`: `useInfiniteQuery`로 10건씩 받습니다. queryKey에 조건 전체(`['books', { query, target }]`)를 넣고, `select`에서 페이지를 합치며 id로 중복을 지웁니다.
- `features/search/bookPages.ts`: 다음 페이지 판정(`getNextPage`)과 id 중복 제거(`uniqueById`)를 순수 함수로 뺐습니다.
- `features/search/SearchForm.tsx`: 전체 검색과 상세 검색이 같은 `runSearch`를 씁니다. 한쪽을 실행하면 다른 쪽 조건은 초기화됩니다.
- `features/wishlist/wishlistStore.ts`: 찜 목록을 Zustand `persist`로 localStorage(`cdri-wishlist`)에 저장하고, 불러올 때 `merge`에서 저장값을 검증합니다.
- `features/wishlist/WishBookItem.tsx`: 자기 책의 찜 여부(boolean)만 구독해 `BookItem`에 넘깁니다. `components/`가 `features/`를 가져오지 않게 하려고 둔 래퍼입니다.
- `components/BookItem.tsx`: 검색 결과와 찜 목록이 함께 쓰는 도서 항목입니다. 펼침 상태를 항목 안에 두어 여러 항목을 함께 펼칠 수 있습니다.
- `lib/useIntersection.ts`: 목록 끝의 감시 요소가 화면 200px 앞까지 오면 콜백을 부르는 훅입니다. 검색과 찜 화면이 함께 씁니다.
- `lib/persist.ts`: 쓰기가 실패해도 앱이 멈추지 않는 storage와, 다른 탭의 변경을 `storage` 이벤트로 다시 읽는 함수입니다. 찜과 최근 검색어 저장소가 함께 씁니다.
- `main.tsx`: QueryClient 기본 옵션입니다. `staleTime`은 5분이고 창 포커스 때 자동 재요청을 껐습니다. 재시도 조건은 `api/client.ts`의 `shouldRetry`로, 500대 응답과 네트워크 오류만 1번 재시도하고 4xx 응답과 키 없음 오류는 재시도하지 않습니다. 하루 호출 한도를 아끼려는 설정입니다.
