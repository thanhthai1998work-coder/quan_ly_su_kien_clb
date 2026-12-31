import { useState } from 'react'
import { useToast } from '../contexts/toastContext'
import { getErrorMessage } from '../services/apiError'
import { deleteEvent } from '../services/eventService'
import type { ClubEvent } from '../types/event'
import { ConfirmDialog } from './ConfirmDialog'

interface DeleteEventButtonProps {
  event: ClubEvent
  /** Chạy sau khi xóa thành công: trang danh sách tải lại, trang chi tiết quay về danh sách */
  onDeleted: () => void
}

/** Nút xóa kèm hộp xác nhận, dùng ở cả trang danh sách và trang chi tiết */
export function DeleteEventButton({ event, onDeleted }: DeleteEventButtonProps) {
  const showToast = useToast()
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  function openDialog() {
    setError('')
    setIsOpen(true)
  }

  async function handleConfirm() {
    setIsDeleting(true)
    setError('')
    try {
      await deleteEvent(event.id)
      setIsOpen(false)
      showToast(`Đã xóa sự kiện “${event.name}”`)
      onDeleted()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <button
        type="button"
        className="btn btn-danger"
        aria-label={`Xóa sự kiện ${event.name}`}
        onClick={openDialog}
      >
        Xóa
      </button>
      {isOpen && (
        <ConfirmDialog
          title="Xóa sự kiện?"
          message={`Sự kiện “${event.name}” và danh sách người đăng ký sẽ bị xóa vĩnh viễn.`}
          confirmLabel="Xóa sự kiện"
          busyLabel="Đang xóa…"
          isBusy={isDeleting}
          error={error}
          onConfirm={handleConfirm}
          onCancel={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
