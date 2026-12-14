# Quy ước dự án Đặt phòng họp

Tham khảo giao diện tại `docs/design/rooms.png` và `docs/design/my-bookings.png` trước khi dựng màn hình mới.

1. **Màu thương hiệu `#b3121b`**: Dùng màu đỏ `#b3121b` cho tiêu đề thương hiệu, nút chính (`Đặt phòng`, `Đặt phòng này`), mục điều hướng đang chọn (chữ đỏ `#b3121b` kèm gạch chân `#b3121b`), và viền/chữ nút `Hủy lịch`.
2. **Định dạng ngày hiển thị `DD/MM/YYYY`**: Mọi ngày hiển thị cho người dùng viết theo dạng `ngày/tháng/năm` (ví dụ `14/12/2026`); giữ nguyên định dạng `YYYY-MM-DD` (ví dụ `2026-12-14`) trong API và SQLite.
3. **Danh sách trình bày bằng thẻ (card)**: Mọi danh sách (phòng họp, lịch của tôi) trình bày dạng thẻ, không dùng bảng (`<table>`).
4. **Thanh điều hướng 3 màn**: Giữ đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi` trên thanh trên cùng; màn `Đặt phòng` có sẵn phải tiếp tục hoạt động bình thường.
5. **Màn "Phòng họp"**: Hiển thị ngày đang xem (dạng `DD/MM/YYYY`, cho phép đổi ngày); mỗi thẻ phòng gồm tên phòng, `Sức chứa: X người`, các khung giờ đã đặt trong ngày đó (hoặc `Còn trống cả ngày`), và nút `Đặt phòng này` chuyển sang màn đặt phòng với phòng đó được chọn sẵn.
6. **Không thêm, sửa, xóa phòng họp**: Phòng họp do hành chính quản lý; không tạo nút hay API thêm, sửa, xóa phòng.
7. **Hủy lịch bằng đổi trạng thái, không xóa dòng**: Hủy lịch phải cập nhật trạng thái bản ghi trong CSDL thành `cancelled` (hiển thị nhãn `Đã hủy`), không xóa dòng. Sau khi tải lại trang, lịch đã hủy vẫn còn trong `Lịch của tôi` và không chặn đặt trùng khung giờ đó.
8. **Hỏi xác nhận trước khi hủy lịch**: Bấm `Hủy lịch` phải hiển thị bước xác nhận trước khi hủy; nếu người dùng từ chối, lịch giữ nguyên trạng thái `Đã đặt`.
9. **Thẻ trên màn "Lịch của tôi"**: Chỉ hiển thị lịch của `Nam`; mỗi thẻ gồm tiêu đề cuộc họp, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái `Đã đặt` hoặc `Đã hủy`, và chỉ hiện nút `Hủy lịch` cho lịch `Đã đặt`.
10. **Thông báo và giao diện bằng tiếng Việt**: Toàn bộ nhãn, nút và thông báo phản hồi cho người dùng đều viết bằng tiếng Việt.
11. **Một người dùng cố định, chưa đăng nhập**: Mặc định người dùng hiện tại là `Nam`; không làm màn hình đăng nhập hay chức năng đổi tài khoản.
12. **Không chép dữ liệu giả từ mockup**: Chỉ hiển thị dữ liệu thật từ API/CSDL; không đưa dữ liệu minh họa trong ảnh thiết kế (như "Ôn tập sprint") vào ứng dụng hay seed data.
