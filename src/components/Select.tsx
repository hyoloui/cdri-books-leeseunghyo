import { useId, useState, type KeyboardEvent } from 'react'
import chevronIcon from '@/assets/icon-chevron.svg'
import { cn } from '@/lib/cn'

type Option<T extends string> = { value: T; label: string }

type Props<T extends string> = {
  label: string
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
}

// WAI-ARIA select-only combobox 패턴: 포커스는 늘 콤보박스에 두고 aria-activedescendant로 가리킨 옵션을 알린다.
export default function Select<T extends string>({ label, options, value, onChange }: Props<T>) {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  // 시안의 목록은 지금 고른 값을 빼고 나머지만 보여 준다.
  const choices = options.filter((option) => option.value !== value)
  const current = options.find((option) => option.value === value)
  const activeOption = isOpen ? choices[activeIndex] : undefined

  function open() {
    setActiveIndex(0)
    setIsOpen(true)
  }

  function choose(option: Option<T> | undefined) {
    if (option) onChange(option.value)
    setIsOpen(false)
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault()
        open()
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      // 고를 옵션이 없으면 choices.length - 1이 -1이 되므로 0 아래로 내려가지 않게 한다.
      setActiveIndex((index) => Math.max(0, Math.min(index + 1, choices.length - 1)))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      choose(activeOption)
    } else if (e.key === 'Escape') {
      // 목록만 닫고, 팝업처럼 바깥에서 Esc로 닫히는 요소까지 닫히지 않게 전파를 막는다.
      e.preventDefault()
      e.stopPropagation()
      setIsOpen(false)
    }
  }

  return (
    <div className="relative">
      <div
        role="combobox"
        tabIndex={0}
        aria-label={label}
        aria-expanded={isOpen}
        aria-controls={isOpen ? `${id}-list` : undefined}
        aria-activedescendant={activeOption ? `${id}-${activeOption.value}` : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        onKeyDown={handleKeyDown}
        // Tab으로 나가거나 바깥을 누르면 포커스가 빠지므로 blur 하나로 닫는다.
        onBlur={() => setIsOpen(false)}
        className="flex h-9 cursor-pointer items-center border-b border-divider px-2 text-body2-bold outline-none transition-colors select-none hover:border-ui-gray focus-visible:border-b-2 focus-visible:border-primary"
      >
        <span className="flex-1">{current?.label}</span>
        <img src={chevronIcon} alt="" className={cn('transition-transform', isOpen && 'rotate-180')} />
      </div>

      {isOpen && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          // 옵션을 누를 때 콤보박스 포커스가 빠지면 blur로 목록이 먼저 닫혀 클릭이 사라진다.
          onMouseDown={(e) => e.preventDefault()}
          className="absolute top-full left-0 z-10 mt-1.5 w-full border border-divider bg-white shadow-popup"
        >
          {choices.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-${option.value}`}
              role="option"
              aria-selected={index === activeIndex}
              onClick={() => choose(option)}
              onMouseEnter={() => setActiveIndex(index)}
              className={cn(
                'flex h-[30px] cursor-pointer items-center px-2 text-body2 text-text-subtitle transition-colors',
                index === activeIndex && 'bg-light-gray text-text-primary',
              )}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
