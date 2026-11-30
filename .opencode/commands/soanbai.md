---
description: Tạo trọn gói bài giảng tương tác và bộ bài tập tiếng Anh từ A-Z cho học sinh Thái (Lớp 11) hoặc Nam Việt (Lớp 12) theo quy chuẩn Thầy Thức.
---
# Command: /soanbai
Mục đích: Lệnh tự động tạo trọn gói bài giảng tương tác và bộ bài tập tiếng Anh từ A-Z cho học sinh Thái (Lớp 11) hoặc Nam Việt (Lớp 12) theo quy chuẩn Thầy Thức.

## Input Parameters:
$ARGUMENTS
(Cú pháp hỗ trợ: `/soanbai [tên học sinh: thai | nam_viet] [ngày học: YYYY-MM-DD] [tên bài học / Unit] [mode?: BOTH | EXERCISE_ONLY | LECTURE_ONLY]`)

---

## QUY TRÌNH THỰC THI CHI TIẾT

### Bước 1: Nhận diện học sinh, Chế độ (Mode) & Khai thác tài liệu PDF nguồn
1. Phân loại đối tượng & chế độ:
   - **Thái (Lớp 11):**
     - Username: `thai` (ID: `9208f557-3288-442e-accf-15fc8c763e68`)
     - Subject: `ENG_11` (ID: `f36e3e6b-46e2-4839-a2e8-8a78ff88a9a0`)
     - Mục tiêu: 8.5+ Giữa kì & THPT. Bỏ Phonetics, tập trung nâng cao Từ vựng & Ngữ pháp.
     - **Tài liệu PDF SGK chuẩn:** `PDF_of_documents/SGK – Tiếng Anh 11 – Chương trình mới.pdf`
   - **Nam Việt (Lớp 12):**
     - Username: `nam_viet` (ID: `d76bd9d6-6cf5-409c-847b-b0e5c07a0876`)
     - Subject: `ENG_12` (ID: `a15d4b19-412a-4bff-acd5-86714381b7af`)
     - Mục tiêu: 7+ THPT Quốc Gia. Luôn đưa các câu hỏi TỪ VỰNG lên đầu trong đề trắc nghiệm.
     - **Tài liệu PDF SGK chuẩn:** `PDF_of_documents/tieng-anh-12-global-success.pdf` và `PDF_of_documents/tieng-anh-12-global-success-sbt.pdf`
   - Teacher ID: `dc62e5df-2344-4785-b058-b95f5dbe0983` (Thầy Thức).
   - **3 Chế độ linh hoạt (mặc định `BOTH`):**
     - `BOTH`: Trọn gói Bài giảng (hỗ trợ tùy chọn Card Markdown rút gọn khi đã có Interactive Web Studio) + Web Studio + 60–100 câu bài tập.
     - `EXERCISE_ONLY`: Chỉ tạo bộ đề ôn tập/giải đề 60–100 câu (ví dụ tổng ôn HKI/HKII) kèm ghi chú hướng dẫn ngắn trong `learning_units`.
     - `LECTURE_ONLY`: Chỉ tạo Bài giảng + Interactive Web Studio, không tạo đề kiểm tra tính điểm.

2. **Công cụ trích xuất & nghiên cứu tài liệu (TUYỆT ĐỐI KHÔNG đọc file .md truyền vào):**
   - **Dùng `pdftotext` & Fallback `pdftoppm` + Vision:** Trích xuất nhanh văn bản các trang/Unit trong file PDF tại `PDF_of_documents/`:
     `pdftotext -f <trang_dau> -l <trang_cuoi> PDF_of_documents/<file_sgk>.pdf -`
     Nếu PDF là bản Scan (ra trang trắng/rỗng) hoặc trang SGK có bảng biểu, hộp hội thoại, infographic dạng ảnh, bắt buộc xuất PNG bằng `pdftoppm -png -r 150 -f <trang_dau> -l <trang_cuoi> PDF_of_documents/<file_sgk>.pdf /tmp/opencode/page` rồi dùng `read` đọc trực tiếp ảnh PNG.
   - **Dùng MCPs (`firecrawl`, WebSearch):** Tra cứu các bài đọc tin tức quốc tế (BBC, The Guardian, National Geographic) và đề thi chuẩn nhằm lấy ngữ liệu thời sự cho bài đọc hiểu và ví dụ thực tế.
   - **Giới hạn nội dung đúng với bài học, không quá khó:** Bám sát chương trình bài học của SGK và mục tiêu điểm số của từng bạn, không đánh đố vượt quá xa trình độ.
   - **Dùng `pandoc`:** Khi Thầy yêu cầu in đề phát cho học sinh làm trên giấy, xuất đề bài ra file Word `.docx`:
     `pandoc de_kiem_tra.md -o de_kiem_tra.docx`

