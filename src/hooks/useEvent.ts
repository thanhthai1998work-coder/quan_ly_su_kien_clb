import { useCallback } from 'react'
import { getEventById } from '../services/eventService'
import { useApi } from './useApi'

/** Lấy một sự kiện theo id, dùng cho trang chi tiết và trang chỉnh sửa */
export function useEvent(id: string) {
  const load = useCallback(() => getEventById(id), [id])
  return useApi(load)
}
