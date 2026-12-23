# ĐỀ XUẤT ĐỀ TÀI BTL-33: MELODEDU — PHÒNG LAB ÂM NHẠC ĐIỆN TỬ VIỄN TƯỞNG

## 1. Ngữ cảnh & Phát biểu vấn đề
Việc học nhạc lý (đọc nốt trên khuông khóa Sol, nhận biết quãng hòa thanh, giữ tốc độ nhịp BPM) trên giấy tĩnh thường khô khan và thiếu phản hồi âm thanh tức thì. Giáo viên khó theo dõi độ chính xác cao độ và nhịp điệu của từng học viên trong lớp đông.

## 2. Giải pháp MelodEdu Cyber-Synth
Xây dựng hệ thống Web Frontend đa vai trò mang ngôn ngữ thiết kế **Viễn tưởng Tương lai Nhạc Điện tử (Cyber-Synth Holographic HUD)**, ứng dụng:
- **HTML5 Canvas**: Vẽ bàn phím đàn tương tác và khuông nhạc khóa Sol trình chiếu nốt theo từng bước.
- **Web Audio API**: Tổng hợp âm thanh điện tử thực tế (Supersaw, Space Pad, Square Pluck, Pure Sine) đúng tần số chuẩn quốc tế $A_4 = 440\text{ Hz}$.
- **Mock API (`db.json` + `LocalStorage`)**: Đảm bảo chu trình nghiệp vụ khép kín từ Giáo viên soạn bài/bản nhạc $\rightarrow$ Học sinh luyện đàn/thi nghe/gõ nhịp $\rightarrow$ Giáo viên chấm điểm & xem báo cáo lớp $\rightarrow$ Quản trị viên vận hành hệ thống.
