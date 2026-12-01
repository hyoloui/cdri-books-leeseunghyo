// 검색 조건을 URL 쿼리스트링에서 읽고 쓴다: /?q=검색어&target=title
import { createParser, createSerializer, parseAsStringLiteral, useQueryStates } from 'nuqs'
import type { DetailSearchTarget } from './DetailSearchPopup'

const targets: DetailSearchTarget[] = ['title', 'person', 'publisher']

// 주소에 공백만 들어와도(?q=%20%20) 빈 검색어로 읽히도록, 읽는 곳 한 군데에서 앞뒤 공백을 지운다.
const parseAsTrimmedString = createParser({
  parse: (value) => value.trim(),
  serialize: (value: string) => value,
})

const searchParams = {
  q: parseAsTrimmedString.withDefault(''),
  // 목록에 없는 값(?target=abc)은 null, 즉 조건 없음으로 읽힌다.
  target: parseAsStringLiteral(targets),
}

export function useSearchConditions() {
  // nuqs 기본값은 replace라서, 검색마다 히스토리를 쌓아 뒤로가기가 되게 push로 바꾼다.
  return useQueryStates(searchParams, { history: 'push' })
}

// 조건을 훅과 같은 규칙으로 "?q=...&target=..." 문자열로 만든다(링크 주소용).
export const serializeSearchConditions = createSerializer(searchParams)
