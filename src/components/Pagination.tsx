interface PaginationProps {
  /** Tên nhóm, giúp trình đọc màn hình phân biệt hai bộ phân trang */
  label: string
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ label, page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav
      aria-label={`Phân trang ${label}`}
      className="border-line flex items-center justify-between gap-3 border-t px-4 py-3 sm:px-5"
    >
      <button
        type="button"
        className="btn btn-secondary"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Trước
      </button>
      <span className="text-muted text-center">
        Trang {page}/{totalPages}
      </span>
      <button
        type="button"
        className="btn btn-secondary"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Sau
      </button>
    </nav>
  )
}
