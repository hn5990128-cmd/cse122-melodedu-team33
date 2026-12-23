# BẢNG KIỂM KÊ MÀN HÌNH ĐẦY ĐỦ (SCREEN INVENTORY — BTL-33 MELODEDU)

## A. 15 Giao diện nghiệp vụ bắt buộc theo 4 vai trò

| # | Vai trò | Tệp giao diện | CRUD | Trạng thái bao phủ | Phụ trách | Chức năng chính |
|---|---|---|---|---|---|---|
| 1 | Khách | `pages/visitor-music-overview.html` | R | Tải, Rỗng, Lỗi | SV1 | Xem lộ trình học nhạc điện tử, lọc cấp độ, nghe nốt mẫu |
| 2 | Khách | `pages/visitor-song-preview.html` | R | Tải, Rỗng, Lỗi | SV1 | Nghe thử bài hát Synthesizer với sóng âm Oscilloscope |
| 3 | Khách | `pages/visitor-music-feedback.html` | C/R | Tải, Rỗng, Lỗi, Thành công | SV1 | Biểu mẫu đề xuất bài hát mới có kiểm tra hợp lệ |
| 4 | Học sinh | `pages/student-dashboard.html` | R | Tải, Rỗng, Lỗi | SV1 | Theo dõi XP, chuẩn cao độ, nhịp điệu, nhận xét giáo viên |
| 5 | Học sinh | `pages/student-note-piano.html` | C/R | Tải, Rỗng, Lỗi, Thành công | SV1 | Bàn phím Canvas, Khuông nhạc từng bước, Flashcard 3D, AI sinh nốt |
| 6 | Học sinh | `pages/student-song-library.html` | R | Tải, Rỗng, Lỗi | SV1 | Tra cứu bài hát theo thể loại/độ khó, chuyển sang Khuông đàn |
| 7 | Học sinh | `pages/student-listening-test.html` | C/R/U | Đang chờ, Hoàn thành, Tải, Lỗi | SV1 | Trắc nghiệm nghe quãng, Timer gõ nhịp Laser, nộp & sửa ghi chú |
| 8 | Giáo viên | `pages/teacher-dashboard.html` | R | Tải, Rỗng, Lỗi | SV2 | Tổng quan lớp học, bài giảng, danh sách bài nghe chờ chấm |
| 9 | Giáo viên | `pages/teacher-theory-manage.html` | C/R/U/D | Hoạt động, Lưu trữ | SV2 | Soạn/sửa/lưu trữ bài giảng nhạc lý có phát thử chuỗi nốt |
| 10 | Giáo viên | `pages/teacher-song-manage.html` | C/R/U/D | Kích hoạt, Vô hiệu hóa | SV2 | Thêm/sửa/vô hiệu hóa bài hát & đồng bộ dữ liệu nốt Canvas |
| 11 | Giáo viên | `pages/teacher-listening-grading.html` | R/U | Đang chờ, Hoàn thành, Từ chối | SV2 | Chấm điểm bài nghe, phản hồi cao độ/nhịp, gợi ý nhận xét AI |
| 12 | Giáo viên | `pages/teacher-class-analysis.html` | R | Tải, Rỗng, Lỗi | SV2 | Biểu đồ Canvas so sánh chuẩn cao độ & nhịp điệu của lớp |
| 13 | Quản trị | `pages/admin-dashboard.html` | R | Tải, Rỗng, Lỗi | SV3 | Giám sát ma trận thực thể `db.json` & duyệt góp ý khách |
| 14 | Quản trị | `pages/admin-user-management.html` | C/R/U/D | Hoạt động, Lưu trữ | SV3 | Tạo/sửa/gán lớp/lưu trữ tài khoản Học sinh, Giáo viên, Admin |
| 15 | Quản trị | `pages/admin-catalog-config.html` | C/R/U | Kích hoạt, Vô hiệu hóa | SV3 | Cấu hình danh mục thể loại nhạc điện tử, dải BPM & cấp độ |

## B. 10 Giao diện dùng chung (Shared Screens)
- `index.html`: Trang cổng chính Cyber-Synth kèm Launchpad 8 nốt tương tác trực tiếp.
- `pages/login.html`, `pages/register.html`, `pages/forgot-password.html`: Đăng nhập, đăng ký học sinh, vào chế độ khách và mô phỏng khôi phục mật khẩu.
- `pages/roles.html` dành cho người đã đăng nhập, đăng ký hoặc chọn tài khoản khách. Vai trò khác cần đăng nhập đúng tài khoản.
- `pages/profile.html`, `pages/settings.html`, `pages/notifications.html`: Hồ sơ Neural ID, cấu hình âm sắc Synth Engine, thông báo hệ thống.
- `pages/403.html`, `pages/404.html`: Trang cảnh báo phân quyền và không tìm thấy tín hiệu.
