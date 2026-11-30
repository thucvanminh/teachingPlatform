# Plan: Triển Khai Chi Tiết Từng Task Nhỏ

> **Quy tắc thi công:** Mỗi task dưới đây được thiết kế độc lập, phạm vi nhỏ (`< 350` dòng/lượt ghi), có file đầu vào/đầu ra và lệnh kiểm chứng cụ thể. Có thể giao song song các task không trùng file cho nhiều `worker`.

---

## PHASE 1: Tách Web Studio Dùng Chung (`frontend/public/lectures/_shared/`)

### Task 1.1 — Tạo `_shared/eng-studio/style.css` (Dựa trên `eng11-unit5/style.css`)
- **Mục tiêu:** Sao chép bản CSS mới nhất (`eng11-unit5/style.css`) làm CSS chuẩn dùng chung cho cả Tiếng Anh 11 & 12 (Light Theme, Flashcard 3D 2 chiều, Vocabulary Grid, Grammar Accordion, Interactive Quick Quiz Widget).
- **Input:** `frontend/public/lectures/eng11-unit5/style.css`
- **Output:** `frontend/public/lectures/_shared/eng-studio/style.css`
- **Cách làm:** Copy bằng lệnh shell (không cần model viết lại 2.731 dòng CSS) và rà soát không chứa URL tương đối gãy.
- **Verify:** Kiểm tra file tồn tại, dung lượng khớp bản gốc (`wc -l`).

### Task 1.2 — Tạo `_shared/eng-studio/app.js` (Tổng quát hóa từ `eng11-unit5/app.js`)
- **Mục tiêu:** Tách phần controller JS dùng chung, đọc hoàn toàn từ `window.LECTURE_DATA` (hỗ trợ động `meta`, `vocabGroups`, `vocabList`, `grammarModules`, `drills`).
- **Input:** `frontend/public/lectures/eng11-unit5/app.js`, `frontend/public/lectures/eng12-unit7/app.js`
- **Output:** `frontend/public/lectures/_shared/eng-studio/app.js`
- **Điểm cần chỉnh so với `eng11-unit5/app.js`:**
  1. Đọc `const DATA = window.LECTURE_DATA || LECTURE_DATA;` để tương thích cả 2 kiểu khai báo.
  2. Tự động render các nút filter nhóm từ vựng (`#fcFilterChips`, `#filterButtonGroup`) dựa trên `DATA.vocabGroups` (hoặc suy ra tự động từ `vocabList` nếu không truyền `vocabGroups`) thay vì hardcode 3 nhóm cố định trong HTML.
  3. Tự động điền số lượng từ vào tiêu đề tab (`2. Lý Thuyết & ${vocabList.length} Từ Vựng Cốt Lõi`) và nút lưới (`Lưới ${vocabList.length} Thẻ (Grid)`).
- **Verify:** `node --check frontend/public/lectures/_shared/eng-studio/app.js`

### Task 1.3 — Tạo `_shared/eng-studio/template.html` & Smoke Test
- **Mục tiêu:** Tạo file HTML khung mẫu gọn (`~90–120` dòng) để khi `/soanbai` chạy chỉ cần copy/điền metadata Unit vào các vùng: `#lectureUnitTitle`, `#lectureMetaPill`, `#headerGrammarGrid`, `#footerTeacherNote`, và load `<script src="data.js"></script>` + `<script src="/lectures/_shared/eng-studio/app.js"></script>`.
- **Output:** `frontend/public/lectures/_shared/eng-studio/template.html`
- **Verify:** Kiểm tra đủ 100% DOM ID mà `app.js` truy vấn (`headerGrammarJump`, `fcViewDeckBtn`, `fcViewGridBtn`, `btnModeEnVi`, `btnModeViEn`, `fcFilterChips`, `fcDeckContainer`, `fcProgressFill`, `fcProgressCounter`, `fcFullscreenBtn`, `fcNewTabBtn`, `fcExitFullscreenBtn`, `fcShuffleBtn`, `fcResetOrderBtn`, `fcScene`, `fcCard`, `fcFront`, `fcBack`, `fcPrevBtn`, `fcFlipBtn`, `fcSpeakBtn`, `fcNextBtn`, `fcFloatingBar`, `fcFloatFullscreenBtn`, `fcFloatNewTabBtn`, `fcGridContainer`, `fcGridCountText`, `fcGridFlipAllBtn`, `fcGridResetAllBtn`, `fcGridCards`, `vocabSearchInput`, `filterButtonGroup`, `vocabGrid`, `vocabEmptyState`, `statVocabCount`, `grammarSection`, `btnExpandAllGrammar`, `btnCollapseAllGrammar`, `grammarContainer`).

