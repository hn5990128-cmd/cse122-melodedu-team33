# MelodEdu 2099 — Cyber-Synth Music Learning Platform (BTL-33 · CSE122)

**CSE122-67ANM01 · Nhóm Phúc Lộc Thọ · Team 33**

> **Hệ thống hỗ trợ giảng dạy và học tập môn Âm nhạc** mang phong cách thiết kế **Viễn tưởng Tương lai Nhạc Điện tử (Sci-Fi Futuristic Electronic Music / Cyber-Synth Holographic HUD)**.


[Danh sách màn hình](docs/screen-list.md) · [Phân công nhóm](docs/team-assignment.md) · [Báo cáo sử dụng AI](docs/ai-usage-report.md) · [Thiết kế Canva (UI/UX & Mockups)](https://canva.link/7nj7ifaoifuihva)

## 1. Điểm nhấn kiến trúc & Giao diện
- **Phong cách thẩm mỹ Cyber-Synth 2099**: Giao diện HUD không gian lượng tử với tông màu Obsidian Void, Neon Cyan (`#00f5ff`), Magenta (`#ff00aa`), Volt Lime (`#a8ff00`), font chữ tương lai hỗ trợ đầy đủ tiếng Việt (`Chakra Petch`, `Be Vietnam Pro`, `JetBrains Mono`) kèm chuyển đổi **Dark / Light Mode**.
- **Web Audio API Synthesizer thực tế (`js/audio.js`)**: Bộ tổng hợp âm thanh đa âm sắc (*Cyber Supersaw Lead*, *Ambient Space Pad*, *Electro Square Pluck*, *Pure Sine 440Hz*), màn hình sóng âm Oscilloscope trực tiếp và bộ gõ nhịp điện tử.
- **5 Cách truyền đạt kiến thức trực quan (Vượt yêu cầu tối thiểu 3 cách ở Mục 11)**:
  1. **Bàn phím nốt nhạc HTML5 Canvas** tương tác chuột & phím máy tính (`student-note-piano.html`).
  2. **Trắc nghiệm luyện nghe Cao độ & Quãng** có phản hồi đúng/sai & giải thích nhạc lý tức thì (`student-listening-test.html`).
  3. **Khuông nhạc Hologram hiện nốt theo từng bước (Step-by-step Melody)** đồng bộ âm thanh và tô sáng phím đàn (`student-note-piano.html`).
  4. **Thẻ Flashcard Nhạc lý 3D** lật hai mặt kèm phát âm minh họa (`student-note-piano.html`).
  5. **Timer Gõ Nhịp Trực Quan (Visual Laser Metronome & Tap Tempo)** đo BPM thực tế và độ khớp phách (`student-listening-test.html`).
- **Mock API linh hoạt (`db.json` + `js/api.js`)**: Chạy mượt trên Live Server, Python HTTP Server, hoặc mở trực tiếp tệp HTML; lưu trữ toàn bộ thao tác CRUD vào `LocalStorage` và tích hợp **Thanh công cụ Bảo vệ / Giả lập trạng thái (`Chuẩn` / `Đang tải` / `Rỗng` / `Lỗi API` / `Reset DB`)** trong khu vực quản trị.

## 2. Cấu trúc thư mục chuẩn (Mục 20)
```text
melodedu-cyber-synth/
├── index.html                  # Cổng chính + Live Synth Launchpad & Oscilloscope
├── db.json                     # Cơ sở dữ liệu Mock API (7 thực thể cốt lõi + feedbacks, notifications, practiceLogs)
├── README.md
├── css/
│   ├── style.css               # Hệ thống token & component Cyber-Synth HUD + Dark/Light
│   ├── fonts.css, portal.css   # Phông chữ cục bộ và trang chủ
│   └── responsive.css          # Responsive đa thiết bị (Desktop / Tablet / Mobile)
├── js/
│   ├── api.js                  # Mock API CRUD + LocalStorage + Giả lập Tải/Rỗng/Lỗi
│   ├── audio.js                # Web Audio API Electronic Synthesizer & Metronome
│   ├── portal.js               # Tương tác âm nhạc trên trang chủ
│   ├── main.js                 # Điều hướng đa vai trò, Toast, Role Switcher, State Dock
│   └── modules/
│       └── piano-canvas.js     # Engine vẽ Bàn phím Canvas, Khuông nhạc từng bước & Flashcard 3D
├── pages/                      # 15 giao diện bắt buộc theo vai trò + 9 giao diện dùng chung
├── docs/                       # Đề xuất, bảng kiểm kê màn hình, phân công nhóm, báo cáo AI
└── design/                     # Ghi chú thiết kế UI/UX & wireframe
```

## Âm thanh piano

Trang chủ và Phòng đàn mặc định dùng **Grand Piano**. Giữ các phím A, D, G để chơi hợp âm Đô trưởng. Khi thả từng phím, âm của nốt đó tắt dần. Các âm sắc điện tử vẫn có trong danh sách nhạc cụ.

Bản thu Yamaha C5 từ [Salamander Grand Piano](https://github.com/Tonejs/audio/tree/master/salamander) của Alexander Holm được phát hành theo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Chín tệp MP3 trong `assets/piano` được giữ nguyên. Trình duyệt điều chỉnh cao độ và âm lượng khi phát. Hãy chạy qua HTTP để tải bản thu. Khi mở trực tiếp qua `file://` hoặc mẫu chưa sẵn sàng, trình duyệt dùng âm tổng hợp dự phòng.

## 3. Hướng dẫn chạy nhanh
Tại thư mục chứa `index.html`, chạy lệnh sau nếu máy chủ chưa hoạt động.

```powershell
python -m http.server 5574 --bind 127.0.0.1
```

- [Trang chủ](http://127.0.0.1:5574/)
- [Phòng đàn](http://127.0.0.1:5574/pages/student-note-piano.html)

Trang chủ cho phép đăng nhập, đăng ký học sinh hoặc dùng tài khoản khách. Trang Chọn vai trò chỉ xuất hiện sau bước này. Giáo viên và quản trị viên cần đăng nhập bằng tài khoản đã được cấp quyền. Đổi vai trò không tự đăng nhập tài khoản khác. Dùng cùng trình duyệt, tên máy chủ và cổng khi chuyển vai trò để xem cùng bộ dữ liệu. Dữ liệu ban đầu lấy từ `db.json`. Thay đổi được lưu vào `localStorage`, tách riêng theo địa chỉ máy chủ. Khi mở bằng `file://`, dữ liệu dự phòng có thể bị tách riêng theo tệp.

Đây là bài thực hành giao diện. Kiểm tra quyền diễn ra trên trình duyệt. Khi triển khai thực tế cần máy chủ xác thực và kiểm tra quyền từng yêu cầu. Khôi phục mật khẩu và gợi ý AI phục vụ trình diễn. Không dùng tài khoản hay mật khẩu thật. Chỉ đặt lại dữ liệu khi muốn bỏ thay đổi đã lưu trên trình duyệt.

## 4. Tài khoản dùng thử (Demo Accounts)
Mật khẩu mặc định cho các tài khoản mẫu trong `db.json` là `melodedu2099`:
- **Học sinh**: `hoang.sv@melodedu.vn` (hoặc `anh.sv@melodedu.vn`, `bao.sv@melodedu.vn`)
- **Giáo viên**: `tung.gv@melodedu.vn`
- **Quản trị viên**: `yen.admin@melodedu.vn`
- **Khách**: Nhấn **Dùng tài khoản khách** trên trang chủ hoặc **Tiếp tục với tư cách khách** tại `pages/login.html`.
