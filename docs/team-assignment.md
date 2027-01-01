# PHÂN CÔNG NHÓM 3 SINH VIÊN (CSE122 — BTL-33)

## 1. Phân chia vai trò & Lát cắt dọc
- **SV1 (Phụ trách Khách + Học sinh & Responsive chung)**:
  - Màn hình: `index.html`, `visitor-*`, `student-*`, `css/responsive.css`.
  - Lát cắt dọc chính: Bàn phím Canvas + Khuông nhạc từng bước + Luyện nghe & Gõ nhịp nộp bài vào `submissions`.
- **SV2 (Phụ trách Giáo viên & Web Audio / Mock API)**:
  - Màn hình: `teacher-*`, `js/audio.js`, `js/api.js`, `db.json`.
  - Lát cắt dọc chính: Quản lý bài giảng nhạc lý & bản nhạc số + Chấm điểm bài nghe học sinh.
- **SV3 (Phụ trách Quản trị viên & Hệ thống thiết kế HUD / Điều hướng)**:
  - Màn hình: `admin-*`, các trang dùng chung (`login`, `register`, `profile`, `settings`, `notifications`, `403`, `404`), `css/style.css`, `js/main.js`.
  - Lát cắt dọc chính: Quản lý tài khoản, phân lớp và cấu hình danh mục thể loại nhạc.

## 2. Quy ước nhánh Git & Commit
- Nhánh chính: `main`, nhánh tích hợp: `dev`, nhánh tính năng: `feature/design-mockups`, `feature/sv1-song-library-sort`, `feature/sv3-docs-and-ux-polish`.
- Chuẩn Conventional Commits: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`.

## 3. Tài khoản GitHub & Lịch sử Pull Request
| Thành viên | Tài khoản GitHub | Phụ trách chính | Nhánh / PR tiêu biểu |
|---|---|---|---|
| SV1 | `hn5990128-cmd` | Khách, Học sinh, Responsive, Design Mockups | `feature/sv1-song-library-sort` (PR #3, #4) |
| SV2 | `Hoang3042611` | Giáo viên, Web Audio (`js/audio.js`), Mock API (`js/api.js`, `db.json`) | Các commit nền tảng `feat(audio)`, `feat(teacher)`, `feat(piano)` |
| SV3 | `thuuhienn905-glitch` | Quản trị viên, Trang dùng chung, Nhất quán & Tài liệu | PR #1, #2 (`feature/design-mockups`), PR #5 (`feature/sv3-docs-and-ux-polish`) |
