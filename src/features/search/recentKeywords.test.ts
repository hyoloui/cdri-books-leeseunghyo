import { describe, expect, it } from 'vitest'
import { addKeyword, removeKeyword, toKeywords } from './recentKeywords'

describe('addKeyword', () => {
  it('새 검색어를 맨 앞에 넣는다', () => {
    expect(addKeyword(['리액트'], '자바스크립트')).toEqual(['자바스크립트', '리액트'])
  })

  it('앞뒤 공백을 지우고 넣는다', () => {
    expect(addKeyword([], '  리액트  ')).toEqual(['리액트'])
  })

  it('빈 문자열과 공백만 있는 검색어는 무시한다', () => {
    expect(addKeyword(['리액트'], '')).toEqual(['리액트'])
    expect(addKeyword(['리액트'], '   ')).toEqual(['리액트'])
  })

  it('이미 있는 검색어는 중복 없이 맨 앞으로 옮긴다', () => {
    expect(addKeyword(['a', 'b', 'c'], 'c')).toEqual(['c', 'a', 'b'])
    expect(addKeyword(['a', 'b'], ' b ')).toEqual(['b', 'a'])
  })

  it('8개를 넘으면 가장 오래된 것부터 지운다', () => {
    const eight = ['8', '7', '6', '5', '4', '3', '2', '1']
    expect(addKeyword(eight, '9')).toEqual(['9', '8', '7', '6', '5', '4', '3', '2'])
  })

  it('8개가 꽉 찼을 때 이미 있는 검색어를 넣으면 맨 앞으로 옮기고 아무것도 지우지 않는다', () => {
    const eight = ['8', '7', '6', '5', '4', '3', '2', '1']
    expect(addKeyword(eight, '3')).toEqual(['3', '8', '7', '6', '5', '4', '2', '1'])
  })
})

describe('removeKeyword', () => {
  it('해당 검색어만 지운다', () => {
    expect(removeKeyword(['a', 'b', 'c'], 'b')).toEqual(['a', 'c'])
  })

  it('없는 검색어를 지우면 그대로다', () => {
    expect(removeKeyword(['a'], 'z')).toEqual(['a'])
  })
})

describe('toKeywords', () => {
  it('문자열 배열이면 그대로 쓴다', () => {
    expect(toKeywords(['a', 'b'])).toEqual(['a', 'b'])
  })

  it('깨진 저장값은 빈 목록으로 바꾼다', () => {
    expect(toKeywords('a')).toEqual([])
    expect(toKeywords(undefined)).toEqual([])
    expect(toKeywords(null)).toEqual([])
    expect(toKeywords(['a', 1])).toEqual([])
    expect(toKeywords({ 0: 'a' })).toEqual([])
  })
})
