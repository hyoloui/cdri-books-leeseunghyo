// 최근 검색어 목록 규칙. 저장소와 떼어 둔 순수 함수라서 단위 테스트로 확인한다.
export const MAX_RECENT_KEYWORDS = 8

// 앞뒤 공백을 지우고, 빈 문자열은 무시하고, 이미 있으면 맨 앞으로 옮기고, 8개를 넘으면 오래된 것부터 지운다.
export function addKeyword(keywords: string[], keyword: string): string[] {
  const trimmed = keyword.trim()
  if (!trimmed) return keywords
  return [trimmed, ...keywords.filter((k) => k !== trimmed)].slice(0, MAX_RECENT_KEYWORDS)
}

export function removeKeyword(keywords: string[], keyword: string): string[] {
  return keywords.filter((k) => k !== keyword)
}