### Bước 2: Xây dựng bài giảng Ngữ pháp kĩ càng & Đa tầng (Grammar Compendium)
- Phân tích cặn kẽ bản chất cơ chế ngữ pháp, công thức logic, quy tắc hòa hợp $S - V - O$.
- Mỗi cấu trúc/cụm từ có **tối thiểu 2–3 ví dụ song ngữ thực chiến** bám sát chủ đề Unit, có phân tích thành phần câu.
- Cảnh báo bẫy thi nâng cao mục tiêu 8.5+ (bẫy danh từ số nhiều chèn giữa, bẫy giới từ "TO" đi với V-ing, bẫy thì hoàn thành trước, bẫy bị động).
- **Tích hợp bài tập nhanh vận dụng ngay (Quick Check Drills):**
  - **Trên Card Markdown:** Dưới mỗi chuyên đề có 3–4 câu trắc nghiệm/điền từ/viết lại câu kèm khung [Đáp án & Giải thích chi tiết].
  - **Trong Web Studio:** Nhúng module tương tác **Interactive Quick Quiz Widget** vào trực tiếp từng Accordion chuyên đề trong `data.js` & `app.js` (học sinh click chọn A, B, C, D ➔ đổi màu xanh/đỏ tức thì, phát âm thanh feedback và trượt mở box giải thích chi tiết).

### Bước 3: Thiết kế Phòng học tương tác (Web Studio - Dùng Shared Engine) - CHỈ GỒM 2 PHẦN
1. **KHÔNG viết lại `style.css` và `app.js`!** Tái sử dụng trực tiếp bộ khung dùng chung tại `/lectures/_shared/eng-studio/` (`style.css`, `app.js`, `template.html`).
2. Với mỗi bài mới tại `frontend/public/lectures/<slug>/`, **CHỈ tạo đúng 2 file**:
   - `index.html` (~100–215 dòng copy/chỉnh từ `frontend/public/lectures/_shared/eng-studio/template.html`, link `/lectures/_shared/eng-studio/style.css` và `/lectures/_shared/eng-studio/app.js`).
   - `data.js` (< 400 dòng, khai báo `window.LECTURE_DATA = { meta, vocabGroups?, vocabList, grammarModules }` gồm từ vựng + ngữ pháp + Quick Check `drills`).
3. **Chỉ giữ lại đúng 2 phần, tuyệt đối bỏ các phần 3, 4, 5, 6:**
   - **Phần 1. Flashcard 3D (2 Chiều):**
     + *Chức năng 1 (Anh ➔ Việt):* Hiện từ tiếng Anh, IPA, audio phát âm 🔊, giấu tiếng Việt ở mặt sau.
     + *Chức năng 2 (Việt ➔ Anh):* Hiện nghĩa tiếng Việt, giấu từ tiếng Anh, IPA ở mặt sau.
     + Hỗ trợ chế độ xem Luyện từng thẻ (Deck) và Lưới thẻ (Grid), phím tắt bàn phím (<kbd>Space</kbd>, <kbd>←</kbd> <kbd>→</kbd>, <kbd>P</kbd>, <kbd>F</kbd>, <kbd>1</kbd>, <kbd>2</kbd>) và xem toàn màn hình (Fullscreen).
   - **Phần 2. Lý Thuyết & xx Từ Vựng Cốt Lõi:**
     + Bảng tra cứu từ vựng có thanh tìm kiếm nhanh, nút lọc nhóm, audio Web Speech API, IPA, từ loại, nghĩa tiếng Việt, Collocation và ví dụ song ngữ.
     + Chuyên đề ngữ pháp: Lý thuyết chi tiết kèm widget bài tập nhanh (Interactive Quick Quiz Drills) đổi màu chấm điểm xanh/đỏ tức thì, phát âm thanh feedback và trượt mở box giải thích.
   - **BỎ HOÀN TOÀN CÁC PHẦN 3, 4, 5, 6:** Tuyệt đối không tạo phần 3 (Collocation Game/Odd One Out), 4 (Word Family Tree/Open Cloze), 5 (Active Recall) và 6 (Writing).
   - **Giao diện:** Chuẩn Light Theme (trắng/xám sáng, thanh lịch, hiện đại, không dùng nền tối).

