// 구매하기는 <a>, 나머지는 <button>이라 컴포넌트 대신 클래스 묶음으로 같은 모양을 나눠 쓴다.
export const buttonStyles = {
  primaryLarge:
    'flex h-12 items-center justify-center rounded-lg bg-primary text-caption text-white transition-colors hover:bg-primary/90 active:brightness-95',
  secondaryLarge:
    'flex h-12 items-center justify-center gap-1.5 rounded-lg bg-light-gray text-caption text-text-secondary transition-colors hover:text-text-primary active:brightness-95',
  primarySmall:
    'h-9 rounded-sm bg-primary text-body2 text-white transition-colors hover:bg-primary/90 active:brightness-95',
  outlineSmall:
    'h-[35px] rounded-lg border border-text-subtitle bg-white text-body2 whitespace-nowrap text-text-subtitle transition-colors hover:bg-light-gray active:brightness-95',
  icon: 'transition-opacity hover:opacity-70 active:opacity-50',
}
