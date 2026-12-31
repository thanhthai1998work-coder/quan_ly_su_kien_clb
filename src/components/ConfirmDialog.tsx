import { useEffect, useRef } from 'react'

interface ConfirmDialogProps {
  title: string
  message: string
  confirmLabel: string
  /** Chữ trên nút xác nhận trong lúc đang xử lý */
  busyLabel: string
  isBusy: boolean
  /** Thông báo khi xử lý thất bại */
  error?: string
  onConfirm: () => void
  onCancel: () => void
}

/** Hộp xác nhận tự viết, thay cho confirm() của trình duyệt */
export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  busyLabel,
  isBusy,
  error,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // showModal() làm mờ phần nền và giữ phím Tab ở bên trong hộp
  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-title"
      // Sự kiện cancel xảy ra khi bấm phím Esc
      onCancel={(event) => {
        event.preventDefault()
        if (!isBusy) onCancel()
      }}
      className="text-ink backdrop:bg-ink/60 m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-white p-6"
    >
      <h2 id="confirm-title" className="text-xl font-bold">
        {title}
      </h2>
      <p className="mt-2 wrap-anywhere">{message}</p>
      {error && (
        <p role="alert" className="text-holiday mt-3 font-medium">
          {error}
        </p>
      )}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" className="btn btn-secondary" disabled={isBusy} onClick={onCancel}>
          Giữ lại
        </button>
        <button type="button" className="btn btn-danger-solid" disabled={isBusy} onClick={onConfirm}>
          {isBusy ? busyLabel : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
