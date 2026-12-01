// 책 검색 기능만 담당한다: 카카오 응답 타입, 앱 전용 Book 변환, 검색 함수.
import { kakaoGet } from './client'

// 카카오 책 검색 API 응답 (사용하는 필드만 정의)
export type KakaoDocument = {
  title: string
  contents: string
  url: string
  isbn: string
  authors: string[]
  publisher: string
  price: number
  sale_price: number
  thumbnail: string
}

type KakaoResponse = {
  meta: { total_count: number; pageable_count: number; is_end: boolean }
  documents: KakaoDocument[]
}

// 앱 전용 도서 타입. JSON으로 저장할 수 있는 순수 객체만 쓴다.
export type Book = {
  id: string
  title: string
  authors: string[]
  publisher: string
  price: number
  salePrice: number
  thumbnail: string
  url: string
  contents: string
}

export type SearchTarget = 'title' | 'isbn' | 'publisher' | 'person'

export type SearchParams = {
  query: string
  target?: SearchTarget
  page: number
  size: number
}

export type SearchResult = {
  books: Book[]
  isEnd: boolean
  totalCount: number
  pageableCount: number
}

// isbn이 비어 있는 책은 url을 id로 쓴다.
export function toBook(doc: KakaoDocument): Book {
  return {
    id: doc.isbn || doc.url,
    title: doc.title,
    authors: doc.authors,
    publisher: doc.publisher,
    price: doc.price,
    salePrice: doc.sale_price,
    thumbnail: doc.thumbnail,
    url: doc.url,
    contents: doc.contents,
  }
}

export async function searchBooks(
  { query, target, page, size }: SearchParams,
  signal?: AbortSignal,
): Promise<SearchResult> {
  const data = await kakaoGet<KakaoResponse>(
    '/v3/search/book',
    { query, target, page, size },
    signal,
  )
  return {
    books: data.documents.map(toBook),
    isEnd: data.meta.is_end,
    totalCount: data.meta.total_count,
    pageableCount: data.meta.pageable_count,
  }
}
