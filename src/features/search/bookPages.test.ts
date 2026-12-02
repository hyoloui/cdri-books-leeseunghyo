import { describe, expect, it } from 'vitest'
import { getNextPage, uniqueById } from './bookPages'

describe('getNextPage', () => {
  it('마지막 페이지가 아니면 다음 페이지 번호를 준다', () => {
    expect(getNextPage(false, 1)).toBe(2)
    expect(getNextPage(false, 49)).toBe(50)
  })

  it('is_end면 다음 페이지가 없다', () => {
    expect(getNextPage(true, 1)).toBeUndefined()
  })

  it('is_end가 false여도 50페이지 이상이면 다음 페이지가 없다', () => {
    expect(getNextPage(false, 50)).toBeUndefined()
    expect(getNextPage(false, 51)).toBeUndefined()
  })
})

describe('uniqueById', () => {
  it('id가 같은 항목은 먼저 나온 것만 남기고 순서를 지킨다', () => {
    const items = [
      { id: 'a', page: 1 },
      { id: 'b', page: 1 },
      { id: 'a', page: 2 },
      { id: 'c', page: 2 },
    ]
    expect(uniqueById(items)).toEqual([
      { id: 'a', page: 1 },
      { id: 'b', page: 1 },
      { id: 'c', page: 2 },
    ])
  })

  it('한 응답 안에서 겹친 항목도 지운다', () => {
    expect(uniqueById([{ id: 'a' }, { id: 'a' }, { id: 'b' }])).toEqual([{ id: 'a' }, { id: 'b' }])
  })

  it('겹치는 항목이 없으면 그대로다', () => {
    expect(uniqueById([{ id: 'a' }, { id: 'b' }])).toEqual([{ id: 'a' }, { id: 'b' }])
    expect(uniqueById([])).toEqual([])
  })
})
