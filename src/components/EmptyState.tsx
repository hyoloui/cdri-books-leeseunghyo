import bookIcon from '../assets/icon-book.svg'

type Props = {
  message: string
}

export default function EmptyState({ message }: Props) {
  return (
    <div className="flex flex-col items-center gap-6">
      <img src={bookIcon} alt="" width={80} height={80} />
      <p className="text-caption text-text-secondary">{message}</p>
    </div>
  )
}
