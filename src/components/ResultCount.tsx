type Props = {
  label: string
  count: number
}

export default function ResultCount({ label, count }: Props) {
  return (
    <p className="flex gap-4 text-caption">
      <span>{label}</span>
      <span>
        총 <span className="text-primary">{count.toLocaleString('ko-KR')}</span>건
      </span>
    </p>
  )
}
