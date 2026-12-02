import { useEffect, useRef, useState, type ReactNode } from 'react'
import BookItem from '@/components/BookItem'
import EmptyState from '@/components/EmptyState'
import ResultCount from '@/components/ResultCount'
import { buttonStyles } from '@/components/buttonStyles'
import { useLastSearchStore } from '@/features/search/lastSearchStore'
import { cn } from '@/lib/cn'
import SearchForm from '@/features/search/SearchForm'
import { useBookSearch } from '@/features/search/useBookSearch'
import { useIntersection } from '@/features/search/useIntersection'
import {
  serializeSearchConditions,
  useSearchConditions,
} from '@/features/search/useSearchConditions'

const noop = () => {}

export default function SearchPage() {
  const [{ q, target }] = useSearchConditions()
  const {
    data,
    isPending,
    isLoadingError,
    error,
    fetchStatus,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useBookSearch(q, target)
  // 실패한 뒤에는 "다시 시도" 버튼으로만 요청해, 감시 요소가 보이는 동안 실패한 요청이 되풀이되지 않게 한다.
  const sentinelRef = useIntersection(
    // 진행 중인 요청이 있으면 취소하고 다시 보내는 대신 그 요청을 그대로 기다린다.
    () => fetchNextPage({ cancelRefetch: false }),
    hasNextPage && fetchStatus === 'idle' && !isFetchNextPageError,
  )
  const setLastSearch = useLastSearchStore((state) => state.setSearch)
  const [isStuck, setIsStuck] = useState(false)
  const stickyStartRef = useRef<HTMLDivElement>(null)

  // CSS만으로는 sticky 요소가 붙었는지 알 수 없어, 영역 바로 위의 감시 요소가 화면 위로 나갔는지로 판단한다.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      // 감시 요소가 화면 위로 36px 나갔을 때가 영역이 붙는 순간이다(top -60px에서 감시 요소와 영역 윗변의 차이 24px을 뺀 값).
      { rootMargin: '36px 0px 0px 0px' },
    )
    observer.observe(stickyStartRef.current!)
    return () => observer.disconnect()
  }, [])

  // nuqs가 주소를 조금 늦게 쓰므로 window.location 대신 조건으로 쿼리스트링을 만든다.
  useEffect(() => {
    setLastSearch(serializeSearchConditions({ q, target }))
  }, [q, target, setLastSearch])

  const emptyState = (
    <div className="mt-30">
      <EmptyState message="검색된 결과가 없습니다." />
    </div>
  )

  let content: ReactNode
  if (q === '') {
    // 시안에서 검색 전 화면과 결과 없음 화면이 같다.
    content = emptyState
  } else if (isPending && fetchStatus === 'paused') {
    // 오프라인이면 React Query가 요청을 멈추고 기다리므로 로딩 문구가 끝나지 않는다.
    content = (
      <p className="mt-11 text-center text-caption text-text-secondary">
        인터넷에 연결되어 있지 않습니다.
      </p>
    )
  } else if (isPending) {
    content = <p className="mt-11 text-center text-caption text-text-secondary">검색 중입니다.</p>
  } else if (isLoadingError) {
    content = (
      <p className="mt-11 text-center text-caption text-text-secondary">
        {/* fetch 자체가 실패하면 브라우저의 영문 메시지(TypeError)가 오므로 우리 문구로 바꾼다. */}
        {error instanceof TypeError ? '네트워크 오류로 검색하지 못했습니다.' : error.message}
      </p>
    )
  } else if (data.books.length === 0) {
    content = emptyState
  } else {
    content = (
      <>
        {/* Shift+Tab으로 위쪽 항목에 포커스가 갈 때 고정된 검색 영역(붙었을 때 122px) 밑에 숨지 않게 한다. 포커스 링(4px)과 여유 6px을 더해 132px이다. */}
        <ul className="mt-11 **:scroll-mt-33">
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
        {/* 스크린리더는 이미 있던 영역의 내용이 바뀔 때만 읽어 주므로 빈 채로 늘 둔다. */}
        <div role="status">
          {isFetchNextPageError ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <p className="text-caption text-text-secondary">
                {isFetchingNextPage ? '불러오는 중입니다.' : '다음 목록을 불러오지 못했습니다.'}
              </p>
              {/* disabled로 막거나 버튼을 지우면 키보드 포커스가 body로 빠지므로, 다시 받는 동안에도 두고 클릭만 무시한다. */}
              <button
                type="button"
                aria-disabled={isFetchingNextPage}
                className={cn(
                  buttonStyles.outlineSmall,
                  'w-[72px] aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
                )}
                onClick={() => {
                  if (!isFetchingNextPage) fetchNextPage()
                }}
              >
                다시 시도
              </button>
            </div>
          ) : (
            isFetchingNextPage && (
              <p className="py-6 text-center text-caption text-text-secondary">
                불러오는 중입니다.
              </p>
            )
          )}
        </div>
        <div ref={sentinelRef} />
      </>
    )
  }

  return (
    <>
      {/* 높이가 0이면 아래 영역의 음수 마진과 겹쳐 위치가 모호해지므로, 1px 높이를 주고 같은 크기의 음수 마진으로 상쇄한다. */}
      <div ref={stickyStartRef} className="-mt-px h-px" />
      {/* 안쪽 여백(pt-6, pb-4)은 같은 크기의 음수 마진으로 상쇄해 스크롤 전 위치는 시안 그대로 둔다. */}
      {/* top을 음수로 줘 제목까지 화면 밖으로 올라간 뒤에 붙는다. 붙었을 때는 검색 줄 위에 16px만 남아 높이가 190px에서 122px로 준다. */}
      {/* 목록의 하트 버튼처럼 position이 있는 요소가 위로 올라오지 않게 z-10을 준다. */}
      {/* 뒤로 지나가는 목록이 비치도록 흰색을 50%로 두고, 건수 글자와 겹쳐도 읽히게 블러(6px)로 뒤 글자의 형태를 뭉갠다. */}
      {/* 영역이 본문 폭만 차지하므로, 그림자가 좌우로 번져 잘린 띠처럼 보이지 않게 음수 spread로 아래쪽에만 떨어뜨린다. */}
      <div
        className={cn(
          'sticky -top-15 z-10 -mt-6 -mb-4 rounded-b-lg bg-white/50 pt-6 pb-4 backdrop-blur-[6px] transition-shadow',
          isStuck && 'shadow-[0_8px_8px_-8px_rgb(0_0_0/0.15)]',
        )}
      >
        <h2 className="text-title2 text-text-title">도서 검색</h2>
        <div className="mt-7">
          {/* URL의 검색 조건(q와 target)이 바뀌면 폼을 새로 만들어 입력창을 URL 값으로 맞춘다. */}
          <SearchForm key={serializeSearchConditions({ q, target })} />
        </div>
        {/* 검색 중 "총 0건"이 비치지 않게 숨기되, invisible로 자리는 남겨 레이아웃이 흔들리지 않게 한다. */}
        <div className={cn('mt-6', q !== '' && isPending && 'invisible')}>
          <ResultCount label="도서 검색 결과" count={data?.totalCount ?? 0} />
        </div>
      </div>
      {content}
    </>
  )
}
