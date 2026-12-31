# Lịch CLB: quản lý sự kiện câu lạc bộ

Ứng dụng web xem, thêm, sửa, xóa sự kiện của câu lạc bộ. Làm bằng Vite, React, TypeScript, Tailwind CSS, React Router và axios. Dữ liệu lưu qua API giả lập json-server.

**Video giới thiệu:** _https://drive.google.com/file/d/1wE8D1QyzoMi317jbHqEI3Cvo6OYRojTy/view?usp=sharing_

## Cài đặt và chạy

Cần Node.js 22.22 trở lên (kiểm tra bằng `node -v`).

```bash
npm install
```

Mở **hai cửa sổ terminal** và chạy song song:

```bash
npm run api    # API giả lập tại http://localhost:3000
npm run dev    # giao diện tại http://localhost:5173
```

Các lệnh khác: `npm run build` để đóng gói, `npm run lint` để kiểm tra code.

## Ảnh chụp màn hình

### Trang danh sách

![Trang danh sách](docs/danh-sach.png)

### Form có lỗi validate

![Form có lỗi validate](docs/form-loi.png)

### Giao diện trên điện thoại

<img src="docs/dien-thoai.png" alt="Trang danh sách trên điện thoại" width="320">

## Chức năng

- Danh sách chia hai nhóm "Sắp diễn ra" và "Đã diễn ra". Sự kiện diễn ra hôm nay thuộc nhóm "Sắp diễn ra".
- Xem chi tiết, thêm, sửa, xóa sự kiện.
- Form chỉ hiện ô Địa điểm hoặc ô Đường dẫn tham gia tùy hình thức.
- Phân trang bằng `_page` và `_per_page`, tìm theo tên bằng tham số `name:contains` của API.
- Hộp xác nhận xóa và thông báo thành công là component tự viết.
- Người đăng ký tham gia là loại dữ liệu thứ hai, liên kết với sự kiện qua `eventId`. Xem và thêm ở trang chi tiết.

## Các đường dẫn

| Đường dẫn | Trang |
| --- | --- |
| `/su-kien` | Danh sách |
| `/su-kien/them` | Thêm mới |
| `/su-kien/:id` | Chi tiết |
| `/su-kien/:id/sua` | Chỉnh sửa |
| Còn lại | 404 |

## Cấu trúc code

```
server/db.json   Dữ liệu: events (sự kiện) và registrations (người đăng ký)
src/
  types/         Kiểu dữ liệu sự kiện, giá trị form, object lỗi của form
  services/      Toàn bộ lời gọi API, dùng chung axios instance trong api.ts
  utils/         Hàm validate, xử lý ngày, chuyển đổi giá trị form
  hooks/         useApi: gọi API và giữ trạng thái đang tải, lỗi, thành công
  contexts/      useToast: hiện thông báo thành công từ mọi trang
  components/    EventForm, TextField, ConfirmDialog, Pagination...
  layouts/       MainLayout: header, menu, footer
  pages/         Mỗi file là một trang
  router.tsx     Khai báo đường dẫn
```

## Cách thử các trạng thái

- **Đang tải:** mở DevTools, tab Network, chọn tốc độ "Slow 4G" hoặc "3G" rồi tải lại trang.
- **Lỗi:** tắt cửa sổ đang chạy `npm run api` rồi tải lại trang.
- **Danh sách trống:** tìm một từ không có, ví dụ `zzz`.
