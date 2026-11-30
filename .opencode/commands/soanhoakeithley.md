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
3. `LECTURE_ONLY` (Chỉ bài giảng): Tạo bài giảng Deep Space Flight Briefing kèm Web Studio, không áp lực làm bài tính điểm.

#### Quy chuẩn Web Studio (Mode `BOTH` / `LECTURE_ONLY`) — Tái sử dụng `_shared/chem9-lab/`:
- **KHÔNG viết lại `style.css` và core JS** (`SpaceSoundFX`, `renderKatexIn`, `initStarfield`, `launchConfetti`, `initSectorNavigation`, `initChemQuiz`, `createOrbitalScene`).
- Tại `frontend/public/lectures/chem9-<slug>/`, **CHỈ tạo 2 file ngắn**:
  - `index.html` (~120–170 dòng từ `frontend/public/lectures/_shared/chem9-lab/template.html`, link `/lectures/_shared/chem9-lab/style.css` và `/lectures/_shared/chem9-lab/lab-core.js`).
  - `lesson.js` (< 350 dòng, dùng `window.ChemLabCore` để nạp mô hình phân tử 3D, Reactor/Lab riêng và `QUIZ_QUESTIONS`).

### Bước 3: Tiêu chuẩn nội dung BẮT BUỘC & Chia Worker Song Song
- **100% Tiếng Anh chuẩn Quốc tế:** Tuyệt đối không có tiếng Việt.
- **Chủ đề Vũ Trụ (Cosmic Space Mission):** Ẩn dụ phi thuyền, quặng thiên thạch, 8 Trạm Hành Tinh từ Thủy Tinh (Mercury) đến Hải Vương Tinh (Neptune).
- **KaTeX Hóa học chuẩn xác:** Sử dụng đúng KaTeX render chuẩn (ví dụ: `\text{CH}_3\text{COOH}`, `\text{mol}`, phản ứng hóa học có điều kiện nhiệt độ).
- **Cân bằng phương án trắc nghiệm & Chống bẫy đáp án dài nhất:**
  - **Không phải lúc nào đáp án dài nhất cũng là đáp án đúng!**
  - 4 phương án A, B, C, D phải có độ dài tương đương nhau, hoặc đáp án đúng phân bổ ngẫu nhiên giữa ngắn, vừa, dài (tỷ lệ đáp án đúng là phương án dài nhất $\le 30\%$).
- **Chia Worker Song Song & Batch JSON (<= 15 câu/batch):**
  - Với chế độ `BOTH`, chia song song 3 `worker`:
    - **Worker 1:** Tạo Web Studio `index.html` + `lesson.js` (dựa trên `_shared/chem9-lab/`).
    - **Worker 2:** Soạn câu hỏi Q1–Q15 xuất ra `/tmp/opencode/batch_1.json` (< 350 dòng).
    - **Worker 3:** Soạn câu hỏi Q16–Q30 xuất ra `/tmp/opencode/batch_2.json` (< 350 dòng).
- **ĐẶC BIỆT QUAN TRỌNG:**
  - Trong `question_payload` của từng câu hỏi **BẮT BUỘC** có `"correct_option_id": "<ID_ĐÁP_ÁN_ĐÚNG>"` để kích hoạt Buzzer, Chime và animation rung lắc.
  - Trong `grading_key_payload` của từng câu hỏi **BẮT BUỘC** có `"explanation_markdown"` để trang kết quả `/student/results/[id]` hiển thị giải thích chi tiết.

### Bước 4: Quality Gate & Nạp Dữ Liệu (Prisma Seed) Dùng Chung
1. **Kiểm tra Quality Gate:**
   ```bash
   node backend/scripts/lib/quality_gate.js --profile=chem9 --expected-count=<N> /tmp/opencode/batch_*.json
   ```
   *(Kiểm tra tự động 0 tiếng Việt, Term Scope Guard, `correct_option_id` trong `question_payload`, `explanation_markdown`, tỷ lệ đáp án dài nhất $\le 30\%$, không trùng liên tiếp, tổng điểm `10.00`).*
2. **Nạp dữ liệu vào Database:**
   ```bash
   node backend/scripts/lib/seed_from_json.js --meta=/tmp/opencode/meta.json --profile=chem9 /tmp/opencode/batch_*.json
   ```
   *(Hoặc chạy script seed Prisma tương thích để nạp vào `learning_units`, `daily_student_assignments`, `assessments`, `questions`, `assessment_attempts`).*

### Bước 5: Kiểm tra Static JS, Build & Push Production
1. Nếu có Web Studio, kiểm tra cú pháp JS:
   ```bash
   node --check frontend/public/lectures/chem9-<slug>/lesson.js
   ```
2. Kiểm tra build frontend:
   ```bash
   npm --prefix frontend run build
   ```
3. Commit và push lên nhánh `main` để Vercel deploy cập nhật tức thì.
