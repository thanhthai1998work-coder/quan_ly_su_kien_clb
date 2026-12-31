import type { ApiState } from '../hooks/useApi'
import type { Paginated } from '../types/api'
import type { ClubEvent } from '../types/event'
import { EventListItem } from './EventListItem'
import { LoadingMessage } from './LoadingMessage'
import { Pagination } from './Pagination'

interface EventSectionProps {
  title: string
  state: ApiState<Paginated<ClubEvent>>
  page: number
  /** Câu hiện ra khi nhóm này không có sự kiện nào */
  emptyMessage: string
  onPageChange: (page: number) => void
  onDeleted: () => void
}

/** Một nhóm sự kiện: "Sắp diễn ra" hoặc "Đã diễn ra" */
export function EventSection({
  title,
  state,
  page,
  emptyMessage,
  onPageChange,
  onDeleted,
}: EventSectionProps) {
  // Lỗi được trang danh sách hiển thị một lần cho cả hai nhóm
  if (state.status === 'error') return null

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-bold">
        {title}
        {state.status === 'success' && (
          <span className="text-muted font-normal"> ({state.data.items})</span>
        )}
      </h2>
      <div className="border-line rounded-lg border bg-white">
        {state.status === 'loading' && <LoadingMessage label="Đang tải danh sách sự kiện…" />}
        {state.status === 'success' && state.data.items === 0 && (
          <p className="text-muted px-6 py-12 text-center wrap-anywhere">{emptyMessage}</p>
        )}
        {state.status === 'success' && state.data.items > 0 && (
          <>
            <ul>
              {state.data.data.map((event) => (
                <EventListItem key={event.id} event={event} onDeleted={onDeleted} />
              ))}
            </ul>
            <Pagination
              label={title}
              // Xóa hết sự kiện của trang cuối thì API tự trả về trang cuối mới,
              // nên số trang hiển thị cũng không được vượt quá tổng số trang.
              page={Math.min(page, state.data.pages)}
              totalPages={state.data.pages}
              onPageChange={onPageChange}
            />
          </>
        )}
      </div>
    </section>
  )
}
