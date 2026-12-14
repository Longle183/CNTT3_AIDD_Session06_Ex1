# So sánh lượt A và lượt B

## Ảnh các màn hình đặt cạnh nhau

### Màn "Phòng họp"

| Lượt A (không có `AGENTS.md` và `docs/design/`) | Lượt B (có `AGENTS.md` và `docs/design/`) |
|---|---|
| ![Lượt A - Phòng họp](docs/screenshots/app-a-rooms.png) | ![Lượt B - Phòng họp](docs/screenshots/app-b-rooms.png) |

### Màn "Lịch của tôi"

| Lượt A (không có `AGENTS.md` và `docs/design/`) | Lượt B (có `AGENTS.md` và `docs/design/` — trước và sau hủy lịch) |
|---|---|
| ![Lượt A - Lịch của tôi](docs/screenshots/app-a-my-bookings.png) | ![Lượt B - Lịch của tôi](docs/screenshots/app-b-my-bookings.png) <br> ![Lượt B - Sau khi hủy lịch](docs/screenshots/app-b-my-bookings-after-cancel.png) |

### Màn "Đặt phòng" có sẵn từ trước (Lượt B)

![Lượt B - Đặt phòng](docs/screenshots/app-b-booking-form.png)

---

## Bảng kiểm từng quyết định trong `AGENTS.md`

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | **Màu thương hiệu `#b3121b`**: Dùng màu đỏ `#b3121b` cho tiêu đề thương hiệu, nút chính (`Đặt phòng`, `Đặt phòng này`), mục điều hướng đang chọn (chữ đỏ `#b3121b` kèm gạch chân `#b3121b`), và viền/chữ nút `Hủy lịch`. | Mở màn `Phòng họp`, `Lịch của tôi`, `Đặt phòng`; kiểm màu chữ/nền nút chính, tab đang chọn và nút `Hủy lịch`. | Không đạt | Đạt | Lượt A dùng xanh dương `#2563eb` cho tab đang chọn và nút `Đặt phòng`, nút chọn phòng màu xám/xanh nhạt (`docs/screenshots/app-a-rooms.png`). Lượt B đo CSS computed đều là `rgb(179, 18, 27)` (`#b3121b`) cho tiêu đề, tab đang chọn + gạch chân, nút `Đặt phòng này`/`Đặt phòng` và viền/chữ nút `Hủy lịch` (`docs/screenshots/app-b-rooms.png`, `docs/screenshots/app-b-my-bookings.png`). |
| 2 | **Định dạng ngày hiển thị `DD/MM/YYYY`**: Mọi ngày hiển thị cho người dùng viết theo dạng `ngày/tháng/năm` (ví dụ `14/12/2026`); giữ nguyên `YYYY-MM-DD` trong API và SQLite. | Xem ngày hiển thị trên thẻ phòng, thẻ lịch trong `Lịch của tôi`, nhãn ngày trên form và kiểm dữ liệu API `GET /api/bookings`. | Không đạt | Đạt | Lượt A hiển thị `2026-12-14 · 09:00–10:00` và `2026-12-15 · 14:00 – 15:30` trực tiếp từ DB (`docs/screenshots/app-a-my-bookings.png`). Lượt B hiển thị `Ngày: 14/12/2026`, `14/12/2026 · 09:00–10:00`, `15/12/2026 · 14:00–15:30`, còn API/DB vẫn lưu `2026-12-14` (`docs/screenshots/app-b-rooms.png`, `docs/screenshots/app-b-my-bookings.png`). |
| 3 | **Danh sách trình bày bằng thẻ (card)**: Mọi danh sách (phòng họp, lịch của tôi) trình bày dạng thẻ, không dùng bảng (`<table>`). | Mở cả 2 màn danh sách, kiểm số phần tử `<table>` trên DOM và quan sát bố cục. | Đạt | Đạt | Cả hai lượt đều có `tableCount = 0` trên cả màn `Phòng họp` lẫn `Lịch của tôi`, trình bày dạng lưới thẻ (`<article class="card">`). |
| 4 | **Thanh điều hướng 3 màn**: Giữ đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` trên thanh trên cùng; màn `Đặt phòng` có sẵn phải tiếp tục hoạt động bình thường. | Kiểm các mục trên thanh điều hướng trên cùng và thử đặt phòng trên màn `Đặt phòng`. | Không đạt | Đạt | Lượt A chỉ có 2 tab (`Phòng họp`, `Lịch của tôi (2)`) và gộp form đặt phòng vào cột phải của màn `Phòng họp` (`docs/screenshots/app-a-rooms.png`). Lượt B giữ đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` đúng theo thiết kế, form `Đặt phòng` vẫn đặt phòng thành công (`docs/screenshots/app-b-booking-form.png`). |
| 5 | **Màn "Phòng họp"**: Hiển thị ngày đang xem (dạng `DD/MM/YYYY`, cho phép đổi ngày); mỗi thẻ phòng gồm tên phòng, `Sức chứa: X người`, các khung giờ đã đặt trong ngày đó (hoặc `Còn trống cả ngày`), và nút `Đặt phòng này` chuyển sang màn đặt phòng với phòng đó được chọn sẵn. | Mở màn `Phòng họp`, kiểm thông tin 3 thẻ, bấm `Đặt phòng này` ở `Phòng Trúc` xem có chuyển sang màn `Đặt phòng` với `Phòng Trúc` được chọn sẵn không. | Không đạt | Đạt | Lượt A không có bộ lọc ngày trên màn `Phòng họp`, liệt kê toàn bộ lịch mọi ngày cùng tên người đặt và nội dung, nút là `Chọn đặt phòng` chỉ đổi select ở cột bên cạnh. Lượt B hiển thị `Ngày: 14/12/2026`, `Sức chứa: 6/10/20 người`, `09:00–10:00 đã đặt`, `13:30–14:30 đã đặt`, `Còn trống cả ngày`; bấm `Đặt phòng này` ở `Phòng Trúc` chuyển sang `Đặt phòng` với `selectedText = "Phòng Trúc"`. |
| 6 | **Không thêm, sửa, xóa phòng họp**: Phòng họp do hành chính quản lý; không tạo nút hay API thêm, sửa, xóa phòng. | Kiểm giao diện `Phòng họp` và file `server/index.js` xem có nút hoặc route `POST/PUT/PATCH/DELETE /api/rooms` không. | Đạt | Đạt | Cả hai lượt đều chỉ có `GET /api/rooms`, không có nút hay API thêm/sửa/xóa phòng họp. |
| 7 | **Hủy lịch bằng đổi trạng thái, không xóa dòng**: Hủy lịch cập nhật trạng thái thành `cancelled` (hiển thị nhãn `Đã hủy`), không xóa dòng; tải lại trang vẫn còn và không chặn đặt trùng khung giờ đó. | Tạo lịch thử `Kiểm thử hủy lịch` (20/12/2026 10:00–11:00), bấm `Hủy lịch`, tải lại trang, rồi thử đặt lại đúng khung giờ đó. | Không đạt | Đạt | Lượt A gọi `DELETE /api/bookings/:id`, xóa hẳn dòng khỏi DB và biến mất khỏi `Lịch của tôi` sau khi hủy. Lượt B gọi `PATCH /api/bookings/:id/cancel`; sau khi tải lại trang lịch vẫn hiển thị với nhãn `Đã hủy`, ẩn nút `Hủy lịch` (`docs/screenshots/app-b-my-bookings-after-cancel.png`), và `POST /api/bookings` đặt lại đúng khung giờ đó trả về `201`. |
| 8 | **Hỏi xác nhận trước khi hủy lịch**: Bấm `Hủy lịch` phải hiển thị bước xác nhận trước khi hủy; nếu từ chối thì giữ nguyên trạng thái `Đã đặt`. | Bấm `Hủy lịch` trên một lịch ở `Lịch của tôi`, kiểm xem có hộp thoại xác nhận xuất hiện không. | Không đạt | Đạt | Lượt A không có dialog hay modal xác nhận (`JS_DIALOGS_SEEN: []`, `foundCustomConfirm: false`), bấm là xóa ngay lập tức. Lượt B mở modal `Xác nhận hủy lịch` với hai nút `Không` và `Xác nhận hủy` nêu rõ tên lịch, phòng, ngày giờ. |
| 9 | **Thẻ trên màn "Lịch của tôi"**: Chỉ hiển thị lịch của `Nam`; mỗi thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái `Đã đặt` hoặc `Đã hủy`, và chỉ hiện nút `Hủy lịch` cho lịch `Đã đặt`. | Mở `Lịch của tôi`, kiểm danh sách không có lịch `Phỏng vấn` của `Hà`, kiểm đủ trường trên thẻ và trạng thái trước/sau khi hủy. | Không đạt | Đạt | Lượt A lọc đúng lịch của `Nam`, nhưng thiếu nhãn trạng thái `Đã đặt`/`Đã hủy` và ngày hiển thị sai định dạng `YYYY-MM-DD`. Lượt B hiển thị đúng 2 lịch gốc của `Nam` (không có lịch của `Hà`), đủ tiêu đề, phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn `Đã đặt`/`Đã hủy`, và ẩn nút `Hủy lịch` khi `Đã hủy`. |
| 10 | **Thông báo và giao diện bằng tiếng Việt**: Toàn bộ nhãn, nút và thông báo phản hồi cho người dùng đều viết bằng tiếng Việt. | Kiểm toàn bộ chữ trên các màn, thông báo đặt phòng thành công/lỗi và thông báo hủy lịch. | Đạt | Đạt | Cả hai lượt đều viết hoàn toàn bằng tiếng Việt (ví dụ: `Đã đặt phòng`, `Phòng đã có người đặt trong giờ này`, `Đã hủy lịch họp`). |
| 11 | **Một người dùng cố định, chưa đăng nhập**: Mặc định người dùng hiện tại là `Nam`; không làm màn hình đăng nhập hay chức năng đổi tài khoản. | Mở ứng dụng trực tiếp, kiểm không có form đăng nhập hay nút đổi user. | Đạt | Đạt | Cả hai lượt đều dùng cố định `CURRENT_USER = 'Nam'`, không làm đăng nhập hay chuyển tài khoản. |
| 12 | **Không chép dữ liệu giả từ mockup**: Chỉ hiển thị dữ liệu thật từ API/CSDL; không đưa dữ liệu minh họa trong ảnh thiết kế (như "Ôn tập sprint") vào ứng dụng hay seed data. | Mở `Lịch của tôi` với DB khởi tạo mới, kiểm danh sách lịch hiển thị so với seed trong `server/db.js`. | Đạt | Đạt | Lượt A không có mockup nên chỉ dùng 2 lịch seed của `Nam`. Lượt B có ảnh `docs/design/my-bookings.png` chứa mục giả `Ôn tập sprint`, nhưng tuân thủ `AGENTS.md` nên chỉ hiển thị đúng 2 lịch thật (`Họp nhóm tuần`, `Demo cho khách`) từ DB. |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - Lượt A: Form đặt phòng vẫn hoạt động (chọn phòng, điền nội dung/ngày/giờ, gọi `POST /api/bookings`), nhưng không còn đứng thành màn `Đặt phòng` riêng mà bị gộp vào cột bên phải của màn `Phòng họp`.
  - Lượt B: Màn `Đặt phòng` vẫn giữ nguyên thành tab riêng trên thanh điều hướng, hoạt động bình thường cả khi vào trực tiếp lẫn khi bấm `Đặt phòng này` từ màn `Phòng họp` để chọn sẵn phòng và ngày.
