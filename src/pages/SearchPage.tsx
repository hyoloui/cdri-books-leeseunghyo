// 도서 검색 화면: URL의 검색 조건으로 책을 찾아 건수와 목록(없으면 빈 상태)을 보여 준다.
import { useEffect } from 'react'
import BookItem from '../components/BookItem'
import EmptyState from '../components/EmptyState'
import ResultCount from '../components/ResultCount'
import { useLastSearchStore } from '../features/search/lastSearchStore'
import SearchForm from '../features/search/SearchForm'
import { useBookSearch } from '../features/search/useBookSearch'
import {
  serializeSearchConditions,
  useSearchConditions,
} from '../features/search/useSearchConditions'

// 하트·상세보기 동작은 다음 단위(찜·상세보기)에서 연결한다.
const noop = () => {}

export default function SearchPage() {
  const [{ q, target }] = useSearchConditions()
  const { data, isPending, isError, error } = useBookSearch(q, target)
  const setLastSearch = useLastSearchStore((state) => state.setSearch)

  // 조건이 바뀔 때마다 그 쿼리스트링을 기억해, 찜 화면에서 "도서 검색" 탭으로 돌아올 때 쓴다.
  // (nuqs는 주소를 조금 늦게 쓰므로 window.location 대신 조건에서 직접 만든다)
  useEffect(() => {
    setLastSearch(serializeSearchConditions({ q, target }))
  }, [q, target, setLastSearch])

  const emptyState = (
    <div className="mt-30">
      <EmptyState message="검색된 결과가 없습니다." />
    </div>
  )

  let content
  if (q === '') {
    // 검색 전 초기 화면은 시안상 결과 없음 화면과 같다.
    content = emptyState
  } else if (isPending) {
    content = <p className="mt-11 text-center text-caption text-text-secondary">검색 중입니다.</p>
  } else if (isError) {
    content = (
      <p className="mt-11 text-center text-caption text-text-secondary">{error.message}</p>
    )
  } else if (data.books.length === 0) {
    content = emptyState
  } else {
    content = (
      <ul className="mt-11">
        {data.books.map((book) => (
          <li key={book.id}>
            <BookItem
              book={book}
              isExpanded={false}
              isWished={false}
              onToggleExpand={noop}
              onToggleWish={noop}
            />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      <h2 className="text-title2 text-text-title">도서 검색</h2>
      <div className="mt-7">
        {/* URL의 검색어가 바뀌면(검색, 뒤로가기, 새로고침) 폼을 새로 만들어 입력창을 URL 값으로 맞춘다 */}
        <SearchForm key={target ? '' : q} />
      </div>
      {/* 검색 중에는 "총 0건"이 잠깐 보이지 않게 숨긴다. invisible은 자리를 남겨 레이아웃이 흔들리지 않는다. */}
      <div className={`mt-6 ${q !== '' && isPending ? 'invisible' : ''}`}>
        <ResultCount label="도서 검색 결과" count={data?.totalCount ?? 0} />
      </div>
      {content}
    </>
  )
}