---

### Task 1.4 — Tạo `_shared/chem9-lab/style.css` (Dựa trên `chem9-lesson32-polymer/style.css`)
- **Mục tiêu:** Lưu bản CSS Cosmic Orbital Lab dùng chung cho mọi bài Hóa 9 mới.
- **Input:** `frontend/public/lectures/chem9-lesson32-polymer/style.css`
- **Output:** `frontend/public/lectures/_shared/chem9-lab/style.css`
- **Cách làm:** Copy bằng lệnh shell, sửa comment header thành Shared Orbital Chemistry Lab Style.
- **Verify:** Kiểm tra file tồn tại (`wc -l`).

### Task 1.5 — Tạo `_shared/chem9-lab/lab-core.js`
- **Mục tiêu:** Tách các module dùng chung trong mọi bài Hóa 9 (~220–280 dòng), tránh viết lại 400+ dòng boilerplate mỗi bài:
  - `class SpaceSoundFX` (`playChime()`, `playBuzzer()`, bind `#soundToggleBtn` / `#soundIcon`)
  - `renderKatexIn(element)` (dùng `renderMathInElement` với delimiters `$$`, `$`)
  - `initStarfield(canvasId = 'starfieldCanvas')`
  - `launchConfetti(canvasId = 'confettiCanvas')`
  - `initSectorNavigation(onSectorChange)` (xử lý `.nav-tab` ↔ `.sector-pane`, hỗ trợ callback khi đổi sector để resize Three.js canvas)
  - `initChemQuiz(questions, { containerId, scoreBadgeId })` (đọc mảng `QUIZ_QUESTIONS` từ file bài học, render 6 câu, phát `playChime`/`playBuzzer`, bật `.quiz-explanation.show`, render KaTeX, bắn confetti khi đạt điểm tuyệt đối)
  - `createOrbitalScene(containerId)` (khởi tạo sẵn Three.js `Scene`, `PerspectiveCamera`, `WebGLRenderer`, `OrbitControls`, `AmbientLight`, `DirectionalLight`, resize listener & animation loop có toggle `autoRotate`, trả về `{ scene, addAtom, addBond, clearGroup }` để bài học mới chỉ cần khai báo tọa độ nguyên tử/liên kết!).
- **Input tham chiếu:** `frontend/public/lectures/chem9-lesson32-polymer/app.js`
- **Output:** `frontend/public/lectures/_shared/chem9-lab/lab-core.js` (expose `window.ChemLabCore`)
- **Verify:** `node --check frontend/public/lectures/_shared/chem9-lab/lab-core.js`

### Task 1.6 — Tạo `_shared/chem9-lab/template.html`
- **Mục tiêu:** Tạo file HTML mẫu chuẩn 5 Sector cho Hóa 9 (nhúng sẵn KaTeX CDN, Three.js r128 CDN, `/lectures/_shared/chem9-lab/style.css`, `/lectures/_shared/chem9-lab/lab-core.js`).
- **Output:** `frontend/public/lectures/_shared/chem9-lab/template.html`
- **Verify:** Đối chiếu đủ ID chuẩn (`starfieldCanvas`, `confettiCanvas`, `soundToggleBtn`, `soundIcon`, `molecule3dCanvasContainer`, `quizContainer`, `quizScoreBadge`).

---

### Task 1.7 — Tạo `_shared/math7-lab/` (Chuẩn hóa Toán 7)
- **Mục tiêu:** Tập trung tài nguyên Toán 7 đang nằm rải rác ở `math7-parallel-lines/` và `math7-lesson13-congruent-triangles/` vào 1 nơi chính thống `_shared/math7-lab/`.
- **Input:**
  - `frontend/public/lectures/math7-parallel-lines/style.css`
  - `frontend/public/lectures/math7-lesson13-congruent-triangles/style.css`
  - `frontend/public/lectures/math7-parallel-lines/katex/`
