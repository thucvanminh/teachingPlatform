---
name: keithley-math
description: >-
  End-to-end curriculum and practice generator for student Keithley Lake (Grade 7 Math / MATH_7)
  under Thầy Thức. Generates 100% English ultra-minimalist distraction-free lessons (ADHD-friendly
  45-60s micro-step cards, 2-hour sessions split into 5-question sprints) from PDF_of_documents,
  KaTeX formulas, Academic Light vector SVG diagrams, anti-longest-option balance, _shared/math7-lab/
  studios, quality gate, automated database seeding, and Vercel git sync.
  Use when the user asks to create math lessons, homework, or exercise cards for Keithley, e.g.
  "tạo bài tập toán cho keithley", "soạn bài học toán lớp 7 cho keithley", "tạo mission toán cho keithley".
---

# Quy Trình Tạo Bài Giảng & Bài Tập Toán Lớp 7 Cho Keithley Lake (Thầy Thức)

Kỹ năng này hướng dẫn thực hiện trọn gói quy trình tạo bài giảng và nhiệm vụ luyện tập toán học (`daily_student_assignments`) cho học sinh **Keithley Lake** (Lớp 7 - Chương trình Toán chuẩn quốc tế 100% Tiếng Anh, chủ đề vũ trụ).

---

## 1. Hồ Sơ Học Sinh & Định Danh Hệ Thống

| Thực thể | Tên / Mã | ID trong Hệ thống | Vai trò & Mục tiêu |
| :--- | :--- | :--- | :--- |
| **Học sinh** | **Keithley Lake** (`keithley`) | `4745136c-bd25-4f45-a488-9f00f2121b70` | Grade 7 Math & Chem 9 • 100% English • Ultra-Minimalist ADHD Focus UI |
| **Giáo viên** | **Thầy Thức** (`teacher`) | `dc62e5df-2344-4785-b058-b95f5dbe0983` | Tutor • Soạn đề, dạy kèm 2 giờ và chấm bài |
| **Môn học** | **Toán 7** (`MATH_7`) | `e89cc834-99d0-40b7-ab5e-0a0838d273c4` | SGK Toán 7 Cánh Diều / Kết Nối Tri Thức bản chuẩn quốc tế |
| **File PDF SGK chuẩn** | `PDF_of_documents/sach-giao-khoa-toan-7-tap-1-ket-noi-tri-thuc-voi-cuoc-song.pdf` | Thư mục `PDF_of_documents/` ở gốc dự án | Toàn văn SGK Toán 7 Kết Nối Tri Thức Tập 1 |

### Công Cụ Xử Lý Dữ Liệu & Tài Liệu Nguồn:
> [!IMPORTANT]
> **Tuyệt đối KHÔNG đọc file `.md` hay `.txt` truyền vào nữa.** Dữ liệu bài học được trích xuất trực tiếp từ file PDF SGK Toán 7 tại `PDF_of_documents/`, kết hợp nghiên cứu qua MCPs.
- **`pdftotext`:** Trích xuất nhanh văn bản bài học & bài tập từ file PDF SGK Toán 7:
  `pdftotext -f <trang_dau> -l <trang_cuoi> PDF_of_documents/sach-giao-khoa-toan-7-tap-1-ket-noi-tri-thuc-voi-cuoc-song.pdf -`
- **Vision `read` & `pdftoppm`:** Nếu trang SGK chứa sơ đồ hình học, dùng `pdftoppm -png -r 150` xuất ảnh và dùng công cụ `read` để lập trình lại thành vector SVG chuẩn xác.
- **MCP `firecrawl` / WebSearch:** Tra cứu thêm các bài toán thực tế quốc tế (NASA/Space missions, quỹ đạo vệ tinh) liên quan đến bài học để lồng ghép cốt truyện không gian.
- **Giới hạn nội dung đúng với bài học, không quá khó:** Bám sát chuẩn kiến thức kỹ năng của SGK Toán 7, tránh đưa các định lý quá cao siêu ngoài chương trình.
- **`pandoc`:** Xuất phiếu bài tập hoặc đề thi ra file Word `.docx` khi Thầy cần bản in:
  `pandoc mission_math7.md -o mission_math7.docx`

