---
name: soantoananlake
description: >-
  Lệnh nhanh (/soantoananlake hoặc soạn bài cho bé An / an_lake) tạo trọn gói bài giảng tương tác
  step-by-step, bộ hình minh họa Vector SVG chuẩn XML và 20 bài tập Toán (MATH_1) 100% tiếng Anh
  cho bé An Lake theo phong cách Công Chúa (_shared/kids-princess/). Bao gồm quy tắc viết ẩn x
  dạng cong (curved italic/script) để bé không nhầm với dấu nhân ×, bài giảng 2 tab gọn gàng chia
  từng slide reveal từng bước (không dồn một cục), kiểm tra XML nghiêm ngặt + Vision check, seed DB
  và push Vercel.
---

# Soạn Bài Toán Công Chúa — Bé An Lake (`/soantoananlake`)

Áp dụng khi người dùng yêu cầu tạo card, bài giảng, bài tập hoặc studio tương tác cho bé **An Lake (`an_lake`)**.

## 1. Hằng Số Định Danh & Quy Mô Mặc Định

- **Student:** An Lake — `username: 'an_lake'`, theme `KIDS_ELEMENTARY`, avatar `/images/kids/an_lake_princess_avatar.svg`.
- **Subject:** `MATH_1` (`code: 'MATH_1'`).
- **Thời lượng & Quy mô:** `45` phút, mặc định **20 câu hỏi trắc nghiệm** (`1.0` điểm/câu, `max_score: 20.0`).
- **Ngôn ngữ:** **100% Pure, Kid-Friendly English** (câu ngắn, dễ hiểu, dùng ký hiệu `×` cho nhân và `÷` cho chia). Chỉ dùng tiếng Việt nếu người dùng yêu cầu rõ.
- **Phép chia trong bài Tìm $x$:** Mặc định **100% chia hết (zero remainders)** trừ khi người dùng yêu cầu riêng dạng phép chia có dư.

---

## 2. Quy Tắc Bắt Buộc: Viết Ẩn $x$ Có Độ Cong (Curved $x$) Chống Nhầm Dấu Nhân `×`

Bé An rất dễ nhầm chữ `x` nét thẳng (sans-serif) với dấu nhân `×`. Mọi nơi xuất hiện ẩn $x$ **BẮT BUỘC** áp dụng chuẩn phân biệt sau:

1. **Trong Markdown / KaTeX (`lecture_content_markdown`, `prompt`, `explanation`):**
   - Luôn đặt ẩn trong KaTeX math mode: `$x$` (KaTeX tự render *x* nghiêng cong toán học, tách biệt hoàn toàn với `$\times$`). Không viết chữ `x` thường không bọc `$ ... $` cạnh dấu nhân.
2. **Trong HTML Interactive Studio (`index.html`, `data.js`, `lesson-stepper.js`):**
   - Bọc mọi biến $x$ bằng `<span class="var-x">x</span>` (đã định nghĩa sẵn trong `_shared/kids-princess/style.css` dùng font serif nghiêng cong `Georgia / Times New Roman italic` màu đỏ `#DC2626`, khác hẳn dấu `×` thẳng).
3. **Trong Hình Vector SVG (`frontend/public/images/lop1/<slug>/*.svg`):**
   - **TUYỆT ĐỐI KHÔNG** vẽ biến `x` bằng `Arial` nét thẳng!
   - Luôn tách thẻ `<tspan>` riêng cho ẩn `x` với font cong nghiêng màu đỏ:
     ```xml
     <tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="bold" fill="#DC2626">x</tspan>
     ```
   - Còn dấu nhân `×` giữ nguyên nét thẳng (`Arial`, màu tối `#9D174D` hoặc `#1E293B`).

---

## 3. Quy Trình Thực Thi (Theo Đúng Thứ Tự)

### Bước 1: Thiết Kế 20 Câu Hỏi & Kiểm Tra Toán Học 100%
1. Liệt kê toàn bộ 20 câu (`q01`–`q20`), tự tính nhẩm & thử ngược lại từng đáp án trước khi viết code.
2. **Chống đoán mò:** Không trùng `correct_option_id` ở 2 câu liên tiếp; 4 phương án A, B, C, D có độ dài cân đối.
3. **Tương thích âm thanh & phản hồi tức thì:** Mỗi câu trong DB bắt buộc có `correct_option_id` trong `question_payload` và `explanation_markdown` trong `grading_key_payload`.

