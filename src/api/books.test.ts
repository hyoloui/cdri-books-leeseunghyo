import { describe, expect, it } from 'vitest'
import { toBook, type KakaoDocument } from './books'

const doc: KakaoDocument = {
  title: '미움받을 용기',
  contents: '소개',
  url: 'https://search.daum.net/search?q=1',
  isbn: '8996991341 9788996991342',
  authors: ['기시미 이치로', '고가 후미타케'],
  publisher: '인플루엔셜',
  price: 14900,
  sale_price: 13410,
  thumbnail: 'https://example.com/t.jpg',
}

describe('toBook', () => {
  it('isbn이 있으면 isbn 원본을 id로 쓰고 필드 이름을 바꾼다', () => {
    expect(toBook(doc)).toEqual({
      id: '8996991341 9788996991342',
      title: '미움받을 용기',
      authors: ['기시미 이치로', '고가 후미타케'],
      publisher: '인플루엔셜',
      price: 14900,
      salePrice: 13410,
      thumbnail: 'https://example.com/t.jpg',
      url: 'https://search.daum.net/search?q=1',
      contents: '소개',
    })
  })

  it('isbn이 빈 문자열이면 url을 id로 쓴다', () => {
    expect(toBook({ ...doc, isbn: '' }).id).toBe(doc.url)
  })

  it('JSON으로 저장했다 복원해도 같다 (찜 스냅샷 저장용)', () => {
    const book = toBook(doc)
    const restored: unknown = JSON.parse(JSON.stringify(book))
    expect(restored).toEqual(book)
  })
})
