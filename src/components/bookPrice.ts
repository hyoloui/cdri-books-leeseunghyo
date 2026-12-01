import type { Book } from '../api/books'

// 판매가가 없으면 -1 같은 값이 올 수 있어 0보다 큰지도 확인한다.
export function hasDiscount({ price, salePrice }: Pick<Book, 'price' | 'salePrice'>) {
  return salePrice > 0 && salePrice < price
}

export function formatPrice(won: number) {
  return `${won.toLocaleString('ko-KR')}원`
}
