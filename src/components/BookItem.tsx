import { useRef, useState } from 'react'
import type { Book } from '@/api/books'
import chevronIcon from '@/assets/icon-chevron.svg'
import likeFillIcon from '@/assets/icon-like-fill.svg'
import likeLineIcon from '@/assets/icon-like-line.svg'
import { displayPrice, formatPrice, hasDiscount } from './bookPrice'
import { cn } from '@/lib/cn'
import { buttonStyles } from './buttonStyles'

// 화면 밖 항목은 브라우저가 그리기를 건너뛴다. 그동안의 높이는 접힌 항목 높이(h-25, 100px)로 잡고,
// auto를 붙여 한 번 그려진 뒤에는 실제 높이(펼친 항목 포함)를 기억하게 한다.
const skipOffscreen = '[content-visibility:auto] [contain-intrinsic-height:auto_100px]'

type Props = {
  book: Book
  isWished: boolean
  onToggleWish: () => void
}

export default function BookItem({ book, isWished, onToggleWish }: Props) {
  // 여러 항목을 함께 펼칠 수 있고 부모가 알 필요가 없어 항목마다 따로 둔다. 목록 key가 id라 항목이 늘어도 유지된다.
  const [isExpanded, setIsExpanded] = useState(false)
  const refocusDetail = useRef(false)
  const discounted = hasDiscount(book)
  const authors = book.authors.join(', ')

  // 접힌 하트(16px)는 누르기 어려워 버튼만 24px로 키우고 4px 바깥으로 빼 하트 위치는 그대로 둔다.
  const heartButton = (
    <button
      type="button"
      onClick={onToggleWish}
      aria-label={`${book.title} 찜하기`}
      aria-pressed={isWished}
      className={cn(
        'absolute flex size-6 items-center justify-center',
        buttonStyles.icon,
        isExpanded ? 'top-0 right-0' : '-top-1 -right-1',
      )}
    >
      <img
        src={isWished ? likeFillIcon : likeLineIcon}
        alt=""
        className={isExpanded ? 'size-6' : 'size-4'}
      />
    </button>
  )
  // 접힘과 펼침에서 버튼의 자리가 달라 버튼이 새로 만들어지므로, 누른 뒤 키보드 포커스가 사라지지 않게 다시 준다.
  const detailButton = (
    <button
      ref={(button) => {
        if (!button || !refocusDetail.current) return
        refocusDetail.current = false
        button.focus()
      }}
      type="button"
      onClick={() => {
        refocusDetail.current = true
        setIsExpanded(!isExpanded)
      }}
      aria-label={`${book.title} 상세보기`}
      aria-expanded={isExpanded}
      className={cn(buttonStyles.secondaryLarge, 'w-[115px]')}
    >
      상세보기
      <img src={chevronIcon} alt="" className={isExpanded ? 'rotate-180' : ''} />
    </button>
  )
  // 주소가 빈 책은 href=""가 지금 화면을 새 탭으로 열므로, 링크 대신 같은 모양의 비활성 버튼을 둔다.
  const buyLink = (className: string) =>
    book.url ? (
      <a
        href={book.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${book.title} 구매하기`}
        className={cn(buttonStyles.primaryLarge, className)}
      >
        구매하기
      </a>
    ) : (
      <button
        type="button"
        disabled
        aria-label={`${book.title} 구매하기`}
        className={cn(
          buttonStyles.primaryLarge,
          'opacity-50 hover:bg-primary active:brightness-100',
          className,
        )}
      >
        구매하기
      </button>
    )

  if (!isExpanded) {
    return (
      <article
        className={cn('flex h-25 items-center border-b border-divider pr-4 pl-12', skipOffscreen)}
      >
        <div className="relative shrink-0">
          <img
            src={book.thumbnail || undefined}
            alt=""
            width={48}
            height={68}
            loading="lazy"
            className="h-[68px] w-12 bg-light-gray object-cover"
          />
          {heartButton}
        </div>
        <div className="mr-4 ml-12 flex min-w-0 flex-1 items-center gap-4">
          {/* truncate가 넘친 부분을 잘라 내므로 행간을 키워 g·y 아랫부분을 살린다. */}
          <h3 className="truncate text-title3 leading-6">{book.title}</h3>
          {/* 저자가 많아도 제목이 밀려 사라지지 않게 저자 폭을 제한한다. */}
          <p
            title={authors}
            className="max-w-50 shrink-0 truncate text-body2 leading-5 text-text-secondary"
          >
            {authors}
          </p>
        </div>
        <p className="text-title3">{formatPrice(displayPrice(book))}</p>
        <div className="ml-[58px] flex gap-2">
          {buyLink('w-[115px]')}
          {detailButton}
        </div>
      </article>
    )
  }

  return (
    <article className={cn('flex border-b border-divider pt-6 pr-4 pb-10 pl-[54px]', skipOffscreen)}>
      <div className="relative shrink-0">
        <img
          src={book.thumbnail || undefined}
          alt=""
          width={210}
          height={280}
          className="h-[280px] w-[210px] bg-light-gray object-cover"
        />
        {heartButton}
      </div>

      <div className="ml-8 min-w-0 flex-1 pt-5">
        <div className="flex items-center gap-4">
          {/* 긴 제목이 두 줄이 되면 행간 18px은 줄이 붙어 보여 24px로 넓히고, 늘어난 6px은 음수 마진으로 상쇄해 한 줄일 때의 배치는 그대로 둔다. */}
          <h3 className="-my-[3px] text-title3 leading-6">{book.title}</h3>
          {/* 저자가 많아도 제목 칸이 좁아지지 않게 접힌 항목과 같은 폭으로 제한한다. truncate가 글자 아랫부분을 자르지 않게 행간을 20px로 넓히고, 늘어난 6px은 음수 마진으로 상쇄한다. */}
          <p
            title={authors}
            className="-my-[3px] max-w-50 shrink-0 truncate text-body2 leading-5 text-text-subtitle"
          >
            {authors}
          </p>
        </div>
        <h4 className="mt-[26px] text-body2-bold">책 소개</h4>
        <p className="mt-5 max-w-[370px] text-small leading-4">{book.contents}</p>
      </div>

      <div className="flex shrink-0 flex-col items-end pt-0.5">
        {detailButton}
        <dl className="mt-auto flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <dt className="text-small text-text-subtitle">원가</dt>
            <dd className={cn('text-title3 font-medium', discounted && 'line-through')}>
              {/* 할인이 아니면 가격 줄이 하나뿐이라 접힌 모습과 같은 가격을 보여 준다. */}
              {formatPrice(discounted ? book.price : displayPrice(book))}
            </dd>
          </div>
          {discounted && (
            <div className="flex items-center gap-2">
              <dt className="text-small text-text-subtitle">할인가</dt>
              <dd className="text-title3">{formatPrice(book.salePrice)}</dd>
            </div>
          )}
        </dl>
        {buyLink('mt-7 w-60')}
      </div>
    </article>
  )
}