### Bước 2: Vẽ Bộ 21 Hình Vector SVG Chuẩn XML & Vision Check
1. Lưu ảnh tại `frontend/public/images/lop1/<slug>/` (`lecture_<slug>.svg` + `q01.svg`–`q20.svg`).
2. Dùng công cụ trực quan bé dễ hiểu nhất cho dạng toán (ví dụ: **2 Magic Triangles** cho `+`/`-` và `×`/`÷`, hoặc **Magic Box `[ ... ]`** cho bài gỡ lớp ngoài).
3. Áp dụng quy tắc **Curved `<tspan>` đỏ** cho mọi ẩn `x` trong SVG (Mục 2.3).
4. **BẮT BUỘC Escape XML & Kiểm Tra Strict XML:**
   - Trong script generator luôn có hàm `esc(s)` đổi `&` $\to$ `&amp;`, `<` $\to$ `&lt;`, `>` $\to$ `&gt;`.
   - Chạy kiểm tra bằng Python `xml.etree.ElementTree.parse()` trên toàn bộ thư mục SVG: phải đạt **0 lỗi** (tránh lỗi trình duyệt không load được ảnh).
   - Render ít nhất 2 ảnh đại diện (`lecture` + 1 câu mẫu) bằng `node scripts/verify-svg.js <svg> /tmp/opencode/preview.png` và gọi `read_file` kiểm tra mắt (không tràn khung, không đè chữ, chữ `x` cong rõ khác `×`).

### Bước 3: Tạo Interactive Studio 2 Tab Gọn Gàng (`frontend/public/lectures/an-lake-<slug>/`)
1. Tái sử dụng `/lectures/_shared/kids-princess/style.css` và `/lectures/_shared/kids-princess/princess-core.js` (truyền `window.PRINCESS_LESSON.i18n` 100% tiếng Anh).
2. **CHỈ GIỮ ĐÚNG 2 TAB** (bỏ tab Wand & tab Parents' Guide trừ khi người dùng yêu cầu riêng):
   - **Tab 1 (`📖 1. Step-by-Step Lesson`):** **TUYỆT ĐỐI KHÔNG dồn tất cả kiến thức thành một khối dài!**
     - Chia thành **5–7 slide ngắn** (`Lesson 1 of N`, có thanh chấm chuyển slide, nút `⬅️ Previous` / `Next Lesson ➡️`).
     - Mỗi slide ví dụ chỉ hiện **1 phương trình duy nhất**, có nút **`✨ Reveal Step 1` $\to$ `Step 2` $\to$ `Step 3` $\to$ `Check ✓`** để bé bấm mở từng bước một (tham khảo mẫu `frontend/public/lectures/an-lake-find-x-lv2-1212/lesson-stepper.js`).
   - **Tab 2 (`👑 2. 20 Magic Quests`):** Đấu trường 20 câu hỏi tương tác có âm thanh & pháo giấy.

### Bước 4: Seed Database (`backend/seed_an_lake_<slug>.js`)
1. Dọn dẹp bài cũ cùng `assigned_date` của `an_lake` (nếu có) trước khi tạo mới `learning_units`, `assessments`, 20 `questions`, `daily_student_assignments` (`custom_session_minutes: 45`, `is_published: true`) và `assessment_attempts` (`NOT_STARTED`).
2. Chạy seed từ thư mục `backend/`:
   ```bash
   cd backend && node seed_an_lake_<slug>.js
   ```

### Bước 5: Build & Push Deploy Lên Vercel (Bắt Buộc!)
1. Chạy `npm --prefix frontend run build` đảm bảo biên dịch xanh 100%.
2. `git add` toàn bộ file SVG, Interactive Studio, generator script và seed script, commit theo chuẩn `feat(an_lake): ...` và `git push origin main`.
   *(Lưu ý: Không bao giờ quên `git push`, vì Vercel chỉ phục vụ file tĩnh SVG & Studio sau khi đã push lên `main`!)*
