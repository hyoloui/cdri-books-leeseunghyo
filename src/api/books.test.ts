import { afterEach, describe, expect, it, vi } from 'vitest'
import { searchBooks, toBook, type KakaoDocument } from './books'
import { InvalidResponseError } from './client'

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

describe('searchBooks', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  function respondWith(body: unknown) {
    vi.stubEnv('VITE_KAKAO_REST_API_KEY', 'test-key')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(body))))
  }

  it('documents가 배열이 아니면 InvalidResponseError를 던진다', async () => {
    respondWith({ meta: { total_count: 0, pageable_count: 0, is_end: true } })

    await expect(searchBooks({ query: '한강', page: 1, size: 10 })).rejects.toBeInstanceOf(
      InvalidResponseError,
    )
  })

  it('meta가 없으면 InvalidResponseError를 던진다', async () => {
    respondWith({ documents: [doc] })

    await expect(searchBooks({ query: '한강', page: 1, size: 10 })).rejects.toBeInstanceOf(
      InvalidResponseError,
    )
  })
})
