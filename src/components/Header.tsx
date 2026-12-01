// 상단 헤더: 로고와 두 탭. 현재 경로의 탭에 파란 밑줄을 긋는다.
import { NavLink } from 'react-router'

type Props = {
  // "도서 검색" 탭 주소. 마지막 검색 조건(?q=...)이 붙어 있을 수 있다.
  searchHref: string
}

export default function Header({ searchHref }: Props) {
  const tabs = [
    { label: '도서 검색', to: searchHref },
    { label: '내가 찜한 책', to: '/wishlist' },
  ]

  return (
    // 시안(1920 폭)의 좌표를 비율로 옮겼다: 로고 x 160 = 8.33%, 탭 x 767 = 40%
    <header className="relative h-20 bg-white">
      <h1 className="absolute top-6 left-[8.33%] text-title1">CERTICOS BOOKS</h1>
      <nav className="absolute top-[27px] left-[40%] flex gap-14">
        {tabs.map((tab) => (
          // NavLink는 주소의 경로(? 앞부분)가 같으면 활성으로 보고 aria-current="page"를 붙인다.
          <NavLink
            key={tab.label}
            to={tab.to}
            // 비활성 탭에 마우스를 올리면 회색 밑줄로 갈 곳을 미리 보여 준다.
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
