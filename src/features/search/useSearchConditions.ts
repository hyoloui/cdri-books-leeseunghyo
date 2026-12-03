import { createParser, createSerializer, parseAsStringLiteral, useQueryStates } from 'nuqs'
import type { SearchTarget } from '@/api/books'

// 상세 검색에서 고를 수 있는 조건이고, 주소의 target도 이 값만 받는다.
export const detailSearchTargets = [
  'title',
  'person',
  'publisher',
] as const satisfies readonly SearchTarget[]
export type DetailSearchTarget = (typeof detailSearchTargets)[number]

// 주소에 공백만 있어도(?q=%20%20) 빈 검색어로 읽히도록 읽는 곳 한 군데에서 trim한다.
const parseAsTrimmedString = createParser({
  parse: (value) => value.trim(),
  serialize: (value: string) => value,
})

const searchParams = {
  q: parseAsTrimmedString.withDefault(''),
  target: parseAsStringLiteral(detailSearchTargets),
}

export function useSearchConditions() {
  // nuqs 기본값 replace로는 뒤로가기로 이전 검색에 돌아갈 수 없어 push를 쓴다.
  return useQueryStates(searchParams, { history: 'push' })
}

export const serializeSearchConditions = createSerializer(searchParams)
