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
