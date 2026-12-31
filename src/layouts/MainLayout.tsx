import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'

const MENU = [
  { to: '/su-kien', label: 'Danh sách' },
  { to: '/su-kien/them', label: 'Thêm sự kiện' },
]

/** Khung chung của mọi trang. Nội dung từng trang hiện ở vị trí của Outlet */
export function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-ink text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6">
          <Link to="/su-kien" className="font-slab text-xl sm:text-2xl focus-visible:outline-white">
            Lịch CLB
          </Link>
          <nav aria-label="Menu chính" className="flex gap-1">
            {MENU.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                // end: chỉ nổi bật khi đường dẫn khớp hoàn toàn,
                // để "Danh sách" không sáng cùng lúc với "Thêm sự kiện"
                end
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-md px-2.5 font-semibold focus-visible:outline-white sm:px-4 ${
                    isActive ? 'bg-sun text-ink' : 'text-white hover:bg-white/15'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-line text-muted border-t">
        <p className="mx-auto max-w-5xl px-4 py-5 text-sm sm:px-6">
          Lịch CLB, ứng dụng quản lý sự kiện câu lạc bộ
        </p>
      </footer>
      <ScrollRestoration />
    </div>
  )
}
