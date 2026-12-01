// 검색 조건을 URL 쿼리스트링에서 읽고 쓴다: /?q=검색어&target=title
import { createSerializer, parseAsString, parseAsStringLiteral, useQueryStates } from 'nuqs'
import type { DetailSearchTarget } from './DetailSearchPopup'

const targets: DetailSearchTarget[] = ['title', 'person', 'publisher']

const searchParams = {
  q: parseAsString.withDefault(''),
  // 목록에 없는 값(?target=abc)은 null, 즉 조건 없음으로 읽힌다.
  target: parseAsStringLiteral(targets),
}

export function useSearchConditions() {
  // nuqs 기본값은 replace라서, 검색마다 히스토리를 쌓아 뒤로가기가 되게 push로 바꾼다.
  return useQueryStates(searchParams, { history: 'push' })
}

// 조건을 훅과 같은 규칙으로 "?q=...&target=..." 문자열로 만든다(링크 주소용).
export const serializeSearchConditions = createSerializer(searchParams)
