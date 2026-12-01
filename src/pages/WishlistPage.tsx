import EmptyState from '../components/EmptyState'
import ResultCount from '../components/ResultCount'

export default function WishlistPage() {
  return (
    <>
      <h2 className="text-title2 text-text-title">내가 찜한 책</h2>
      <div className="mt-5">
        <ResultCount label="찜한 책" count={0} />
      </div>
      <div className="mt-30">
        <EmptyState message="찜한 책이 없습니다." />
      </div>
    </>
  )
}
