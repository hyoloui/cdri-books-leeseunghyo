import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, InvalidResponseError, kakaoGet, NetworkError, shouldRetry } from './client'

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
    expect(shouldRetry(0, new NetworkError())).toBe(true)
    expect(shouldRetry(1, new NetworkError())).toBe(false)
  })

  it('코드에서 난 TypeError는 재시도하지 않는다', () => {
    expect(shouldRetry(0, new TypeError("Cannot read properties of undefined (reading 'map')"))).toBe(
      false,
    )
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

  it('응답을 읽지 못한 오류는 재시도하지 않는다', () => {
    expect(shouldRetry(0, new InvalidResponseError())).toBe(false)
  })
})

describe('kakaoGet', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('fetch가 응답을 받지 못하면 NetworkError로 바꿔 던진다', async () => {
    vi.stubEnv('VITE_KAKAO_REST_API_KEY', 'test-key')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    const result = kakaoGet('/v3/search/book', { query: '한강' })
    await expect(result).rejects.toBeInstanceOf(NetworkError)
    await expect(result).rejects.toThrow('네트워크 오류로 검색하지 못했습니다.')
  })

  it('취소된 요청은 원래 오류를 그대로 던진다', async () => {
    vi.stubEnv('VITE_KAKAO_REST_API_KEY', 'test-key')
    const abortError = new DOMException('aborted', 'AbortError')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError))
    const controller = new AbortController()
    controller.abort()

    await expect(kakaoGet('/v3/search/book', { query: '한강' }, controller.signal)).rejects.toBe(
      abortError,
    )
  })

  it('응답이 실패면 상태 코드를 담은 ApiError를 던진다', async () => {
    vi.stubEnv('VITE_KAKAO_REST_API_KEY', 'test-key')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })))

    await expect(kakaoGet('/v3/search/book', { query: '한강' })).rejects.toMatchObject({
      name: 'ApiError',
      status: 500,
    })
  })

  it('본문이 JSON이 아니면 InvalidResponseError를 던진다', async () => {
    vi.stubEnv('VITE_KAKAO_REST_API_KEY', 'test-key')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html></html>')))

    const result = kakaoGet('/v3/search/book', { query: '한강' })
    await expect(result).rejects.toBeInstanceOf(InvalidResponseError)
    await expect(result).rejects.toThrow('검색 결과를 읽지 못했습니다.')
  })

  it('본문을 읽다 취소되면 원래 오류를 그대로 던진다', async () => {
    vi.stubEnv('VITE_KAKAO_REST_API_KEY', 'test-key')
    const abortError = new DOMException('aborted', 'AbortError')
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.reject(abortError) }),
    )
    const controller = new AbortController()
    controller.abort()

    await expect(kakaoGet('/v3/search/book', { query: '한강' }, controller.signal)).rejects.toBe(
      abortError,
    )
  })
})
