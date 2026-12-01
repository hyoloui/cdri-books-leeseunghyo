// 라우트 정의: 공통 레이아웃(헤더) 아래에 도서 검색(/)과 내가 찜한 책(/wishlist).
import { NuqsAdapter } from 'nuqs/adapters/react-router/v8'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './pages/Layout'
import SearchPage from './pages/SearchPage'
import WishlistPage from './pages/WishlistPage'

export default function App() {
  return (
    <BrowserRouter>
      {/* nuqs가 React Router로 URL을 읽고 쓰도록 라우터 안쪽에 둔다 */}
      <NuqsAdapter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<SearchPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
          </Route>
        </Routes>
      </NuqsAdapter>
    </BrowserRouter>
  )
}
