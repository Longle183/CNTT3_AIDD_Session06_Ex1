# Bài tập Session 06 — Ứng dụng Đặt phòng họp (`app-b`)

Bài nộp gồm:
- File quy ước dự án: [`AGENTS.md`](AGENTS.md)
- Ảnh thiết kế tham khảo: [`docs/design/rooms.png`](docs/design/rooms.png), [`docs/design/my-bookings.png`](docs/design/my-bookings.png)
- Báo cáo so sánh Lượt A và Lượt B: [`comparison.md`](comparison.md)

## Chạy ứng dụng

```bash
npm install
npm run server
npm run dev
```

Mở trình duyệt tại `http://localhost:5190`.

## So sánh nhanh ảnh màn hình Lượt A vs Lượt B

### Màn "Phòng họp"

| Lượt A (không có `AGENTS.md`) | Lượt B (có `AGENTS.md` & `docs/design/`) |
|---|---|
| ![Lượt A - Phòng họp](docs/screenshots/app-a-rooms.png) | ![Lượt B - Phòng họp](docs/screenshots/app-b-rooms.png) |

### Màn "Lịch của tôi"

| Lượt A (không có `AGENTS.md`) | Lượt B (có `AGENTS.md` & `docs/design/`) |
|---|---|
| ![Lượt A - Lịch của tôi](docs/screenshots/app-a-my-bookings.png) | ![Lượt B - Lịch của tôi](docs/screenshots/app-b-my-bookings.png) |

### Trạng thái sau khi hủy lịch (Lượt B — đổi sang `Đã hủy`, không xóa dòng)

![Lượt B - Sau khi hủy lịch](docs/screenshots/app-b-my-bookings-after-cancel.png)

> Xem bảng kiểm chi tiết 12/12 quyết định và bằng chứng tại [`comparison.md`](comparison.md).
