import { useState } from 'react'
import EmptyState from '@/components/EmptyState'
import ResultCount from '@/components/ResultCount'
import WishBookItem from '@/features/wishlist/WishBookItem'
import { useWishlistStore } from '@/features/wishlist/wishlistStore'
import { useIntersection } from '@/lib/useIntersection'

const PAGE_SIZE = 10

// 건수만 따로 구독해, 찜이 바뀔 때 목록 전체가 아니라 이 줄과 해당 항목만 다시 그린다.
function WishCount() {
  const count = useWishlistStore((state) => state.books.length)
  return <ResultCount label="찜한 책" count={count} />
}

export default function WishlistPage() {
  // 화면에 들어온 시점의 목록을 그대로 그린다. 찜을 해제해도 항목이 자리에 남아 다시 누르면 되살릴 수 있고,
  // 다시 찜한 책이 맨 위로 튀어 오르지 않는다. 화면에 다시 들어오면 그때의 목록으로 바뀐다.
  const [books] = useState(() => useWishlistStore.getState().books)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const sentinelRef = useIntersection(
    () => setVisibleCount((count) => count + PAGE_SIZE),
    visibleCount < books.length,
  )

  return (
    <>
      <h2 className="text-title2 text-text-title">내가 찜한 책</h2>
      <div className="mt-5">
        <WishCount />
      </div>
      {books.length === 0 ? (
        <div className="mt-30">
          <EmptyState message="찜한 책이 없습니다." />
        </div>
      ) : (
        <>
          <ul className="mt-11">
            {books.slice(0, visibleCount).map((book) => (
              <li key={book.id}>
                <WishBookItem book={book} />
              </li>
            ))}
          </ul>
          <div ref={sentinelRef} />
        </>
      )}
    </>
  )
}
