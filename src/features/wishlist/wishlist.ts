import type { Book } from '@/api/books'

// 찜 목록은 최근에 찜한 책이 앞에 오는 배열이다. 순서가 곧 데이터라 찜한 시각을 따로 두지 않는다.
export function toggleWish(books: Book[], book: Book): Book[] {
  return books.some((b) => b.id === book.id)
    ? books.filter((b) => b.id !== book.id)
    : [book, ...books]
}

const isString = (value: unknown): value is string => typeof value === 'string'

function isBook(value: unknown): value is Book {
  if (typeof value !== 'object' || value === null) return false
  const book = value as Record<string, unknown>
  return (
    isString(book.id) &&
    book.id !== '' &&
    isString(book.title) &&
    Array.isArray(book.authors) &&
    book.authors.every(isString) &&
    isString(book.publisher) &&
    typeof book.price === 'number' &&
    typeof book.salePrice === 'number' &&
    isString(book.thumbnail) &&
    isString(book.url) &&
    isString(book.contents)
  )
}

// 손으로 고치거나 깨진 저장값을 그대로 그리면 화면 전체가 멈추므로, 책 모양이 아닌 항목과 id가 겹치는 항목은 버린다.
export function toWishlist(value: unknown): Book[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  return value.filter((item: unknown): item is Book => {
    if (!isBook(item) || seen.has(item.id)) return false
    seen.add(item.id)
    return true
  })
}
