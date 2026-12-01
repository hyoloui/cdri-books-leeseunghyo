import { useQuery } from '@tanstack/react-query'
import { searchBooks } from './api/books'

// 임시 화면: 다음 단위에서 검색 화면으로 교체된다.
const QUERY = '미움받을 용기'

export default function App() {
  const { data, isPending, error } = useQuery({
    queryKey: ['books', QUERY],
    queryFn: ({ signal }) => searchBooks({ query: QUERY, page: 1, size: 10 }, signal),
  })

  if (isPending) return <p>불러오는 중...</p>
  if (error) return <p>오류: {error.message}</p>

  return (
    <ul>
      {data.books.map((book) => (
        <li key={book.id}>{book.title}</li>
      ))}
    </ul>
  )
}
