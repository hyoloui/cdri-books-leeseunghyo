// 상세 검색 팝업: 검색 조건 셀렉트, 밑줄 입력창, 검색하기 버튼, 닫기 X.
// 상세검색 버튼을 감싼 relative 요소를 기준으로 버튼 바로 아래 가운데에 뜬다.
import { useId } from 'react'
import type { SearchTarget } from '../../api/books'
import chevronIcon from '../../assets/icon-chevron.svg'
import closeGrayIcon from '../../assets/icon-close-gray.svg'
import { buttonStyles } from '../../components/buttonStyles'

// 상세 검색에서 고를 수 있는 조건. API의 target 중 isbn만 화면에 없다.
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
        className={`absolute top-2 right-2 ${buttonStyles.icon}`}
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
          <label htmlFor={`${id}-target`} className="sr-only">
            검색 조건
          </label>
          <div className="relative">
            {/* 기본 셀렉트의 화살표를 숨기고(appearance-none) 시안의 꺾쇠를 겹쳐 놓는다 */}
            <select
              id={`${id}-target`}
              value={target}
              onChange={(e) => onTargetChange(e.target.value as DetailSearchTarget)}
              // 밑줄 모양에 맞춰 포커스는 사각 링 대신 밑줄을 파랗고 두껍게 한다(높이 고정이라 크기는 그대로).
              className="h-9 w-25 appearance-none border-b border-divider bg-white pl-2 text-body2-bold outline-none transition-colors hover:border-ui-gray focus:border-b-2 focus:border-primary"
            >
              {targetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <img
              src={chevronIcon}
              alt=""
              className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2"
            />
          </div>

          <label htmlFor={`${id}-query`} className="sr-only">
            상세 검색어
          </label>
          <input
            id={`${id}-query`}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="검색어 입력"
            className="h-9 w-52 border-b border-primary pl-2 text-body2 outline-none placeholder:text-text-subtitle focus:border-b-2"
          />
        </div>

        <button type="submit" className={`${buttonStyles.primarySmall} mt-4 w-full`}>
          검색하기
        </button>
      </form>
    </div>
  )
}
