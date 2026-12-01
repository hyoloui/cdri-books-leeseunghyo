import { useEffect, useRef, useState } from 'react'
import { buttonStyles } from '@/components/buttonStyles'
import { cn } from '@/lib/cn'
import DetailSearchPopup, { type DetailSearchTarget } from './DetailSearchPopup'
import { useSearchConditions } from './useSearchConditions'

type Props = {
  // 검색을 실행했으면 true를 돌려준다(빈 검색어면 실행하지 않아 팝업을 닫지 않는다).
  onSearch: (query: string, target: DetailSearchTarget) => boolean
}

export default function DetailSearch({ onSearch }: Props) {
  const [{ q, target }] = useSearchConditions()
  const [isOpen, setIsOpen] = useState(false)
  const [draftTarget, setDraftTarget] = useState<DetailSearchTarget>('title')
  const [draftQuery, setDraftQuery] = useState('')
  const wrapperRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  function open() {
    // 열 때마다 URL 기준으로 채워, 검색하지 않고 닫은 입력은 버린다.
    setDraftTarget(target ?? 'title')
    setDraftQuery(target ? q : '')
    setIsOpen(true)
  }

  function closeAndFocusButton() {
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  useEffect(() => {
    if (!isOpen) return
    function handlePointerDown(e: PointerEvent) {
      if (!wrapperRef.current?.contains(e.target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen])

  return (
    <div
      ref={wrapperRef}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen) closeAndFocusButton()
      }}
      // Tab 등으로 포커스가 밖의 요소로 옮겨 가면 닫는다. 빈 곳 클릭·창 전환은 relatedTarget이 없어 아래 effect가 맡는다.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsOpen(false)
      }}
      className="relative"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        className={cn(buttonStyles.outlineSmall, 'w-[72px]')}
      >
        상세검색
      </button>

      {isOpen && (
        <DetailSearchPopup
          target={draftTarget}
          onTargetChange={setDraftTarget}
          query={draftQuery}
          onQueryChange={setDraftQuery}
          onSubmit={() => {
            if (onSearch(draftQuery, draftTarget)) setIsOpen(false)
          }}
          onClose={closeAndFocusButton}
        />
      )}
    </div>
  )
}
