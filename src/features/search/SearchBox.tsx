// 전체 검색 입력창과 최근 검색어 목록. 열림(isRecentOpen)이고 목록이 있으면 입력창 아래로 패널이 펼쳐진다.
import { useId, useRef } from 'react'
import closeIcon from '../../assets/icon-close.svg'
import searchIcon from '../../assets/icon-search.svg'
import { buttonStyles } from '../../components/buttonStyles'

type Props = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  // 포커스가 검색창 영역(입력창과 최근 검색어 버튼)에 들어오고 나갈 때 알린다. 열지는 부모가 정한다.
  onFocus: () => void
  onBlur: () => void
  isRecentOpen: boolean
  recentKeywords: string[]
  onSelectKeyword: (keyword: string) => void
  onDeleteRecent: (keyword: string) => void
}

export default function SearchBox({
  value,
  onChange,
  onSubmit,
  onFocus,
  onBlur,
  isRecentOpen,
  recentKeywords,
  onSelectKeyword,
  onDeleteRecent,
}: Props) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const isOpen = isRecentOpen && recentKeywords.length > 0

  return (
    <div
      onFocus={onFocus}
      // 입력창 → 최근 검색어 버튼처럼 영역 안에서 옮겨 갈 때는 알리지 않는다.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onBlur()
      }}
      // 포커스 링은 입력창이 아니라 이 상자에 준다(outline은 모서리 모양을 따라 알약·패널 모양 그대로 그려진다).
      className={`w-120 bg-light-gray focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary ${isOpen ? 'rounded-3xl' : 'rounded-full'}`}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="flex h-[50px] items-center gap-[11px] pl-2.5"
      >
        <img src={searchIcon} alt="" width={30} height={30} />
        <label htmlFor={inputId} className="sr-only">
          검색어
        </label>
        <input
          ref={inputRef}
          id={inputId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="검색어를 입력하세요"
          className="h-full flex-1 bg-transparent pr-5 text-caption text-black outline-none placeholder:text-text-subtitle"
        />
      </form>

      {isOpen && (
        <ul
          aria-label="최근 검색어"
          // 패널을 눌러도 입력창 포커스를 유지한다. 그러지 않으면 blur로 패널이 먼저 닫혀 클릭이 사라진다.
          onMouseDown={(e) => e.preventDefault()}
          className="pt-1.5 pr-[25px] pb-4 pl-[51px]"
        >
          {recentKeywords.map((keyword) => (
            <li key={keyword} className="flex h-10 items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectKeyword(keyword)}
                className="text-caption text-text-subtitle transition-colors hover:text-text-primary"
              >
                {keyword}
              </button>
              <button
                type="button"
                onClick={() => {
                  // 키보드로 지우면 포커스가 사라지므로 입력창으로 돌려 패널을 열린 채로 둔다.
                  inputRef.current?.focus()
                  onDeleteRecent(keyword)
                }}
                aria-label={`${keyword} 삭제`}
                className={buttonStyles.icon}
              >
                <img src={closeIcon} alt="" width={24} height={24} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
