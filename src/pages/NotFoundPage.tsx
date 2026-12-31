import { NotFoundMessage } from '../components/NotFoundMessage'

export function NotFoundPage() {
  return (
    <NotFoundMessage
      title="Không tìm thấy trang"
      description="Đường dẫn này không tồn tại. Hãy kiểm tra lại địa chỉ."
    />
  )
}
