export type EventMode = 'offline' | 'online'

/** Một bản ghi sự kiện trong server/db.json */
export interface ClubEvent {
  id: string
  name: string
  /** Dạng YYYY-MM-DD */
  date: string
  /** Dạng HH:mm */
  startTime: string
  /** Dạng HH:mm */
  endTime: string
  mode: EventMode
  /** Để trống khi hình thức là trực tuyến */
  location: string
  /** Để trống khi hình thức là trực tiếp */
  meetingUrl: string
  maxSeats: number
}

/** Dữ liệu gửi lên API khi thêm và sửa: chưa có id vì json-server tự tạo */
export type ClubEventInput = Omit<ClubEvent, 'id'>

/** Giá trị trong form. maxSeats là chuỗi vì ô nhập luôn trả về chuỗi */
export interface EventFormValues {
  name: string
  date: string
  startTime: string
  endTime: string
  mode: EventMode
  location: string
  meetingUrl: string
  maxSeats: string
}

/** Lỗi của form: mỗi ô có thể có hoặc không có một thông báo lỗi */
export type EventFormErrors = Partial<Record<keyof EventFormValues, string>>

/** Hai nhóm trên trang danh sách */
export type EventGroup = 'upcoming' | 'past'
