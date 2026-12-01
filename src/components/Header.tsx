import { NavLink, useLocation } from 'react-router'
import { cn } from '../lib/cn'

type Props = {
  searchHref: string
}

export default function Header({ searchHref }: Props) {
  const { pathname } = useLocation()
  // nuqs가 바꾼 주소를 라우터가 몰라 같은 주소도 새로 쌓으므로, 지금 있는 화면의 탭은 replace로 이동한다.
  const tabs = [
    { label: '도서 검색', to: searchHref, replace: pathname === '/' },
    { label: '내가 찜한 책', to: '/wishlist', replace: pathname === '/wishlist' },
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
            replace={tab.replace}
            className={({ isActive }) =>
              cn(
                'border-b pb-2 text-body1 transition-colors',
                isActive ? 'border-primary' : 'border-transparent hover:border-ui-gray',
              )
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
