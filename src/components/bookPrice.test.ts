import { describe, expect, it } from 'vitest'
import { formatPrice, hasDiscount } from './bookPrice'

describe('hasDiscount', () => {
  it('판매가가 정가보다 싸면 할인이다', () => {
    expect(hasDiscount({ price: 16000, salePrice: 13500 })).toBe(true)
  })

  it('판매가가 정가와 같으면 할인이 아니다', () => {
    expect(hasDiscount({ price: 16000, salePrice: 16000 })).toBe(false)
  })

  it('판매가가 정가보다 비싸면 할인이 아니다', () => {
    expect(hasDiscount({ price: 16000, salePrice: 17000 })).toBe(false)
  })

  it('판매가가 없으면(-1 또는 0) 할인이 아니다', () => {
    expect(hasDiscount({ price: 16000, salePrice: -1 })).toBe(false)
    expect(hasDiscount({ price: 16000, salePrice: 0 })).toBe(false)
  })
})

describe('formatPrice', () => {
  it('천 단위 쉼표와 "원"을 붙인다', () => {
    expect(formatPrice(13300)).toBe('13,300원')
  })
})
