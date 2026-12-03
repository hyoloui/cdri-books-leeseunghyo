# CERTICOS BOOKS

CDRI 프런트엔드 사전과제로 만든 도서 검색 앱입니다(지원자 이승효).

[프로젝트 개요](#1-프로젝트-개요) · [실행 방법](#2-실행-방법-및-환경-설정) · [코드 구조](#3-폴더-구조-및-주요-코드) · [라이브러리 선택](#4-라이브러리-선택-이유) · [강조 기능](#5-강조하고-싶은-기능) · [알려진 한계](#6-알려진-한계)

## 1. 프로젝트 개요

카카오 책 검색 API로 책을 찾고, 마음에 드는 책을 찜해 두는 앱입니다.

| 화면 | 할 수 있는 일 |
| --- | --- |
| 도서 검색 (`/`) | 전체 검색과 상세 검색(제목, 저자명, 출판사)을 지원합니다. 결과를 10건씩 무한 스크롤로 보고, 책을 펼쳐 소개와 가격을 확인합니다. **구매하기**를 누르면 도서 상세 페이지가 새 탭에서 열립니다. |
| 내가 찜한 책 (`/wishlist`) | 최근에 찜한 순서로 10개씩 보여 줍니다. 브라우저를 다시 열어도 찜 목록이 남습니다. |

화면별 구성과 동작 흐름은 페이지 가이드에 정리했습니다. [페이지 가이드 실행 방법](#페이지-가이드)

<details>
<summary>기술 스택과 버전</summary>

| 구분 | 사용 (`package.json` 기준) |
| --- | --- |
| UI | React `^19.3.1`, TypeScript `~7.0.2` |
| 빌드 | Vite `^8.4.0` |
| 서버 상태 | TanStack Query `^5.108.4` |
| 라우팅·URL 상태 | React Router `^8.5.3`, nuqs `^2.10.3` |
| 브라우저 상태 | Zustand `^5.1.0` (`persist`) |
| 스타일 | Tailwind CSS `^4.3.5`, clsx `^2.1.1`, tailwind-merge `^3.7.2` |
| 테스트·린트 | Vitest `^5.1.2`, oxlint `^1.94.0` |

</details>

## 2. 실행 방법 및 환경 설정

1. **실행 환경을 준비합니다.** Node 26이 필요합니다(`.nvmrc`).

   ```bash
   nvm install       # nvm을 쓰는 경우, .nvmrc의 버전을 설치하고 전환
   npm install
   cp .env.example .env
   ```

2. **카카오 REST API 키를 설정합니다.** Kakao Developers에서 만든 앱의 REST API 키를 `.env`에 넣습니다. [Kakao Developers](https://developers.kakao.com)

   ```bash
   VITE_KAKAO_REST_API_KEY=<카카오 REST API 키>
   ```

3. **개발 서버를 실행합니다.** 아래 명령을 실행한 뒤 `http://localhost:5173`을 엽니다. 포트는 별도로 설정하지 않아 Vite 기본값을 씁니다.

   ```bash
   npm run dev       # 개발 서버 (vite)
   ```

> [!NOTE]
> 키가 없으면 검색 결과 영역에 키를 넣으라는 안내가 나옵니다. `.env`를 수정한 뒤에는 개발 서버를 다시 시작합니다.

### 페이지 가이드

개발 서버를 켠 뒤 아래 주소를 엽니다. 터미널에 다른 포트가 표시되면 그 포트를 씁니다.

- [도서 검색 가이드](http://localhost:5173/page-guide/search.html)
- [내가 찜한 책 가이드](http://localhost:5173/page-guide/wishlist.html)

가이드는 `public/page-guide/`에 있는 정적 HTML로 앱과 따로 엽니다. 디자인 시안에 맞춰 앱 화면에는 가이드 버튼을 두지 않았습니다. 가이드는 개발 서버 전용이며, 배포 빌드에서는 [vite.config.ts](vite.config.ts)의 플러그인이 `dist/page-guide`를 삭제합니다.

### 테스트 및 빌드

| 명령 | 동작 |
| --- | --- |
| `npm test` | 단위 테스트 (`vitest run`) |
| `npm run lint` | 린트 (`oxlint`) |
| `npm run build` | 타입 검사 후 빌드 (`tsc -b && vite build`) |
| `npm run preview` | 빌드 결과 미리 보기 (`vite preview`) |

## 3. 폴더 구조 및 주요 코드

`src/`에서 검색이나 찜 한 기능에만 쓰는 코드는 `features/<기능>/`에 둡니다. 두 기능이 함께 쓰거나 특정 기능에 묶이지 않는 UI는 `components/`, 화면과 무관한 코드는 `lib/`에 둡니다. 카카오 요청과 응답 변환은 `api/`, 두 화면은 `pages/`에 있습니다.

| 주요 파일 | 하는 일 |
| --- | --- |
| [src/api/books.ts](src/api/books.ts) | `searchBooks`로 카카오 책 검색을 요청하고, `toBook`으로 응답 문서를 앱 전용 `Book` 타입으로 바꿉니다. |
| [src/features/search/useBookSearch.ts](src/features/search/useBookSearch.ts) | 검색 조건을 `queryKey`로 쓰는 무한 스크롤 쿼리(`useInfiniteQuery`) 훅입니다. |
| [src/features/wishlist/wishlistStore.ts](src/features/wishlist/wishlistStore.ts) | 찜 목록을 localStorage에 저장하는 Zustand 저장소입니다. |
| [src/main.tsx](src/main.tsx) | React Query의 `staleTime`과 창 포커스 재요청 옵션을 설정하고, [src/api/client.ts](src/api/client.ts)의 `shouldRetry`를 재시도 조건으로 연결합니다. |

```mermaid
sequenceDiagram
    participant Query as useBookSearch
    participant Books as searchBooks
    participant Kakao as 카카오 책 검색 API
    Query->>Books: 검색 조건과 페이지
    Books->>Kakao: GET
    Kakao-->>Books: 검색 응답
    Books-->>Query: toBook으로 변환한 도서 목록과 페이지 정보
```

전체 트리와 나머지 파일 설명은 [STRUCTURE.md](STRUCTURE.md)에 있습니다.

## 4. 라이브러리 선택 이유

| 선택 | 이유 |
| --- | --- |
| React, React DOM, TanStack Query | 과제가 정한 스택입니다. 검색 조건 전체를 `queryKey`에 넣어 조건을 바꿔도 이전 조건의 페이지가 섞이지 않게 했습니다. |
| React Router | 검색 조건을 주소에 두기로 해서 두 화면도 주소로 나눴습니다. TanStack Router는 화면 두 개에 비해 설정과 개념이 많다고 판단했습니다. |
| nuqs | 쿼리스트링 파싱과 검증을 맡겼습니다. React Router만 쓰면 파싱과 검증 함수를 직접 관리해야 합니다. |
| Zustand (`persist`) | 찜과 최근 검색어를 브라우저에 저장하고, selector로 필요한 값만 구독합니다. Context + useReducer를 쓰면 찜 하나가 바뀔 때 Context를 쓰는 모든 도서 항목이 다시 그려집니다. |
| Tailwind CSS v4, @tailwindcss/vite | 시안의 색상과 글자 크기를 `@theme` 토큰으로 정의해 모든 컴포넌트에서 같은 값을 씁니다. `@tailwindcss/vite`로 Tailwind를 Vite 빌드에 연결합니다. |
| clsx, tailwind-merge | clsx로 조건에 따라 클래스를 합치고, tailwind-merge로 겹치는 Tailwind 클래스 중 뒤에 오는 것만 남깁니다. 둘을 묶은 `cn()`은 클래스를 합치거나 바꾸는 곳에서만 씁니다. |

린트는 프로젝트를 만들 때 함께 설정된 oxlint를 그대로 썼습니다. API 요청은 `GET` 하나라 `fetch`로 처리하고 axios는 추가하지 않았습니다.

## 5. 강조하고 싶은 기능

### 검색 조건과 결과

- **검색 주소**에 `/?q=한강&target=person`처럼 조건을 저장해 새로고침하거나 뒤로 가도 같은 결과가 나옵니다. 찜 화면에서 헤더의 "도서 검색" 탭을 누르면 마지막 검색 주소로 돌아갑니다(`useSearchConditions.ts`, `SearchForm.tsx`, `lastSearchStore.ts`).
- **무한 스크롤**은 `useInfiniteQuery`와 `IntersectionObserver`로 결과를 10건씩 받습니다. 카카오 문서는 `page` 상한을 50으로 명시하며, 50페이지에서의 `is_end` 값은 명시하지 않습니다. `is_end`가 `true`이거나 50페이지에 닿으면 멈추고, 같은 책은 id로 중복을 지웁니다(`useBookSearch.ts`, `bookPages.ts`, `lib/useIntersection.ts`).
- **최근 검색어**는 브라우저에 8개까지 남깁니다. 같은 검색어는 맨 앞으로 옮기고, 각 검색어를 하나씩 지울 수 있습니다(`recentKeywords.ts`).

### 찜 저장과 해제

- 카카오 API에 찜 저장 기능이 없어, 찜한 시점의 책 정보를 Zustand `persist`로 localStorage에 저장합니다. 하트는 자기 책의 찜 여부만 구독하고, 다른 탭의 변경은 `storage` 이벤트로 다시 읽습니다. 저장값을 불러올 때는 책 형식에 맞지 않거나 id가 겹치는 항목만 버립니다(`wishlistStore.ts`, `lib/persist.ts`).
- 찜 화면에서 하트를 해제하면 건수는 바로 줄고, 항목은 화면을 떠날 때까지 같은 자리에 남습니다. 하트를 다시 누르면 맨 위로 이동하지 않고 그 자리에서 찜을 복원합니다. 다른 탭에서 새로 찜한 책은 화면에 다시 들어오면 보입니다(`WishlistPage.tsx`).

### 키보드 조작과 상태 안내

- 스크롤하면 검색 줄이 화면 위에 붙고, 붙었을 때만 그림자가 생깁니다. <kbd>Shift</kbd>+<kbd>Tab</kbd>으로 위쪽 항목에 포커스를 옮겨도 고정 영역에 가리지 않습니다(`SearchPage.tsx`).
- 기본 포커스 링과 커서는 `index.css`에서 지정하고, 모양이 다른 검색창과 셀렉트는 따로 그립니다. 셀렉트는 WAI-ARIA select-only combobox 패턴으로 직접 구현해 <kbd>↑</kbd>·<kbd>↓</kbd>·<kbd>Enter</kbd>·<kbd>Space</kbd>·<kbd>Esc</kbd>로 조작합니다.
- 검색 중, 오프라인, 네트워크 오류, 읽지 못한 응답, 결과 없음에 한글 안내를 표시합니다. 다음 페이지 요청이 실패하면 받은 목록은 그대로 두고 "다시 시도" 버튼을 표시합니다. 재요청 중에는 버튼을 `aria-disabled` 상태로 두어 포커스를 지킵니다(`SearchPage.tsx`).

### 긴 목록 대응

이전 회사에서 목록이 약 10,000개로 늘었을 때 브라우저가 느려지는 일을 겪어 가상 스크롤을 검토했습니다. 이 앱은 카카오 API 제한으로 10건씩 최대 500건을 불러오므로 가상 스크롤을 적용하지 않았습니다. 도서 항목에는 `content-visibility: auto`를 지정해 브라우저가 화면 밖 항목의 레이아웃과 그리기를 건너뛰도록 했습니다(`BookItem.tsx`).

<details>
<summary>측정 조건과 결과</summary>

썸네일 없는 가짜 응답을 사용해 개발 빌드에서 120Hz 기기 1대로 측정했습니다.

| 목록 규모 | 측정 결과 |
| --- | --- |
| 500건 | 다음 10건 추가에 약 30ms가 걸렸습니다. 스크롤 프레임 시간 중앙값은 8.3ms(120Hz의 한 프레임 간격)였습니다. |
| 10,000건부터 | 한 번에 400건씩 붙였을 때 프레임 시간이 17~28ms로 늘었습니다. |

</details>

### 테스트

Vitest에 **7개 파일, 56개 테스트**가 있습니다. 응답 변환, 가격 표시, 최근 검색어, 다음 페이지와 중복 제거, 찜 토글과 저장값 검증, 오류 문구와 재시도 조건, `cn`은 순수 함수로 분리해 테스트합니다. 요청 함수는 `fetch`를 가짜로 바꿔 네트워크 오류, 취소, 실패 응답, 읽지 못한 응답을 구분하는지 확인합니다. 화면 흐름은 브라우저에서 수동으로 확인했습니다.

## 6. 알려진 한계

- 화면은 폭 1920px의 데스크톱 시안에 맞췄습니다. 반응형 시안이 없어 좁은 화면은 지원 범위에서 뺐습니다.
- "총 N건"은 시안 문구대로 `total_count`를 표시합니다. 목록은 50페이지(최대 500건)에서 멈추므로 표시 건수가 실제로 볼 수 있는 건수보다 클 수 있습니다.
- 새로 검색한 뒤 뒤로 가면 스크롤이 맨 위로 갑니다. 검색 없이 두 화면만 오가면 스크롤 위치가 복원됩니다.
- 여러 페이지를 본 뒤 `staleTime`(5분)이 지나 다시 가져오면, 받아 둔 페이지를 1페이지부터 모두 요청합니다. TanStack Query 소스에서 확인한 동작이며 화면 재현은 하지 않았습니다.
- 찜 목록은 찜한 시점의 책 정보를 유지합니다. `migrate`가 없어 `version`을 올리면 저장된 찜을 읽지 못해 빈 목록으로 시작합니다.
- API 키는 빌드된 JS와 요청 헤더에 드러납니다. 배포하지 않는 로컬 과제라 프록시 없이 구현했습니다.
