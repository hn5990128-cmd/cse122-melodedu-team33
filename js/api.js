(function () {
  const DB_KEY = 'MELODEDU_CYBER_DB_V1';
  const SIM_STATE_KEY = 'MELODEDU_SIM_STATE';
  const SESSION_KEY = 'MELODEDU_ACCESS_V2';
  const CLOUD_URL = 'https://melodedu-demo.pages.dev/api/db';
  const BASE_PATH = location.pathname.includes('/pages/') ? '..' : '.';
  const guest = { id: 'VIS-000', fullName: 'Khách', email: '', role: 'visitor', classCode: 'PUBLIC', avatar: 'KH' };
  const FALLBACK_DB = {
    users: [
      {"id":"USR-001","fullName":"Phạm Huy Hoàng","email":"hoang.sv@melodedu.vn","role":"student","classCode":"CSE122-SYNTH01","level":"Intermediate","xp":2840,"pitchAccuracy":91,"rhythmAccuracy":88,"status":"active","avatar":"PH","createdAt":"2026-10-01"},
      {"id":"USR-002","fullName":"Nguyễn Minh Ánh","email":"anh.sv@melodedu.vn","role":"student","classCode":"CSE122-SYNTH01","level":"Beginner","xp":1650,"pitchAccuracy":79,"rhythmAccuracy":84,"status":"active","avatar":"MA","createdAt":"2026-10-03"},
      {"id":"USR-003","fullName":"Trần Quốc Bảo","email":"bao.sv@melodedu.vn","role":"student","classCode":"CSE122-SYNTH02","level":"Advanced","xp":3920,"pitchAccuracy":95,"rhythmAccuracy":93,"status":"active","avatar":"QB","createdAt":"2026-10-05"},
      {"id":"USR-004","fullName":"ThS. Lê Thanh Tùng","email":"tung.gv@melodedu.vn","role":"teacher","classCode":"CSE122-SYNTH01","level":"Master","xp":9500,"pitchAccuracy":99,"rhythmAccuracy":99,"status":"active","avatar":"TT","createdAt":"2026-09-15"},
      {"id":"USR-005","fullName":"Đỗ Hải Yến","email":"yen.admin@melodedu.vn","role":"admin","classCode":"SYSTEM-CORE","level":"Architect","xp":9999,"pitchAccuracy":100,"rhythmAccuracy":100,"status":"active","avatar":"HY","createdAt":"2026-09-01"},
      {"id":"USR-006","fullName":"Vũ Đức Anh","email":"ducanh.sv@melodedu.vn","role":"student","classCode":"CSE122-SYNTH02","level":"Beginner","xp":820,"pitchAccuracy":68,"rhythmAccuracy":72,"status":"archived","avatar":"DA","createdAt":"2026-10-12"}
    ],
    genres: [
      {"id":"GEN-01","name":"Synthwave & Retrowave","code":"SYNTH","bpmRange":"100 - 128 BPM","difficulty":"Cơ bản","description":"Giai điệu điện tử hoài cổ pha viễn tưởng với âm sắc Sawtooth Lead và hợp âm rải Arpeggio.","color":"#00f5ff","status":"active"},
      {"id":"GEN-02","name":"Cyberpunk Electro","code":"CYBER","bpmRange":"120 - 140 BPM","difficulty":"Trung bình","description":"Tiết tấu mạnh, âm trầm FM Bass đặc trưng, giúp rèn luyện gõ nhịp và phách nghịch.","color":"#ff00aa","status":"active"},
      {"id":"GEN-03","name":"Ambient Space Pad","code":"SPACE","bpmRange":"70 - 95 BPM","difficulty":"Cơ bản","description":"Không gian âm thanh vũ trụ êm dịu, lý tưởng để luyện nghe quãng hòa thanh và cao độ chuẩn.","color":"#8b5cf6","status":"active"},
      {"id":"GEN-04","name":"Dân Ca Điện Tử (Viettronica)","code":"VIET-EDM","bpmRange":"95 - 125 BPM","difficulty":"Trung bình","description":"Kết hợp thang âm ngũ cung dân ca Việt Nam trên nền nhạc điện tử hiện đại.","color":"#a8ff00","status":"active"},
      {"id":"GEN-05","name":"Future Bass & Chords","code":"FBASS","bpmRange":"140 - 160 BPM","difficulty":"Nâng cao","description":"Hợp âm 7 mở rộng với hiệu ứng Supersaw sôi động để luyện cảm thụ hòa âm nâng cao.","color":"#ff9e00","status":"active"},
      {"id":"GEN-06","name":"Nhạc Thiếu Nhi Synth-Pop","code":"KID-SYNTH","bpmRange":"90 - 115 BPM","difficulty":"Cơ bản","description":"Các bài hát quen thuộc chuyển soạn sang âm sắc chuông điện tử giúp làm quen đọc nốt.","color":"#38bdf8","status":"disabled"}
    ],
    lessons: [
      {"id":"LES-101","title":"Giải mã Tần số & 7 Nốt Nhạc Cơ Bản trên Khuông Hologram","category":"Nốt nhạc","level":"Cơ bản","duration":"20 phút","bpm":100,"demoNotes":["C4","D4","E4","F4","G4","A4","B4","C5"],"summary":"Làm chủ vị trí 7 nốt Đô - Rê - Mi - Pha - Son - La - Si trên khóa Sol và mối liên hệ với tần số sóng âm (A4 = 440Hz).","author":"ThS. Lê Thanh Tùng","status":"active","updatedAt":"2026-12-01"},
      {"id":"LES-102","title":"Quãng Nhạc Lý Trong Giai Điệu Synthwave (Quãng 3, Quãng 5, Quãng 8)","category":"Quãng","level":"Trung bình","duration":"30 phút","bpm":112,"demoNotes":["C4","E4","C4","G4","C4","C5"],"summary":"Phân biệt màu sắc cảm xúc giữa Quãng 3 Trưởng tươi sáng, Quãng 3 Thứ sâu lắng và Quãng 5 Đúng mạnh mẽ trong nhạc điện tử.","author":"ThS. Lê Thanh Tùng","status":"active","updatedAt":"2026-12-05"},
      {"id":"LES-103","title":"Nhịp 4/4 Four-on-the-Floor & Nghệ Thuật Giữ Phách Điện Tử","category":"Nhịp điệu","level":"Cơ bản","duration":"25 phút","bpm":120,"demoNotes":["C4","C4","G4","G4","A4","A4","G4"],"summary":"Tìm hiểu cấu trúc nhịp 4/4 nền tảng của EDM, phách mạnh - phách nhẹ và thực hành giữ tempo chính xác.","author":"ThS. Lê Thanh Tùng","status":"active","updatedAt":"2026-12-08"},
      {"id":"LES-104","title":"Thang Âm Ngũ Cung (Pentatonic) Ứng Dụng Trong Viettronica","category":"Thang âm","level":"Nâng cao","duration":"35 phút","bpm":108,"demoNotes":["C4","D4","E4","G4","A4","C5","A4","G4"],"summary":"Khám phá 5 nốt vàng Đô - Rê - Mi - Son - La tạo nên âm hưởng dân gian Việt Nam kết hợp synthesizer hiện đại.","author":"ThS. Lê Thanh Tùng","status":"active","updatedAt":"2026-12-10"},
      {"id":"LES-105","title":"Hợp Âm Ba & Arpeggio Vũ Trụ (Lưu trữ bản nháp)","category":"Hòa âm","level":"Nâng cao","duration":"40 phút","bpm":128,"demoNotes":["A3","C4","E4","A4"],"summary":"Xây dựng chuỗi rải hợp âm tự động Arpeggiator từ hợp âm La thứ và Đô trưởng.","author":"ThS. Lê Thanh Tùng","status":"archived","updatedAt":"2026-11-20"}
    ],
    songs: [
      {"id":"SNG-01","title":"Neon Horizon (Chân Trời Quang Tử)","artist":"MelodEdu Synth Lab","genreId":"GEN-01","genreName":"Synthwave & Retrowave","difficulty":"Cơ bản","bpm":110,"timeSignature":"4/4","keySignature":"C Major","waveType":"sawtooth","sheetId":"SHT-01","notes":["C4","E4","G4","B4","C5","B4","G4","E4"],"description":"Bản nhạc khởi động giúp học sinh đọc chuỗi rải hợp âm Đô trưởng trên khuông nhạc khóa Sol.","plays":1420,"status":"active"},
      {"id":"SNG-02","title":"Trống Cơm Cyber-Remix","artist":"Dân Ca Bắc Bộ x MelodEdu","genreId":"GEN-04","genreName":"Dân Ca Điện Tử (Viettronica)","difficulty":"Cơ bản","bpm":116,"timeSignature":"2/4","keySignature":"C Pentatonic","waveType":"triangle","sheetId":"SHT-02","notes":["G4","G4","A4","G4","E4","C4","D4","E4","G4"],"description":"Giai điệu dân ca Trống Cơm quen thuộc được phối lại bằng âm sắc Pluck Synth trong trẻo.","plays":2180,"status":"active"},
      {"id":"SNG-03","title":"Orbital Pulse 2099","artist":"Nova Frequency","genreId":"GEN-02","genreName":"Cyberpunk Electro","difficulty":"Trung bình","bpm":126,"timeSignature":"4/4","keySignature":"A Minor","waveType":"sawtooth","sheetId":"SHT-03","notes":["A4","A4","C5","B4","G4","A4","E4","F4","E4"],"description":"Bài luyện nhảy quãng trong giọng La thứ với tiết tấu điện tử dứt khoát.","plays":980,"status":"active"},
      {"id":"SNG-04","title":"Bèo Dạt Mây Trôi (Zero-Gravity Pad)","artist":"Dân Ca Quan Họ x Space Lab","genreId":"GEN-03","genreName":"Ambient Space Pad","difficulty":"Trung bình","bpm":84,"timeSignature":"4/4","keySignature":"G Major","waveType":"sine","sheetId":"SHT-04","notes":["D4","G4","A4","B4","A4","G4","E4","D4"],"description":"Giai điệu du dương trên nền Space Pad giúp học sinh luyện ngân trường độ và xướng âm chuẩn cao độ.","plays":1765,"status":"active"},
      {"id":"SNG-05","title":"Quantum Supernova Drop","artist":"Aether & Volt","genreId":"GEN-05","genreName":"Future Bass & Chords","difficulty":"Nâng cao","bpm":145,"timeSignature":"4/4","keySignature":"F Major","waveType":"square","sheetId":"SHT-05","notes":["F4","A4","C5","D5","C5","A4","G4","C5","E4","F4"],"description":"Thử thách đọc nốt tốc độ cao với quãng nhảy rộng dành cho học viên nâng cao.","plays":860,"status":"active"},
      {"id":"SNG-06","title":"Ode to Joy (9th Symphony Synth)","artist":"L.V. Beethoven x CyberCore","genreId":"GEN-01","genreName":"Synthwave & Retrowave","difficulty":"Cơ bản","bpm":114,"timeSignature":"4/4","keySignature":"C Major","waveType":"sawtooth","sheetId":"SHT-06","notes":["E4","E4","F4","G4","G4","F4","E4","D4","C4","C4","D4","E4","E4","D4","D4"],"description":"Giai điệu giao hưởng bất hủ của Beethoven chuyển thể sang Synth Lead cực kỳ dễ tập trên bàn phím Canvas.","plays":3105,"status":"active"}
    ],
    sheetNotes: [
      {"id":"SHT-01","songId":"SNG-01","title":"Neon Horizon - Arpeggio C Major","bpm":110,"sequence":[{"note":"C4","duration":0.5,"lyric":"Đô"},{"note":"E4","duration":0.5,"lyric":"Mi"},{"note":"G4","duration":0.5,"lyric":"Son"},{"note":"B4","duration":0.5,"lyric":"Si"},{"note":"C5","duration":1,"lyric":"Đô+"},{"note":"B4","duration":0.5,"lyric":"Si"},{"note":"G4","duration":0.5,"lyric":"Son"},{"note":"E4","duration":1,"lyric":"Mi"}]},
      {"id":"SHT-02","songId":"SNG-02","title":"Trống Cơm Cyber Motif","bpm":116,"sequence":[{"note":"G4","duration":0.5,"lyric":"Tình"},{"note":"G4","duration":0.5,"lyric":"bằng"},{"note":"A4","duration":0.5,"lyric":"có"},{"note":"G4","duration":0.5,"lyric":"cái"},{"note":"E4","duration":0.75,"lyric":"trống"},{"note":"C4","duration":0.75,"lyric":"cơm"},{"note":"D4","duration":0.5,"lyric":"khen"},{"note":"E4","duration":0.5,"lyric":"ai"},{"note":"G4","duration":1,"lyric":"khéo"}]},
      {"id":"SHT-06","songId":"SNG-06","title":"Ode to Joy - Khải Hoàn Điện Tử","bpm":114,"sequence":[{"note":"E4","duration":0.5,"lyric":"Mi"},{"note":"E4","duration":0.5,"lyric":"Mi"},{"note":"F4","duration":0.5,"lyric":"Pha"},{"note":"G4","duration":0.5,"lyric":"Son"},{"note":"G4","duration":0.5,"lyric":"Son"},{"note":"F4","duration":0.5,"lyric":"Pha"},{"note":"E4","duration":0.5,"lyric":"Mi"},{"note":"D4","duration":0.5,"lyric":"Rê"},{"note":"C4","duration":0.5,"lyric":"Đô"},{"note":"C4","duration":0.5,"lyric":"Đô"},{"note":"D4","duration":0.5,"lyric":"Rê"},{"note":"E4","duration":0.5,"lyric":"Mi"},{"note":"E4","duration":0.75,"lyric":"Mi."},{"note":"D4","duration":0.25,"lyric":"Rê"},{"note":"D4","duration":1,"lyric":"Rê"}]},
      {"id":"SHT-03","songId":"SNG-03","title":"Orbital Pulse 2099","bpm":126,"sequence":[{"note":"A4","duration":0.5,"lyric":"A4"},{"note":"A4","duration":0.5,"lyric":"A4"},{"note":"C5","duration":0.5,"lyric":"C5"},{"note":"B4","duration":0.5,"lyric":"B4"},{"note":"G4","duration":0.5,"lyric":"G4"},{"note":"A4","duration":0.5,"lyric":"A4"},{"note":"E4","duration":0.5,"lyric":"E4"},{"note":"F4","duration":0.5,"lyric":"F4"},{"note":"E4","duration":0.5,"lyric":"E4"}]},
      {"id":"SHT-04","songId":"SNG-04","title":"Bèo Dạt Mây Trôi (Zero-Gravity Pad)","bpm":84,"sequence":[{"note":"D4","duration":0.5,"lyric":"D4"},{"note":"G4","duration":0.5,"lyric":"G4"},{"note":"A4","duration":0.5,"lyric":"A4"},{"note":"B4","duration":0.5,"lyric":"B4"},{"note":"A4","duration":0.5,"lyric":"A4"},{"note":"G4","duration":0.5,"lyric":"G4"},{"note":"E4","duration":0.5,"lyric":"E4"},{"note":"D4","duration":0.5,"lyric":"D4"}]},
      {"id":"SHT-05","songId":"SNG-05","title":"Quantum Supernova Drop","bpm":145,"sequence":[{"note":"F4","duration":0.5,"lyric":"F4"},{"note":"A4","duration":0.5,"lyric":"A4"},{"note":"C5","duration":0.5,"lyric":"C5"},{"note":"D5","duration":0.5,"lyric":"D5"},{"note":"C5","duration":0.5,"lyric":"C5"},{"note":"A4","duration":0.5,"lyric":"A4"},{"note":"G4","duration":0.5,"lyric":"G4"},{"note":"C5","duration":0.5,"lyric":"C5"},{"note":"E4","duration":0.5,"lyric":"E4"},{"note":"F4","duration":0.5,"lyric":"F4"}]}
    ],
    listeningExams: [
      {"id":"EXM-01","title":"Nhận diện Quãng Hòa Thanh Cơ Bản (Synth Lead)","level":"Cơ bản","targetBpm":100,"timeSignature":"4/4","questions":[{"qId":"Q1","prompt":"Nghe chuỗi 2 nốt sau và xác định tên quãng:","notes":["C4","E4"],"options":["Quãng 2 Trưởng (C4 - D4)","Quãng 3 Trưởng (C4 - E4)","Quãng 4 Đúng (C4 - F4)","Quãng 5 Đúng (C4 - G4)"],"correctIndex":1,"explanation":"Từ Đô (C4 - 261.6Hz) lên Mi (E4 - 329.6Hz) cách nhau 2 cung, tạo thành Quãng 3 Trưởng mang âm hưởng tươi sáng."},{"qId":"Q2","prompt":"Xác định quãng nền đặc trưng của nhạc Space Synth:","notes":["C4","G4"],"options":["Quãng 3 Thứ","Quãng 4 Đúng","Quãng 5 Đúng (C4 - G4)","Quãng 8 Đúng"],"correctIndex":2,"explanation":"Đô (C4) lên Son (G4) là Quãng 5 Đúng (3.5 cung) — tạo cảm giác không gian rộng mở, vững chãi."},{"qId":"Q3","prompt":"Nghe cao độ đơn lẻ và chọn đúng nốt chuẩn quốc tế 440Hz:","notes":["A4"],"options":["Nốt Pha (F4)","Nốt Son (G4)","Nốt La chuẩn (A4 - 440Hz)","Nốt Đô cao (C5)"],"correctIndex":2,"explanation":"A4 có tần số đúng 440Hz là mốc tham chiếu chuẩn cho mọi bộ tổng hợp âm thanh (Synthesizer)."}]},
      {"id":"EXM-02","title":"Giải mã Chuỗi Giai Điệu & Tiết Tấu Cyberpunk 120 BPM","level":"Trung bình","targetBpm":120,"timeSignature":"4/4","questions":[{"qId":"Q1","prompt":"Nghe chuỗi 4 nốt Arpeggio và chọn thứ tự đúng:","notes":["A4","C5","E5","A5"],"options":["C4 - E4 - G4 - C5 (Đô Trưởng)","A4 - C5 - E5 - A5 (La Thứ)","G4 - B4 - D5 - G5 (Son Trưởng)","F4 - A4 - C5 - F5 (Pha Trưởng)"],"correctIndex":1,"explanation":"Chuỗi La - Đô - Mi - La tạo nên hợp âm rải La Thứ (A Minor) đậm chất Cyberpunk."},{"qId":"Q2","prompt":"Hai nốt sau tạo thành quãng mấy?","notes":["C4","C5"],"options":["Quãng 5 Đúng","Quãng 6 Trưởng","Quãng 7 Trưởng","Quãng 8 Đúng (Octave)"],"correctIndex":3,"explanation":"C5 (523.25Hz) có tần số gấp đôi C4 (261.63Hz), tạo nên Quãng 8 Đúng (Octave)."},{"qId":"Q3","prompt":"Giai điệu 3 nốt đi xuống nào vừa phát?","notes":["G4","E4","C4"],"options":["Son - Mi - Đô (G4 - E4 - C4)","La - Pha - Rê (A4 - F4 - D4)","Si - Son - Mi (B4 - G4 - E4)","Đô - Si - La (C5 - B4 - A4)"],"correctIndex":0,"explanation":"Chuỗi đi xuống theo hợp âm Đô trưởng: Son (G4) -> Mi (E4) -> Đô (C4)."}]},
      {"id":"EXM-03","title":"Cảm Thụ Thang Âm Ngũ Cung & Dân Ca Điện Tử","level":"Cơ bản","targetBpm":116,"timeSignature":"2/4","questions":[{"qId":"Q1","prompt":"Nghe chuỗi nốt mở đầu bài Trống Cơm và chọn đúng:","notes":["G4","G4","A4","G4"],"options":["G4 - G4 - A4 - G4","C4 - D4 - E4 - C4","E4 - G4 - A4 - E4","D4 - E4 - G4 - A4"],"correctIndex":0,"explanation":"Chuỗi Son - Son - La - Son là motif mở đầu đặc trưng của dân ca Trống Cơm."},{"qId":"Q2","prompt":"Quãng từ E4 lên G4 là quãng gì?","notes":["E4","G4"],"options":["Quãng 2 Trưởng","Quãng 3 Thứ (E4 - G4)","Quãng 4 Đúng","Quãng 5 Đúng"],"correctIndex":1,"explanation":"Từ Mi (E4) lên Son (G4) cách nhau 1.5 cung, tạo thành Quãng 3 Thứ."}]},
      {"id":"EXM-04","title":"Phân Biệt Quãng 4 Đúng & Quãng 6 Trưởng (Space Pad)","level":"Trung bình","targetBpm":92,"timeSignature":"4/4","questions":[{"qId":"Q1","prompt":"Nghe 2 nốt sau và xác định tên quãng:","notes":["C4","F4"],"options":["Quãng 3 Trưởng","Quãng 4 Đúng (C4 - F4)","Quãng 5 Đúng","Quãng 6 Trưởng"],"correctIndex":1,"explanation":"Từ Đô (C4) lên Pha (F4) cách nhau 2.5 cung, là Quãng 4 Đúng."},{"qId":"Q2","prompt":"Xác định quãng đi lên từ Đô (C4) đến La (A4):","notes":["C4","A4"],"options":["Quãng 5 Đúng","Quãng 6 Trưởng (C4 - A4)","Quãng 7 Thứ","Quãng 8 Đúng"],"correctIndex":1,"explanation":"C4 lên A4 cách nhau 4.5 cung, tạo thành Quãng 6 Trưởng êm ái."}]},
      {"id":"EXM-05","title":"Thử Thách Tốc Độ Cao Future Bass 145 BPM","level":"Nâng cao","targetBpm":145,"timeSignature":"4/4","questions":[{"qId":"Q1","prompt":"Nghe chuỗi hợp âm rải Pha Trưởng và chọn đáp án đúng:","notes":["F4","A4","C5","F5"],"options":["C4 - E4 - G4 - C5","F4 - A4 - C5 - F5","G4 - B4 - D5 - G5","D4 - F4 - A4 - D5"],"correctIndex":1,"explanation":"Chuỗi Pha - La - Đô - Pha là hợp âm rải Pha Trưởng (F Major)."}]}
    ],
    submissions: [
      {"id":"SUB-901","examId":"EXM-01","examTitle":"Nhận diện Quãng Hòa Thanh Cơ Bản (Synth Lead)","studentId":"USR-001","studentName":"Phạm Huy Hoàng","classCode":"CSE122-SYNTH01","pitchScore":9.2,"rhythmScore":8.8,"totalScore":9,"tappedBpm":101,"targetBpm":100,"studentNotes":"Em đã hoàn thành 3/3 câu nghe quãng và gõ nhịp sai số < 15ms.","teacherFeedback":"Tai nghe quãng 3 và quãng 5 rất nhạy! Nhịp 4/4 ổn định, tiếp tục phát huy ở bài 120 BPM.","status":"completed","submittedAt":"2026-12-14 20:15"},
      {"id":"SUB-902","examId":"EXM-02","examTitle":"Giải mã Chuỗi Giai Điệu & Tiết Tấu Cyberpunk 120 BPM","studentId":"USR-002","studentName":"Nguyễn Minh Ánh","classCode":"CSE122-SYNTH01","pitchScore":7.5,"rhythmScore":8,"totalScore":null,"tappedBpm":115,"targetBpm":120,"studentNotes":"Em còn hơi nhầm giữa hợp âm rải La thứ và Pha trưởng, nhờ thầy nhận xét giúp ạ.","teacherFeedback":"","status":"pending","submittedAt":"2026-12-15 21:40"},
      {"id":"SUB-903","examId":"EXM-02","examTitle":"Giải mã Chuỗi Giai Điệu & Tiết Tấu Cyberpunk 120 BPM","studentId":"USR-003","studentName":"Trần Quốc Bảo","classCode":"CSE122-SYNTH02","pitchScore":9.5,"rhythmScore":9.4,"totalScore":null,"tappedBpm":120,"targetBpm":120,"studentNotes":"Đã luyện gõ nhịp đúng 120 BPM và đạt 100% câu hỏi trắc nghiệm cao độ.","teacherFeedback":"","status":"pending","submittedAt":"2026-12-16 09:10"},
      {"id":"SUB-904","examId":"EXM-03","examTitle":"Cảm Thụ Thang Âm Ngũ Cung & Dân Ca Điện Tử","studentId":"USR-001","studentName":"Phạm Huy Hoàng","classCode":"CSE122-SYNTH01","pitchScore":9.6,"rhythmScore":9.1,"totalScore":9.4,"tappedBpm":115,"targetBpm":116,"studentNotes":"Em nhận ra ngay motif Trống Cơm ở câu 1 và giữ nhịp 2/4 khá đều.","teacherFeedback":"Rất tốt! Độ chính xác cao độ đạt 9.6, nhịp 2/4 chắc chắn.","status":"completed","submittedAt":"2026-12-18 14:20"},
      {"id":"SUB-905","examId":"EXM-04","examTitle":"Phân Biệt Quãng 4 Đúng & Quãng 6 Trưởng (Space Pad)","studentId":"USR-002","studentName":"Nguyễn Minh Ánh","classCode":"CSE122-SYNTH01","pitchScore":6.5,"rhythmScore":7.0,"totalScore":6.8,"tappedBpm":86,"targetBpm":92,"studentNotes":"Em bị nhầm giữa Quãng 4 Đúng và Quãng 5 Đúng khi nghe trên Space Pad.","teacherFeedback":"Em cần nghe lại sự khác biệt giữa C4-F4 và C4-G4 trên Phòng đàn rồi làm lại bài này nhé.","status":"rejected","submittedAt":"2026-12-19 19:05"}
    ],
    feedbacks: [
      {"id":"FDB-01","senderName":"Hoàng Nam (Khách)","email":"nam.music@gmail.com","songSuggestion":"See Tình - Cyber Synthwave Remix","genre":"Dân Ca Điện Tử (Viettronica)","message":"Mong hệ thống bổ sung bản nhạc số bài See Tình phối theo phong cách Synthwave để luyện đọc nốt ngũ cung hiện đại!","status":"pending","createdAt":"2026-12-14"},
      {"id":"FDB-02","senderName":"Thu Hà (SV Âm nhạc)","email":"thuha.edu@tlu.edu.vn","songSuggestion":"Canon in D (Future Arpeggio)","genre":"Synthwave & Retrowave","message":"Rất thích bàn phím Canvas của web! Đề xuất thêm bài Canon in D tốc độ 90 BPM cho người mới.","status":"approved","createdAt":"2026-12-12"},
      {"id":"FDB-03","senderName":"Minh Tuấn (Khách)","email":"tuan.audio@gmail.com","songSuggestion":"Faded - Alan Walker (Ambient Pad)","genre":"Ambient Space Pad","message":"Đề xuất thêm bản phối chậm 90 BPM của bài Faded để người mới tập làm quen với quãng 8.","status":"pending","createdAt":"2026-12-18"},
      {"id":"FDB-04","senderName":"Lan Anh (SV Sư phạm Nhạc)","email":"lananh.music@edu.vn","songSuggestion":"Lý Cây Bông (Viettronica)","genre":"Dân Ca Điện Tử (Viettronica)","message":"Thêm bài dân ca Nam Bộ vào thư viện sẽ giúp học sinh tiểu học hứng thú hơn khi học thang âm ngũ cung.","status":"approved","createdAt":"2026-12-20"},
      {"id":"FDB-05","senderName":"Quốc Việt (Khách)","email":"viet.synth@gmail.com","songSuggestion":"Midnight City (Retrowave Lead)","genre":"Synthwave & Retrowave","message":"Mong có thêm đoạn riff mở đầu của Midnight City để luyện ngón trên bàn phím Canvas.","status":"pending","createdAt":"2026-12-22"}
    ],
    notifications: [
      {"id":"NTF-01","title":"Bài tập nghe SUB-901 đã được chấm điểm!","content":"ThS. Lê Thanh Tùng đã chấm 9.0 điểm cho bài Nhận diện Quãng Hòa Thanh Cơ Bản kèm nhận xét chi tiết.","type":"success","role":"student","read":false,"time":"15 phút trước","userId":"USR-001"},
      {"id":"NTF-02","title":"2 bài nộp luyện nghe mới đang chờ chấm","content":"Học viên Nguyễn Minh Ánh và Trần Quốc Bảo vừa nộp kết quả bài Giải mã Chuỗi Giai Điệu 120 BPM.","type":"warning","role":"teacher","read":false,"time":"1 giờ trước"},
      {"id":"NTF-03","title":"Nâng cấp Synth Audio Engine v2.6","content":"Bổ sung bộ dao động Supersaw Lead và Khuông nhạc Hologram chiếu từng bước trên màn hình Note Piano.","type":"info","role":"all","read":true,"time":"Hôm qua"},
      {"id":"NTF-04","title":"Đề xuất bài hát Lý Cây Bông đã được duyệt","content":"Quản trị viên đã phê duyệt đề xuất FDB-04 và chuyển giáo viên biên soạn bản nhạc số.","type":"info","role":"teacher","read":false,"time":"2 giờ trước"},
      {"id":"NTF-05","title":"Đã cập nhật mẫu âm Grand Piano Yamaha C5","content":"Phòng đàn hỗ trợ giữ hợp âm nhiều phím cùng lúc bằng bàn phím máy tính.","type":"success","role":"all","read":false,"time":"Hôm nay"}
    ],
    practiceLogs: [
      {"id":"LOG-001","studentId":"USR-001","title":"Luyện gam Đô Trưởng (C4 → C5)","notes":["C4","D4","E4","F4","G4","A4","B4","C5"],"preset":"grand-piano","createdAt":"2026-12-20 19:30"},
      {"id":"LOG-002","studentId":"USR-001","title":"Tập hợp âm rải Neon Horizon","notes":["C4","E4","G4","B4","C5","G4","E4"],"preset":"cyber-lead","createdAt":"2026-12-21 20:15"},
      {"id":"LOG-003","studentId":"USR-002","title":"Làm quen 5 nốt Ngũ Cung","notes":["C4","D4","E4","G4","A4"],"preset":"space-pad","createdAt":"2026-12-22 15:40"},
      {"id":"LOG-004","studentId":"USR-003","title":"Chạy ngón La Thứ Cyberpunk","notes":["A4","C5","E5","C5","A4","E4"],"preset":"electro-pluck","createdAt":"2026-12-23 21:00"}
    ]
  };

  let initialLoad;
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function readSaved() {
    try {
      return JSON.parse(localStorage.getItem(DB_KEY));
    } catch {
      return null;
    }
  }

  function syncSheet(db, song) {
    let sheet = db.sheetNotes.find((entry) => entry.songId === song.id);
    if (!sheet) {
      sheet = { id: song.sheetId || newId(db.sheetNotes, 'SHT'), songId: song.id, sequence: [] };
      db.sheetNotes.push(sheet);
    }
    song.sheetId = sheet.id;
    sheet.title = song.title;
    sheet.bpm = song.bpm;
    sheet.sequence = song.notes.map((note, position) => {
      const old = sheet.sequence[position];
      return old?.note === note ? old : { note, duration: 0.5, lyric: note };
    });
  }

  function prepare(db) {
    db.practiceLogs ||= [];
    for (const log of db.practiceLogs) log.studentId ||= 'USR-001';
    for (const song of db.songs) {
      const genre = db.genres.find((entry) => entry.name === song.genreName) ||
        db.genres.find((entry) => entry.id === song.genreId);
      if (genre) {
        song.genreId = genre.id;
        song.genreName = genre.name;
      }
      syncSheet(db, song);
    }
    return db;
  }

  let inFlightSync = null;
  let lastSyncAt = 0;

  function refreshLiveSessionUI() {
    if (localStorage.getItem(SESSION_KEY) && !sessionUser()) {
      logout();
      if (location.pathname.includes('/pages/')) location.reload();
      return;
    }
    window.MelodUI?.refreshBadge();
    const u = sessionUser();
    if (!u || u.role === 'visitor') return;
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    document.querySelectorAll('.user-name-text').forEach((el) => { el.textContent = u.fullName; });
    document.querySelectorAll('.hud-topbar .avatar-circle').forEach((el) => { el.textContent = u.avatar || 'ME'; });
    setTxt('welcomeTitle', `Chào ${u.fullName}!`);
    setTxt('stXp', (u.xp ?? 0).toLocaleString('vi-VN'));
    setTxt('stPitch', (u.pitchAccuracy ?? 0) + '%');
    setTxt('stRhythm', (u.rhythmAccuracy ?? 0) + '%');
    setTxt('pfPitch', (u.pitchAccuracy ?? 0) + '%');
    setTxt('pfRhythm', (u.rhythmAccuracy ?? 0) + '%');
    const pBar = document.getElementById('pfPitchBar');
    if (pBar) pBar.style.width = (u.pitchAccuracy ?? 0) + '%';
    const rBar = document.getElementById('pfRhythmBar');
    if (rBar) rBar.style.width = (u.rhythmAccuracy ?? 0) + '%';
  }

  function applyCloudDB(db) {
    const prepared = prepare(db);
    localStorage.setItem(DB_KEY, JSON.stringify(prepared));
    refreshLiveSessionUI();
    return prepared;
  }

  function syncCloud(force = false) {
    const now = Date.now();
    if (!force && lastSyncAt && now - lastSyncAt < 400 && readSaved()) {
      return Promise.resolve(readSaved());
    }
    if (inFlightSync) return inFlightSync;
    inFlightSync = (async () => {
      try {
        const res = await fetch(CLOUD_URL, { cache: 'no-store' });
        if (!res.ok) return null;
        const body = await res.json();
        if (body && body.ok && body.db) {
          lastSyncAt = Date.now();
          return applyCloudDB(body.db);
        }
      } catch {
        return null;
      } finally {
        inFlightSync = null;
      }
      return null;
    })();
    return inFlightSync;
  }

  async function cloudPost(payload) {
    let res;
    try {
      res = await fetch(CLOUD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch {
      return { offline: true };
    }
    let body = null;
    try {
      body = await res.json();
    } catch {
      return { offline: true };
    }
    if (!res.ok || !body?.ok) {
      throw new Error(body?.error || 'Không thể đồng bộ dữ liệu lên máy chủ.');
    }
    if (body.db) {
      lastSyncAt = Date.now();
      applyCloudDB(body.db);
    }
    return body;
  }

  function initDB() {
    if (initialLoad) return initialLoad;
    initialLoad = (async () => {
      const cloud = await syncCloud(true);
      if (cloud) return;
      let db = readSaved();
      if (!db && location.protocol !== 'file:') {
        try {
          const response = await fetch(BASE_PATH + '/db.json', { cache: 'no-store' });
          if (response.ok) db = await response.json();
        } catch {
          db = null;
        }
      }
      const records = prepare(readSaved() || db || clone(FALLBACK_DB));
      localStorage.setItem(DB_KEY, JSON.stringify(records));
    })();
    return initialLoad;
  }

  function newId(list, prefix) {
    const maxId = list.reduce((max, entry) => Math.max(max, Number(entry.id.split('-').pop()) || 0), 0);
    let counter = maxId + 1;
    while (list.some((entry) => entry.id === prefix + '-' + String(counter).padStart(3, '0'))) counter++;
    return prefix + '-' + String(counter).padStart(3, '0');
  }

  function getSimState() {
    const state = localStorage.getItem(SIM_STATE_KEY);
    return ['loading', 'empty', 'error'].includes(state) ? state : 'normal';
  }
  function setSimState(state) {
    localStorage.setItem(SIM_STATE_KEY, state);
  }

  // Phiên mẫu cũ không phải là phiên đăng nhập.
  function setCurrentUser(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id, role: user.role }));
  }
  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }
  function sessionUser() {
    let session;
    try {
      session = JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
    if (!session) return null;
    if (session.id === guest.id && session.role === guest.role) return guest;
    const user = (readSaved() || FALLBACK_DB).users.find((entry) =>
      entry.id === session.id && entry.role === session.role && entry.status === 'active');
    if (!user) return null;
    const { credential, ...profile } = user;
    return profile;
  }
  function getCurrentUser() {
    return sessionUser() || guest;
  }
  function enterGuest() {
    if (!sessionUser()) setCurrentUser(guest);
  }
  window.addEventListener('storage', (event) => {
    if (event.key === SESSION_KEY || event.key === null ||
        (event.key === DB_KEY && localStorage.getItem(SESSION_KEY) && !sessionUser())) location.reload();
  });

  function audience(db, user) {
    return db.notifications.filter((note) => (!note.userId || note.userId === user.id) &&
      (note.role === user.role || note.role === 'all')).map((note) => ({
        ...note, read: note.read || note.readBy?.includes(user.id) || false
      }));
  }

  async function getAll(entity) {
    const mode = getSimState();
    await delay(mode === 'loading' ? 2200 : 80);
    if (mode === 'error') throw new Error('Lỗi API mô phỏng. Tắt giả lập để tải lại dữ liệu.');
    if (mode === 'empty') return [];
    const synced = await syncCloud();
    if (!synced) await initDB();
    const db = readSaved() || clone(FALLBACK_DB);
    const user = getCurrentUser();
    if (['users','submissions','practiceLogs','listeningExams','sheetNotes','notifications'].includes(entity) &&
        (!sessionUser() || (user.role === 'visitor' && entity !== 'notifications'))) return [];
    if (entity === 'users' && user.role === 'student') return [user];
    if (entity === 'notifications') return audience(db, user);
    if (entity === 'practiceLogs' || (entity === 'submissions' && user.role === 'student')) {
      return db[entity].filter((item) => item.studentId === user.id);
    }
    if (entity === 'users') return db.users.map(({credential, ...profile}) => profile);
    if (entity === 'songs' && !location.pathname.includes('/teacher-') && !location.pathname.includes('/admin-')) {
      const enabled = new Set(db.genres.filter((genre) => genre.status === 'active').map((genre) => genre.id));
      return db.songs.filter((song) => song.status === 'active' && enabled.has(song.genreId));
    }
    return db[entity] || [];
  }

  function notify(db, role, title, content, userId) {
    const time = new Date().toLocaleString('vi-VN');
    db.notifications.unshift({ id: newId(db.notifications,'NTF'), title, content, role, userId, time, read:false });
  }

  function updateProgress(db, studentId) {
    const student = db.users.find((user) => user.id === studentId);
    if (!student) return;
    const results = db.submissions.filter((item) => item.studentId === studentId && item.status === 'completed');
    for (const skill of ['pitch','rhythm']) {
      const sum = results.reduce((total, result) => total + result[skill + 'Score'], 0);
      student[skill + 'Accuracy'] = results.length ? Math.round(sum * 10 / results.length) : 0;
    }
  }

  function validate(db, entity, item, previous) {
    const duplicate = (key) => db[entity].some((entry) => entry.id !== item.id &&
      String(entry[key]).trim().toLowerCase() === String(item[key]).trim().toLowerCase());
    if (entity === 'users') {
      if (duplicate('email')) throw new Error('Email đã được dùng cho một tài khoản khác.');
      if (previous?.id === getCurrentUser().id && (item.status !== 'active' || item.role !== previous.role)) {
        throw new Error('Không thể tự khóa hoặc đổi vai trò của tài khoản đang dùng.');
      }
    }
    if (entity === 'genres' && (duplicate('name') || duplicate('code'))) {
      throw new Error('Tên hoặc mã thể loại đã tồn tại.');
    }
    if (entity === 'songs') {
      const genre = db.genres.find((entry) => entry.name === item.genreName);
      if (!genre || (genre.status !== 'active' && item.genreName !== previous?.genreName)) {
        throw new Error('Hãy chọn một thể loại đang hoạt động.');
      }
      item.genreId = genre.id;
    }
    if (entity === 'submissions' && previous && getCurrentUser().role === 'student' &&
      (previous.studentId !== getCurrentUser().id || previous.status !== 'pending')) {
      throw new Error('Chỉ có thể sửa ghi chú của bài đang chờ chấm.');
    }
  }

  async function save(entity, payload, id, prefix, registration = false) {
    if (getSimState() !== 'normal' && getSimState() !== 'loading') {
      throw new Error('Chuyển về trạng thái Chuẩn trước khi lưu dữ liệu.');
    }
    if (!registration) {
      const currentSession = sessionUser();
      const remote = await cloudPost({
        action: 'save',
        entity,
        payload,
        id: id || null,
        prefix: prefix || 'ID',
        actorId: currentSession?.id || null,
        actorRole: currentSession?.role || null
      });
      if (!remote.offline) return remote.record;
    }
    await initDB();
    const db = readSaved();
    const list = db[entity];
    const position = id ? list.findIndex((entry) => entry.id === id) : -1;
    if (id && position < 0) throw new Error('Bản ghi không còn tồn tại. Hãy tải lại trang.');
    const previous = list[position];
    const user = getCurrentUser();
    const ownProfile = entity === 'users' && user.role !== 'visitor' && id === user.id &&
      Object.keys(payload).every(key => ['fullName','email','classCode','avatar'].includes(key));
    const allowed = registration || ownProfile ||
      (entity === 'users' && user.role === 'admin') ||
      (entity === 'genres' && user.role === 'admin') ||
      (entity === 'feedbacks' && (id ? user.role === 'admin' : sessionUser())) ||
      (['lessons','songs'].includes(entity) && user.role === 'teacher') ||
      (entity === 'practiceLogs' && user.role === 'student' && !id) ||
      (entity === 'submissions' && (id ? user.role === 'teacher' ||
        (user.role === 'student' && Object.keys(payload).every(key => key === 'studentNotes')) :
        user.role === 'student' && payload.studentId === user.id && payload.status === 'pending')) ||
      (entity === 'notifications' && id && sessionUser() && audience(db,user).some(note => note.id === id)
        && Object.keys(payload).every(key => key === 'read'));
    if (!allowed) throw new Error('Tài khoản không có quyền thực hiện thao tác này.');
    const item = { ...previous, ...payload, id: id || newId(list, prefix) };
    validate(db, entity, item, previous);
    if (entity === 'notifications' && payload.read) {
      item.read = previous.read;
      item.readBy = [...new Set([...(previous.readBy || []), user.id])];
    }
    if (previous) list[position] = item;
    else list.unshift(item);
    if (entity === 'songs') syncSheet(db, item);
    if (entity === 'genres' && previous) {
      db.songs.filter((song) => song.genreId === id).forEach((song) => song.genreName = item.name);
    }
    if (entity === 'feedbacks' && !previous) notify(db, 'admin', 'Có đề xuất bài hát mới', item.songSuggestion);
    if (entity === 'practiceLogs') {
      item.studentId = user.id;
      const profile = db.users.find((entry) => entry.id === user.id);
      if (profile) profile.xp = (profile.xp || 0) + 10;
    }
    if (entity === 'submissions') {
      if (!previous) notify(db, 'teacher', item.studentName + ' vừa nộp bài', item.examTitle);
      else if (payload.status) {
        const result = item.status === 'completed' ? 'Đã chấm: ' + item.totalScore + '/10' : 'Cần làm lại';
        notify(db, 'student', result + ' · ' + item.id, item.teacherFeedback, item.studentId);
        updateProgress(db, item.studentId);
      }
    }
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    window.MelodUI?.refreshBadge();
    const { credential, ...record } = item;
    return record;
  }

  async function passwordKey(password, salt) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256',
      salt: encoder.encode(salt), iterations: 600000 }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }

  window.MelodAPI = {
    // Only use the score if it still matches the entire preview.
    songSequence(song) {
      if (!song.id) return song.notes;
      const sheet = (readSaved() || FALLBACK_DB).sheetNotes?.find(row => row.songId === song.id);
      const seq = sheet?.sequence;
      if (!Array.isArray(seq) || seq.length !== song.notes.length ||
          !seq.every((item, i) => item?.note === song.notes[i] &&
            Number.isFinite(item.duration) && item.duration > 0)) return song.notes;
      return seq.map(({ note, duration }) => ({ note, duration }));
    },
    BASE_PATH, getSimState, setSimState, getCurrentUser, sessionUser, logout, enterGuest, getAll,
    async getById(entity, id) {
      return (await getAll(entity)).find((item) => item.id === id) || null;
    },
    create(entity, payload, prefix = 'ID') {
      return save(entity, payload, null, prefix);
    },
    update(entity, id, patch) {
      return save(entity, patch, id);
    },
    hasUnread() {
      return audience(readSaved() || FALLBACK_DB, getCurrentUser()).some((note) => !note.read);
    },
    async register(payload, password) {
      if (getSimState() !== 'normal' && getSimState() !== 'loading') {
        throw new Error('Chuyển về trạng thái Chuẩn trước khi lưu dữ liệu.');
      }
      const remote = await cloudPost({ action: 'register', payload, password });
      if (!remote.offline) {
        setCurrentUser(remote.user);
        return remote.user;
      }
      if (!crypto.subtle) throw new Error('Mở bằng localhost hoặc HTTPS để tạo tài khoản thử.');
      const salt = crypto.randomUUID();
      const credential = { salt, hash: await passwordKey(password, salt) };
      const created = await save('users', { ...payload, role: 'student', status: 'active', credential }, null, 'USR', true);
      setCurrentUser(created);
      return created;
    },
    async login(email, password) {
      const remote = await cloudPost({ action: 'login', email, password });
      if (!remote.offline) {
        setCurrentUser(remote.user);
        return getCurrentUser();
      }
      await initDB();
      const account = readSaved().users.find((entry) => entry.email.toLowerCase() === email.toLowerCase());
      if (!account) throw new Error('Không có tài khoản này. Hãy đăng ký trước.');
      if (account.status !== 'active') throw new Error('Tài khoản đã bị lưu trữ.');
      const credential = account.credential;
      const valid = credential ? credential.hash === await passwordKey(password, credential.salt) : password === 'melodedu2099';
      if (!valid) throw new Error('Mật khẩu không đúng.');
      setCurrentUser(account);
      return getCurrentUser();
    },
    async resetDB() {
      if (getCurrentUser().role !== 'admin') throw new Error('Chỉ quản trị viên được đặt lại dữ liệu.');
      const currentSession = sessionUser();
      const remote = await cloudPost({ action: 'reset', actorId: currentSession?.id, actorRole: currentSession?.role });
      logout();
      setSimState('normal');
      if (remote.offline) {
        localStorage.removeItem(DB_KEY);
        initialLoad = null;
        await initDB();
      }
    }
  };
  window.addEventListener('focus', () => { syncCloud(true); });
  initDB();
})();
