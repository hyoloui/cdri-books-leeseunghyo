const BASE_URL = 'https://dapi.kakao.com'

export class ApiError extends Error {
  status: number

  constructor(status: number) {
    // 401은 키를 잘못 넣었을 때 오므로, 상태 코드 대신 키 확인을 안내한다.
    super(
      status === 401
        ? '카카오 API 키 인증에 실패했습니다. .env 파일의 VITE_KAKAO_REST_API_KEY가 올바른지 확인하고 개발 서버를 다시 시작하세요.'
        : `카카오 API 요청이 실패했습니다. (상태 코드 ${status})`,
    )
    this.name = 'ApiError'
    this.status = status
  }
}

// fetch가 응답을 받지 못한 실패다. 코드에서 난 TypeError와 섞이지 않게 따로 구분한다.
export class NetworkError extends Error {
  constructor() {
    super('네트워크 오류로 검색하지 못했습니다.')
    this.name = 'NetworkError'
  }
}

// 응답은 받았지만 본문을 읽지 못했거나 모양이 예상과 다른 경우다. 영문 원래 오류 대신 이 안내를 보여 준다.
export class InvalidResponseError extends Error {
  constructor() {
    super('검색 결과를 읽지 못했습니다.')
    this.name = 'InvalidResponseError'
  }
}

// 다시 보내면 나아질 수 있는 네트워크 오류와 5xx만 1번 재시도한다.
// 4xx(키 오류, 잘못된 요청, 한도 초과)는 다시 보내도 결과가 같아 한도만 쓰고, 키 없음은 안내만 늦어진다.
export function shouldRetry(failureCount: number, error: Error) {
  const isTransient =
    error instanceof NetworkError || (error instanceof ApiError && error.status >= 500)
  return isTransient && failureCount < 1
}

export async function kakaoGet<T>(
  path: string,
  params: Record<string, string | number | undefined>,
  signal?: AbortSignal,
): Promise<T> {
  const apiKey = import.meta.env.VITE_KAKAO_REST_API_KEY
  if (!apiKey) {
    throw new Error(
      'VITE_KAKAO_REST_API_KEY가 없습니다. .env 파일에 키를 넣고 개발 서버를 다시 시작하세요.',
    )
  }

  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) query.set(key, String(value))
  }

  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}?${query}`, {
      headers: { Authorization: `KakaoAK ${apiKey}` },
      signal,
    })
  } catch (error) {
    // 취소된 요청은 React Query가 취소로 알아보도록 원래 오류를 그대로 던진다.
    if (signal?.aborted) throw error
    throw new NetworkError()
  }
  if (!response.ok) throw new ApiError(response.status)

  // 응답 모양은 여기서 검증하지 않고, 필요한 만큼 호출한 쪽이 확인한다.
  try {
    return (await response.json()) as T
  } catch (error) {
    if (signal?.aborted) throw error
    throw new InvalidResponseError()
  }
}
