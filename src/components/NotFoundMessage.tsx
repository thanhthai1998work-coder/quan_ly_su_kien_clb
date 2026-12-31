import { Link } from 'react-router'

interface NotFoundMessageProps {
  title: string
  description: string
}

/** Dùng cho trang 404 và cho id sự kiện không tồn tại */
export function NotFoundMessage({ title, description }: NotFoundMessageProps) {
  return (
    <div className="py-12">
      <title>{`${title} | Lịch CLB`}</title>
      <p className="font-slab text-holiday text-8xl">404</p>
      <h1 className="mt-4 text-2xl font-bold">{title}</h1>
      <p className="text-muted mt-2">{description}</p>
      <Link to="/su-kien" className="btn btn-primary mt-6">
        Về danh sách sự kiện
      </Link>
    </div>
  )
}
