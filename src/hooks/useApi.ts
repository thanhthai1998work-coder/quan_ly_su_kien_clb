import { useEffect, useState } from 'react'
import { getErrorMessage, isNotFoundError } from '../services/apiError'

/** Tại một thời điểm chỉ có thể ở một trong ba trạng thái */
export type ApiState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string; isNotFound: boolean }
  | { status: 'success'; data: T }

/**
 * Gọi API khi component hiện ra và mỗi khi hàm load thay đổi.
 * Nơi dùng phải bọc load trong useCallback, nếu không load là hàm mới ở mỗi lần render
 * và API sẽ bị gọi lặp vô hạn.
 */
export function useApi<T>(load: () => Promise<T>) {
  const [state, setState] = useState<ApiState<T>>({ status: 'loading' })
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    // Nếu load đổi trước khi API trả lời thì bỏ kết quả cũ,
    // tránh kết quả cũ về muộn ghi đè kết quả mới.
    let ignore = false

    async function run() {
      setState({ status: 'loading' })
      try {
        const data = await load()
        if (!ignore) setState({ status: 'success', data })
      } catch (error) {
        if (!ignore) {
          setState({
            status: 'error',
            message: getErrorMessage(error),
            isNotFound: isNotFoundError(error),
          })
        }
      }
    }

    void run()
    return () => {
      ignore = true
    }
  }, [load, reloadCount])

  function reload() {
    setReloadCount((count) => count + 1)
  }

  return { state, reload }
}
