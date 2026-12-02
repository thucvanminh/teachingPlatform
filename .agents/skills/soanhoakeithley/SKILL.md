---
name: soanhoakeithley
description: >-
  Lệnh nhanh (/soanhoa hoặc /soanhoakeithley) tạo trọn gói bài giảng và bộ bài tập Hóa học lớp 9
  cho bạn Keithley Lake theo quy chuẩn Thầy Thức (100% tiếng Anh, chủ đề vũ trụ, đọc PDF_of_documents,
  KaTeX hóa học chuẩn, chống bẫy đáp án dài nhất, _shared/chem9-lab/ studios, tương thích buzzer/chime,
  quality gate, nạp database và push Vercel).
---

# Lệnh Nhanh Soạn Bài Hóa Học Keithley Lake (/soanhoa, /soanhoakeithley)

Khi người dùng gõ `/soanhoa`, `/soanhoakeithley`, hoặc gửi yêu cầu như:
- *"tạo bài tập hóa cho keithley bài X"*
- *"soạn bài giảng và bài tập hóa học cho keithley"*
- *"hôm nay chỉ có bài tập / hôm nay có cả bài giảng và bài tập"*

Thực hiện quy trình tạo bài giảng và bài tập Hóa học theo đúng hướng dẫn chuẩn tại:
👉 [keithley-chemistry](../keithley-chemistry/SKILL.md)

### Các bước thực thi tự động:
1. **Khai thác tài liệu nguồn (KHÔNG đọc file .md hay .txt truyền vào):**
   - **Quy ước số trang & Kiểm tra đọc thử PDF:**
     + Các số trang người dùng mention trong prompt là **số trang của file PDF** (KHÔNG phải số trang in trên sách, không tự ý cộng/trừ bù trang).
     + **Trước khi thực hiện:** Hãy thử đọc 1–2 trang PDF đầu tiên trong khoảng được yêu cầu xem có lấy được dữ liệu gì không (bằng `pdftotext` hoặc `pdftoppm` + `read`). Nếu không lấy được dữ liệu, **dừng lại ngay và báo cho người dùng**.
   - Đọc trực tiếp các file PDF trong thư mục `PDF_of_documents/` ở thư mục gốc của dự án:
     + `PDF_of_documents/SGK-KHTN-Lop-9.pdf`
     + `PDF_of_documents/SBT_KHTN_Lop_9.pdf`
   - **Dùng `pdftoppm` + Vision làm đường chính:** Hai file KHTN 9 là bản scan không có text layer (`pdftotext` ra trang trắng). Xuất ảnh PNG `pdftoppm -png -r 150 -f <trang_dau> -l <trang_cuoi> PDF_of_documents/<file.pdf> /tmp/opencode/page` và đọc trực tiếp bằng `read`.
   - Dùng **MCPs (Firecrawl, WebSearch)** để tra cứu các ứng dụng thực tế về điều chế, công nghiệp hóa chất, khai khoáng vũ trụ.
   - **Giới hạn nội dung & Term Scope Guard:** Bám sát chuẩn SGK KHTN 9, không để lọt thuật ngữ vượt cấp (*resol/resite*, *ethylic alcohol*, *copolymer*...); đối chiếu từ điển chuẩn tại `chemistry_standards.md`.
2. **Xác định chế độ (Mode):**
   - Chỉ có bài tập (`EXERCISE_ONLY`): Bộ 25–30 câu hỏi 90 phút qua 8 Phân Khu Hành Tinh.
   - Cả bài giảng và bài tập (`BOTH`): Bài giảng Markdown tóm gọn tối đa kèm link Interactive Web Studio 5 Sector tại `frontend/public/lectures/chem9-<slug>/` (không đưa link HTML vào `lecture_attachments`) + Bộ 25–30 câu hỏi 90 phút.
   - Chỉ có bài giảng (`LECTURE_ONLY`): Flight Briefing Markdown kèm Web Studio tương tác.
   - **Tái sử dụng Web Studio `_shared/chem9-lab/`:** Tuyệt đối **KHÔNG viết lại `style.css` và core JS** (`SpaceSoundFX`, `renderKatexIn`, `initStarfield`, `launchConfetti`, `initSectorNavigation`, `initChemQuiz`, `createOrbitalScene`). Tại `frontend/public/lectures/chem9-<slug>/`, **CHỈ tạo 2 file ngắn**:
     + `index.html` (~120–170 dòng kế thừa từ `_shared/chem9-lab/template.html`, link `/lectures/_shared/chem9-lab/style.css` và `/lectures/_shared/chem9-lab/lab-core.js`).
     + `lesson.js` (< 350 dòng, dùng `window.ChemLabCore` để nạp 3D molecule, simulator, và `QUIZ_QUESTIONS`).
