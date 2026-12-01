// 전체 검색 입력창과 최근 검색어 목록. 최근 검색어를 넘기면 입력창 아래로 패널이 펼쳐진다.
import { useId } from 'react'
import closeIcon from '../../assets/icon-close.svg'
import searchIcon from '../../assets/icon-search.svg'

type Props = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  // 언제 펼칠지(포커스 등)는 부모가 정한다. 빈 배열이면 접힌 모습이다.
  recentKeywords: string[]
  onDeleteRecent: (keyword: string) => void
}

export default function SearchBox({
  value,
  onChange,
  onSubmit,
  recentKeywords,
  onDeleteRecent,
}: Props) {
  const inputId = useId()
  const isOpen = recentKeywords.length > 0

  return (
    <div className={`w-120 bg-light-gray ${isOpen ? 'rounded-3xl' : 'rounded-full'}`}>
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
          id={inputId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="검색어를 입력하세요"
          className="h-full flex-1 bg-transparent pr-5 text-caption text-black placeholder:text-text-subtitle"
        />
      </form>

      {isOpen && (
        <ul aria-label="최근 검색어" className="pt-1.5 pr-[25px] pb-4 pl-[51px]">
          {recentKeywords.map((keyword) => (
            <li key={keyword} className="flex h-10 items-center justify-between">
              <span className="text-caption text-text-subtitle">{keyword}</span>
              <button
                type="button"
                onClick={() => onDeleteRecent(keyword)}
                aria-label={`${keyword} 삭제`}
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
