#!/usr/bin/env node

/**
 * SEED SCRIPT: HKI REVIEW 60-QUESTION PRACTICE SET & UNIT 6 + UNIT 7 REVIEW LECTURE FOR NAM VIỆT (30/11/2026)
 * - Phần bài giảng: Tổng hợp nguyên vẹn Từ vựng & Ngữ pháp Unit 6 và Unit 7 đã học (không thêm kiến thức mới)
 * - Phần bài tập: 60 câu chuẩn form Đề cương HKI Tiếng Anh 12 Global Success (Từ vựng Basic A2-B1)
 * Thầy Thức - Tiếng Anh 12 (Global Success)
 */

const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const CONSTANTS = {
  TEACHER_ID: 'dc62e5df-2344-4785-b058-b95f5dbe0983', // Thầy Thức
  STUDENT_ID: 'd76bd9d6-6cf5-409c-847b-b0e5c07a0876', // Bạn Nam Việt (Lớp 12)
  SUBJECT_ID: 'a15d4b19-412a-4bff-acd5-86714381b7af', // ENG_12
  ASSIGNED_DATE: new Date('2026-11-30T00:00:00.000Z')
};

const LECTURE_MARKDOWN = `# 🌟 Tổng Hợp Từ Vựng & Ngữ Pháp Unit 6 + Unit 7 (Ôn Tập Cuối Kỳ 1)
**Biên soạn riêng cho Bạn Nam Việt (Lớp 12 - Mục tiêu 7+ THPTQG) • Hướng dẫn: Thầy Thức**

Chuyên đề ôn tập ngày **30/11/2026**: Tổng hợp lại toàn bộ **Từ vựng cốt lõi** và **Ngữ pháp trọng tâm** của **Unit 6 (Artificial Intelligence)** và **Unit 7 (The World of Mass Media)** đã học trước khi làm 60 câu đề cương HKI.

---

# 📘 PHẦN A: UNIT 6 — ARTIFICIAL INTELLIGENCE (TRÍ TUỆ NHÂN TẠO)

## 🎯 1. BẢNG 20 TỪ VỰNG CỐT LÕI UNIT 6 (SGK TRANG 78-85)

| STT | Từ vựng | Phiên âm IPA | Từ loại | Nghĩa tiếng Việt | Cụm từ thông dụng (Collocations) | Lưu ý đề thi (Exam Note) |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **1** | **Artificial intelligence** | \`/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/\` | n. phr. | Trí tuệ nhân tạo | *application of AI, develop AI* | Viết tắt là **AI**. Tránh nhầm tính từ *artificial* (nhân tạo) với *fake* (giả mạo). |
| **2** | **Chatbot** | \`/ˈtʃætbɒt/\` | n. | Chương trình trò chuyện tự động | *educational chatbot, AI chatbot* | Danh từ ghép đếm được, thường đi cùng động từ *interact with / chat with*. |
| **3** | **Advanced** | \`/ədˈvɑːnst/\` | adj. | Tiên tiến, hiện đại, cấp cao | *advanced technology, advanced robot* | Đuôi "-ed" phát âm là \`/t/\`. Là tính từ miêu tả công nghệ hiện đại. |
| **4** | **Programme** | \`/ˈprəʊɡræm/\` | v., n. | Lập trình (máy móc); chương trình | *programme a robot to do sth* | Cấu trúc bị động phổ biến: **be programmed to + V-bare** (được lập trình để làm gì). |
| **5** | **Analyse** | \`/ˈænəlaɪz/\` | v. | Phân tích (dữ liệu, năng lực) | *analyse data, analyse performance* | Danh từ là **analysis** (\`/əˈnæləsɪs/\`), tính từ là **analytical** (\`/ˌænəˈlɪtɪkl/\`). |
| **6** | **Facial recognition** | \`/ˌfeɪʃl rekəɡˈnɪʃn/\` | n. phr. | Nhận diện khuôn mặt | *facial recognition system / screen* | Bắt nguồn từ tính từ *facial* (thuộc mặt) và danh từ *recognition* (sự nhận diện). |
| **7** | **Speech recognition** | \`/ˈspiːtʃ rekəɡˈnɪʃn/\` | n. phr. | Nhận dạng giọng nói | *speech recognition software* | Công nghệ giúp máy tính nhận biết và xử lý ngôn ngữ nói của con người. |
| **8** | **Digital portfolio** | \`/ˌdɪdʒɪtl pɔːtˈfəʊliəʊ/\` | n. phr. | Hồ sơ năng lực số | *upload digital portfolio* | Tập hợp hồ sơ học tập và kinh nghiệm làm việc lưu trữ trực tuyến. |
| **9** | **Virtual tutor** | \`/ˌvɜːtʃuəl ˈtjuːtə(r)/\` | n. phr. | Gia sư ảo, trợ giảng trực tuyến | *support from virtual tutors* | Tính từ *virtual* mang nghĩa là "ảo, thực hiện qua máy tính/Internet". |
| **10** | **Hands-on** | \`/ˌhændz ˈɒn/\` | adj. | Thực tế, thực hành trực tiếp | *hands-on experience, hands-on learning* | Tính từ ghép luôn có dấu gạch nối, mang nghĩa trái ngược với học lý thuyết suông. |
| **11** | **Platform** | \`/ˈplætfɔːm/\` | n. | Nền tảng công nghệ, hệ thống phần mềm | *distance-learning platform, tech platform* | Nghĩa công nghệ là hệ thống phần mềm cung cấp dịch vụ hoặc môi trường làm việc. |
| **12** | **Personalised learning** | \`/ˌpɜːsənəlaɪzd ˈlɜːnɪŋ/\` | n. phr. | Học tập cá nhân hoá | *support personalised learning* | Phương pháp học thiết kế riêng theo trình độ và tốc độ của từng người học. |
| **13** | **Conversational AI** | \`/ˌkɒnvəˈseɪʃənl eɪ ˈaɪ/\` | n. phr. | AI hội thoại / AI đàm thoại | *engage with conversational AI* | Công nghệ trí tuệ nhân tạo có thể giao tiếp tự nhiên bằng văn bản hoặc giọng nói. |
| **14** | **Autonomous** | \`/ɔːˈtɒnəməs/\` | adj. | Tự hành, tự chủ (không cần người lái) | *autonomous vehicle, autonomous car* | Đồng nghĩa với **self-driving**. Trọng âm rơi vào âm tiết thứ 2. |
| **15** | **Repetitive** | \`/rɪˈpetətɪv/\` | adj. | Có tính lặp đi lặp lại (gây chán) | *repetitive tasks, repetitive jobs* | Xuất phát từ động từ *repeat*, danh từ là *repetition*. Thường nói về công việc tay chân. |
| **16** | **Dependent (on)** | \`/dɪˈpendənt ɒn/\` | adj. | Lệ thuộc, phụ thuộc (vào) | *become dependent on technology* | **Bẫy thi:** Luôn đi với giới từ **ON**. Trái nghĩa là *independent of / from*. |
| **17** | **Maintenance** | \`/ˈmeɪntənəns/\` | n. | Sự bảo trì, bảo dưỡng máy móc | *cost of maintenance, regular maintenance* | **Bẫy phát âm & chính tả:** Trọng âm rơi vào âm tiết 1, không viết thành *maintainance*. |
| **18** | **Standby mode** | \`/ˈstændbaɪ məʊd/\` | n. phr. | Chế độ chờ (sẵn sàng hoạt động) | *switch to standby mode* | Chế độ tiết kiệm năng lượng của thiết bị điện tử, khi cần có thể kích hoạt ngay. |
| **19** | **Imitate** | \`/ˈɪmɪteɪt/\` | v. | Bắt chước, mô phỏng (cử chỉ, giọng nói) | *imitate human gestures* | Đồng nghĩa với *mimic / copy*. Danh từ là *imitation* (\`/ˌɪmɪˈteɪʃn/\`). |
| **20** | **Milestone** | \`/ˈmaɪlstəʊn/\` | n. | Cột mốc lịch sử, bước ngoặt | *mark a milestone in history* | Thường đi với cụm **mark a milestone** (đánh dấu một cột mốc quan trọng). |

---

## ⚡ 2. NGỮ PHÁP UNIT 6: THỂ SAI KHIẾN (ACTIVE & PASSIVE CAUSATIVES)

Thể sai khiến (Causative Form) là một trong những dạng ngữ pháp xuất hiện nhiều nhất ở các câu nhận biết, thông hiểu và viết lại câu trong đề thi THPT Quốc Gia.

### 📌 Phần 1: Thể Sai Khiến Chủ Động (Active Causatives)
Dùng khi người nói **nhờ vả, yêu cầu, thuê mướn hoặc thuyết phục người khác** làm một việc gì đó cho mình.

**1. Cấu trúc với Động từ HAVE:**
$$\\mathbf{S + have + someone + V_{bare} + (sth)}$$
- Đi với tân ngữ chỉ **NGƯỜI**: sau đó là động từ **nguyên thể không "to" (bare infinitive)**.
- *Ví dụ:*
  - The teacher **had** the assistant **activate** the robot. *(Giáo viên nhờ trợ giảng khởi động robot).*
  - We **had** an AI expert **check** our computer system. *(Chúng tôi đã nhờ một chuyên gia AI kiểm tra hệ thống máy tính).*

**2. Cấu trúc với Động từ GET:**
$$\\mathbf{S + get + someone + to\\text{-}V + (sth)}$$
- Đi với tân ngữ chỉ **NGƯỜI**: sau đó bắt buộc phải là động từ **có "to" (to-infinitive)**.
- *Ví dụ:*
  - I will **get** someone **to take** a picture of us. *(Tôi sẽ nhờ ai đó chụp ảnh giúp chúng ta).*
  - The school **got** the technician **to install** the educational app. *(Nhà trường đã nhờ kỹ thuật viên cài đặt ứng dụng học tập).*

**3. Mở rộng với MAKE & LET:**
- **MAKE (Bắt buộc):** $S + make + someone + V_{bare}$ $\\rightarrow$ Bị động: $be\\ made + to\\text{-}V$.
  - *Ví dụ:* The teacher made him finish the task. $\\rightarrow$ He was made to finish the task.
- **LET (Cho phép):** $S + let + someone + V_{bare}$ $\\rightarrow$ Bị động: $be\\ allowed + to\\text{-}V$.
  - *Ví dụ:* They let us test the self-driving car. $\\rightarrow$ We were allowed to test the self-driving car.

### 📌 Phần 2: Thể Sai Khiến Bị Động (Passive Causatives)
Dùng khi ta muốn nhấn mạnh **đồ vật hoặc dịch vụ được hoàn thành bởi người khác** (thợ, chuyên gia, kỹ thuật viên) thay vì ta tự tay làm.

$$\\mathbf{S + have / get + something + V_{3/ed} + (by\\ someone)}$$

- **Quy tắc vàng:** Khi tân ngữ đứng sau là **VẬT (thiết bị, máy tính, robot, ô tô...)**, cả **HAVE** và **GET** đều dùng **Quá khứ phân từ ($V_{3/ed}$)**!
- *Ví dụ:*
  - We had all visitors' identity **checked** to improve security. *(Chúng tôi cho kiểm tra danh tính của mọi du khách).*
  - Jessica will get the robot **activated** so you can talk to him. *(Jessica sẽ cho kích hoạt chú robot này để bạn trò chuyện).*
  - My father had his car **repaired** yesterday. *(Bố tôi mang ô tô đi sửa hôm qua - thợ sửa chứ bố không tự làm).*

### 💡 Phần 3: Thần Chú & 4 Dạng Viết Lại Câu Thể Sai Khiến

> **THẦN CHÚ THỂ SAI KHIẾN**
> - **1. HAVE + NGƯỜI ➔ V NGUYÊN THỂ** (*Have someone DO*)
> - **2. GET + NGƯỜI ➔ TO V** (*Get someone TO DO*)
> - **3. HAVE / GET + VẬT ➔ V3 / ED** (*Have / Get something DONE*)
> - *Câu khẩu quyết:* "HAVE người thì BARE, GET người thì TO, còn VẬT thì cứ V3/ED mà điền!"

**4 Dạng bài viết lại câu kinh điển trong đề thi:**
1. **Dạng 1 (Chủ động ➔ Sai khiến bị động):**
   - *Đề bài:* The technician repaired our vacuum cleaner yesterday.
   - $\\rightarrow$ We **had our vacuum cleaner repaired** by the technician yesterday.
2. **Dạng 2 (Nhờ vả/yêu cầu ➔ Causative chủ động):**
   - *Đề bài:* My father asked an electrician to check the wiring.
   - $\\rightarrow$ My father **got an electrician to check** the wiring. / My father **had an electrician check** the wiring.
3. **Dạng 3 (Đổi tương đương HAVE ↔ GET):**
   - *Đề bài:* She had the programmer upgrade her software.
   - $\\rightarrow$ She **got the programmer to upgrade** her software.
4. **Dạng 4 (Tự làm vs Thuê làm):**
   - *I cut my hair.* (Tự cắt) vs. *I **had my hair cut**.* (Ra tiệm thuê thợ cắt).

### 💬 3. GIAO TIẾP UNIT 6: THU HÚT SỰ CHÚ Ý & NGẮT LỜI LỊCH SỰ (SGK TRANG 84)
- **Thu hút sự chú ý (Getting attention):**
  - *Formal:* *May I have your attention, please?* / *Could I ask you a question?* / *Can I have a few seconds/a moment of your time?*
  - *Informal:* *Look! / Listen! / Watch!* / *Excuse me!* / *Sorry to bother you.* / *Hey!*
- **Ngắt lời lịch sự (Interrupting):**
  - *Formal/Semiformal:* *I'm sorry for interrupting / to interrupt, but I don't quite understand...* / *Sorry for the interruption, but could you repeat that?* / *This will only take a minute. Would you mind telling me...?* / *I apologise for the interruption, but I have an important question about...* / *Pardon me / Excuse me, I have a quick question...*
  - *Informal:* *Hold on!* / *Just a second.*

---

# 📗 PHẦN B: UNIT 7 — THE WORLD OF MASS MEDIA (TRUYỀN THÔNG ĐẠI CHÚNG)

## 🎯 1. BẢNG 12 TỪ VỰNG CỐT LÕI UNIT 7 (PHẦN 1)

| STT | Từ vựng | Phiên âm IPA | Từ loại | Nghĩa tiếng Việt | Cụm từ thông dụng (Collocations) |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **1** | **Mass media** | \`/ˌmæs ˈmiːdiə/\` | n. phr. | Truyền thông đại chúng | *traditional mass media*, *role of mass media* |
| **2** | **The press** | \`/ðə pres/\` | n. | Báo chí, giới báo chí | *freedom of the press*, *press conference* |
| **3** | **Broadcast** | \`/ˈbrɔːdkɑːst/\` | v., n. | Phát sóng; buổi phát sóng | *broadcast live*, *news broadcast* |
| **4** | **Digital media** | \`/ˌdɪdʒɪtl ˈmiːdiə/\` | n. phr. | Truyền thông số | *rise of digital media*, *digital media platforms* |
| **5** | **Social platform** | \`/ˌsəʊʃl ˈplætfɔːm/\` | n. phr. | Nền tảng mạng xã hội | *popular social platforms*, *share on social platforms* |
| **6** | **Circulation** | \`/ˌsɜːkjəˈleɪʃn/\` | n. | Lượng phát hành (báo in) | *daily circulation*, *huge circulation* |
| **7** | **Commercial** | \`/kəˈmɜːʃl/\` | n., adj. | Mẩu quảng cáo (TV/Radio); thương mại | *commercial break*, *commercial advertising* |
| **8** | **Publicity** | \`/pʌbˈlɪsəti/\` | n. | Sự công khai, chú ý của công chúng | *gain massive publicity*, *bad publicity* |
| **9** | **Promote** | \`/prəˈməʊt/\` | v. | Quảng bá, xúc tiến | *promote products*, *promote brand awareness* |
| **10** | **Reliable** | \`/rɪˈlaɪəbl/\` | adj. | Đáng tin cậy, xác thực | *reliable source of information*, *highly reliable data* |
| **11** | **Bias** | \`/ˈbaɪəs/\` | n., v. | Sự thiên vị, thành kiến | *show strong bias against/towards*, *media bias* |
| **12** | **Viral** | \`/ˈvaɪrəl/\` | adj. | Lan truyền nhanh trên mạng | *go viral*, *viral video clip* |

---

## 🎯 2. BẢNG 20 TỪ VỰNG CỐT LÕI UNIT 7 (PHẦN 2 - SGK TR.90-98 & SBT TR.81-91)

| STT | Từ vựng | Phiên âm IPA | Từ loại | Nghĩa tiếng Việt | Cụm từ thông dụng (Collocations) | Phân tích & Lưu ý thi THPTQG |
| :---: | :--- | :--- | :---: | :--- | :--- | :--- |
| **1** | **Leaflet** | \`/ˈliːflət/\` | n. | Tờ rơi quảng cáo, tờ bướm | *distribute leaflets, hand out leaflets* | Thường dùng cho các chiến dịch từ thiện, sự kiện nhỏ hoặc giới thiệu dịch vụ địa phương (SGK tr.88, 94; SBT tr.82). |
| **2** | **Billboard** | \`/ˈbɪlbɔːd/\` | n. | Biển quảng cáo ngoài trời khổ lớn | *digital billboard, advertise on billboards* | Biển quảng cáo đặt tại ngã tư, bên đường cao tốc hoặc các tòa nhà cao tầng (SGK tr.88; SBT tr.81, 82). |
| **3** | **Advert** | \`/ˈædvɜːt/\` | n. | Mẩu quảng cáo, mẩu tin quảng cáo | *place an advert in a newspaper, online advert* | Từ viết tắt thông dụng trong tiếng Anh - Anh của *advertisement*. Đi với động từ **place an advert** (đăng quảng cáo) (SGK tr.88; SBT tr.82). |
| **4** | **Printing press** | \`/ˈprɪntɪŋ pres/\` | n. phr. | Máy in cơ học, xưởng in báo | *invention of the printing press, modern printing press* | Phát minh vĩ đại của Gutenberg năm 1453 giúp sách báo được in hàng loạt, giá rẻ và phổ biến rộng rãi (SBT tr.86). |
| **5** | **Target customer** | \`/ˌtɑːɡɪt ˈkʌstəmə/\` | n. phr. | Khách hàng mục tiêu | *reach target customers, identify target customers* | Nhóm đối tượng khách hàng mà một chiến dịch truyền thông hoặc quảng cáo nhắm tới (SGK tr.92). |
| **6** | **Presence** | \`/ˈprezns/\` | n. | Sự hiện diện, tầm ảnh hưởng (trên MXH) | *social media presence, build an online presence* | Cụm từ hay thi: **have / build a social media presence** (tạo dựng độ nhận diện/ảnh hưởng trên mạng xã hội) (SGK tr.89; SBT tr.82). |
| **7** | **Interactive** | \`/ˌɪntərˈæktɪv/\` | adj. | Có tính tương tác hai chiều | *interactive media, interactive shopping, interactive features* | Xuất phát từ động từ *interact (with)*. Truyền thông số cho phép người dùng bình luận, đặt câu hỏi tức thì nên mang tính *interactive* (SGK tr.92; SBT tr.82). |
| **8** | **Accessible** | \`/əkˈsesəbl/\` | adj. | Dễ tiếp cận, có thể truy cập được | *freely accessible, accessible to everyone* | Đi với giới từ **TO** (*accessible to sb*). Trái nghĩa là *inaccessible*. Danh từ là *accessibility* (SGK tr.92; SBT tr.83). |
| **9** | **Distribute** | \`/dɪˈstrɪbjuːt/\` | v. | Phân phát, phân phối thông tin / ấn phẩm | *distribute news, distribute leaflets* | Trọng âm rơi vào âm tiết thứ 2. Danh từ là *distribution* (SGK tr.92; SBT tr.82: *distribute these leaflets*). |
| **10** | **Instant** | \`/ˈɪnstənt/\` | adj. | Tức thì, ngay lập tức | *instant access, instant feedback* | Đồng nghĩa với *immediate*. Truyền thông trực tuyến cung cấp tin tức và phản hồi tức thì (SBT tr.81, 82; SGK tr.92). |
| **11** | **Fake news** | \`/ˌfeɪk ˈnjuːz/\` | n. phr. | Tin giả, tin tức bịa đặt sai sự thật | *spread fake news, combat fake news* | Danh từ *news* không đếm được, chia động từ số ít (*Fake news is...*), không dùng "a fake news" (SGK tr.90, 95; SBT tr.82, 83). |
| **12** | **Fact-check** | \`/ˈfækt tʃek/\` | v., n. | Kiểm chứng sự thật, xác minh tin tức | *fact-check a story, fact-checking practices* | Hành động kiểm tra tính xác thực của thông tin trước khi tin hoặc chia sẻ (SGK tr.92; SBT tr.89). |
| **13** | **Credible** | \`/ˈkredəbl/\` | adj. | Đáng tin cậy, có căn cứ xác thực | *credible source of news, highly credible* | Đồng nghĩa với *trustworthy / reliable*. Trái nghĩa là *incredible* (khó tin). Danh từ là *credibility* (SGK tr.92; SBT tr.83, 86). |
| **14** | **Viewer** | \`/ˈvjuːə(r)/\` | n. | Khán giả truyền hình, người xem video | *television viewers, attract millions of viewers* | Phân biệt: *viewer* (người xem TV/video), *listener* (người nghe đài), *reader* (độc giả đọc báo) (SGK tr.88, 89; SBT tr.82). |
| **15** | **Audiovisual** | \`/ˌɔːdiəʊˈvɪʒuəl/\` | adj. | Thuộc nghe nhìn (kết hợp cả âm thanh và hình ảnh) | *audiovisual content, audiovisual presentation* | Kết hợp giữa *audio* (âm thanh) và *visual* (hình ảnh), đặc trưng lớn nhất của truyền hình và video trực tuyến (SBT tr.82, 86, 89). |
| **16** | **Here to stay** | \`/hɪə tə steɪ/\` | idiom | Tồn tại lâu dài, là một phần tất yếu | *traditional media is here to stay* | Thành ngữ chỉ một điều gì đó đã ăn sâu vào đời sống và sẽ tiếp tục tồn tại dù có công nghệ mới xuất hiện (SGK tr.92, 93). |
| **17** | **Literacy** | \`/ˈlɪtərəsi/\` | n. | Sự biết chữ, khả năng đọc viết, học vấn | *promote literacy, media literacy* | Sự ra đời của máy in đã thúc đẩy *literacy* trong xã hội. Trái nghĩa là *illiteracy* (nạn mù chữ) (SBT tr.86). |
| **18** | **Account for** | \`/əˈkaʊnt fɔː/\` | phr. v. | Chiếm (tỷ lệ, phần trăm) | *account for 70 per cent, account for the majority* | Cụm động từ cực kỳ hay gặp trong bài thi đọc hiểu và mô tả biểu đồ tròn (SBT tr.82, 87). |
| **19** | **As opposed to** | \`/əz əˈpəʊzd tuː/\` | prep. phr. | Trái ngược với, thay vì | *printed papers as opposed to online news* | Dùng để so sánh sự đối lập giữa hai đối tượng, sau đó là danh từ hoặc V-ing (SGK tr.96; SBT tr.82). |
| **20** | **Reluctant** | \`/rɪˈlʌktənt/\` | adj. | Ngần ngại, do dự, không sẵn lòng | *reluctant to change, reluctant to use* | Cấu trúc: **reluctant to do sth**. Đồng nghĩa với *hesitant*, trái nghĩa với *willing* (SBT tr.91). |

---

## ⚡ 3. NGỮ PHÁP UNIT 7: MỆNH ĐỀ TRẠNG NGỮ CHỈ CÁCH THỨC & KẾT QUẢ

### 📖 Chuyên đề 1: Mệnh đề trạng ngữ chỉ cách thức (Adverbial Clauses of Manner)

**1. Định nghĩa & Liên từ nối: AS, JUST AS, LIKE**
Mệnh đề chỉ cách thức giải thích **hành động được làm như thế nào (HOW)**.
- **as** (như là / theo như): Dùng trong văn phong trang trọng, nói về sự thật, chỉ dẫn hoặc thói quen.  
  *Ví dụ:* Millions of people attended the event **as we had expected**. *(Hàng triệu người đã tham dự đúng như chúng tôi dự đoán).*
- **just as** (đúng như / hệt như): Nhấn mạnh sự giống hệt.  
  *Ví dụ:* Mai designed the promotional poster **just as** her teacher instructed.
- **like** (giống như): Dùng trong văn nói thân mật.  
  *Ví dụ:* I don't have a big social media presence **like you do**.

**2. Cấu trúc giả định với "AS IF / AS THOUGH" (Như thể là)**
Cần phân biệt 3 tình huống rõ ràng:
1. **Tình huống có thật (hoặc rất có thể là thật):** Chia thì bình thường theo ngữ cảnh:  
   - *Look at the dark clouds! It looks **as if it is going to rain**.* *(Nhìn mây đen kìa, trông như trời sắp mưa thật).*
2. **Giả định TRÁI HIỆN TẠI (Unreal Present):** Lùi về **Quá khứ đơn ($V_{2/ed}$)**. Riêng động từ \`to be\` **luôn dùng \`WERE\` cho tất cả các ngôi** (kể cả I, he, she, it)!  
   $$\\mathbf{S + V(hiện\\ tại) + as\\ if / as\\ though + S + were / V_{2/ed}}$$  
   - *Ví dụ SGK tr.88:* We can't promote the show **as if it were a big profit-making event**. *(Thực tế sự kiện phi lợi nhuận).*  
   - *Ví dụ SGK tr.91:* He is acting **as if he were my father**. *(Thực tế anh ta không phải cha tôi).*  
   - *Ví dụ SBT tr.84:* She acts **as if she were happy**, but in fact she is sad.
3. **Giả định TRÁI QUÁ KHỨ (Unreal Past):** Lùi về **Quá khứ hoàn thành ($\\mathbf{had + V_{3/ed}}$)**:  
   $$\\mathbf{S + V + as\\ if / as\\ though + S + had + V_{3/ed}}$$  
   - *Ví dụ SBT tr.84:* Despite the incident, the actor continued **as if nothing had happened**. *(Diễn viên diễn tiếp như thể chẳng có gì xảy ra).*  
   - *Ví dụ SBT tr.84:* Stop eating so quickly **as if you hadn't eaten for days**.

**✍️ Quick Check Drills (Mệnh đề chỉ cách thức):**
1. She talks loudly on the phone as if no one else ______ in the room. (A. is / B. were / C. will be / D. has been)  
   ➔ **Đáp án: B. were** *(Thực tế có người trong phòng, giả định trái hiện tại dùng were).*
2. The injured reporter talked in front of the camera as if the pain ______ him at all. (A. hadn't affected / B. doesn't affect / C. won't affect / D. hasn't affected)  
   ➔ **Đáp án: A. hadn't affected** *(Cơn đau xảy ra trong quá khứ, giả định trái quá khứ lùi về had + V3).*
3. Look at those heavy black clouds! It looks as if it ______ soon. (A. rained / B. is going to rain / C. were raining / D. had rained)  
   ➔ **Đáp án: B. is going to rain** *(Có dấu hiệu mắt thấy mây đen ➔ tình huống có thật ở hiện tại/tương lai).*

---

### 📖 Chuyên đề 2: Mệnh đề trạng ngữ chỉ kết quả (Adverbial Clauses of Result)

Dùng để chỉ kết quả của một hành động hay sự việc với nghĩa: **quá ... đến nỗi mà**.

**1. Cấu trúc với "SO ... THAT"**
- Đi với Tính từ: $\\mathbf{S + be + so + adj + that + S + V}$  
  *Ví dụ:* The news was **so shocking that** everyone stopped talking.
- Đi với Trạng từ: $\\mathbf{S + V + so + adv + that + S + V}$  
  *Ví dụ:* The post spread **so quickly that** thousands of people saw it in minutes.
- Đi với Danh từ số nhiều: $\\mathbf{S + V + so\\ many/few + Plural\\ N + that + S + V}$  
  *Ví dụ:* There are **so many posters that** viewers may not notice ours.
- Đi với Danh từ không đếm được: $\\mathbf{S + V + so\\ much/little + Uncountable\\ N + that + S + V}$  
  *Ví dụ:* There is **so much information that** people get confused.
- **Bẫy thi danh từ số ít:** $S + be + \\mathbf{so + adj + a/an + Singular\\ N + that} + S + V$  
  *Ví dụ:* It was **so popular a podcast that** it reached one million downloads in a week.

**2. Cấu trúc với "SUCH ... THAT"**
Khác với \`SO\`, sau \`SUCH\` **bắt buộc phải có Danh từ (Noun)**:
- Danh từ số ít đếm được: $\\mathbf{S + V + such + a/an + adj + N(số\\ ít) + that + S + V}$  
  *Ví dụ:* The Internet is **such a powerful tool that** it connects people globally.
- Danh từ số nhiều hoặc không đếm được: $\\mathbf{S + V + such + adj + N + that + S + V}$ *(tuyệt đối không dùng a/an)*  
  *Ví dụ:* Social media sites are **such popular tools that** everybody uses them.

**✍️ Quick Check Drills (Mệnh đề chỉ kết quả):**
1. Smartphones have become ______ popular that even small children use them daily. (A. such / B. so / C. too / D. very)  
   ➔ **Đáp án: B. so** *(Sau đó là tính từ 'popular' đứng một mình trước 'that').*
2. It was ______ an informative article that I shared it with my classmates. (A. so / B. such / C. very / D. too)  
   ➔ **Đáp án: B. such** *(Trước cụm danh từ số ít 'an informative article' bắt buộc dùng such).*
3. There were ______ advertisements during the film that I turned off the television. (A. so much / B. so many / C. such / D. such many)  
   ➔ **Đáp án: B. so many** *(Advertisements là danh từ số nhiều đếm được).*

---

### 📝 Chuyên đề 3: Đảo ngữ nâng cao & Các dạng viết lại câu kinh điển Unit 7

**1. Công thức Đảo ngữ (Inversion):**
- **Đảo ngữ với SO:**
  $$\\mathbf{So + adj + be + S + that + Clause}$$
  $$\\mathbf{So + adv + trợ\\ động\\ từ + S + V + that + Clause}$$
  *Ví dụ:* So sensational was the front-page headline that millions of users clicked it.
- **Đảo ngữ với SUCH:**
  $$\\mathbf{Such + be + (a/an) + adj + N + that + Clause}$$
  *Ví dụ:* Such was the influence of the marketing campaign that online sales doubled in two weeks.

**2. 4 Dạng bài viết lại câu tương đương thi THPTQG:**
1. **Dạng 1 (So ↔ Such):**
   - *The podcast was so engaging that I listened twice.* ➔ *It was **such an engaging podcast that** I listened twice.*
2. **Dạng 2 (Too...to ➔ So...that):**
   - *Prime-time advertising is too expensive for small businesses to afford.* ➔ *Prime-time advertising is **so expensive that** small businesses cannot afford it.*
3. **Dạng 3 (Not...enough ➔ So...that):**
   - *The report was not clear enough for ordinary citizens to understand.* ➔ *The report was **so confusing that** ordinary citizens could not understand it.*
4. **Dạng 4 (Thực tế ➔ As if + were):**
   - *In fact, he doesn't own the newspaper, but he behaves like an owner.* ➔ *He behaves **as if he were** the owner of the newspaper.*

---

## 💡 LỜI DẶN DÒ TỪ THẦY THỨC DÀNH CHO NAM VIỆT

Chào Nam Việt,

1. Trước khi làm **60 câu ôn tập HKI**, con đọc lướt lại toàn bộ **Từ vựng Unit 6 (20 từ) + Unit 7 (32 từ)** và **Ngữ pháp (Thể sai khiến Causatives + Mệnh đề cách thức/kết quả)** được tổng hợp ngay ở trên.
2. Ghi nhớ câu thần chú Unit 6: *"HAVE người thì BARE, GET người thì TO, còn VẬT thì cứ V3/ED mà điền!"*.
3. Ghi nhớ bẫy Unit 7: *AS IF/AS THOUGH* trái hiện tại luôn dùng **WERE** cho mọi ngôi; *SO + adj/adv* còn *SUCH + (a/an) + adj + N*.
4. Sau khi ôn xong lý thuyết, con vào làm **60 câu đề cương HKI (Từ vựng Basic)** thật bình tĩnh và đọc kỹ phần giải thích sau mỗi câu nhé!
`;