- **Output:**
  - `frontend/public/lectures/_shared/math7-lab/style.css` (gộp sạch phần base + extension, bỏ trùng lặp)
  - `frontend/public/lectures/_shared/math7-lab/katex/` (copy thư mục KaTeX offline)
  - `frontend/public/lectures/_shared/math7-lab/lab-core.js` (~120 dòng: render stations navigation, Previous/Next footer, keyboard arrows, `renderMathInElement`, SVG/visual card helper đọc từ `window.MATH7_LESSON`)
  - `frontend/public/lectures/_shared/math7-lab/template.html` (~40 dòng)
- **Verify:** `node --check frontend/public/lectures/_shared/math7-lab/lab-core.js`

---

### Task 1.8 — Tạo `_shared/kids-princess/` (Chuẩn hóa bài Bé An Lớp 1)
- **Mục tiêu:** Tách CSS & Engine (SoundFX, Confetti, Tab switcher, Long Division Simulator, Princess Quiz 10–15 câu) ra khỏi file `index.html` 1.120 dòng của Bé An.
- **Input tham chiếu:** `frontend/public/lectures/an-lake-princess-remainder-3011/index.html`
- **Output:**
  - `frontend/public/lectures/_shared/kids-princess/style.css` (~260 dòng)
  - `frontend/public/lectures/_shared/kids-princess/princess-core.js` (~220 dòng, đọc `window.PRINCESS_LESSON = { meta, story, steps, examples, simCases, quizData, parentTips }`)
  - `frontend/public/lectures/_shared/kids-princess/template.html` (~65 dòng)
- **Verify:** `node --check frontend/public/lectures/_shared/kids-princess/princess-core.js`

---

## PHASE 2: Chuẩn Hóa Pipeline Quality Gate & Seed Chung (`backend/scripts/lib/`)

> Mục tiêu: Không viết lại `seed_*.js` 900 dòng mỗi lần soạn bài. Agent/Worker chỉ xuất dữ liệu câu hỏi ra JSON theo batch nhỏ (`<= 25 câu/file`), rồi chạy script kiểm tra & nạp DB có sẵn.

### Task 2.1 — Tạo `backend/scripts/lib/quality_gate.js`
- **Mục tiêu:** Module Node.js dùng chung (~180 dòng) kiểm tra tự động trước khi seed DB, hỗ trợ 4 chế độ `--profile=eng|chem9|math7|math1`:
  1. Kiểm tra tổng số câu hỏi và tổng `points` (`= 10.00` với ENG/CHEM9/MATH7; hoặc `= questions.length` với Bé An).
  2. Kiểm tra **0 cặp câu hỏi liên tiếp trùng `correct_option_id`** (với `MULTIPLE_CHOICE`).
  3. Kiểm tra **Anti-Longest-Option Bias**: tính tỷ lệ câu mà lựa chọn đúng có độ dài ký tự lớn nhất; nếu `> 30%` thì báo lỗi và in ra danh sách câu cần rút gọn/cân bằng lại.
  4. Kiểm tra đủ các field bắt buộc: `question_payload.content_markdown`, `question_payload.correct_option_id`, `grading_key_payload.explanation_markdown`.
  5. Với `eng`: kiểm tra đủ **10 câu Word Formation** (tag hoặc phát hiện 4 lựa chọn cùng gốc từ / `section_name`), và kiểm tra `section_name`.
  6. Với `chem9` & `math7`: regex phát hiện ký tự tiếng Việt có dấu lọt vào đề bài/đáp án/giải thích; với `chem9` kiểm tra danh sách thuật ngữ cấm từ `chemistry_standards.md` (`ethylic alcohol`, `resol`, `resite`, `copolymer`, `stereoregular`, ...).
  7. Với `math7` & `math1`: kiểm tra mọi đường dẫn ảnh `(/images/...)` trong Markdown thực sự tồn tại file trên đĩa tại `frontend/public/...`.
- **Verify:** `node --check backend/scripts/lib/quality_gate.js` + chạy test thử trên 1 bộ JSON cũ (ví dụ `backend/scripts/questions_data_60_30112026.json`).

### Task 2.2 — Tạo `backend/scripts/lib/seed_from_json.js`
- **Mục tiêu:** Script CLI nạp DB đa năng (~170 dòng) thay thế việc viết lại file `seed_*.js` mỗi ngày:
  - Nhận file cấu hình gọn `meta.json` (~30 dòng) + danh sách file câu hỏi `batch_1.json ... batch_n.json` (hoặc `--mode=LECTURE_ONLY|EXERCISE_ONLY|BOTH`).
  - Tự động dọn bài cũ cùng `(student_id, assigned_date)` (xóa theo thứ tự `student_answers` → `assessment_attempts` → `daily_student_assignments`).
  - Gọi `quality_gate.js` trước khi ghi vào PostgreSQL; nếu lỗi gate thì **dừng ngay, không ghi dữ liệu lỗi vào DB**.
  - Tạo đầy đủ `learning_units`, `assessments`, `questions`, `daily_student_assignments`, `assessment_attempts` (`NOT_STARTED`).
