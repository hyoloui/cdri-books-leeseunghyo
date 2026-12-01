import { kakaoGet } from './client'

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

// 찜한 책을 localStorage에 저장하므로 JSON으로 바꿀 수 있는 값만 둔다.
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

// isbn이 빈 책도 있어 id가 비지 않도록 url로 대신한다.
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
