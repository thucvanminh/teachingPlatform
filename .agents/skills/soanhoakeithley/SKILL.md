---
name: soanhoakeithley
description: >-
  Lệnh nhanh (/soanhoa hoặc /soanhoakeithley) tạo trọn gói bài giảng và bộ bài tập Hóa học lớp 9
  cho bạn Keithley Lake theo quy chuẩn Thầy Thức (100% tiếng Anh, chủ đề vũ trụ, đọc PDF_of_documents,
  KaTeX hóa học chuẩn, chống bẫy đáp án dài nhất, tương thích buzzer/chime, nạp database và push Vercel).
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
   - Đọc trực tiếp các file PDF trong thư mục `PDF_of_documents/` ở thư mục gốc của dự án:
     + `PDF_of_documents/SGK-KHTN-Lop-9.pdf`
     + `PDF_of_documents/SBT_KHTN_Lop_9.pdf`
   - **Dùng `pdftoppm` + Vision làm đường chính:** Hai file KHTN 9 là bản scan không có text layer (`pdftotext` ra trang trắng). Xuất ảnh PNG `pdftoppm -png -r 150 -f <trang_dau> -l <trang_cuoi> PDF_of_documents/<file.pdf> /tmp/opencode/page` và đọc trực tiếp bằng `read` (lưu ý trang PDF lệch +1/+2 so với số trang in góc sách).
   - Dùng **MCPs (Firecrawl, WebSearch)** để tra cứu các ứng dụng thực tế về điều chế, công nghiệp hóa chất, khai khoáng vũ trụ.
   - **Giới hạn nội dung & Term Scope Guard:** Bám sát chuẩn SGK KHTN 9, không để lọt thuật ngữ vượt cấp (*resol/resite*, *ethylic alcohol*, *copolymer*...); đối chiếu từ điển chuẩn tại `chemistry_standards.md`.
2. **Xác định chế độ (Mode):**
   - Chỉ có bài tập (`EXERCISE_ONLY`)
   - Cả bài giảng và bài tập (`BOTH`): Bài giảng Markdown tóm gọn tối đa kèm link Interactive Web Studio 5 Sector tại `frontend/public/lectures/chem9-<slug>/` (không đưa link HTML vào `lecture_attachments`) + Bộ 25–30 câu hỏi 90 phút.
   - Chỉ có bài giảng (`LECTURE_ONLY`)
3. **Biên soạn nội dung 100% Pure English (Chủ đề Vũ Trụ) & Quality Gate:**
   - Có thể chia song song cho 3 `worker` (1 worker dựng Web Studio; 2 worker soạn Q1–Q15 & Q16–Q30 theo 8 Phân Khu Hành Tinh Mercury $\to$ Neptune) và chạy script **Quality Gate** kiểm tra trước khi seed.
   - **Chống bẫy đáp án dài nhất:** Trong các câu hỏi trắc nghiệm lý thuyết, **không phải lúc nào đáp án dài nhất cũng là đáp án đúng** (4 phương án A, B, C, D phải có độ dài tương đương hoặc phân bổ ngẫu nhiên ngắn/vừa/dài, tỷ lệ đáp án dài nhất $\le 30\%$).
   - **BẮT BUỘC:** Có `correct_option_id` trong `question_payload` (để kích hoạt Buzzer, Chime, và animation rung lắc) VÀ `explanation_markdown` trong `grading_key_payload` (để trang `/student/results/[id]` hiển thị giải thích chi tiết).
4. **Nạp dữ liệu vào Database:** Chạy `.agents/skills/keithley-chemistry/scripts/seed_keithley_chemistry.js` (hoặc script seed riêng theo ngày).
5. **Kiểm tra Static JS, Build & Push Git:** Nếu có Web Studio, chạy `node --check frontend/public/lectures/chem9-<slug>/app.js`, sau đó chạy `npm --prefix frontend run build`, commit & push lên `main` để Vercel cập nhật ngay lập tức.
