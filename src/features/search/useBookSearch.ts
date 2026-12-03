import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query'
import { searchBooks, type SearchResult } from '@/api/books'
import { getNextPage, uniqueById } from './bookPages'
import type { DetailSearchTarget } from './useSearchConditions'

// 조건이 바뀌면 다른 캐시를 보도록 조건 전체를 키에 넣는다.
export function bookSearchKey(query: string, target: DetailSearchTarget | null) {
  return ['books', { query, target }] as const
}

// 훅 밖에 두어야 React Query가 데이터가 바뀔 때만 다시 계산한다.
function toBookList(data: InfiniteData<SearchResult>) {
  return {
    totalCount: data.pages[0].totalCount,
    books: uniqueById(data.pages.flatMap((page) => page.books)),
  }
}

export function useBookSearch(query: string, target: DetailSearchTarget | null) {
  return useInfiniteQuery({
    queryKey: bookSearchKey(query, target),
    queryFn: ({ pageParam, signal }) =>
      searchBooks({ query, target: target ?? undefined, page: pageParam, size: 10 }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _pages, lastPageParam) =>
      getNextPage(lastPage.isEnd, lastPageParam),
    select: toBookList,
    enabled: query !== '',
  })
}
