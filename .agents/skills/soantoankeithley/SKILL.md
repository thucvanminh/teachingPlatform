---
name: soantoankeithley
description: >-
  Lệnh nhanh (/soantoan hoặc /soantoankeithley) tạo trọn gói bài giảng và bộ bài tập Toán lớp 7
  cho bạn Keithley Lake theo quy chuẩn Thầy Thức (100% tiếng Anh, chủ đề vũ trụ, đọc PDF_of_documents,
  vẽ vector SVG, KaTeX chuẩn, chống bẫy đáp án dài nhất, quality gate, nạp database và push Vercel).
---

# Lệnh Nhanh Soạn Bài Toán Keithley Lake (/soantoan, /soantoankeithley)

Khi người dùng gõ `/soantoankeithley` hoặc `/soantoan [ngày] [bài học]`:

Thực hiện quy trình tạo bài giảng và bài tập toán theo đúng hướng dẫn chuẩn tại:
👉 [keithley-math](../keithley-math/SKILL.md)

### Các bước thực thi tự động:
1. **Khai thác tài liệu nguồn (KHÔNG đọc file .md truyền vào):**
   - **Quy ước số trang & Kiểm tra đọc thử PDF:**
     + Các số trang người dùng mention trong prompt là **số trang của file PDF** (KHÔNG phải số trang in trên sách, không tự ý cộng/trừ bù trang).
     + **Trước khi thực hiện:** Hãy thử đọc 1–2 trang PDF đầu tiên trong khoảng được yêu cầu xem có lấy được dữ liệu gì không (bằng `pdftotext` hoặc `pdftoppm` + `read`). Nếu không lấy được dữ liệu, **dừng lại ngay và báo cho người dùng**.
   - Đọc trực tiếp file PDF SGK Toán 7 trong thư mục `PDF_of_documents/` ở thư mục gốc của dự án:
     `PDF_of_documents/sach-giao-khoa-toan-7-tap-1-ket-noi-tri-thuc-voi-cuoc-song.pdf`
   - Dùng `pdftotext -f <trang_dau> -l <trang_cuoi>` để trích xuất lý thuyết và bài tập.
   - Nếu có hình vẽ hình học trong SGK, xuất ảnh bằng `pdftoppm` và dùng `read` để lập trình lại file vector SVG chuẩn xác.
   - Dùng **MCPs (Firecrawl, WebSearch)** để tra cứu các ứng dụng thực tế về vũ trụ, cơ học không gian, viễn thám liên quan đến bài học.
   - **Giới hạn nội dung đúng với bài học, không quá khó:** Bám sát chuẩn SGK Toán 7.
2. **Thiết kế hình ảnh Vector SVG (Generator nếu $\ge 4$ hình):**
   - Vẽ hình học bằng file SVG tại `frontend/public/images/geometry/` (tuyệt đối không dùng ký tự ASCII art).
   - Nếu cần vẽ $\ge 4$ hình SVG, **viết 1 script generator** (dùng template/helper) rồi kiểm tra bằng `node scripts/verify-svg.js` + `read` ảnh PNG xuất ra thay vì viết tay rời rạc.
3. **Web Studio (Khi bài có lecture web) — Tái sử dụng `_shared/math7-lab/`:**
   - Đọc `frontend/public/lectures/_shared/math7-lab/template.html` và `lab-core.js` trước khi viết.
   - Tại `frontend/public/lectures/math7-<slug>/`, tạo đúng 2 file:
     + `index.html` (~40–50 dòng từ `template.html`, link `/lectures/_shared/math7-lab/style.css`, `/lectures/_shared/math7-lab/katex/`, `/lectures/_shared/math7-lab/lab-core.js`).
     + `app.js` (< 300 dòng, khai báo `window.MATH7_LESSON = { ... }`).
4. **Soạn bài 100% Pure English (Đi thẳng vào trọng tâm câu hỏi) & Worker Song Song:**
   - **QUY TẮC VIẾT CÂU HỎI (BẮT BUỘC):** Giao diện và tiêu đề trạm giữ phong cách vũ trụ, **nhưng nội dung từng câu hỏi PHẢI nhảy thẳng vào trọng tâm bài toán** (ví dụ: *"In $\triangle ABC$, $\widehat{A} = 112^\circ$..."*, *"Given $\triangle PQR = \triangle STU$..."*). **TUYỆT ĐỐI KHÔNG** viết lời dẫn truyện/nhập vai vũ trụ rườm rà trong đề câu hỏi (cấm kiểu *"Astronaut Keithley finds triangle ABC..."*, *"A solar probe near Mercury plots..."*, *"Mars Outpost sensors scan..."*).
   - Chia 2 worker song song qua `invoke_subagent` (`Model: 'inherit'` — dùng Gemini 4 Hydrogen Low, không dùng `3.8 flash` hay model/account khác) để soạn 25–30 câu theo 8 Trạm Hành Tinh trong Hệ Mặt Trời (Mercury $\to$ Neptune), thời lượng 90-120 phút:
     + Worker 1: Q1–Q15 ra `/tmp/opencode/batch_1.json` (< 350 dòng).
     + Worker 2: Q16–Q30 ra `/tmp/opencode/batch_2.json` (< 350 dòng).
     + Metadata bài học ra `/tmp/opencode/meta.json`.
   - **Chống bẫy đáp án dài nhất:** Trong các câu trắc nghiệm lý thuyết, **không phải lúc nào đáp án dài nhất cũng là đáp án đúng** (4 phương án A, B, C, D phải có độ dài tương đương hoặc đáp án đúng phân bổ đều ngắn/vừa/dài, tỷ lệ đáp án dài nhất $\le 30\%$, không trùng đáp án liên tiếp).
   - **BẮT BUỘC:** Có `correct_option_id` trong `question_payload` và `explanation_markdown` trong `grading_key_payload`.
5. **Quality Gate & Nạp Database Dùng Chung:**
   - Chạy `node backend/scripts/lib/quality_gate.js --profile=math7 --expected-count=<N> /tmp/opencode/batch_*.json` (kiểm tra 0 tiếng Việt, tồn tại mọi file ảnh `/images/...` trên đĩa, tỷ lệ đáp án dài nhất $\le 30\%$, không trùng liên tiếp, tổng điểm 10.00, đủ `correct_option_id` + `explanation_markdown`).
   - Nạp DB: `node backend/scripts/lib/seed_from_json.js --meta=/tmp/opencode/meta.json --profile=math7 /tmp/opencode/batch_*.json`.
6. **Cổng Kiểm Tra Giao Diện (Red/Green Gate), Build & Push Git:**
   - Nếu có Web Studio, chạy verifier bắt buộc (phải exit `0` trước khi commit):
     ```bash
     node backend/scripts/lib/verify_lecture_studio.js frontend/public/lectures/math7-<slug>
     ```
   - Kiểm tra build Next.js: `npm --prefix frontend run build`.
   - Commit & push lên `main` để Vercel cập nhật file ảnh và bài học tức thì.
