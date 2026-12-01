// 시안의 버튼 종류별 모양. <button>과 링크(구매하기)가 같은 모양을 쓰도록 클래스 묶음으로 둔다.
// 폭은 쓰는 곳마다 달라서 각 사용처에서 붙인다.
// hover·누름 효과는 시안에 없어 정한 값이다: 색만 짧게 바뀌고(transition-colors), 누르는 순간 살짝 어두워진다.
export const buttonStyles = {
  // 구매하기 (115×48, 펼침 상태는 240×48). hover: 파란 배경을 한 단계 밝게
  primaryLarge:
    'flex h-12 items-center justify-center rounded-lg bg-primary text-caption text-white transition-colors hover:bg-primary/90 active:brightness-95',
  // 상세보기 (115×48). hover: 글자를 한 단계 진하게
  secondaryLarge:
    'flex h-12 items-center justify-center gap-1.5 rounded-lg bg-light-gray text-caption text-text-secondary transition-colors hover:text-text-primary active:brightness-95',
  // 상세 검색 팝업의 검색하기 (312×36). hover: 파란 배경을 한 단계 밝게
  primarySmall:
    'h-9 rounded-sm bg-primary text-body2 text-white transition-colors hover:bg-primary/90 active:brightness-95',
  // 상세검색 (72×35). hover: 흰 배경을 연회색으로
  outlineSmall:
    'h-[35px] rounded-lg border border-text-subtitle bg-white text-body2 whitespace-nowrap text-text-subtitle transition-colors hover:bg-light-gray active:brightness-95',
  // 아이콘만 있는 버튼(닫기 X, 하트). hover: 살짝 투명하게
  icon: 'transition-opacity hover:opacity-70 active:opacity-50',
}
