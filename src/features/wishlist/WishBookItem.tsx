import type { Book } from '@/api/books'
import BookItem from '@/components/BookItem'
import { useWishlistStore } from './wishlistStore'

type Props = {
  book: Book
}

export default function WishBookItem({ book }: Props) {
  // 목록 전체가 아니라 이 책의 찜 여부(boolean)만 구독해, 다른 책의 찜이 바뀔 때는 다시 그리지 않는다.
  // shortcut: 찜 목록을 처음부터 훑어 찾는다, 찜이 수천 건이 되면 id를 키로 하는 저장 형식으로 바꾼다(version 2 + migrate).
  const isWished = useWishlistStore((state) => state.books.some((b) => b.id === book.id))
  const toggle = useWishlistStore((state) => state.toggle)

  return <BookItem book={book} isWished={isWished} onToggleWish={() => toggle(book)} />
}
