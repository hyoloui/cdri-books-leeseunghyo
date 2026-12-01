// 임시 확인 화면: 공통 컴포넌트를 상태별로 늘어놓아 시안과 모양만 비교한다. 다음 단위에서 검색 화면으로 교체된다.
import type { Book } from './api/books'
import BookItem from './components/BookItem'
import { buttonStyles } from './components/buttonStyles'
import EmptyState from './components/EmptyState'
import Header from './components/Header'
import ResultCount from './components/ResultCount'
import DetailSearchPopup from './features/search/DetailSearchPopup'
import SearchBox from './features/search/SearchBox'

// API를 부르지 않는 가짜 도서. 표지는 비워 두어 회색 상자로 보인다.
const discountedBook: Book = {
  id: 'fake-1',
  title: '노르웨이 숲',
  authors: ['무라카미 하루키'],
  publisher: '민음사',
  price: 16000,
  salePrice: 13500,
  thumbnail: '',
  url: 'https://search.daum.net/search?w=bookpage',
  contents:
    '자신이 가장 사랑했던 친구의 죽음과 그 연인과의 만남을 통해 상실의 아픔을 겪는 한 청년의 이야기. 젊은 날의 사랑과 방황, 고독을 섬세하게 그려 낸 작품으로 오랫동안 많은 독자에게 사랑받아 왔다.',
}

const regularBook: Book = {
  id: 'fake-2',
  title: '미움받을 용기',
  authors: ['기시미 이치로', '고가 후미타케'],
  publisher: '인플루엔셜',
  price: 14900,
  salePrice: -1,
  thumbnail: '',
  url: 'https://search.daum.net/search?w=bookpage',
  contents: '아들러 심리학을 철학자와 청년의 대화 형식으로 풀어낸 책.',
}

// 말줄임 확인용: 긴 제목(g·y 같은 아래로 내려가는 글자 포함)과 저자 여러 명
const longTitleBook: Book = {
  id: 'fake-3',
  title: 'Clean Agile Typography 디자인 시스템으로 배우는 프런트엔드 개발의 기본기와 실전 패턴',
  authors: ['로버트 C. 마틴', '제임스 그레닝', '켄트 벡', '마틴 파울러'],
  publisher: '인사이트',
  price: 32000,
  salePrice: 28800,
  thumbnail: '',
  url: 'https://search.daum.net/search?w=bookpage',
  contents: '긴 제목과 여러 저자의 말줄임을 확인하기 위한 가짜 도서.',
}

const noop = () => {}
const recentKeywords = ['노르웨이 숲', '무라카미 하루키']
const searchBoxHandlers = {
  onChange: noop,
  onSubmit: noop,
  onFocus: noop,
  onBlur: noop,
  onSelectKeyword: noop,
  onDeleteRecent: noop,
}
const sectionTitle = 'mb-4 text-body2 text-ui-gray'

export default function App() {
  return (
    <>
      <Header activeTab="search" />

      <main className="mx-auto max-w-content space-y-16 pt-20 pb-40">
        <section>
          <h2 className="text-title2 text-text-title">도서 검색</h2>
          <p className={`mt-4 ${sectionTitle}`}>검색창 - 기본</p>
          <div className="flex items-start gap-4">
            <SearchBox
              value=""
              isRecentOpen={false}
              recentKeywords={recentKeywords}
              {...searchBoxHandlers}
            />
            <button type="button" className={`${buttonStyles.outlineSmall} mt-[7px] w-[72px]`}>
              상세검색
            </button>
          </div>
        </section>

        <section>
          <p className={sectionTitle}>검색창 - 최근 검색어 펼침</p>
          <SearchBox
            value=""
            isRecentOpen
            recentKeywords={recentKeywords}
            {...searchBoxHandlers}
          />
        </section>

        <section className="pb-44">
          <p className={sectionTitle}>상세 검색 팝업 열림</p>
          <div className="flex items-start gap-4">
            <SearchBox
              value=""
              isRecentOpen={false}
              recentKeywords={recentKeywords}
              {...searchBoxHandlers}
            />
            <div className="relative mt-[7px]">
              <button type="button" className={`${buttonStyles.outlineSmall} w-[72px]`}>
                상세검색
              </button>
              <DetailSearchPopup
                target="title"
                onTargetChange={noop}
                query=""
                onQueryChange={noop}
                onSubmit={noop}
                onClose={noop}
              />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <p className={sectionTitle}>건수 문구</p>
          <ResultCount label="도서 검색 결과" count={21} />
          <ResultCount label="찜한 책" count={3} />
        </section>

        <section>
          <p className={sectionTitle}>
            도서 항목 - 접힘(할인 없음, 찜 안 함) / 접힘(할인 있음, 찜함) / 접힘(긴 제목, 저자 여러 명)
          </p>
          <BookItem
            book={regularBook}
            isExpanded={false}
            isWished={false}
            onToggleExpand={noop}
            onToggleWish={noop}
          />
          <BookItem
            book={discountedBook}
            isExpanded={false}
            isWished
            onToggleExpand={noop}
            onToggleWish={noop}
          />
          <BookItem
            book={longTitleBook}
            isExpanded={false}
            isWished={false}
            onToggleExpand={noop}
            onToggleWish={noop}
          />
        </section>

        <section>
          <p className={sectionTitle}>도서 항목 - 펼침(할인 있음, 찜함) / 펼침(할인 없음, 찜 안 함)</p>
          <BookItem
            book={discountedBook}
            isExpanded
            isWished
            onToggleExpand={noop}
            onToggleWish={noop}
          />
          <BookItem
            book={regularBook}
            isExpanded
            isWished={false}
            onToggleExpand={noop}
            onToggleWish={noop}
          />
        </section>

        <section className="space-y-16">
          <p className={sectionTitle}>빈 상태</p>
          <EmptyState message="검색된 결과가 없습니다." />
          <EmptyState message="찜한 책이 없습니다." />
        </section>
      </main>

      <p className={`mx-auto max-w-content ${sectionTitle}`}>헤더 - 내가 찜한 책 활성</p>
      <Header activeTab="wishlist" />
    </>
  )
}
