# Bản thiết kế giao diện — SV1

Thư mục này chứa **khung thiết kế (wireframe)** cho từng màn hình MelodEdu, vẽ ở định dạng
SVG để mở trực tiếp trên GitHub, không cần phần mềm.

Màu, chữ và nhãn trong đây lấy từ mã nguồn thật:
`css/style.css` · `js/main.js` (khung `app-shell`) · `docs/screen-list.md`.

## Bảng kê

| Tệp thiết kế | Màn hình | Vai trò | Chủ màn | Trạng thái |
|---|---|---|---|---|
| `00-he-thong-mau.svg` | Bảng mã màu · chữ · nút · trạng thái | mọi vai trò | SV1 | có |
| `01-trang-cong.svg` | `index.html` | công khai | SV1 | có |
| `02-xac-thuc.svg` | `login` · `register` · `forgot-password` · `roles` | công khai | SV1 | có |
| `03-hoc-sinh-phong-dan.svg` | `student-note-piano.html` (màn 5) | học sinh | SV1 | có |
| `04-hoc-sinh-luyen-nghe.svg` | `student-listening-test.html` (màn 7) | học sinh | SV1 | có |
| `05-giao-vien-cham-bai.svg` | `teacher-listening-grading.html` (màn 11) | giáo viên | SV2 | có — SV1 vẽ để thống nhất khung |
| `06-quan-tri-nguoi-dung.svg` | `admin-user-management.html` (màn 14) | quản trị | SV3 | có — SV1 vẽ để thống nhất khung |
| `07-khach-tong-quan.svg` | `visitor-music-overview.html` (màn 1) | khách | SV1 | có |
| `08-khach-nghe-thu.svg` | `visitor-song-preview.html` (màn 2) | khách | SV1 | có |
| `09-khach-gop-y.svg` | `visitor-music-feedback.html` (màn 3) | khách | SV1 | có |
| `10-hoc-sinh-bang-theo-doi.svg` | `student-dashboard.html` (màn 4) | học sinh | SV1 | có |
| `11-hoc-sinh-thu-vien.svg` | `student-song-library.html` (màn 6) | học sinh | SV1 | có |

7/7 màn do SV1 phụ trách đã có bản thiết kế.

## Chưa vẽ

`profile` · `settings` · `notifications` · `403` · `404` ·
`teacher-dashboard` · `teacher-theory-manage` · `teacher-song-manage` ·
`teacher-class-analysis` · `admin-dashboard` · `admin-catalog-config`.

Lý do: thuộc SV2 / SV3. Ai phụ trách màn nào thì vẽ theo đúng khung `00-he-thong-mau.svg`
để các màn giống nhau về co giãn và màu.

## Ký hiệu trên mỗi tấm

- **Khung nét đứt màu hổ phách + số tròn ①②③** = ghi chú thiết kế: hành vi, kiểm tra hợp lệ,
  trạng thái rỗng / tải / lỗi. Đây là phần giảng viên cần xem, không phải phần trang trí.
- **Tên biến in mã monospace** (`--neon-cyan`, `#senderName`) = trỏ thẳng tới tên thật trong
  CSS và HTML, để đối chiếu thiết kế với mã không bị lệch.
- Kích thước khung vẽ: **1440 × 900** cho màn nghiệp vụ, **1600 × 1020** cho bảng thiết kế hệ thống.
  Bản mobile vẽ sau trên cùng một tệp.

## Quy tắc khi thêm bản mới

1. Tên tệp: `<số thứ tự>-<màn-hình>-<vai trò>.svg`, đánh số tiếp từ 12.
2. Mở đầu bằng `00-he-thong-mau.svg` để lấy màu và nút — không tự tạo mã màu mới.
3. Mỗi màn phải vẽ đủ **3 trạng thái**: đang tải, trống, lỗi. Thiếu là chưa xong.
4. Không dán ảnh chụp màn hình web vào thay thiết kế. Thiết kế vẽ trước, trang web làm sau.
5. Sau khi thêm, cập nhật bảng ở trên và mục **19 Figma / Canva** trên vietcodedi.

## Mở và sửa

- **Xem:** bật tệp `.svg` bằng Chrome / Edge, hoặc xem thẳng trên GitHub.
- **Sửa:** Figma kéo thả trực tiếp tệp SVG, hoặc mở bằng Inkscape (miễn phí).
  Font dùng trong tệp: Chakra Petch, Be Vietnam Pro, JetBrains Mono — thiếu thì trình
  duyệt tự đổi sang chữ hệ thống, bố cục không vỡ.

## Bộ slide Canva (Mục 19)

- Link xem Canva: https://canva.link/7nj7ifaoifuihva
- Ảnh PNG xuất từ Canva lưu tại `design/mockups/canva/`:
  - `canva-slide-01.png`: Trang bìa MelodEdu 2099
  - `canva-slide-02.png`: Sơ đồ trang (Sitemap) & Luồng người dùng (User Flow)
  - `canva-slide-03.png`: Bảng kiểm kê màn hình (15 nghiệp vụ + 10 dùng chung)
  - `canva-slide-04.png`: Design System & Hướng dẫn thành phần tối thiểu
  - `canva-slide-05.png`: Wireframe & Trạng thái Tải / Rỗng / Lỗi
  - `canva-slide-06.png`: Mockup Desktop — Học sinh & Khách
  - `canva-slide-07.png`: Mockup Desktop — Giáo viên & Quản trị viên
  - `canva-slide-08.png`: Bản Responsive Mobile (390px) & Khả năng tiếp cận
