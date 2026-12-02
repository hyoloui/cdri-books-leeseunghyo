export const MAX_RECENT_KEYWORDS = 8

export function addKeyword(keywords: string[], keyword: string): string[] {
  const trimmed = keyword.trim()
  if (!trimmed) return keywords
  return [trimmed, ...keywords.filter((k) => k !== trimmed)].slice(0, MAX_RECENT_KEYWORDS)
}

export function removeKeyword(keywords: string[], keyword: string): string[] {
  return keywords.filter((k) => k !== keyword)
}

// 손으로 고치거나 깨진 저장값을 그대로 쓰면 화면 전체가 멈추므로, 문자열 배열이 아니면 빈 목록으로 시작한다.
export function toKeywords(value: unknown): string[] {
  return Array.isArray(value) && value.every((k: unknown): k is string => typeof k === 'string')
    ? value
    : []
}
