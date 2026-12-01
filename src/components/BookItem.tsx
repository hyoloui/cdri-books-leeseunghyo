// 도서 항목: 접힘(한 줄)과 펼침(상세보기) 두 모습. 펼침·찜 여부와 클릭 동작은 모두 props로 받는다.
import type { Book } from '../api/books'
import chevronIcon from '../assets/icon-chevron.svg'
import likeFillIcon from '../assets/icon-like-fill.svg'
import likeLineIcon from '../assets/icon-like-line.svg'
import { formatPrice, hasDiscount } from './bookPrice'
import { buttonStyles } from './buttonStyles'

type Props = {
  book: Book
  isExpanded: boolean
  isWished: boolean
  onToggleExpand: () => void
  onToggleWish: () => void
}

export default function BookItem({
  book,
  isExpanded,
  isWished,
  onToggleExpand,
  onToggleWish,
}: Props) {
  const discounted = hasDiscount(book)
  const authors = book.authors.join(', ')

  // 두 모습에서 함께 쓰는 하트와 상세보기 버튼
  const heartButton = (
    <button
      type="button"
      onClick={onToggleWish}
      aria-label="찜하기"
      aria-pressed={isWished}
      className="absolute top-0 right-0"
    >
      <img
        src={isWished ? likeFillIcon : likeLineIcon}
        alt=""
        className={isExpanded ? 'size-6' : 'size-4'}
      />
    </button>
  )
  const detailButton = (
    <button
      type="button"
      onClick={onToggleExpand}
      aria-expanded={isExpanded}
      className={`${buttonStyles.secondaryLarge} w-[115px]`}
    >
      상세보기
      <img src={chevronIcon} alt="" className={isExpanded ? 'rotate-180' : ''} />
    </button>
  )

  if (!isExpanded) {
    return (
      <article className="flex h-25 items-center border-b border-divider pr-4 pl-12">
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
        <div className="ml-12 flex min-w-0 flex-1 items-center gap-4">
          <h3 className="truncate text-title3">{book.title}</h3>
          <p className="shrink-0 text-body2 text-text-secondary">{authors}</p>
        </div>
        {/* 접힌 모습은 가격이 하나라서, 할인 중이면 판매가를 보여 준다 */}
        <p className="text-title3">{formatPrice(discounted ? book.salePrice : book.price)}</p>
        <div className="ml-[58px] flex gap-2">
          <a
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonStyles.primaryLarge} w-[115px]`}
          >
            구매하기
          </a>
          {detailButton}
        </div>
      </article>
    )
  }

  return (
    <article className="flex border-b border-divider pt-6 pr-4 pb-10 pl-[54px]">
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
          <h3 className="text-title3">{book.title}</h3>
          <p className="shrink-0 text-body2 text-text-subtitle">{authors}</p>
        </div>
        <h4 className="mt-[26px] text-body2-bold">책 소개</h4>
        <p className="mt-5 max-w-[370px] text-small leading-4">{book.contents}</p>
      </div>

      <div className="flex shrink-0 flex-col items-end pt-0.5">
        {detailButton}
        <dl className="mt-auto flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <dt className="text-small text-text-subtitle">원가</dt>
            <dd className={`text-title3 font-medium ${discounted ? 'line-through' : ''}`}>
              {formatPrice(book.price)}
            </dd>
          </div>
          {/* 시안 주석: 할인가가 없으면 미노출 */}
          {discounted && (
            <div className="flex items-center gap-2">
              <dt className="text-small text-text-subtitle">할인가</dt>
              <dd className="text-title3">{formatPrice(book.salePrice)}</dd>
            </div>
          )}
        </dl>
        <a
          href={book.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonStyles.primaryLarge} mt-7 w-60`}
        >
          구매하기
        </a>
      </div>
    </article>
  )
}