3. **Biên soạn nội dung 100% Pure English (Chủ đề Vũ Trụ) & Chia Worker Song Song:**
   - Với chế độ `BOTH`, chia song song 3 `worker` qua `invoke_subagent` (`Model: 'inherit'` — dùng Gemini 4 Hydrogen Low, không dùng `3.8 flash` hay model/account khác):
     + **Worker 1:** Tạo Web Studio `index.html` + `lesson.js` (dựa trên `_shared/chem9-lab/`).
     + **Worker 2:** Soạn câu hỏi Q1–Q15 xuất ra `/tmp/opencode/batch_1.json` (< 350 dòng, <= 15 câu/batch).
     + **Worker 3:** Soạn câu hỏi Q16–Q30 xuất ra `/tmp/opencode/batch_2.json` (< 350 dòng, <= 15 câu/batch).
   - **Chống bẫy đáp án dài nhất:** Trong các câu hỏi trắc nghiệm lý thuyết, **không phải lúc nào đáp án dài nhất cũng là đáp án đúng** (4 phương án A, B, C, D phải có độ dài tương đương hoặc phân bổ ngẫu nhiên ngắn/vừa/dài, tỷ lệ đáp án dài nhất $\le 30\%$).
   - **BẮT BUỘC:** Có `correct_option_id` trong `question_payload` (để kích hoạt Buzzer, Chime, và animation rung lắc) VÀ `explanation_markdown` trong `grading_key_payload` (để trang `/student/results/[id]` hiển thị giải thích chi tiết).
4. **Quality Gate & Nạp Database Dùng Chung:**
   - Chạy Quality Gate kiểm tra:
     ```bash
     node backend/scripts/lib/quality_gate.js --profile=chem9 --expected-count=<N> /tmp/opencode/batch_*.json
     ```
     *(Tự động thẩm định 0 tiếng Việt, Term Scope Guard, `correct_option_id`, `explanation_markdown`, tỷ lệ đáp án dài nhất $\le 30\%$, không trùng liên tiếp, tổng điểm `10.00`).*
   - Nạp dữ liệu vào DB:
     ```bash
     node backend/scripts/lib/seed_from_json.js --meta=/tmp/opencode/meta.json --profile=chem9 /tmp/opencode/batch_*.json
     ```
     *(Hoặc chạy script seed Prisma tương thích).*
5. **Kiểm tra Giao Diện (BẮT BUỘC), Static JS, Build & Push Git:**
   - **Kiểm tra giao diện Web Studio trước khi hoàn thành:**
     + Đảm bảo `.callout-box` không bị `display: flex` trực tiếp lên text/KaTeX (dùng `display: block` hoặc bọc nội dung trong `<div>` riêng bên cạnh `.callout-icon`), tránh lỗi chữ/công thức bị bẻ cột xuống dòng bừa bãi.
     + Giữ `.katex { white-space: nowrap; }` (mặc định) và `.katex-display { overflow-x: auto; max-width: 100%; }` để công thức không tràn khung.
     + Kiểm tra hiển thị thực tế trên trình duyệt (tất cả 5 Sector) trước khi báo hoàn thành.
   - Nếu có Web Studio, kiểm tra cú pháp JS:
     ```bash
     node --check frontend/public/lectures/chem9-<slug>/lesson.js
     ```
   - Build frontend: `npm --prefix frontend run build`
   - Commit & push lên `main` để Vercel cập nhật ngay lập tức.
