import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('글자 크기 토큰과 글자색 토큰을 함께 주면 둘 다 남는다', () => {
    expect(cn('text-title3', 'text-text-primary')).toBe('text-title3 text-text-primary')
    expect(cn('text-body2-bold', 'text-text-subtitle')).toBe('text-body2-bold text-text-subtitle')
    expect(cn('text-caption', 'text-white')).toBe('text-caption text-white')
  })

  it('그림자·최대 폭 토큰은 다른 종류와 겹치지 않는다', () => {
    expect(cn('shadow-popup', 'text-primary')).toBe('shadow-popup text-primary')
    expect(cn('max-w-content', 'w-120')).toBe('max-w-content w-120')
  })

  it('같은 종류끼리는 뒤의 것이 이긴다', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
    expect(cn('text-text-subtitle', 'text-text-primary')).toBe('text-text-primary')
    expect(cn('text-body2', 'text-title3')).toBe('text-title3')
    expect(cn('shadow-sm', 'shadow-popup')).toBe('shadow-popup')
  })

  it('조건이 거짓인 값은 걸러진다', () => {
    expect(cn('flex', false, undefined, null, 'gap-2')).toBe('flex gap-2')
    expect(cn('border-b', { 'border-primary': true, 'border-transparent': false })).toBe(
      'border-b border-primary',
    )
  })
})