- **Verify:** `node --check backend/scripts/lib/seed_from_json.js` + test chế độ `--dry-run` (không ghi DB) trên dữ liệu mẫu.

---

## PHASE 3: Quy Trình Batching & Template Sinh SVG

### Task 3.1 — Chuẩn hóa Script Template cho SVG Bé An (`scripts/generate_kids_svg.js`)
- **Mục tiêu:** Biến script `/tmp/opencode/generate_princess_remainder_3011_svgs.js` thành công cụ tái sử dụng đọc từ file JSON config đơn giản (`title`, `topLabel`, `bottomLabel`, `dividend`, `divisor`, `theme`, `iconType`) và tự chạy `scripts/verify-svg.js` trên toàn bộ file xuất ra.
- **Output:** `scripts/generate_kids_svg.js` (~220 dòng)
- **Verify:** `node --check scripts/generate_kids_svg.js`

### Task 3.2 — Thiết lập Quy tắc Ngưỡng Output Token trong `.opencode/agents/worker.md`
- **Mục tiêu:** Bổ sung quy tắc cứng cho `worker`:
  1. Mỗi lượt `write` không vượt quá **350 dòng** (tối đa **20–25 câu** nếu là JSON câu hỏi).
  2. Nếu đề dài 60–100 câu, mỗi worker chỉ phụ trách 1 batch (`/tmp/opencode/batch_1.json` ... `batch_4.json`).
  3. Không tự ý viết lại `style.css` / core JS khi đã có `_shared/`.
- **Output:** Cập nhật `.opencode/agents/worker.md`
- **Verify:** Đọc lại `.opencode/agents/worker.md` kiểm tra nhất quán permissions & rules.

---

## PHASE 4: Cập Nhật Đồng Bộ Commands & Agent Skills

> Lưu ý: Trong repo có cả `.opencode/commands/`, `.claude/commands/`, và `.agents/skills/`. Cần cập nhật đồng bộ để tránh lệch hướng dẫn giữa các chế độ chạy.

### Task 4.1 — Cập nhật luồng Tiếng Anh (`/soanbai`)
- **Files cần sửa:**
  - `.opencode/commands/soanbai.md`
  - `.claude/commands/soanbai.md`
  - `.agents/skills/teaching-english-curriculum/SKILL.md`
  - `.agents/skills/soanbai/SKILL.md`
- **Nội dung cập nhật cụ thể:**
  1. **Bước 3 (Web Studio):** Bỏ yêu cầu tạo 4 file; **chỉ tạo `index.html` (~60–100 dòng từ `_shared/eng-studio/template.html`) + `data.js` (< 400 dòng)**. Tuyệt đối không viết lại `style.css` và `app.js`.
  2. **Bước 4 (Câu hỏi):** Bắt buộc chia `worker` song song theo batch **20–25 câu/worker** xuất ra `/tmp/opencode/batch_1.json ... batch_4.json`.
  3. **Bước 5 (Seed & Gate):** Chạy `quality_gate.js --profile=eng` và `seed_from_json.js` thay cho viết `seed_*.js` 2.000 dòng.
  4. **Bước 6 (Verify):** Chỉ cần `node --check frontend/public/lectures/<slug>/data.js` + `npm --prefix frontend run build`.

### Task 4.2 — Cập nhật luồng Hóa Học 9 (`/soanhoakeithley` & `/soanhoa`)
- **Files cần sửa:**
  - `.opencode/commands/soanhoakeithley.md`
  - `.opencode/commands/soanhoa.md`
  - `.claude/commands/soanhoakeithley.md` *(kiểm tra symlink `soanhoa.md`)*
  - `.agents/skills/keithley-chemistry/SKILL.md`
  - `.agents/skills/soanhoakeithley/SKILL.md`
