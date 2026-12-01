// URL 조건으로 책을 조회한다. 지금은 첫 페이지 10권만(무한 스크롤 단위에서 useInfiniteQuery로 바꾼다).
import { useQuery } from '@tanstack/react-query'
import { searchBooks } from '../../api/books'
import type { DetailSearchTarget } from './DetailSearchPopup'

export function useBookSearch(query: string, target: DetailSearchTarget | null) {
  return useQuery({
    // 조건 전체를 키에 넣어, 조건이 바뀌면 다른 캐시를 본다.
    queryKey: ['books', { query, target }],
    queryFn: ({ signal }) =>
      searchBooks({ query, target: target ?? undefined, page: 1, size: 10 }, signal),
    // 검색 전(빈 검색어)에는 API를 부르지 않는다.
    enabled: query !== '',
  })
}