async function main() {
  console.log(`🚀 Bắt đầu tạo/cập nhật Card Luyện Tập HKI 60 Câu & Bài Giảng Tổng Hợp Unit 6-7 ngày 30/11/2026 cho Bạn Nam Việt (${CONSTANTS.STUDENT_ID})...`);

  const questionsPath = path.resolve(__dirname, 'questions_data_60_30112026.json');
  if (!fs.existsSync(questionsPath)) {
    throw new Error(`Tệp ${questionsPath} không tồn tại!`);
  }
  const questions = JSON.parse(fs.readFileSync(questionsPath, 'utf8'));
  if (questions.length < 50) {
    throw new Error(`Cần tối thiểu 50 câu hỏi, hiện có ${questions.length} câu!`);
  }
  console.log(`📋 Đã tải ${questions.length} câu hỏi đạt chuẩn.`);

  const startOfDay = new Date('2026-11-30T00:00:00.000Z');
  const endOfDay = new Date('2026-11-30T23:59:59.999Z');
  const existingAssignment = await prisma.daily_student_assignments.findFirst({
    where: {
      student_id: CONSTANTS.STUDENT_ID,
      assigned_date: { gte: startOfDay, lte: endOfDay }
    },
    include: {
      learning_units: {
        include: {
          assessments: true
        }
      },
      assessment_attempts: true
    }
  });

  if (existingAssignment) {
    console.log(`🔄 Đã có Assignment ngày 30/11/2026 (${existingAssignment.id}) — cập nhật phần bài giảng tổng hợp Unit 6 + Unit 7 mà giữ nguyên bộ 60 câu hỏi...`);
    await prisma.learning_units.update({
      where: { id: existingAssignment.learning_unit_id },
      data: {
        title: "Ôn Tập Thi Cuối Kỳ 1 (HKI): Tổng Hợp Unit 6 & Unit 7 + Đề Cương 60 Câu (Từ Vựng Basic)",
        description: "Tổng hợp nguyên vẹn Từ vựng & Ngữ pháp Unit 6 (Artificial Intelligence & Thể sai khiến) và Unit 7 (Mass Media & Mệnh đề cách thức/kết quả) kèm 60 câu luyện tập sát cấu trúc Đề cương HKI với từ vựng cơ bản (A2-B1).",
        lecture_content_markdown: LECTURE_MARKDOWN,
        lecture_attachments: []
      }
    });
    await prisma.daily_student_assignments.update({
      where: { id: existingAssignment.id },
      data: {
        teacher_daily_note: "Thầy Thức dặn Nam Việt: Trong Card ngày 30/11/2026 hôm nay, thầy đã tổng hợp lại toàn bộ Từ vựng và Ngữ pháp Unit 6 & Unit 7 đã học vào phần Bài Giảng (không thêm kiến thức mới) để con ôn nhanh trước khi làm 60 câu đề cương HKI (từ vựng cơ bản, dễ hiểu). Con xem lại lý thuyết rồi vào làm bài thật tự tin nhé!"
      }
    });
    console.log(`✅ Đã cập nhật bài giảng cho Learning Unit ID: ${existingAssignment.learning_unit_id}`);
    console.log(`- Assignment ID: ${existingAssignment.id}`);
    console.log(`- Attempt ID: ${existingAssignment.assessment_attempts?.[0]?.id || 'N/A'}`);
    return;
  }

  // Nếu chưa có thì tạo mới trọn bộ
  const learningUnit = await prisma.learning_units.create({
    data: {
      subject_id: CONSTANTS.SUBJECT_ID,
      created_by: CONSTANTS.TEACHER_ID,
      title: "Ôn Tập Thi Cuối Kỳ 1 (HKI): Tổng Hợp Unit 6 & Unit 7 + Đề Cương 60 Câu (Từ Vựng Basic)",
      description: "Tổng hợp nguyên vẹn Từ vựng & Ngữ pháp Unit 6 (Artificial Intelligence & Thể sai khiến) và Unit 7 (Mass Media & Mệnh đề cách thức/kết quả) kèm 60 câu luyện tập sát cấu trúc Đề cương HKI với từ vựng cơ bản (A2-B1).",
      lecture_content_markdown: LECTURE_MARKDOWN,
      lecture_attachments: [],
      is_template: true
    }
  });

  const assignment = await prisma.daily_student_assignments.create({
    data: {
      student_id: CONSTANTS.STUDENT_ID,
      learning_unit_id: learningUnit.id,
      assigned_by: CONSTANTS.TEACHER_ID,
      assigned_date: CONSTANTS.ASSIGNED_DATE,
      custom_session_minutes: 90,
      teacher_daily_note: "Thầy Thức dặn Nam Việt: Trong Card ngày 30/11/2026 hôm nay, thầy đã tổng hợp lại toàn bộ Từ vựng và Ngữ pháp Unit 6 & Unit 7 đã học vào phần Bài Giảng (không thêm kiến thức mới) để con ôn nhanh trước khi làm 60 câu đề cương HKI (từ vựng cơ bản, dễ hiểu). Con xem lại lý thuyết rồi vào làm bài thật tự tin nhé!",
      is_published: true
    }
  });

  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: learningUnit.id,
      title: "Ôn Tập Cuối Kỳ 1 (HKI): 60 Câu Chuẩn Form Đề Cương (Từ Vựng Basic)",
      type: "IN_SESSION_90M",
      time_limit_minutes: 90,
      max_score: 10.00
    }
  });

  const questionRecords = questions.map((q, idx) => {
    const pts = questions.length === 60 ? (idx < 40 ? 0.17 : 0.16) : Number((10.0 / questions.length).toFixed(2));
    return {
      assessment_id: assessment.id,
      order_index: idx + 1,
      type: 'MULTIPLE_CHOICE',
      points: pts,
      question_payload: {
        content_markdown: q.content,
        options: q.options,
        correct_option_id: q.correctAnswer,
        section_name: q.sectionName
      },
      grading_key_payload: {
        correct_option_id: q.correctAnswer,
        explanation_markdown: q.explanation || 'Đáp án chính xác được Thầy Thức biên soạn.'
      }
    };
  });

  await prisma.questions.createMany({ data: questionRecords });

  const attempt = await prisma.assessment_attempts.create({
    data: {
      daily_assignment_id: assignment.id,
      assessment_id: assessment.id,
      student_id: CONSTANTS.STUDENT_ID,
      status: 'NOT_STARTED',
      total_score: 0.0
    }
  });

  console.log(`✅ Đã tạo trọn bộ Card 30/11/2026! Attempt ID: ${attempt.id}`);
}

main()
  .catch(err => {
    console.error("❌ Lỗi khi seed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
