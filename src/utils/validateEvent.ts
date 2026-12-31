import type { EventFormErrors, EventFormValues } from '../types/event'
import { isPastDate } from './date'

const NAME_MIN = 5
const NAME_MAX = 100
const SEATS_MIN = 1
const SEATS_MAX = 500

interface ValidateOptions {
  /** true khi thêm mới, false khi chỉnh sửa */
  isCreate: boolean
}

/**
 * Toàn bộ luật validate của form sự kiện.
 * Nhận giá trị form, trả về object lỗi. Object rỗng nghĩa là form hợp lệ.
 */
export function validateEvent(values: EventFormValues, { isCreate }: ValidateOptions): EventFormErrors {
  const errors: EventFormErrors = {}

  const nameLength = values.name.trim().length
  if (nameLength === 0) {
    errors.name = 'Vui lòng nhập tên sự kiện'
  } else if (nameLength < NAME_MIN || nameLength > NAME_MAX) {
    errors.name = `Tên sự kiện phải từ ${NAME_MIN} đến ${NAME_MAX} ký tự`
  }

  if (!values.date) {
    errors.date = 'Vui lòng chọn ngày tổ chức'
  } else if (isCreate && isPastDate(values.date)) {
    // Khi sửa thì bỏ qua luật này, vì sự kiện đã diễn ra vẫn cần sửa được
    errors.date = 'Ngày tổ chức không được ở trong quá khứ'
  }

  if (!values.startTime) {
    errors.startTime = 'Vui lòng chọn giờ bắt đầu'
  }

  if (!values.endTime) {
    errors.endTime = 'Vui lòng chọn giờ kết thúc'
  } else if (values.startTime && values.endTime <= values.startTime) {
    // Chuỗi HH:mm so sánh trực tiếp được vì luôn đủ hai chữ số
    errors.endTime = 'Giờ kết thúc phải sau giờ bắt đầu'
  }

  if (values.mode === 'offline' && !values.location.trim()) {
    errors.location = 'Vui lòng nhập địa điểm tổ chức'
  }

  if (values.mode === 'online') {
    if (!values.meetingUrl.trim()) {
      errors.meetingUrl = 'Vui lòng nhập đường dẫn tham gia'
    } else if (!isValidUrl(values.meetingUrl.trim())) {
      errors.meetingUrl = 'Đường dẫn phải có dạng https://ten-trang.com/...'
    }
  }

  const maxSeats = Number(values.maxSeats)
  if (!values.maxSeats.trim()) {
    // Ô type="number" trả về chuỗi rỗng cả khi để trống lẫn khi gõ chữ
    errors.maxSeats = 'Vui lòng nhập số chỗ tối đa bằng chữ số'
  } else if (!Number.isInteger(maxSeats)) {
    errors.maxSeats = 'Số chỗ tối đa phải là số nguyên'
  } else if (maxSeats < SEATS_MIN || maxSeats > SEATS_MAX) {
    errors.maxSeats = `Số chỗ tối đa phải từ ${SEATS_MIN} đến ${SEATS_MAX}`
  }

  return errors
}

function isValidUrl(text: string): boolean {
  // Phải bắt đầu bằng http:// hoặc https:// và không chứa khoảng trắng
  if (!/^https?:\/\/\S+$/i.test(text)) return false
  try {
    // new URL() ném lỗi nếu chuỗi sai định dạng
    return new URL(text).hostname.includes('.')
  } catch {
    return false
  }
}
