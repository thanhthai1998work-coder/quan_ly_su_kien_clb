import type { ClubEvent, ClubEventInput, EventFormValues } from '../types/event'

/** Giá trị ban đầu của form thêm mới */
export const EMPTY_EVENT_FORM: EventFormValues = {
  name: '',
  date: '',
  startTime: '',
  endTime: '',
  mode: 'offline',
  location: '',
  meetingUrl: '',
  maxSeats: '',
}

/** Bản ghi từ API thành giá trị form, dùng cho trang chỉnh sửa */
export function toFormValues(event: ClubEvent): EventFormValues {
  return {
    name: event.name,
    date: event.date,
    startTime: event.startTime,
    endTime: event.endTime,
    mode: event.mode,
    location: event.location,
    meetingUrl: event.meetingUrl,
    maxSeats: String(event.maxSeats),
  }
}

/** Giá trị form (đã hợp lệ) thành dữ liệu gửi lên API */
export function toEventInput(values: EventFormValues): ClubEventInput {
  return {
    name: values.name.trim(),
    date: values.date,
    startTime: values.startTime,
    endTime: values.endTime,
    mode: values.mode,
    // Chỉ lưu ô thuộc hình thức đang chọn, ô đang ẩn thì xóa trắng
    location: values.mode === 'offline' ? values.location.trim() : '',
    meetingUrl: values.mode === 'online' ? values.meetingUrl.trim() : '',
    maxSeats: Number(values.maxSeats),
  }
}
