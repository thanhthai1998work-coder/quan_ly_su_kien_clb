import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { ToastContext } from '../contexts/toastContext'

const TOAST_DURATION = 4000

interface ToastProviderProps {
  children: ReactNode
}

interface Toast {
  message: string
}

/** Bọc ngoài toàn bộ trang nên thông báo vẫn còn khi chuyển sang trang khác */
export function ToastProvider({ children }: ToastProviderProps) {
  const [toast, setToast] = useState<Toast | null>(null)

  // Mỗi lần gọi tạo một object mới, nhờ vậy bộ đếm giờ chạy lại kể cả khi nội dung giống nhau
  const showToast = useCallback((message: string) => setToast({ message }), [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), TOAST_DURATION)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={showToast}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-10 flex justify-center">
        {toast && (
          <div className="bg-ink pointer-events-auto flex items-center gap-4 rounded-md py-2 pr-2 pl-5 text-white">
            <p className="font-medium wrap-anywhere">{toast.message}</p>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="min-h-11 cursor-pointer rounded px-3 font-semibold text-white/80 hover:text-white focus-visible:outline-white"
            >
              Đóng
            </button>
          </div>
        )}
      </div>
    </ToastContext>
  )
}
