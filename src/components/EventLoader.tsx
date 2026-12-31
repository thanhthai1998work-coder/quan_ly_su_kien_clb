import type { ReactNode } from 'react'
import { useEvent } from '../hooks/useEvent'
import type { ClubEvent } from '../types/event'
import { ErrorMessage } from './ErrorMessage'
import { LoadingMessage } from './LoadingMessage'
import { NotFoundMessage } from './NotFoundMessage'

interface EventLoaderProps {
  id: string
  /** Hàm vẽ nội dung khi đã có sự kiện */
  children: (event: ClubEvent) => ReactNode
}

/**
 * Tải một sự kiện theo id và lo ba trạng thái đang tải, lỗi, không tìm thấy.
 * Trang chi tiết và trang chỉnh sửa chỉ cần viết phần hiển thị khi đã có dữ liệu.
 */
export function EventLoader({ id, children }: EventLoaderProps) {
  const { state, reload } = useEvent(id)

  if (state.status === 'loading') return <LoadingMessage label="Đang tải sự kiện…" />
  if (state.status === 'success') return children(state.data)
  if (state.isNotFound) {
    return (
      <NotFoundMessage
        title="Không tìm thấy sự kiện"
        description="Sự kiện này không tồn tại hoặc đã bị xóa."
      />
    )
  }
  return <ErrorMessage message={state.message} onRetry={reload} />
}
