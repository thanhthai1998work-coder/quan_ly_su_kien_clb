import type { Registration, RegistrationInput } from '../types/registration'
import { api } from './api'

/** Lấy người đăng ký của một sự kiện */
export async function getRegistrations(eventId: string) {
  // Không dùng ?eventId=1 vì json-server đổi "1" thành số 1, không khớp id dạng chuỗi.
  // _where nhận JSON nên giữ nguyên kiểu chuỗi.
  const response = await api.get<Registration[]>('/registrations', {
    params: { _where: JSON.stringify({ eventId: { eq: eventId } }) },
  })
  return response.data
}

export async function createRegistration(input: RegistrationInput) {
  const response = await api.post<Registration>('/registrations', input)
  return response.data
}
