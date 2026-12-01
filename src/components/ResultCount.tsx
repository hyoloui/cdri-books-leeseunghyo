// 결과 건수 문구: "도서 검색 결과 총 N건". N만 파란색이고, 앞 문구는 props로 바꾼다(찜 화면은 "찜한 책").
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
