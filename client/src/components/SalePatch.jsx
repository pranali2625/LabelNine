import { isBlackFridaySaleActive } from '../constants/blackFridaySale'

export default function SalePatch() {
  if (!isBlackFridaySaleActive()) return null
  return (
    <span className="absolute top-2 left-2 z-10 bg-[#d0121a] px-2 py-1 text-[10px] font-bold tracking-[0.16em] text-white shadow-sm sm:text-xs">
      SALE
    </span>
  )
}

export function salePriceClass(extra = '') {
  const color = isBlackFridaySaleActive() ? 'font-bold text-[#d0121a]' : 'font-bold'
  return extra ? `${color} ${extra}` : color
}
