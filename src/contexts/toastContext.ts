import { createContext, useContext } from 'react'

type ShowToast = (message: string) => void

export const ToastContext = createContext<ShowToast | null>(null)

/** Lấy hàm hiện thông báo thành công, ví dụ showToast('Đã thêm sự kiện') */
export function useToast(): ShowToast {
  const showToast = useContext(ToastContext)
  if (!showToast) throw new Error('useToast phải được dùng bên trong ToastProvider')
  return showToast
}
