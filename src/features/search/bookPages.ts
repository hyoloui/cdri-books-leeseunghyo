// 카카오 책 검색 API가 받는 page의 상한이다.
const MAX_PAGE = 50

// 50페이지에서 is_end가 true로 오는지는 문서에 없어 페이지 번호로도 멈춘다.
export function getNextPage(isEnd: boolean, page: number) {
  return isEnd || page >= MAX_PAGE ? undefined : page + 1
}

// 같은 책이 다시 오면 React key가 겹치고 하트 하나에 두 항목이 함께 바뀌므로 먼저 나온 것만 남긴다.
export function uniqueById<T extends { id: string }>(items: T[]) {
  const seen = new Set<string>()
  return items.filter((item) => !seen.has(item.id) && seen.add(item.id))
}
