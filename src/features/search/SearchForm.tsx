// 전체 검색: 입력 중인 글자는 로컬 상태에 두고, 제출할 때만 URL 조건을 바꾸고 최근 검색어에 넣는다.
import { useState } from 'react'
import { useRecentSearchStore } from './recentSearchStore'
import SearchBox from './SearchBox'
import { useSearchConditions } from './useSearchConditions'

export default function SearchForm() {
  const [{ q, target }, setConditions] = useSearchConditions()
  // 상세 검색(target 있음)의 검색어는 전체 검색 입력창에 보여 주지 않는다.
  const urlInput = target ? '' : q
  const [input, setInput] = useState(urlInput)
  const [isRecentOpen, setIsRecentOpen] = useState(false)
  const keywords = useRecentSearchStore((state) => state.keywords)
  const addKeyword = useRecentSearchStore((state) => state.add)
  const removeKeyword = useRecentSearchStore((state) => state.remove)

  // 검색 실행·뒤로가기로 URL이 바뀌면 입력창을 URL 값으로 다시 맞춘다.
  // 직전 URL 값과 비교해 렌더 중에 고치는 React 공식 패턴이다(effect보다 한 번 덜 그린다).
  const [prevUrlInput, setPrevUrlInput] = useState(urlInput)
  if (urlInput !== prevUrlInput) {
    setPrevUrlInput(urlInput)
    setInput(urlInput)
  }

  function search(keyword: string) {
    const query = keyword.trim()
    if (!query) return
    // 전체 검색은 target을 지워 상세 검색 조건을 초기화한다.
    setConditions({ q: query, target: null })
    addKeyword(query)
    setInput(query)
    // 패널은 SearchBox가 검색 후 입력창 포커스를 빼면(onBlur) 닫힌다.
  }

  return (
    // 최근 검색어 패널이 열려도 아래 내용이 밀리지 않게, 입력창 높이만 자리를 잡고 패널은 위에 띄운다.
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
