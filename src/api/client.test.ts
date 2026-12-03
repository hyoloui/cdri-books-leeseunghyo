import { describe, expect, it } from 'vitest'
import { ApiError, shouldRetry } from './client'

describe('ApiError', () => {
  it('401이면 상태 코드 대신 키를 확인하라고 안내한다', () => {
    const error = new ApiError(401)
    expect(error.status).toBe(401)
    expect(error.message).toContain('VITE_KAKAO_REST_API_KEY')
    expect(error.message).not.toContain('상태 코드')
  })

  it('그 밖의 상태는 상태 코드를 보여 준다', () => {
    expect(new ApiError(500).message).toContain('상태 코드 500')
    expect(new ApiError(403).message).toContain('상태 코드 403')
  })
})

describe('shouldRetry', () => {
  it('네트워크 오류는 1번만 재시도한다', () => {
    expect(shouldRetry(0, new TypeError('Failed to fetch'))).toBe(true)
    expect(shouldRetry(1, new TypeError('Failed to fetch'))).toBe(false)
  })

  it('5xx는 1번만 재시도한다', () => {
    expect(shouldRetry(0, new ApiError(500))).toBe(true)
    expect(shouldRetry(1, new ApiError(503))).toBe(false)
  })

  it('4xx는 재시도하지 않는다', () => {
    expect(shouldRetry(0, new ApiError(401))).toBe(false)
    expect(shouldRetry(0, new ApiError(429))).toBe(false)
  })

  it('키 없음처럼 요청 전에 난 오류는 재시도하지 않는다', () => {
    expect(shouldRetry(0, new Error('VITE_KAKAO_REST_API_KEY가 없습니다.'))).toBe(false)
  })
})
