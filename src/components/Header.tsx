// 상단 헤더: 로고와 두 탭. 활성 탭은 props로 받아 파란 밑줄로 표시한다.
type Props = {
  activeTab: 'search' | 'wishlist'
}

const tabs = [
  { key: 'search', label: '도서 검색', href: '/' },
  { key: 'wishlist', label: '내가 찜한 책', href: '/wishlist' },
] as const

export default function Header({ activeTab }: Props) {
  return (
    // 시안(1920 폭)의 좌표를 비율로 옮겼다: 로고 x 160 = 8.33%, 탭 x 767 = 40%
    <header className="relative h-20 bg-white">
      <h1 className="absolute top-6 left-[8.33%] text-title1">CERTICOS BOOKS</h1>
      <nav className="absolute top-[27px] left-[40%] flex gap-14">
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab
          return (
            <a
              key={tab.key}
              href={tab.href}
              aria-current={isActive ? 'page' : undefined}
              className={`border-b pb-2 text-body1 ${isActive ? 'border-primary' : 'border-transparent'}`}
            >
              {tab.label}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
