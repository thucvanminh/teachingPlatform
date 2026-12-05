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
   - **Tái sử dụng Web Studio `_shared/chem9-lab/`:** Đọc `frontend/public/lectures/_shared/chem9-lab/template.html` và `lab-core.js` trước khi viết. Tại `frontend/public/lectures/chem9-<slug>/`, tạo đúng 2 file:
     + `index.html` (~120–180 dòng từ `template.html`, link `/lectures/_shared/chem9-lab/style.css` và `/lectures/_shared/chem9-lab/lab-core.js`; dùng `<div class="callout-box">` dạng block hoặc `<div class="callout-icon">...</div><div>...</div>`).
     + `lesson.js` (< 350 dòng) dùng đúng API `window.ChemLabCore`:
       * `const sfx = new Core.SpaceSoundFX()`
       * `Core.initStarfield()`
       * `Core.initSectorNavigation(onSectorChange, sfx)`
       * `Core.createOrbitalScene('molecule3dCanvasContainer')` $\to$ `{ clearGroup, addAtom, addBond, setAutoRotate, resize }`
       * `Core.initChemQuiz(QUIZ_QUESTIONS, { containerId: 'quizContainer', scoreBadgeId: 'quizScoreBadge', soundFX: sfx })` với mỗi câu `{ q, options: [{ id, text }], correct, exp }`
       * `Core.renderKatexIn(element)`
3. **Biên soạn nội dung 100% Pure English (Đi thẳng vào trọng tâm câu hỏi) & Chia Worker Song Song:**
   - **QUY TẮC VIẾT CÂU HỎI (BẮT BUỘC):** Giao diện và tiêu đề trạm giữ phong cách vũ trụ, **nhưng nội dung từng câu hỏi PHẢI nhảy thẳng vào trọng tâm bài Hóa** (ví dụ: *"Calculate the volume of $\text{H}_2$ gas (at $25^\circ\text{C}, 1\text{ bar}$) produced when $5.6\text{ g}$ of $\text{Fe}$ reacts with excess dilute $\text{HCl}$."*). **TUYỆT ĐỐI KHÔNG** viết lời dẫn truyện/nhập vai vũ trụ rườm rà trong đề câu hỏi (cấm kiểu *"Astronaut Keithley collects a meteorite sample..."*, *"On Mars Outpost, a rover analyzes..."*).
   - Với chế độ `BOTH`, chia song song 3 `worker` qua `invoke_subagent` (`Model: 'inherit'` — dùng Gemini 4 Hydrogen Low, không dùng `3.8 flash` hay model/account khác):
     + **Worker 1:** Đọc `_shared/chem9-lab/template.html` và `lab-core.js`, rồi tạo Web Studio `index.html` + `lesson.js` theo đúng `ChemLabCore` API ở Bước 2.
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
5. **Cổng Kiểm Tra Giao Diện (Red/Green Gate), Build & Push Git:**
   - Nếu có Web Studio, chạy verifier bắt buộc (kiểm tra `node --check`, API `ChemLabCore`, và render thực tế bằng Chromium headless — phải exit `0` trước khi commit):
     ```bash
     node backend/scripts/lib/verify_lecture_studio.js frontend/public/lectures/chem9-<slug>
     ```
   - Build frontend: `npm --prefix frontend run build`
   - Commit & push lên `main` để Vercel cập nhật ngay lập tức.
