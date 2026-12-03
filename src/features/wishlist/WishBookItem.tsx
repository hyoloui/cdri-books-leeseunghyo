import { memo } from 'react'
import type { Book } from '@/api/books'
import BookItem from '@/components/BookItem'
import { useWishlistStore } from './wishlistStore'

type Props = {
  book: Book
}

// 다음 페이지를 받으면 검색 화면 전체가 다시 그려지므로, 책 객체가 그대로인 기존 항목은 건너뛴다.
export default memo(function WishBookItem({ book }: Props) {
  // 목록 전체가 아니라 이 책의 찜 여부(boolean)만 구독해, 다른 책의 찜이 바뀔 때는 다시 그리지 않는다.
  // shortcut: 찜 목록을 처음부터 훑어 찾는다, 찜이 수천 건이 되면 id를 키로 하는 저장 형식으로 바꾼다(version 2 + migrate).
  const isWished = useWishlistStore((state) => state.books.some((b) => b.id === book.id))
  const toggle = useWishlistStore((state) => state.toggle)

  return <BookItem book={book} isWished={isWished} onToggleWish={() => toggle(book)} />
})