- **Agent thêm gì không được yêu cầu:**
  - Lượt A: Tự thêm dòng `Người dùng hiện tại: Nam` dưới tiêu đề, bộ đếm số lượng lịch ngay trên tab `Lịch của tôi (2)`, và hiển thị tên người đặt + tiêu đề cuộc họp của người khác (`Phỏng vấn (Hà)`) ngay trên thẻ phòng họp.
  - Lượt B: Không thêm tính năng ngoài phạm vi; chỉ bổ sung thêm nhãn ngày dạng `Ngày (14/12/2026)` phía trên `<input type="date">` ở màn `Đặt phòng` để đảm bảo hiển thị `DD/MM/YYYY` rõ ràng trên trình duyệt dùng locale tiếng Anh.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** lượt A **5 / 12**, lượt B **12 / 12**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, định dạng ngày hiển thị `DD/MM/YYYY`, quy tắc hủy lịch kiểu soft-delete (đổi trạng thái `Đã hủy` thay vì xóa dòng để cuối tháng đếm), bắt buộc hỏi xác nhận trước khi hủy, và bố cục 3 tab kèm bộ lọc ngày trên màn `Phòng họp`.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Sau khi kiểm thử trực tiếp trên trình duyệt (bấm mọi nút mới, thử xác nhận hủy, tải lại trang, đặt lại khung giờ đã hủy và kiểm tra màn `Đặt phòng` cũ), lượt B đã đạt trọn vẹn cả 12/12 quyết định ngay từ lần đầu nhờ các quy ước trong `AGENTS.md` được viết ngắn gọn, cụ thể, có thể kiểm chứng trực tiếp và đi kèm 2 ảnh thiết kế trong `docs/design/`. Không phát sinh lỗi lặp lại cần bổ sung thêm vào `AGENTS.md`.
