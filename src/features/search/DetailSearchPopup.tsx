// 상세검색 버튼을 감싼 relative 요소를 기준으로 버튼 아래에 뜬다.
import { useId } from 'react'
import type { SearchTarget } from '../../api/books'
import closeGrayIcon from '../../assets/icon-close-gray.svg'
import { buttonStyles } from '../../components/buttonStyles'
import Select from '../../components/Select'
import { cn } from '../../lib/cn'

export type DetailSearchTarget = Exclude<SearchTarget, 'isbn'>

const targetOptions: { value: DetailSearchTarget; label: string }[] = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
]

type Props = {
  target: DetailSearchTarget
  onTargetChange: (target: DetailSearchTarget) => void
  query: string
  onQueryChange: (query: string) => void
  onSubmit: () => void
  onClose: () => void
}

export default function DetailSearchPopup({
  target,
  onTargetChange,
  query,
  onQueryChange,
  onSubmit,
  onClose,
}: Props) {
  const id = useId()

  return (
    <div
      role="dialog"
      aria-label="상세 검색"
      className="absolute top-full left-1/2 z-10 mt-[15px] w-90 -translate-x-1/2 rounded-lg bg-white px-6 py-9 shadow-popup"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="상세 검색 닫기"
        className={cn('absolute top-2 right-2', buttonStyles.icon)}
      >
        <img src={closeGrayIcon} alt="" width={20} height={20} />
      </button>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
      >
        <div className="flex gap-1">
          <div className="w-25">
            <Select label="검색 조건" options={targetOptions} value={target} onChange={onTargetChange} />
          </div>

          <label htmlFor={`${id}-query`} className="sr-only">
            상세 검색어
          </label>
          <input
            id={`${id}-query`}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="검색어 입력"
            // 팝업을 열자마자 바로 입력할 수 있게 한다.
            autoFocus
            // 밑줄 모양 입력이라 포커스도 사각 링 대신 밑줄로 보여 준다.
            className="h-9 w-52 border-b border-primary pl-2 text-body2 outline-none placeholder:text-text-subtitle focus:border-b-2"
          />
        </div>

        <button type="submit" className={cn(buttonStyles.primarySmall, 'mt-4 w-full')}>
          검색하기
        </button>
      </form>
    </div>
  )
}
