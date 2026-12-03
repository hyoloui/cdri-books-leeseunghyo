import { useId, useRef } from 'react'
import closeIcon from '@/assets/icon-close.svg'
import searchIcon from '@/assets/icon-search.svg'
import { buttonStyles } from '@/components/buttonStyles'
import { cn } from '@/lib/cn'

type Props = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onFocus: () => void
  onBlur: () => void
  onCloseRecent: () => void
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
  onCloseRecent,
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
      // 포커스가 입력창에서 최근 검색어 버튼으로 옮겨 가도 패널이 닫히지 않게, 영역 밖으로 나갈 때만 알린다.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onBlur()
      }}
      // 한글 조합 중의 Esc는 조합만 끝내게 둔다.
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !isOpen || e.nativeEvent.isComposing) return
        // 목록의 버튼에서 눌러도 입력창으로 포커스를 옮긴다. 이때 불리는 onFocus(열기)보다 닫기가 뒤에 와야 닫힌다.
        inputRef.current?.focus()
        onCloseRecent()
      }}
      // 링을 입력창이 아니라 상자에 줘야 알약 모양을 따라 그려진다.
      className={cn(
        'w-120 bg-light-gray focus-within:outline-1 focus-within:outline-offset-1 focus-within:outline-primary',
        isOpen ? 'rounded-3xl' : 'rounded-full',
      )}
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
          // 누르는 순간 입력창이 blur되면 패널이 먼저 닫혀 클릭이 사라지므로 포커스를 지킨다.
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
                  // 키보드로 지우면 포커스가 사라지므로 입력창으로 돌려 패널을 연 채로 둔다.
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