- **Nội dung cập nhật cụ thể:**
  1. **Web Studio (Mode `BOTH`):** Link tới `/lectures/_shared/chem9-lab/style.css` và `/lectures/_shared/chem9-lab/lab-core.js`. Chỉ sinh `index.html` (~80–120 dòng từ `template.html`) và `lesson.js` (< 350 dòng chứa dữ liệu 3D molecules, Reactor/Lab riêng và `QUIZ_QUESTIONS`). Tuyệt đối không viết lại `style.css`, `SpaceSoundFX`, starfield, confetti hay quiz renderer.
  2. **Câu hỏi (25–30 câu):** Chia song song **2 worker** (Q1–Q15 vào `batch_1.json`, Q16–Q30 vào `batch_2.json`).
  3. **Seed & Gate:** Chạy `quality_gate.js --profile=chem9` + `seed_from_json.js`.

### Task 4.3 — Cập nhật luồng Toán 7 (`/soantoankeithley` & `/soantoan`) *(Đã hoàn thành)*
- **Files cần sửa:**
  - `.opencode/commands/soantoankeithley.md`
  - `.opencode/commands/soantoan.md`
  - `.claude/commands/soantoankeithley.md` *(kiểm tra symlink `soantoan.md`)*
  - `.agents/skills/keithley-math/SKILL.md`
  - `.agents/skills/soantoankeithley/SKILL.md`
- **Nội dung cập nhật cụ thể:**
  1. **Web Studio:** Link tới `/lectures/_shared/math7-lab/style.css`, `/lectures/_shared/math7-lab/katex/`, và `/lectures/_shared/math7-lab/lab-core.js`; mỗi bài chỉ tạo `index.html` (~40 dòng) + `app.js` (< 300 dòng).
  2. **SVG:** Với >= 4 hình SVG, bắt buộc viết 1 script generator + chạy `scripts/verify-svg.js` + `read` kiểm tra ảnh PNG.
  3. **Câu hỏi (25–30 câu):** Chia **2 worker** (Q1–Q15 và Q16–Q30 ra `batch_1.json`, `batch_2.json`), chạy `quality_gate.js --profile=math7` + `seed_from_json.js`.

### Task 4.4 — Ghi nhận chuẩn `_shared/kids-princess/` vào `AGENTS.md` & `CLAUDE.md`
- **Mục tiêu:** Cập nhật 1 mục ngắn trong `AGENTS.md` và `CLAUDE.md` quy định luồng Bé An (`MATH_1`) dùng `_shared/kids-princess/` + `scripts/generate_kids_svg.js` + `seed_from_json.js`.

---

## PHASE 5: Kiểm Thử & Nghiệm Thu Toàn Hệ Thống

### Task 5.1 — Kiểm tra Syntax & Static Check toàn bộ `_shared/` và `backend/scripts/lib/`
- Chạy `node --check` trên tất cả file `.js` mới tạo:
  - `frontend/public/lectures/_shared/eng-studio/app.js`
  - `frontend/public/lectures/_shared/chem9-lab/lab-core.js`
  - `frontend/public/lectures/_shared/math7-lab/lab-core.js`
  - `frontend/public/lectures/_shared/kids-princess/princess-core.js`
  - `backend/scripts/lib/quality_gate.js`
  - `backend/scripts/lib/seed_from_json.js`
  - `scripts/generate_kids_svg.js`

### Task 5.2 — Smoke Test Thực Tế Bằng Trình Duyệt / Server Local (Không Chạm DB Production)
- Khởi động `npm --prefix frontend run dev` (hoặc `next build` + `next start`) và kiểm tra 3 template mẫu (hoặc 1 test copy tạm trong `/tmp` / preview) bằng Playwright/browse hoặc JS DOM test:
  1. `_shared/eng-studio`: Flashcard 3D lật 2 chiều, filter nhóm từ, search từ vựng, Quick Check Quiz đổi màu xanh/đỏ.
  2. `_shared/chem9-lab`: Chuyển 5 Sector, KaTeX render, Three.js canvas khởi tạo không console error, Quiz 6 câu hoạt động.
  3. `_shared/kids-princess`: Chuyển 4 tab, Long Division Simulator bấm từng bước, Quiz đổi màu + hiện giải thích.

### Task 5.3 — Chạy Quality Gate Dry-Run & `next build`
- Chạy `quality_gate.js` trên 1 bộ dữ liệu cũ để kiểm chứng bắt lỗi đúng (test âm bản và dương bản).
- Chạy `npm --prefix frontend run build` xác nhận 0 lỗi TypeScript/Next.js.
- Commit và push lên `main` sau khi mọi kiểm tra đều PASS.
