# Roadmap: Tái Sử Dụng Web Studio & Chống Tràn Output Token Khi Soạn Bài

**Mục tiêu cốt lõi:**
1. **Chấm dứt triệt để lỗi `Response still truncated after two output token limit continuations`** trên tất cả 4 luồng soạn bài (`/soanbai`, `/soanhoakeithley`, `/soantoankeithley`, và `MATH_1` Bé An).
2. **Ngừng việc agent phải viết lại 1.000–3.500 dòng HTML/CSS/JS giao diện web mỗi buổi học**, chuyển sang kiến trúc `_shared/` dùng chung + `data.js` / JSON tách rời.
3. **Chuẩn hóa quy trình chia việc cho `worker` song song theo batch nhỏ (tối đa 20–25 câu / `< 350` dòng mỗi lượt `write`)** kèm Quality Gate tự động trước khi nạp Database.

---

## Bức Tranh Hiện Trạng vs. Sau Cải Tiến

| Luồng soạn bài | Hiện trạng (dòng sinh mới / bài) | Nguyên nhân tràn token | Sau khi chuẩn hóa (dòng sinh mới / bài) |
| :--- | :--- | :--- | :--- |
| **`/soanbai`** (Thái, Nam Việt) | ~3.500–4.500 dòng (`style.css` 1.8k–2.7k + `app.js` 800–1k + `index.html` 300 + `data.js` 450 + JSON/seed 1.5k–2.5k) | Tự viết lại CSS/JS/HTML y hệt nhau giữa các Unit; gộp 60–100 câu vào 1 file JSON/seed. | **~50 dòng** `index.html` + **~350 dòng** `data.js` + **4 batch JSON × 20–25 câu** (worker song song) + chạy script seed chung. |
| **`/soanhoakeithley`** (Hóa 9) | ~3.545 dòng (vd commit `3f170e9`: `style.css` 1.052 + `app.js` 871 + `index.html` 672 + `seed` 950) | Tự viết lại toàn bộ Cosmic CSS, SoundFX, Starfield, KaTeX helper, Quiz engine, Confetti + 25–30 câu trong 1 `seed_*.js`. | **~80–120 dòng** `index.html` + **~250 dòng** `lesson.js` (3D model + Reactor/Sim riêng) + **2 batch JSON × 15 câu** + script seed chung. |
| **`/soantoankeithley`** (Toán 7) | `lesson15` đã tối ưu Web (`index.html` 37 + `app.js` 285), nhưng `seed_*.js` vẫn ~900 dòng + chưa chuẩn hóa trong skill/command. | Khi nhiều hình SVG + 30 câu KaTeX trong 1 `seed_*.js` vẫn dễ quá ngưỡng 1 turn. | **~40 dòng** `index.html` (link `_shared/math7-lab/`) + **~250 dòng** `app.js` + **1 script sinh SVG** + **2 batch JSON × 15 câu** + script seed chung. |
| **Bé An (`MATH_1`)** | ~1.500 dòng (`index.html` gộp tất cả 1.120 + `seed` 385 + 13 SVG) | Gộp CSS + HTML + Simulator + Quiz vào 1 file `index.html` > 1.100 dòng. | **~80 dòng** `index.html` + **~180 dòng** `data.js` + **1 script sinh SVG** + **1 batch JSON (10–15 câu)** + script seed chung. |

---

## Các Giai Đoạn Thực Hiện (Milestones)

### Phase 0: Kiểm Kê & Nguyên Tắc An Toàn (Không Phá Bài Cũ)
- **Nguyên tắc bất di bất dịch:** Tuyệt đối **không sửa** các thư mục bài giảng đã phát hành trong `frontend/public/lectures/*` (khoảng 36 bài đang hoạt động trên production).
- Mọi thành phần dùng chung đặt gọn trong `frontend/public/lectures/_shared/` và chỉ áp dụng cho bài tạo mới + các trang smoke-test.

