---
description: Tạo trọn gói bài giảng và bộ bài tập Toán lớp 7 cho học sinh Keithley Lake theo quy chuẩn Thầy Thức.
---
# Command: /soantoankeithley
Mục đích: Lệnh tạo trọn gói bài giảng và bộ bài tập Toán lớp 7 cho học sinh Keithley Lake theo quy chuẩn Thầy Thức (100% tiếng Anh, chủ đề vũ trụ, đọc PDF_of_documents, vẽ vector SVG, chống bẫy đáp án dài nhất).

## Input Parameters:
$ARGUMENTS
(Cú pháp hỗ trợ: `/soantoankeithley [ngày học: YYYY-MM-DD] [tên bài học / chuyên đề hình học/đại số]`)

---

## QUY TRÌNH THỰC THI CHI TIẾT

### Bước 1: Thông tin học sinh & Khai thác tài liệu PDF nguồn
- Học sinh: **Keithley Lake** (`keithley` - ID: `4745136c-bd25-4f45-a488-9f00f2121b70`)
- Giáo viên: **Thầy Thức** (`teacher` - ID: `dc62e5df-2344-4785-b058-b95f5dbe0983`)
- Môn học: **Toán 7** (`MATH_7` - ID: `b1cfb82f-fa75-47eb-ba05-7281f6d3fdf2`)
- **Tài liệu PDF SGK chuẩn (KHÔNG đọc file .md truyền vào):**
  `PDF_of_documents/sach-giao-khoa-toan-7-tap-1-ket-noi-tri-thuc-voi-cuoc-song.pdf`

### Công cụ xử lý & nghiên cứu tài liệu:
- **`pdftotext`:** Đọc trích xuất nhanh bài tập và lý thuyết theo trang từ SGK Toán 7:
  `pdftotext -f <trang_dau> -l <trang_cuoi> PDF_of_documents/sach-giao-khoa-toan-7-tap-1-ket-noi-tri-thuc-voi-cuoc-song.pdf -`
- **Vision `read` & `pdftoppm`:** Dùng `pdftoppm` xuất ảnh và `read` trực tiếp khi cần quan sát sơ đồ hình học gốc trong PDF để vẽ lại thành vector SVG chuẩn xác.
- **MCP `firecrawl` / WebSearch:** Tra cứu thêm các bài toán ứng dụng viễn thám, quỹ đạo vệ tinh thực tế phù hợp chủ đề vũ trụ.
- **Giới hạn nội dung đúng với bài học, không quá khó:** Bám sát chuẩn kiến thức SGK Toán 7, tuyệt đối không ra đề vượt quá xa kiến thức hay đánh đố quá mức.
- **`pandoc`:** Xuất phiếu bài tập/đề toán ra file Word `.docx` khi Thầy cần bản in:
  `pandoc mission_toan7.md -o mission_toan7.docx`

### Bước 2: 5 Trụ cột vàng BẮT BUỘC, Web Studio & Worker Song Song
1. **100% Pure English Immersion:** Tuyệt đối không có bất kỳ từ tiếng Việt nào trong ngoặc đơn (VD: dùng `adjacent angles`, `linear pair`, `vertical opposite angles`, `angle bisector` thay vì kẹp chữ tiếng Việt).
2. **Cosmic Space Mission:** Đề bài gồm 25-30 câu hỏi trải dài qua 8 Trạm Hành Tinh trong Hệ Mặt Trời (Mercury $\to$ Neptune), thời lượng 90-120 phút.
3. **KaTeX Toán học chuẩn:** Không dùng ký tự lạ hay MathML thô, cấu hình chuẩn KaTeX cho công thức toán, số đo góc $\widehat{xOy}$, số hữu tỉ, phương trình (luôn dùng `output: 'html'`).
4. **Đồ họa Vector SVG sắc nét & Generator hàng loạt:**
   - Nếu bài học liên quan đến Hình học, **BẮT BUỘC vẽ file SVG chuẩn** và lưu vào `frontend/public/images/geometry/` (tuyệt đối không dùng ASCII art thô sơ).
   - Nếu cần vẽ $\ge 4$ hình SVG trong `frontend/public/images/geometry/`, **viết 1 script generator** (dùng template/helper) rồi kiểm tra tự động bằng `node scripts/verify-svg.js` + `read` ảnh PNG xuất ra thay vì viết tay rời rạc từng file SVG.
5. **Cân bằng phương án trắc nghiệm & Chống bẫy đáp án dài nhất:**
   - **Không phải lúc nào đáp án dài nhất cũng là đáp án đúng!**
   - 4 phương án A, B, C, D phải có độ dài tương đương nhau, hoặc đáp án đúng phân bổ ngẫu nhiên giữa ngắn, vừa, dài (tỷ lệ đáp án đúng là phương án dài nhất $\le 30\%$).
   - Không để 2 câu liên tiếp có cùng `correct_option_id`.
   - Đầy đủ giải thích khoa học, truyền cảm hứng từ Flight Commander Thầy Thức.
   - **BẮT BUỘC:** Trong `question_payload` có `"correct_option_id"` (kích hoạt Buzzer/Chime/rung giật) và trong `grading_key_payload` có `"explanation_markdown"`.

### Bước 3: Web Studio (Khi bài có lecture web) — Tái sử dụng `_shared/math7-lab/`
- **KHÔNG viết lại `style.css`, KaTeX assets hay station shell engine.**
- Tại `frontend/public/lectures/math7-<slug>/`, **CHỈ tạo 2 file ngắn**:
  1. `index.html` (~40–50 dòng, dựa trên `frontend/public/lectures/_shared/math7-lab/template.html`, link `/lectures/_shared/math7-lab/style.css`, `/lectures/_shared/math7-lab/katex/`, `/lectures/_shared/math7-lab/lab-core.js` và `app.js`).
  2. `app.js` (< 300 dòng, khai báo `window.MATH7_LESSON = { ... }` với metadata và các station nội dung tương tác).

### Bước 4: Worker Song Song, Quality Gate & Seed Dùng Chung
1. **Chia Worker Song Song:** Chia 2 `worker` biên soạn câu hỏi:
   - Worker 1: Q1–Q15 ghi vào `/tmp/opencode/batch_1.json` (< 350 dòng).
   - Worker 2: Q16–Q30 ghi vào `/tmp/opencode/batch_2.json` (< 350 dòng).
   - Tạo file metadata bài học tại `/tmp/opencode/meta.json`.
2. **Quality Gate:** Chạy kiểm tra tự động trước khi nạp DB:
   ```bash
   node backend/scripts/lib/quality_gate.js --profile=math7 --expected-count=<N> /tmp/opencode/batch_*.json
   ```
   *(Kiểm tra: 0 tiếng Việt, tồn tại mọi file ảnh `/images/...` trên đĩa, tỷ lệ đáp án dài nhất $\le 30\%$, không trùng đáp án liên tiếp, tổng điểm 10.00, đủ `correct_option_id` và `explanation_markdown`).*
3. **Nạp Database dùng chung:**
   ```bash
   node backend/scripts/lib/seed_from_json.js --meta=/tmp/opencode/meta.json --profile=math7 /tmp/opencode/batch_*.json
   ```

### Bước 5: Kiểm tra Static JS, Build & Push Production
1. Nếu có Web Studio, kiểm tra cú pháp JS tĩnh: `node --check frontend/public/lectures/math7-<slug>/app.js` (vì `next build` không kiểm tra file tĩnh trong `public/`).
2. Kiểm tra build frontend: `npm --prefix frontend run build`
3. Commit và push lên nhánh `main` để Vercel deploy cập nhật tức thì.
