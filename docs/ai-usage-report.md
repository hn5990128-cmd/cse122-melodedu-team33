# KHAI BÁO SỬ DỤNG CÔNG CỤ HỖ TRỢ AI (AI USAGE DISCLOSURE — MỤC 14 & 21)

## 1. Công cụ sử dụng
- **Trợ lý AI**: Google Antigravity (Gemini) kết hợp kiểm thử trực tiếp trên trình duyệt và DevTools.

## 2. Các Prompt chính đã sử dụng
1. Thiết kế hệ thống token giao diện `css/style.css` theo chủ đề Viễn tưởng Tương lai Nhạc Điện tử (Cyber-Synth HUD) hỗ trợ song song Dark Mode và Light Mode.
2. Xây dựng mô-đun `js/audio.js` sử dụng `AudioContext`, `OscillatorNode`, `BiquadFilterNode` để phát đúng tần số các nốt từ `A3` đến `A5` và xung nhịp Metronome.
3. Dựng bàn phím nốt nhạc HTML5 Canvas (`js/modules/piano-canvas.js`) xử lý tọa độ click chuột phím đen/phím trắng và vẽ khuông nhạc 5 dòng kẻ khóa Sol chiếu sáng từng nốt theo BPM.

## 3. Phần kiểm chứng, chỉnh sửa & kiến thức nắm vững để bảo vệ
- **Logic Web Audio**: Hiểu rõ công thức tần số chuẩn $A_4 = 440\text{ Hz}$, cách dùng `exponentialRampToValueAtTime` trên `GainNode` để chống tiếng "click" khi ngắt âm.
- **Logic Canvas**: Hiểu cách quy đổi tọa độ chuột `(clientX - rect.left) * (canvas.width / rect.width)` khi màn hình co giãn Responsive và ưu tiên bắt va chạm phím đen trước phím trắng.
- **Tính năng thật vs Giả lập (Mock)**:
  - **Thật 100% trên trình duyệt**: Phát âm thanh Synthesizer Web Audio, sóng âm Oscilloscope từ `AnalyserNode`, bàn phím & khuông nhạc Canvas, bộ đếm nhịp & đo BPM Tap Tempo, kiểm tra hợp lệ biểu mẫu, lọc/tìm kiếm, CRUD lưu trữ bền vững trên `LocalStorage`.
  - **Mô phỏng (Mock)**: Cơ sở dữ liệu `db.json`, gợi ý AI theo quy tắc nhạc lý định sẵn (có đầy đủ bước Giải thích, Chấp nhận / Chỉnh sửa / Bỏ qua và trạng thái AI thiếu dữ liệu).


## 4. Phần tiếp tục hoàn thiện & kiểm thử
- Đối chiếu bảng phân công, bảng kiểm kê màn hình và bổ sung bộ thiết kế Canva UI/UX (`design/figma-link.txt`, `design/mockups/canva/`).
- Điều chỉnh hiển thị khuông nhạc, thao tác đàn trên thiết bị nhỏ, trạng thái gõ lại, bảo vệ dữ liệu văn bản khi hiển thị và kiểm tra biểu mẫu.
- Bổ sung sắp xếp thư viện bài hát (`student-song-library.html`), hiển thị lượt nghe, đặt lại bộ lọc, và thêm khung tài khoản dùng thử trên `pages/login.html`.
- Thử bằng trình duyệt tích hợp với dữ liệu mẫu: kiểm tra lưu phiên đàn, nộp và sửa ghi chú, chấm và xem phản hồi, gửi và duyệt đề xuất ở chiều rộng 390 px và desktop.