### Phase 1: Tách Hạ Tầng Web Studio Dùng Chung (`frontend/public/lectures/_shared/`)
Tách toàn bộ CSS/JS lặp lại thành 4 gói độc lập theo từng đối tượng học sinh:
1. **`_shared/eng-studio/`** (Thái & Nam Việt): `style.css` + `app.js` đọc dữ liệu chuẩn hóa từ `window.LECTURE_DATA` (hỗ trợ động cả `header` lẫn số lượng tab/nhóm từ vựng, không hardcode tên Unit trong `app.js`).
2. **`_shared/chem9-lab/`** (Keithley Hóa 9): `style.css` + `lab-core.js` (`SpaceSoundFX`, `renderKatexIn`, `initStarfield`, `initNavigation`, `renderQuiz`, `launchConfetti`, `initMoleculeCanvas` helper cho Three.js).
3. **`_shared/math7-lab/`** (Keithley Toán 7): Di chuyển/sao chép chuẩn `style.css` (Cosmic + Lesson 13/15 extensions) và `katex/` vào `_shared/math7-lab/` để mọi bài Toán 7 mới trỏ về 1 nguồn duy nhất thay vì link chéo vào `math7-parallel-lines`.
4. **`_shared/kids-princess/`** (Bé An Lớp 1): `style.css` + `princess-core.js` (SoundFX, Confetti, Tab switcher, Long-division simulator renderer, Quiz engine đọc từ `window.PRINCESS_LESSON`).

### Phase 2: Chuẩn Hóa Pipeline Seed & Quality Gate Dùng Chung (`backend/scripts/lib/` hoặc `.agents/skills/*/scripts/`)
1. Chuẩn hóa **1 script seed tổng quát** + **1 script Quality Gate** cho từng luồng:
   - Tiếng Anh (`eng_quality_gate.js` + `seed_from_json.js`): kiểm tra tổng điểm `10.00`, đủ 10 câu Word Formation, 0 cặp liền kề trùng `correct_option_id`, tỷ lệ đáp án dài nhất $\le 30\%$, đủ `explanation_markdown`, tự động gộp `batch_*.json`.
   - Hóa 9 (`chem9_quality_gate.js` + `seed_chem9_from_json.js`): kiểm tra 0 tiếng Việt, Term Scope Guard (cấm thuật ngữ vượt cấp), `correct_option_id` trong `question_payload`, tỷ lệ đáp án dài nhất $\le 30\%$, không trùng đáp án liên tiếp, tổng điểm `10.00`.
   - Toán 7 (`math7_quality_gate.js` + `seed_math7_from_json.js`): kiểm tra 0 tiếng Việt, tồn tại mọi file SVG tham chiếu trong `frontend/public/images/geometry/`, tỷ lệ đáp án dài nhất $\le 30\%$, `correct_option_id` + `explanation_markdown`.
   - Bé An (`math1_seed_from_json.js`): nạp 10–15 câu từ JSON, kiểm tra tồn tại file SVG trong `frontend/public/images/lop1/`, chuỗi đáp án không trùng liên tiếp.

### Phase 3: Quy Chuẩn Chia Worker & Ngưỡng File (`< 350–400` dòng)
- Thiết lập nguyên tắc bắt buộc khi điều phối `worker`:
  - **Không bao giờ** yêu cầu 1 model hay 1 worker viết file `> 400` dòng hoặc `> 25` câu hỏi trong 1 lượt `write`.
  - Bài 60–100 câu chia thành **3–4 batch JSON song song** (`20–25 câu/worker`).
  - Bài 25–30 câu chia thành **2 batch JSON song song** (`15 câu/worker`).
  - SVG từ 4 hình trở lên bắt buộc sinh bằng 1 script template Node.js + kiểm tra bằng `scripts/verify-svg.js`.

### Phase 4: Cập Nhật Đồng Bộ Commands & Agent Skills
Cập nhật nhất quán tài liệu hướng dẫn trong:
- `.opencode/commands/` (`soanbai.md`, `soanhoakeithley.md`, `soanhoa.md`, `soantoankeithley.md`, `soantoan.md`)
- `.claude/commands/` (`soanbai.md`, `soanhoakeithley.md`, `soantoankeithley.md`)
- `.agents/skills/` (`teaching-english-curriculum/SKILL.md`, `keithley-chemistry/SKILL.md`, `keithley-math/SKILL.md`, `soanbai/SKILL.md`, `soanhoakeithley/SKILL.md`, `soantoankeithley/SKILL.md`)
- `.opencode/agents/worker.md` (bổ sung rule giới hạn `< 350–400` dòng / batch).

### Phase 5: Kiểm Thử End-to-End (Smoke Test & Build Gate)
1. Kiểm tra cú pháp toàn bộ JS trong `_shared/` bằng `node --check`.
2. Dựng 1 bài mẫu thử nghiệm nhỏ cho từng template (`_shared/eng-studio`, `_shared/chem9-lab`, `_shared/kids-princess`) hoặc chạy headless browser / DOM check để xác minh JS render đủ nội dung, KaTeX, audio, quiz không lỗi console.
3. Chạy `npm --prefix frontend run build` xác nhận Vercel build sạch trước khi hoàn tất.
