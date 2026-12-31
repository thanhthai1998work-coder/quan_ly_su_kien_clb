import type { Paginated } from '../types/api'
import type { ClubEvent, ClubEventInput, EventGroup } from '../types/event'
import { getToday } from '../utils/date'
import { api } from './api'

const EVENTS_PER_PAGE = 5

interface GetEventsParams {
  group: EventGroup
  keyword: string
  page: number
}

/** GET danh sách sự kiện của một nhóm. Lọc, tìm kiếm, sắp xếp, phân trang đều do API làm */
export async function getEvents({ group, keyword, page }: GetEventsParams) {
  const today = getToday()
  const groupParams =
    group === 'upcoming'
      ? { 'date:gte': today, _sort: 'date,startTime' } // gần nhất lên đầu
      : { 'date:lt': today, _sort: '-date,-startTime' } // mới diễn ra lên đầu

  const response = await api.get<Paginated<ClubEvent>>('/events', {
    params: {
      ...groupParams,
      // axios bỏ qua tham số có giá trị undefined
      'name:contains': keyword || undefined,
      _page: page,
      _per_page: EVENTS_PER_PAGE,
    },
  })
  return response.data
}

export async function getEventById(id: string) {
  const response = await api.get<ClubEvent>(`/events/${encodeURIComponent(id)}`)
  return response.data
}

export async function createEvent(input: ClubEventInput) {
  const response = await api.post<ClubEvent>('/events', input)
  return response.data
}

export async function updateEvent(id: string, input: ClubEventInput) {
  const response = await api.put<ClubEvent>(`/events/${encodeURIComponent(id)}`, input)
  return response.data
}

/** Xóa sự kiện và xóa luôn các lượt đăng ký của nó (_dependent) */
export async function deleteEvent(id: string) {
  await api.delete(`/events/${encodeURIComponent(id)}`, {
    params: { _dependent: 'registrations' },
  })
}
