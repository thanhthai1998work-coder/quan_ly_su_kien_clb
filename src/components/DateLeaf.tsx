import { getDateParts, isPastDate } from '../utils/date'

interface DateLeafProps {
  /** Dạng YYYY-MM-DD */
  date: string
  size?: 'small' | 'large'
}

/** Tờ lịch bloc: Chủ nhật màu đỏ, thứ Bảy màu xanh, ngày đã qua màu xám */
export function DateLeaf({ date, size = 'small' }: DateLeafProps) {
  const { year, month, day, weekday, weekdayName } = getDateParts(date)
  const isLarge = size === 'large'

  let stripColor = 'bg-ink'
  let dayColor = 'text-ink'
  if (isPastDate(date)) {
    stripColor = 'bg-muted'
    dayColor = 'text-muted'
  } else if (weekday === 0) {
    stripColor = 'bg-holiday'
    dayColor = 'text-holiday'
  } else if (weekday === 6) {
    stripColor = 'bg-leaf'
    dayColor = 'text-leaf'
  }

  return (
    <time
      dateTime={date}
      className={`border-line block shrink-0 self-start overflow-hidden rounded-sm border bg-white text-center ${
        isLarge ? 'w-44' : 'w-24'
      }`}
    >
      <span className={`block whitespace-nowrap text-white ${stripColor} ${isLarge ? 'py-2' : 'py-1 text-xs'}`}>
        Tháng {month}/{year}
      </span>
      <span
        className={`font-slab block ${dayColor} ${isLarge ? 'py-3 text-8xl' : 'pt-1 text-4xl'}`}
      >
        {day}
      </span>
      <span className={`block font-medium ${isLarge ? 'pb-3' : 'pb-1.5 text-xs'}`}>
        {weekdayName}
      </span>
    </time>
  )
}
