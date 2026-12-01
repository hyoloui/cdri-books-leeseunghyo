// 공통 레이아웃: 헤더 아래에 현재 경로의 화면(Outlet)을 그린다.
import { Outlet } from 'react-router'
import Header from '../components/Header'
import { useLastSearchStore } from '../features/search/lastSearchStore'

export default function Layout() {
  const lastSearch = useLastSearchStore((state) => state.search)

  return (
    <>
      <Header searchHref={`/${lastSearch}`} />
      <main className="mx-auto max-w-content pt-20 pb-40">
        <Outlet />
      </main>
    </>
  )
}