---

## 2. 5 Trụ Cột Vàng Bắt Buộc (The 5 Golden Pillars)

> [!IMPORTANT]
> Mọi bài học và đề toán tạo cho Keithley Lake **BẮT BUỘC** tuân thủ nghiêm ngặt 5 tiêu chuẩn sau:

### Trụ cột 1: 100% Pure English Immersion (Không tiếng Việt)
- **Tuyệt đối không đính kèm từ tiếng Việt** trong ngoặc đơn ở đề bài, các phương án hay lời giải (ví dụ: dùng `adjacent angles`, `linear pair`, `vertical opposite angles`, `angle bisector` thay vì `(kề nhau)`, `(kề bù)`, `(đối đỉnh)`).
- Toàn bộ giao diện học sinh từ Trang Đăng nhập, Thanh Điều Hướng, Bảng điều khiển, Phòng làm bài, Đồng hồ đếm giờ, Hộp thoại xác nhận đến Bảng kết quả đều hiển thị 100% Tiếng Anh.

### Trụ cột 2: Giao Diện Tối Giản (Ultra-Minimalist Focus) & Cấu Trúc Chia Chặng 5 Câu (Buổi Học 2 Giờ)
- **QUY TẮC BẮT BUỘC (KHÔNG CHỦ ĐỀ VŨ TRỤ):** Tuyệt đối **KHÔNG** dùng chủ đề vũ trụ, phi hành gia, hành tinh (*Mercury Orbit*, *Astronaut*, *Telemetry*, *Sector*). Toàn bộ bài giảng và đề bài sử dụng phong cách **tối giản tối đa (Warm Paper `#FAF9F6` + thẻ `#FFFFFF`)** cho học sinh có nhịp tập trung < 1 phút.
- **Câu hỏi Direct-to-Core ngắn gọn ($\le 2$ dòng):** Nhảy thẳng vào trọng tâm bài toán (ví dụ: *"In $\triangle ABC$, $\widehat{A} = 112^\circ$ and $\widehat{B} = 34^\circ$. Calculate $\widehat{C}$."*), in đậm dữ kiện số/góc để mắt bé quét nhanh trong 3 giây.
- **Chia chặng 5 câu (`Part 1` $\to$ `Part 5/6`):** Bộ đề cho buổi dạy **2 giờ (120 phút)** gồm **25–30 câu** chia đều theo từng chặng **5 câu** (`sectionName`: `Part 1: Core Definitions`, `Part 2: Basic Angles`, `Part 3: Equations`, `Part 4: Applications`, `Part 5: Proofs`, `Part 6: Review`). Sau mỗi 5 câu, phòng làm bài tự động hiển thị màn hình nghỉ vươn vai 30 giây.
- Mỗi câu hỏi tích hợp đồng hồ **60 giây mặc định (1-Minute Sprint Timer)** kèm nút `+30s`, `Pause`, `Reset`.

### Trụ cột 3: Đồ Họa Vector SVG Sắc Nét & Generator Hàng Loạt
- **Tuyệt đối không dùng ký tự bàn phím để vẽ hình** (`---+---`, `\ /`, `x | y`).
- Mỗi bài toán hình học có hình vẽ minh họa phải được thiết kế thành file vector SVG chuyên dụng đặt tại:
  `frontend/public/images/geometry/<slug_ten_hinh>.svg`
- Chèn vào đề bài bằng cú pháp Markdown:
  ```markdown
  ![Figure: Description of Intersecting Vectors](/images/geometry/<slug_ten_hinh>.svg)
  ```
- **Generator hàng loạt cho $\ge 4$ hình:** Nếu cần vẽ từ 4 hình SVG trở lên, **bắt buộc viết 1 script generator** (sử dụng template/helper) rồi kiểm tra tự động bằng `node scripts/verify-svg.js` và dùng công cụ `read` thẩm định ảnh PNG xuất ra thay vì viết tay rời rạc từng file SVG.

