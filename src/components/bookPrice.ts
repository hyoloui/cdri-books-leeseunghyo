// 도서 가격 표시 규칙: 할인 판별과 "13,300원" 형식.
import type { Book } from '../api/books'

// 판매가가 없을 때 -1 같은 값이 올 수 있어 0보다 큰지도 본다.
export function hasDiscount({ price, salePrice }: Pick<Book, 'price' | 'salePrice'>) {
  return salePrice > 0 && salePrice < price
}

export function formatPrice(won: number) {
  return `${won.toLocaleString('ko-KR')}원`
}
