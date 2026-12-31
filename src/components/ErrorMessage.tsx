interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

/** Thông báo khi tải dữ liệu thất bại, kèm nút tải lại */
export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div role="alert" className="border-holiday rounded-lg border bg-white p-6">
      <h2 className="text-holiday text-lg font-bold">Không tải được dữ liệu</h2>
      <p className="mt-1">{message}</p>
      <button type="button" className="btn btn-secondary mt-4" onClick={onRetry}>
        Tải lại
      </button>
    </div>
  )
}
