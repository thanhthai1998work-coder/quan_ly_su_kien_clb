const WEEKDAYS = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy']

/**
 * Ngày hôm nay dạng YYYY-MM-DD theo giờ của máy.
 * Không dùng toISOString() vì hàm đó trả về giờ UTC: ở Việt Nam trước 7 giờ sáng
 * sẽ bị lùi thành ngày hôm qua.
 */
export function getToday(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/** Chuỗi YYYY-MM-DD so sánh trực tiếp được vì năm đứng trước, rồi tới tháng, ngày */
export function isPastDate(date: string): boolean {
  return date < getToday()
}

/** Tách "2027-01-09" thành các phần để hiển thị */
export function getDateParts(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  // Tháng trong Date của JavaScript đếm từ 0
  const weekday = new Date(year, month - 1, day).getDay()
  return { year, month, day, weekday, weekdayName: WEEKDAYS[weekday] }
}

/** "2027-01-09" thành "Thứ Bảy, 9/1/2027" */
export function formatDate(date: string): string {
  const { year, month, day, weekdayName } = getDateParts(date)
  return `${weekdayName}, ${day}/${month}/${year}`
}
