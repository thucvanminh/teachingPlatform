---
description: Tạo trọn gói bài giảng và bộ bài tập Hóa học lớp 9 cho học sinh Keithley Lake theo quy chuẩn Thầy Thức.
---
# Command: /soanhoakeithley
Mục đích: Lệnh tạo trọn gói bài giảng và bộ bài tập Hóa học lớp 9 cho học sinh Keithley Lake theo quy chuẩn Thầy Thức (100% tiếng Anh, chủ đề vũ trụ, đọc PDF_of_documents, KaTeX hóa học, chống bẫy đáp án dài nhất, buzzer/chime).

## Input Parameters:
$ARGUMENTS
(Cú pháp hỗ trợ: `/soanhoakeithley [ngày học: YYYY-MM-DD / tên bài học] [mode: EXERCISE_ONLY | BOTH | LECTURE_ONLY]`)

---

## QUY TRÌNH THỰC THI CHI TIẾT

### Bước 1: Thông tin học sinh & Khai thác tài liệu PDF nguồn
- Học sinh: **Keithley Lake** (`keithley` - ID: `4745136c-bd25-4f45-a488-9f00f2121b70`)
- Giáo viên: **Thầy Thức** (`teacher` - ID: `dc62e5df-2344-4785-b058-b95f5dbe0983`)
- Môn học: **Hóa học 9** (`CHEM_9` - ID: `6fc7387b-13b8-4e27-8240-a60c03dc1d51`)
- **Tài liệu PDF SGK & SBT chuẩn (KHÔNG đọc file .md hay .txt truyền vào):**
  - `PDF_of_documents/SGK-KHTN-Lop-9.pdf` (Phần Hóa học)
  - `PDF_of_documents/SBT_KHTN_Lop_9.pdf`

### Công cụ xử lý & nghiên cứu tài liệu:
- **`pdftoppm` + Vision (ĐƯỜNG CHÍNH cho KHTN 9):** Hai file `SGK-KHTN-Lop-9.pdf` và `SBT_KHTN_Lop-9.pdf` là **PDF dạng scan ảnh không có text layer** (`pdftotext` sẽ ra trang trắng). Dùng trực tiếp `pdftoppm -png -r 150 -f <trang_dau> -l <trang_cuoi> PDF_of_documents/<file.pdf> /tmp/opencode/page` rồi đọc trực tiếp bằng `read` (lưu ý trang PDF lệch +1/+2 so với số trang in góc sách).
- **MCP `firecrawl` / WebSearch:** Tra cứu các phản ứng hóa học mở rộng, phương pháp điều chế thực tế, khoáng sản ngoài không gian để làm phong phú bài giảng.
- **Giới hạn nội dung & Term Scope Guard:** Bám sát chuẩn kiến thức KHTN 9, không đưa kiến thức đại học hay thuật ngữ vượt cấp (*resol/resite*, *ethylic alcohol*, *copolymer*...); xem từ điển chuẩn tại `.agents/skills/keithley-chemistry/references/chemistry_standards.md`.
- **`pandoc`:** Xuất phiếu bài tập/nhiệm vụ hóa học ra file Word `.docx` khi Thầy cần bản in:
  `pandoc mission_chem9.md -o mission_chem9.docx`

### Bước 2: Xác định chế độ soạn bài (3 Chế độ)
1. `EXERCISE_ONLY` (Chỉ làm bài tập): Soạn bộ 25-30 câu trắc nghiệm chia 8 Trạm Hành Tinh trong 90 phút.
2. `BOTH` (Cả bài giảng & bài tập): Tóm tắt lý thuyết không gian KaTeX cô đọng trong `learning_units` + Web Studio mô phỏng 5 Sector tại `frontend/public/lectures/chem9-<slug>/` (đặt link trong Markdown, **không** nhét link HTML vào `lecture_attachments`) + Bộ câu hỏi 90 phút.
3. `LECTURE_ONLY` (Chỉ bài giảng): Tạo bài giảng Deep Space Flight Briefing, không áp lực làm bài tính điểm.

### Bước 3: Tiêu chuẩn nội dung BẮT BUỘC & Worker Song Song
- **100% Tiếng Anh chuẩn Quốc tế:** Tuyệt đối không có tiếng Việt.
- **Chủ đề Vũ Trụ (Cosmic Space Mission):** Ẩn dụ phi thuyền, quặng thiên thạch, 8 Trạm Hành Tinh từ Thủy Tinh (Mercury) đến Hải Vương Tinh (Neptune).
- **KaTeX Hóa học chuẩn xác:** Sử dụng đúng KaTeX render chuẩn (ví dụ: `\text{CH}_3\text{COOH}`, `\text{mol}`, phản ứng hóa học có điều kiện nhiệt độ).
- **Cân bằng phương án trắc nghiệm & Chống bẫy đáp án dài nhất:**
  - **Không phải lúc nào đáp án dài nhất cũng là đáp án đúng!**
  - 4 phương án A, B, C, D phải có độ dài tương đương nhau, hoặc đáp án đúng phân bổ ngẫu nhiên giữa ngắn, vừa, dài (tỷ lệ đáp án đúng là phương án dài nhất $\le 30\%$).
- **Worker Song Song & Quality Gate:** Có thể chia song song 3 `worker` (1 worker dựng Web Studio; 2 worker soạn Q1–Q15 và Q16–Q30) rồi chạy script kiểm tra tự động (0 tiếng Việt, tổng điểm `10.00`, chống trùng đáp án liên tiếp, Term Scope Guard) trước khi seed.
- **ĐẶC BIỆT QUAN TRỌNG:**
  - Trong `question_payload` của từng câu hỏi **BẮT BUỘC** có `"correct_option_id": "<ID_ĐÁP_ÁN_ĐÚNG>"` để kích hoạt Buzzer, Chime và animation rung lắc.
  - Trong `grading_key_payload` của từng câu hỏi **BẮT BUỘC** có `"explanation_markdown"` để trang kết quả `/student/results/[id]` hiển thị giải thích chi tiết.

### Bước 4: Nạp dữ liệu vào Database (Prisma Seed)
- Chạy hoặc tạo script nạp dữ liệu (tham khảo `.agents/skills/keithley-chemistry/scripts/seed_keithley_chemistry.js`).
- Seed vào các bảng: `learning_units`, `daily_student_assignments`, `assessments`, `questions`, `assessment_attempts`.

### Bước 5: Kiểm tra Static JS, Build & Push Production
1. Nếu có Web Studio, chạy `node --check frontend/public/lectures/chem9-<slug>/app.js` (vì `next build` không check lỗi JS trong `public/`).
2. Kiểm tra build frontend: `npm --prefix frontend run build`
3. Commit và push lên nhánh `main` để Vercel deploy cập nhật tức thì.
