// 시안의 버튼 종류별 모양. <button>과 링크(구매하기)가 같은 모양을 쓰도록 클래스 묶음으로 둔다.
// 폭은 쓰는 곳마다 달라서 각 사용처에서 붙인다.
export const buttonStyles = {
  // 구매하기 (115×48, 펼침 상태는 240×48)
  primaryLarge: 'flex h-12 items-center justify-center rounded-lg bg-primary text-caption text-white',
  // 상세보기 (115×48)
  secondaryLarge:
    'flex h-12 items-center justify-center gap-1.5 rounded-lg bg-light-gray text-caption text-text-secondary',
  // 상세 검색 팝업의 검색하기 (312×36)
  primarySmall: 'h-9 rounded-sm bg-primary text-body2 text-white',
  // 상세검색 (72×35)
  outlineSmall:
    'h-[35px] rounded-lg border border-text-subtitle bg-white text-body2 whitespace-nowrap text-text-subtitle',
}