### Bước 4: Biên soạn bộ câu hỏi trắc nghiệm (60 - 100 câu) theo 6 quy tắc vàng & Chia Worker Song Song
1. **Sử dụng từ vựng bài học:** Tất cả câu hỏi phải sử dụng từ vựng của phần bài giảng Unit đang học.
2. **Tối thiểu 2 từ vựng Unit trong 4 phương án:** Các câu hỏi từ vựng, phần đáp án A, B, C, D **bắt buộc có tối thiểu 2 từ vựng của Unit đang học** (để tránh học sinh khoanh lụi dựa vào 1 từ vựng mới học duy nhất).
3. **Chống trùng lặp đáp án đúng liên tiếp:** **Đáp án đúng của các câu hỏi kế nhau phải khác nhau** (ví dụ 2 câu hỏi kế nhau không thể đều có đáp án đúng là "mass media").
4. **Luôn có đúng 10 câu hỏi chia từ loại (Word Formation):** Trong bộ đề luôn luôn có đúng 10 câu hỏi dành cho dạng chia từ loại: cho 4 dạng Danh từ, Tính từ, Trạng từ, Động từ của cùng một gốc từ trong 4 đáp án A, B, C, D để học sinh chọn.
5. **Từ vựng ngữ cảnh cơ bản nhất có thể (CRITICAL - Basic Context Words):** Vì học sinh khá yếu mảng từ vựng, **ngoài các từ vựng học trong Unit**, tất cả các từ ngữ dùng trong câu hỏi (câu dẫn, đáp án nhiễu) **phải dùng từ cơ bản, quen thuộc nhất có thể (Basic A1 - A2 / B1)**. Câu văn ngắn gọn, dễ hiểu, tránh các từ ngữ hiếm hay quá khó ngoài Unit.
6. **Chống bẫy đáp án dài nhất (Anti-Longest-Option Bias):** Trong các câu Ngữ pháp, Viết lại câu, Đọc hiểu, độ dài 4 phương án A, B, C, D phải tương đương nhau hoặc phân bổ ngẫu nhiên ngắn/vừa/dài (tỷ lệ đáp án đúng là phương án dài nhất **$\le 30\%$**), triệt tiêu thói quen đoán mò theo câu dài nhất.
- **Bắt buộc chia Worker Song Song & Batch JSON $\le$ 25 câu:**
  - Bắt buộc chia `worker` song song: 1 worker tạo `index.html` + `data.js` (Web Studio); 3–4 worker soạn các batch câu hỏi nhỏ (tối đa **20–25 câu / < 350 dòng** mỗi file `/tmp/opencode/batch_1.json ... batch_4.json`).
  - **Tuyệt đối không viết 60–100 câu trong một lượt `write`** hay nhét thẳng vào file `seed_*.js` khổng lồ.
- **Thứ tự:** Nam Việt (Lớp 12) bắt buộc đưa câu hỏi Từ vựng lên đầu đề.
- **Chuẩn UI Phòng Luyện Tập (`HighSchoolExamStudio`):**
  - Giao diện làm bài của Thái và Nam Việt sử dụng **Editorial Light Exam Theme** (`frontend/src/components/HighSchoolExamStudio.tsx` + `variant="light"` trên `FormattedContent`).
  - Luôn gắn `section_name` (hoặc `sectionName`) trong `question_payload` để UI gom nhóm **Section Navigator Pills** cho đề 60–100 câu.
  - Với bài Đọc hiểu / Đọc điền khuyết / Thông báo / Tờ rơi: đặt đoạn văn trong `question_payload.passage` hoặc tách với câu hỏi bằng `\n\n**Question X:**` để UI tự động tách **2 cột (Bài đọc bên trái có nút `A-/A/A+` + Câu hỏi & 4 đáp án bên phải)**.
  - Hỗ trợ đa dạng `MULTIPLE_CHOICE` và `FILL_IN_BLANK` (kèm `accepted_answers`).
  - **Bắt buộc đúng tên key JSON cho UI:** `question_payload` gồm `{ content_markdown, section_name, passage?, options?, correct_option_id?, accepted_answers? }`; `grading_key_payload` gồm `{ correct_option_id?, accepted_answers?, explanation_markdown }` (**đúng tên trường `explanation_markdown`** để UI hiển thị giải thích tức thì!).

### Bước 5: Quality Gate & Seed Dùng Chung Vào Database
1. **Kiểm tra Quality Gate tự động:**
   Chạy lệnh kiểm tra trước khi seed:
   ```bash
   node backend/scripts/lib/quality_gate.js --profile=eng --expected-count=<N> /tmp/opencode/batch_*.json
   ```
   (Kiểm tra: đủ 10 câu Word Formation, 0 cặp trùng đáp án liên tiếp, tỷ lệ đáp án dài nhất $\le 30\%$, tổng điểm `10.00`, đủ `explanation_markdown`).
2. **Nạp dữ liệu vào Database bằng Seed Script dùng chung:**
   Chuẩn bị file `/tmp/opencode/meta.json` chứa metadata (studentUsername, subjectCode, assignedDate, unitTitle, mode...) rồi chạy:
   ```bash
   node backend/scripts/lib/seed_from_json.js --meta=/tmp/opencode/meta.json --profile=eng /tmp/opencode/batch_*.json
   ```
   (Bỏ qua batch files nếu `mode === 'LECTURE_ONLY'`).

### Bước 6: Kiểm tra Static JS, Build & Push Production
1. Kiểm tra cú pháp static JS trong Web Studio:
   ```bash
   node --check frontend/public/lectures/<slug>/data.js
   ```
2. Kiểm tra build frontend: `npm --prefix frontend run build`
3. Commit và push lên nhánh `main`:
   ```bash
   git add frontend/public/lectures/ .agents/ .opencode/ .claude/
   git commit -m "feat(english): add lecture and assessment for <học sinh> <ngày>"
   git push origin main
   ```
4. Báo cáo kết quả: Đường link bài giảng trực tiếp, số lượng câu hỏi và trạng thái deploy Vercel.