### Trụ cột 4: Chuẩn KaTeX & Độ Tương Phản Cao (High Contrast)
- Toàn bộ công thức và góc phải dùng chuẩn LaTeX: `\widehat{AOB}`, `180^\circ`, `\perp`, `\parallel`, `\dfrac{a}{b}`.
- Cấu hình KaTeX luôn sử dụng `output: 'html'` để **triệt tiêu hoàn toàn lỗi lặp ký tự MathML** (`A O B ^ AOB`).
- Toàn bộ câu hỏi hiển thị với màu chữ trắng sáng có bóng đổ `text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]`.

### Trụ cột 5: Cân Bằng Phương Án Trắc Nghiệm & Chống Bẫy Đáp Án Dài Nhất (Anti-Longest-Option Bias)
> [!CAUTION]
> **Quy tắc sư phạm tối thượng:** Trong các câu trắc nghiệm lý thuyết hoặc định lý hình học, **tuyệt đối không được để đáp án dài nhất luôn luôn là đáp án đúng!**
> - Các phương án A, B, C, D phải được diễn đạt súc tích với **độ dài tương đương nhau**.
> - Đáp án đúng phải được phân bổ cân bằng và ngẫu nhiên (lúc là câu ngắn, lúc là câu trung bình, lúc là câu dài), tỷ lệ đáp án đúng là phương án dài nhất **$\le 30\%$**, triệt tiêu thói quen học sinh đoán mò theo "mẹo câu dài nhất" thay vì suy luận toán học.
> - **Không trùng lặp liên tiếp:** Đáp án đúng của các câu MCQ kế tiếp nhau phải khác nhau.
> - **BẮT BUỘC:** Trong `question_payload` có `"correct_option_id"` (kích hoạt Buzzer/Chime/rung giật) và trong `grading_key_payload` có `"explanation_markdown"`.
- Đề thi gồm 3 dạng câu hỏi đan xen:
  1. **`MULTIPLE_CHOICE` (Trắc nghiệm 4 lựa chọn):** Chiếm ~70%, 4 đáp án A, B, C, D rõ ràng, cân đối.
  2. **`FILL_IN_BLANK` (Điền số đo góc):** Học sinh tự gõ giá trị số (ví dụ: `132` hoặc `72°`).
  3. **`ESSAY_UPLOAD` (Tự luận hình học & Nộp ảnh vở):** Học sinh gõ từng bước suy luận hình học hoặc đính kèm ảnh chụp bài giải trong vở.

### Web Studio (Khi Bài Có Lecture Web) — Tái Sử Dụng `_shared/math7-lab/` (Micro-Step Cards)
- **KHÔNG viết lại `style.css`, KaTeX assets hay core engine.**
- Thiết kế bài giảng theo chuẩn **45–60s Micro-Step Cards** (dùng `stations[].steps = [ { title, html, onMount }, ... ]`): mỗi thẻ chỉ chứa **1 ý chính ($\le 35$ từ) + 1 hình SVG nền sáng (Academic Light) hoặc slider + 1 câu Quick Check 1-chạm** ngay bên dưới. Tuyệt đối tránh đổ bảng dài hoặc 3–4 khối lý thuyết lên cùng một màn hình.
- Tại `frontend/public/lectures/math7-<slug>/`, **CHỈ tạo 2 file ngắn**:
  1. `index.html` (~40–50 dòng từ `frontend/public/lectures/_shared/math7-lab/template.html`).
  2. `app.js` (< 300 dòng, khai báo `window.MATH7_LESSON = { meta, explanations, stations }` dùng `steps` để hiển thị từng bước gọn gàng).

---

## 3. Quy Trình Thực Hiện Từng Bước (A-Z Workflow)

```text
[Bước 1: Trích Xuất Dữ Liệu SGK Toán 7 Từ PDF_of_documents/ & Nghiên Cứu MCPs]
       ↓
[Bước 2: Thiết Kế File Vector SVG (Script Generator nếu >= 4 hình & verify-svg.js)]
       ↓
[Bước 3: Web Studio Tái Sử Dụng _shared/math7-lab/ (Nếu Có Bài Giảng Web)]
       ↓
[Bước 4: Soạn Payload JSON Chia 2 Worker Song Song (batch_1.json, batch_2.json)]
       ↓
[Bước 5: Chạy Quality Gate (quality_gate.js --profile=math7)]
       ↓
[Bước 6: Nạp Tự Động Vào Database Dùng Chung (seed_from_json.js)]
       ↓
[Bước 7: Kiểm Tra Static JS, Build Kiểm Tra & Push Lên GitHub / Deploy Vercel]
```

