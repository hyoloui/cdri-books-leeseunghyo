export const MAX_RECENT_KEYWORDS = 8

export function addKeyword(keywords: string[], keyword: string): string[] {
  const trimmed = keyword.trim()
  if (!trimmed) return keywords
  return [trimmed, ...keywords.filter((k) => k !== trimmed)].slice(0, MAX_RECENT_KEYWORDS)
}

export function removeKeyword(keywords: string[], keyword: string): string[] {
  return keywords.filter((k) => k !== keyword)
}
