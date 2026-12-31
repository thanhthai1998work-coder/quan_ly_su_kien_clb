import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { ErrorMessage } from '../components/ErrorMessage'
import { EventSection } from '../components/EventSection'
import { SearchForm } from '../components/SearchForm'
import { useApi } from '../hooks/useApi'
import { getEvents } from '../services/eventService'

/** Tên tham số số trang trên thanh địa chỉ của mỗi nhóm */
const UPCOMING_PAGE = 'trangSapToi'
const PAST_PAGE = 'trangDaQua'

export function EventListPage() {
  // Từ khóa và số trang nằm trên URL nên tải lại hoặc bấm Back vẫn giữ nguyên
  const [searchParams, setSearchParams] = useSearchParams()
  const keyword = searchParams.get('q') ?? ''
  const upcomingPage = toPageNumber(searchParams.get(UPCOMING_PAGE))
  const pastPage = toPageNumber(searchParams.get(PAST_PAGE))

  const loadUpcoming = useCallback(
    () => getEvents({ group: 'upcoming', keyword, page: upcomingPage }),
    [keyword, upcomingPage],
  )
  const loadPast = useCallback(
    () => getEvents({ group: 'past', keyword, page: pastPage }),
    [keyword, pastPage],
  )
  const upcoming = useApi(loadUpcoming)
  const past = useApi(loadPast)

  function handleSearch(newKeyword: string) {
    // Thay toàn bộ tham số nên cả hai nhóm quay về trang 1
    setSearchParams(newKeyword ? { q: newKeyword } : {})
  }

  function changePage(paramName: string, page: number) {
    setSearchParams(
      (current) => {
        current.set(paramName, String(page))
        return current
      },
      { preventScrollReset: true },
    )
  }

  function reloadAll() {
    upcoming.reload()
    past.reload()
  }

  // Cả hai nhóm gọi cùng một API nên chỉ cần hiện một thông báo lỗi
  const errorState = [upcoming.state, past.state].find((state) => state.status === 'error')

  return (
    <>
      <title>Danh sách sự kiện | Lịch CLB</title>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-3xl font-bold">Sự kiện câu lạc bộ</h1>
        {/* key đổi thì form được tạo lại, ô tìm luôn khớp với từ khóa trên URL */}
        <SearchForm key={keyword} initialKeyword={keyword} onSearch={handleSearch} />
      </div>

      {errorState && (
        <div className="mt-8">
          <ErrorMessage message={errorState.message} onRetry={reloadAll} />
        </div>
      )}

      <EventSection
        title="Sắp diễn ra"
        state={upcoming.state}
        page={upcomingPage}
        emptyMessage={
          keyword
            ? `Không có sự kiện sắp diễn ra nào khớp với “${keyword}”.`
            : 'Chưa có sự kiện nào sắp diễn ra. Bấm “Thêm sự kiện” để tạo mới.'
        }
        onPageChange={(page) => changePage(UPCOMING_PAGE, page)}
        onDeleted={upcoming.reload}
      />
      <EventSection
        title="Đã diễn ra"
        state={past.state}
        page={pastPage}
        emptyMessage={
          keyword
            ? `Không có sự kiện đã diễn ra nào khớp với “${keyword}”.`
            : 'Chưa có sự kiện nào đã diễn ra.'
        }
        onPageChange={(page) => changePage(PAST_PAGE, page)}
        onDeleted={past.reload}
      />
    </>
  )
}

/** Đọc số trang từ URL. Thiếu hoặc không hợp lệ thì coi là trang 1 */
function toPageNumber(text: string | null): number {
  const page = Number(text)
  return Number.isInteger(page) && page >= 1 ? page : 1
}
