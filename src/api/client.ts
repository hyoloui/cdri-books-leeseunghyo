// 카카오 API에 요청하는 방법(주소, 인증 헤더, 오류 처리)만 담당한다.
const BASE_URL = 'https://dapi.kakao.com'

export class ApiError extends Error {
  status: number

  constructor(status: number) {
    super(`카카오 API 요청이 실패했습니다. (상태 코드 ${status})`)
    this.name = 'ApiError'
    this.status = status
  }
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

  const response = await fetch(`${BASE_URL}${path}?${query}`, {
    headers: { Authorization: `KakaoAK ${apiKey}` },
    signal,
  })
  if (!response.ok) throw new ApiError(response.status)

  return response.json()
}
