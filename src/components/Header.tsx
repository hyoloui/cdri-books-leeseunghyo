import { NavLink } from 'react-router'

type Props = {
  searchHref: string
}

export default function Header({ searchHref }: Props) {
  const tabs = [
    { label: '도서 검색', to: searchHref },
    { label: '내가 찜한 책', to: '/wishlist' },
  ]

  return (
    // 1920 폭 시안의 좌표(로고 x 160, 탭 x 767)를 비율로 옮긴 값이다.
    <header className="relative h-20 bg-white">
      <h1 className="absolute top-6 left-[8.33%] text-title1">CERTICOS BOOKS</h1>
      <nav className="absolute top-[27px] left-[40%] flex gap-14">
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to}
            className={({ isActive }) =>
              `border-b pb-2 text-body1 transition-colors ${isActive ? 'border-primary' : 'border-transparent hover:border-ui-gray'}`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
