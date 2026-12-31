/** Kết quả json-server trả về khi gọi kèm _page và _per_page */
export interface Paginated<T> {
  /** Tổng số trang */
  pages: number
  /** Tổng số bản ghi của mọi trang */
  items: number
  data: T[]
}
