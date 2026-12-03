import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import DetailSearch from './DetailSearch'
import type { DetailSearchTarget } from './DetailSearchPopup'
import { useRecentSearchStore } from './recentSearchStore'
import SearchBox from './SearchBox'
import { bookSearchKey } from './useBookSearch'
import { useSearchConditions } from './useSearchConditions'

export default function SearchForm() {
  const [{ q, target }, setConditions] = useSearchConditions()
  // 시안에서 상세 검색 뒤에는 전체 검색 입력창이 비어 있다.
  const [input, setInput] = useState(target ? '' : q)
  const [isRecentOpen, setIsRecentOpen] = useState(false)
  const queryClient = useQueryClient()
  const keywords = useRecentSearchStore((state) => state.keywords)
  const addKeyword = useRecentSearchStore((state) => state.add)
  const removeKeyword = useRecentSearchStore((state) => state.remove)

  // 전체 검색(target 없음)과 상세 검색이 함께 쓴다. 실행했으면 공백을 뺀 검색어를, 아니면 빈 문자열을 돌려준다.
  function runSearch(keyword: string, nextTarget: DetailSearchTarget | null) {
    const query = keyword.trim()
    if (!query) return ''
    // 같은 조건을 다시 검색하면 nuqs가 같은 주소를 또 쌓으므로 replace로 바꾼다.
    const isSameSearch = query === q && nextTarget === target
    // 주소 반영을 기다리면 캐시된 결과가 먼저 그려져 감시 요소가 보이고 다음 페이지까지 요청되므로, 먼저 맨 위로 올린다.
    window.scrollTo(0, 0)
    setConditions({ q: query, target: nextTarget }, { history: isSameSearch ? 'replace' : 'push' })
    // 주소가 그대로면 아무 일도 일어나지 않으므로, 오류가 났거나 여러 페이지가 쌓인 결과를 비우고 1페이지부터 다시 받는다.
    if (isSameSearch) queryClient.resetQueries({ queryKey: bookSearchKey(query, nextTarget) })
    return query
  }

  function searchAll(keyword: string) {
    const query = runSearch(keyword, null)
    if (!query) return
    addKeyword(query)
    setInput(query)
    // 포커스를 빼야 패널이 닫히고, 입력창을 다시 누를 때 포커스가 들어와 다시 열린다.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }

  return (
    <div className="flex items-center gap-4">
      {/* 패널이 열려도 아래 내용이 밀리지 않게 입력창 높이만 자리를 잡고 패널은 띄운다. */}
      <div className="relative h-[50px] w-120">
        <div className="absolute top-0 left-0 z-10">
          <SearchBox
            value={input}
            // Esc로 닫은 뒤 다시 입력하면 목록을 다시 연다.
            onChange={(value) => {
              setInput(value)
              setIsRecentOpen(true)
            }}
            onSubmit={() => searchAll(input)}
            onFocus={() => setIsRecentOpen(true)}
            onBlur={() => setIsRecentOpen(false)}
            onCloseRecent={() => setIsRecentOpen(false)}
            isRecentOpen={isRecentOpen}
            recentKeywords={keywords}
            onSelectKeyword={searchAll}
            onDeleteRecent={removeKeyword}
          />
        </div>
      </div>
      <DetailSearch
        onSearch={(query, nextTarget) => {
          if (!runSearch(query, nextTarget)) return false
          // 전체 검색과 상세 검색은 동시에 쓸 수 없어, 치기만 한 전체 검색어도 비운다.
          setInput('')
          return true
        }}
      />
    </div>
  )
}
