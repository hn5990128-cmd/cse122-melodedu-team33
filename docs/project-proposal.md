# ĐỀ XUẤT ĐỀ TÀI BTL-33: MELODEDU — PHÒNG LAB ÂM NHẠC ĐIỆN TỬ VIỄN TƯỞNG

## 1. Ngữ cảnh & Phát biểu vấn đề (P1–P4)
Việc học nhạc lý (đọc nốt trên khuông khóa Sol, nhận biết quãng hòa thanh, giữ tốc độ nhịp BPM) trên giấy tĩnh thường khô khan và thiếu phản hồi âm thanh tức thì:
- **P1**: Học sinh khó luyện tập đọc nốt, gõ nhịp và xướng âm khi không có công cụ trực quan giữa các buổi học.
- **P2**: Thư viện bài hát, bản nhạc và bài tập nghe nằm rải rác, khó tìm và khó quản lý.
- **P3**: Giáo viên khó kiểm tra, chấm và phản hồi chính xác cao độ, nhịp điệu của từng học sinh với cả lớp đông.
- **P4**: Học sinh thiếu kênh tự ôn nhạc lý và kiểm tra kiến thức một cách sinh động.

## 2. Mục tiêu & Vai trò (O1–O7)
- **Khách**: Xem giới thiệu khóa học, nghe thử bài hát và gửi góp ý bổ sung học liệu.
- **Học sinh**: Luyện đọc nốt trên bàn phím Canvas, học qua khuông nhạc từng bước, lật flashcard nhạc lý, làm bài luyện nghe cao độ & gõ nhịp, nộp bài.
- **Giáo viên**: Quản lý bài giảng nhạc lý, thư viện bài hát/bản nhạc số, chấm điểm bài nghe và phân tích kết quả lớp.
- **Quản trị viên**: Quản lý tài khoản/phân lớp, cấu hình thể loại nhạc/BPM, duyệt góp ý và giám sát trạng thái hệ thống.

## 3. Giải pháp & 5 Cách truyền đạt kiến thức trực quan (Mục 11)
1. **Bàn phím nốt nhạc HTML5 Canvas** kết hợp Web Audio API + mẫu âm Yamaha C5 (`student-note-piano.html`).
2. **Trắc nghiệm luyện nghe cao độ & quãng** có phản hồi đúng/sai và giải thích nhạc lý (`student-listening-test.html`).
3. **Khuông nhạc Hologram hiện nốt theo từng bước** đồng bộ âm thanh và tô sáng phím đàn (`student-note-piano.html`).
4. **Thẻ Flashcard nhạc lý 3D** lật hai mặt kèm phát âm minh họa (`student-note-piano.html`).
5. **Timer gõ nhịp trực quan (Metronome & Tap Tempo)** đo BPM thực tế và độ khớp phách (`student-listening-test.html`).

## 4. Kiến trúc Mock API (`db.json` + `LocalStorage`)
Đảm bảo chu trình nghiệp vụ khép kín từ Giáo viên soạn bài/bản nhạc → Học sinh luyện đàn/thi nghe/gõ nhịp → Giáo viên chấm điểm & xem báo cáo lớp → Quản trị viên vận hành hệ thống.
