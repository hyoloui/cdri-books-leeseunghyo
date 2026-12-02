import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// @theme에 만든 이름(text-title3, shadow-popup 등)을 등록하지 않으면 tailwind-merge가 색으로 보고 다른 색 클래스와 함께 지운다.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['title1', 'title2', 'title3', 'body1', 'body2', 'body2-bold', 'caption', 'small'],
      shadow: ['popup'],
      container: ['content'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
