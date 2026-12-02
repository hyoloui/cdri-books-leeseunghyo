import { useEffect, useRef } from 'react'

export function useIntersection(onIntersect: () => void, enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)

  // 관찰자는 상태가 바뀔 때만 알려 주므로, 다음 페이지를 받은 뒤에도 요소가 화면에 남아 있으면 조용하다.
  // 그래서 의존성 배열 없이 렌더마다 새로 관찰해 현재 상태를 다시 받는다.
  useEffect(() => {
    if (!enabled || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onIntersect()
      },
      { rootMargin: '200px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  })

  return ref
}
