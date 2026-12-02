import { describe, expect, it } from 'vitest'
import type { Book } from '@/api/books'
import { toggleWish, toWishlist } from './wishlist'

const book = (id: string): Book => ({
  id,
  title: `책 ${id}`,
  authors: ['저자'],
  publisher: '출판사',
  price: 10000,
  salePrice: 9000,
  thumbnail: '',
  url: `https://example.com/${id}`,
  contents: '',
})

describe('toggleWish', () => {
  it('찜하지 않은 책은 맨 앞에 넣는다', () => {
    expect(toggleWish([book('a')], book('b')).map((b) => b.id)).toEqual(['b', 'a'])
  })

  it('이미 찜한 책은 뺀다', () => {
    expect(toggleWish([book('a'), book('b'), book('c')], book('b')).map((b) => b.id)).toEqual([
      'a',
      'c',
    ])
  })

  it('해제했다가 다시 찜하면 맨 앞으로 간다', () => {
    const books = [book('a'), book('b')]
    const rewished = toggleWish(toggleWish(books, book('b')), book('b'))
    expect(rewished.map((b) => b.id)).toEqual(['b', 'a'])
  })

  it('원래 배열은 바꾸지 않는다', () => {
    const books = [book('a')]
    toggleWish(books, book('b'))
    toggleWish(books, book('a'))
    expect(books.map((b) => b.id)).toEqual(['a'])
  })
})

describe('toWishlist', () => {
  it('책 배열이면 순서 그대로 쓴다', () => {
    const books = [book('b'), book('a')]
    expect(toWishlist(books)).toEqual(books)
  })

  it('배열이 아닌 저장값은 빈 목록으로 바꾼다', () => {
    expect(toWishlist(undefined)).toEqual([])
    expect(toWishlist(null)).toEqual([])
    expect(toWishlist('a')).toEqual([])
    expect(toWishlist({ a: book('a') })).toEqual([])
  })

  it('책 모양이 아닌 항목만 버리고 나머지는 살린다', () => {
    const broken = [
      book('a'),
      null,
      'b',
      { id: 'c' },
      { ...book('d'), authors: [1] },
      { ...book('e'), price: '10000' },
      book('f'),
    ]
    expect(toWishlist(broken).map((b) => b.id)).toEqual(['a', 'f'])
  })

  it('isbn과 주소가 모두 없어 id가 빈 책도 찜할 수 있으므로 버리지 않는다', () => {
    expect(toWishlist([book('')]).map((b) => b.id)).toEqual([''])
  })

  it('id가 겹치면 앞의 것만 남긴다', () => {
    expect(toWishlist([book('a'), book('b'), book('a')]).map((b) => b.id)).toEqual(['a', 'b'])
  })
})