### Bước 1: Khai Thác Tài Liệu SGK Toán 7
1. Đọc trực tiếp file PDF tại `PDF_of_documents/sach-giao-khoa-toan-7-tap-1-ket-noi-tri-thuc-voi-cuoc-song.pdf` bằng `pdftotext`.
2. Xác định phạm vi bài học (ví dụ: *Bài 8: Góc ở vị trí đặc biệt. Tia phân giác* hoặc *Bài 9: Hai đường thẳng song song*).
3. Lập dàn ý 25 - 30 câu hỏi phủ khắp 8 Trạm Hành Tinh. Tra cứu thêm qua WebSearch / Firecrawl để bổ sung ngữ cảnh không gian thực tế, **đảm bảo kiến thức đúng bài học và vừa sức**.

### Bước 2: Thiết Kế File Vector SVG Hình Học
1. Tạo file `.svg` trong thư mục `frontend/public/images/geometry/`.
2. Áp dụng chuẩn thiết kế **Academic Light Theme** (tối giản cho trẻ ADHD): kích thước `viewBox="0 0 540 320"`, nền trắng/kem nhạt `#FFFFFF` hoặc `#FAF9F6`, nét đậm `#0F172A`, điểm nhấn `#2563EB` / `#059669`, nhãn góc rõ ràng, không hiệu ứng glow neon.
3. Nếu cần vẽ $\ge 4$ hình SVG, **viết 1 script generator** và chạy `node scripts/verify-svg.js` + `read` ảnh PNG xuất ra.

### Bước 3: Web Studio Tái Sử Dụng `_shared/math7-lab/` (Nếu Có Bài Giảng Web)
- Dùng `frontend/public/lectures/_shared/math7-lab/template.html` tạo `index.html` (~40 dòng).
- Viết `app.js` (< 300 dòng) định nghĩa `window.MATH7_LESSON`.
- Không viết lại CSS, KaTeX hay lab-core.js.

### Bước 4: Soạn Payload JSON Chia 2 Worker Song Song
1. Chia 2 `worker` soạn thảo 25 - 30 câu hỏi theo 8 Trạm Hành Tinh:
   - Worker 1: Q1–Q15 ra `/tmp/opencode/batch_1.json` (< 350 dòng).
   - Worker 2: Q16–Q30 ra `/tmp/opencode/batch_2.json` (< 350 dòng).
   - Metadata bài học ra `/tmp/opencode/meta.json`.
2. **Kiểm tra độ dài đáp án trắc nghiệm:** Tỷ lệ đáp án dài nhất $\le 30\%$, không trùng đáp án liên tiếp giữa các câu MCQ.

### Bước 5: Chạy Quality Gate
Kiểm tra tự động trước khi nạp DB:
```bash
node backend/scripts/lib/quality_gate.js --profile=math7 --expected-count=<N> /tmp/opencode/batch_*.json
```
*(Xác nhận: 0 tiếng Việt, tồn tại mọi file ảnh `/images/...` trên đĩa, tỷ lệ đáp án dài nhất $\le 30\%$, không trùng liên tiếp, tổng điểm 10.00, đủ `correct_option_id` và `explanation_markdown`).*

### Bước 6: Nạp Tự Động Vào Database Dùng Chung
Chạy script seed dùng chung:
```bash
node backend/scripts/lib/seed_from_json.js --meta=/tmp/opencode/meta.json --profile=math7 /tmp/opencode/batch_*.json
```

### Bước 7: Kiểm Tra Static JS, Build & Push Git
1. Nếu có Web Studio: `node --check frontend/public/lectures/math7-<slug>/app.js`
2. `npm --prefix frontend run build`
3. `git add frontend/ .agents/ .opencode/ .claude/`
4. `git commit -m "feat(math7): add mission for Keithley Lake on <date>"`
5. `git push origin main`
