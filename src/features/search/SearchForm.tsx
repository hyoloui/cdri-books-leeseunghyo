import { useState } from 'react'
import { useRecentSearchStore } from './recentSearchStore'
import SearchBox from './SearchBox'
import { useSearchConditions } from './useSearchConditions'

export default function SearchForm() {
  const [{ q, target }, setConditions] = useSearchConditions()
  // 시안에서 상세 검색 뒤에는 전체 검색 입력창이 비어 있다.
  const [input, setInput] = useState(target ? '' : q)
  const [isRecentOpen, setIsRecentOpen] = useState(false)
  const keywords = useRecentSearchStore((state) => state.keywords)
  const addKeyword = useRecentSearchStore((state) => state.add)
  const removeKeyword = useRecentSearchStore((state) => state.remove)

  function search(keyword: string) {
    const query = keyword.trim()
    if (!query) return
    // 같은 조건을 다시 검색하면 nuqs가 같은 주소를 또 쌓으므로 replace로 바꾼다.
    const isSameSearch = query === q && target === null
    setConditions({ q: query, target: null }, { history: isSameSearch ? 'replace' : 'push' })
    addKeyword(query)
    setInput(query)
    // 포커스를 빼야 패널이 닫히고, 입력창을 다시 누를 때 포커스가 들어와 다시 열린다.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }

  return (
    // 패널이 열려도 아래 내용이 밀리지 않게 입력창 높이만 자리를 잡고 패널은 띄운다.
    <div className="relative h-[50px]">
      <div className="absolute top-0 left-0 z-10">
        <SearchBox
          value={input}
          onChange={setInput}
          onSubmit={() => search(input)}
          onFocus={() => setIsRecentOpen(true)}
          onBlur={() => setIsRecentOpen(false)}
          isRecentOpen={isRecentOpen}
          recentKeywords={keywords}
          onSelectKeyword={search}
          onDeleteRecent={removeKeyword}
        />
      </div>
    </div>
  )
}
