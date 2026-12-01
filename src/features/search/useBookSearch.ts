import { useQuery } from '@tanstack/react-query'
import { searchBooks } from '../../api/books'
import type { DetailSearchTarget } from './DetailSearchPopup'

export function useBookSearch(query: string, target: DetailSearchTarget | null) {
  return useQuery({
    // 조건이 바뀌면 다른 캐시를 보도록 조건 전체를 키에 넣는다.
    queryKey: ['books', { query, target }],
    queryFn: ({ signal }) =>
      searchBooks({ query, target: target ?? undefined, page: 1, size: 10 }, signal),
    enabled: query !== '',
  })
}
