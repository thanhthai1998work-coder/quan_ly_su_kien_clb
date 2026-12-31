import axios from 'axios'

export function isNotFoundError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404
}

/** Đổi lỗi của axios thành câu thông báo dễ hiểu */
export function getErrorMessage(error: unknown): string {
  if (isNotFoundError(error)) {
    return 'Dữ liệu này không còn tồn tại. Có thể nó đã bị xóa.'
  }
  // Có request nhưng không có response: server tắt, mất mạng hoặc quá thời gian chờ
  if (axios.isAxiosError(error) && !error.response) {
    return 'Không kết nối được tới máy chủ. Hãy kiểm tra json-server đang chạy (npm run api) rồi thử lại.'
  }
  return 'Máy chủ gặp lỗi khi xử lý yêu cầu. Hãy thử lại sau ít phút.'
}
