window.YHCT_LESSON = {
  badge: 'YHCT · Chuyên đề 4 / 4',
  meta: 'Bài 13 – 14 · 3 Sơ đồ SVG · 12 Flashcards',
  title: 'Dược học cổ truyền & Toa căn bản',
  subtitle: '8 Nhóm thuốc YHCT thường dùng · Mẹo giải mã tên vị thuốc · 10 Vị Toa căn bản thanh lọc cơ thể',
  logicBanner: {
    title: 'Bí quyết thuộc hàng chục vị thuốc Nam mà KHÔNG cần học vẹt',
    html: '<strong>1) Đọc tên suy ra bộ phận dùng:</strong> <em>Chi</em> = cành, <em>Căn</em> = rễ/thân rễ, <em>Bì</em> = vỏ, <em>Diệp</em> = lá, <em>Nhân</em> = hạt. <strong>2) Nhớ vị suy ra công năng:</strong> Vị <strong>Cay</strong> → Giải biểu (ra mồ hôi); Vị <strong>Đắng/Mát</strong> → Thanh nhiệt. <strong>3) Toa căn bản</strong> = 10 cây quanh nhà mở đủ 3 cửa thải độc (Mồ hôi – Nước tiểu – Đại tiện)!'
  },
  sections: [
    {
      title: 'Bài 13: Bản đồ 8 Nhóm thuốc YHCT thường dùng',
      tag: 'Phân loại theo công năng · Giải biểu vs Thanh nhiệt · 4 Nhóm thuốc bổ',
      svg: {
        src: '/images/yhct/yhct_10_nhom_thuoc_yhct.svg',
        caption: 'Bản đồ toàn cảnh 8 nhóm thuốc YHCT thường dùng (Chạm để phóng to)'
      },
      bodyHtml: `
        <div class="yhct-callout tip">
          <div class="yhct-callout-title">💡 Mẹo tách nhóm Giải biểu vs Thanh nhiệt (ra thi cực nhiều!)</div>
          <ul>
            <li><strong>Thuốc Giải biểu</strong> luôn có <strong>vị CAY</strong> để phát hãn (ra mồ hôi):
              <ul>
                <li><em>Phong hàn (cay ấm):</em> <strong>Quế chi</strong>, <strong>Sinh khương (gừng)</strong>, <strong>Kinh giới</strong>, Tô diệp, Hành.</li>
                <li><em>Phong nhiệt (cay mát):</em> <strong>Bạc hà</strong>, Cúc hoa, Cát căn (sắn dây).</li>
              </ul>
            </li>
            <li><strong>Thuốc Thanh nhiệt</strong> tính <strong>mát/lạnh</strong> để hạ nhiệt giải độc bên trong: <strong>Bạch mao căn (cỏ tranh)</strong>, <strong>Khổ qua (mướp đắng)</strong>, <strong>Nhân trần</strong>, <strong>Cúc hoa</strong>, Kim ngân hoa, Diếp cá, Sài đất, Bồ công anh, Sinh địa.</li>
            <li><strong>Chú ý:</strong> <em>Cúc hoa</em> xuất hiện ở cả Giải biểu phong nhiệt &amp; Thanh nhiệt; còn <em>Kinh giới, Quế chi, Gừng</em> là Giải biểu (KHÔNG phải thanh nhiệt!).</li>
          </ul>
        </div>
      `,
      quiz: {
        question: 'Thuốc giải biểu thường có vị gì để đưa ngoại tà ra ngoài qua đường mồ hôi?',
        options: ['Mặn', 'Ngọt', 'Cay', 'Đắng'],
        answerIndex: 2,
        explanation: 'Vị CAY có tính phát tán, làm ra mồ hôi (phát hãn) — đặc trưng cốt lõi của nhóm thuốc Giải biểu.'
      }
    },
    {
      title: 'Mẹo giải mã Bộ phận dùng & Top 4 Bẫy thi Dược học',
      tag: 'Quế chi (6–12g, cành, kỵ thai) · Gừng (thân rễ) · Cam già (Chỉ xác)',
      svg: {
        src: '/images/yhct/yhct_11_thuoc_bo_4_nhom.svg',
        caption: 'Giải mã chữ Hán-Việt tìm bộ phận dùng & 4 bẫy trắc nghiệm hay gặp nhất'
      },
      bodyHtml: `
        <div class="yhct-callout warn">
          <div class="yhct-callout-title">⚠ 5 Câu hỏi “tủ” chắc chắn gặp lại trong đề thi</div>
          <ul>
            <li><strong>Quế chi:</strong> Bộ phận dùng = <strong>Cành</strong> · Liều = <strong>6–12g/ngày</strong> · Kiêng kị = <strong>Phụ nữ có thai</strong>.</li>
            <li><strong>Gừng (Sinh khương):</strong> Bộ phận dùng = <strong>Thân rễ</strong> (không phải quả hay hạt!).</li>
            <li><strong>Cam thảo đất:</strong> Bộ phận dùng = <strong>Toàn cây bỏ rễ</strong>.</li>
            <li><strong>Cam già</strong> còn gọi là <strong>Chỉ xác</strong> (còn quả non là <em>Chỉ thực</em>).</li>
            <li><strong>Thảo quyết minh dùng sống:</strong> Chữa <strong>táo bón</strong> (nhuận trường).</li>
          </ul>
        </div>
      `,
      quiz: {
        question: 'Quế chi kiêng kị với đối tượng / trường hợp nào sau đây?',
        options: ['Phụ nữ có thai', 'Cảm phong hàn', 'Đau nhức xương khớp', 'Dương hư'],
        answerIndex: 0,
        explanation: 'Quế chi vị cay tính ấm, hoạt huyết mạnh → kiêng kị tuyệt đối với phụ nữ có thai.'
      }
    },
    {
      title: 'Bài 14: Toa căn bản (10 vị thuốc Nam quanh nhà)',
      tag: 'Gom 10 vị thành 5 nhóm công năng → dễ thuộc cả liều & vị thay thế',
      svg: {
        src: '/images/yhct/yhct_12_toa_can_ban.svg',
        caption: 'Sơ đồ 10 vị Toa căn bản chia thành 5 nhóm công năng thanh lọc cơ thể'
      },
      bodyHtml: `
        <div class="yhct-callout core">
          <div class="yhct-callout-title">🌿 Hiểu cơ chế “Thanh lọc 3 cửa” của Toa căn bản</div>
          <ul>
            <li><strong>Cửa 1 — Mồ hôi (Giải biểu):</strong> Ké đầu ngựa (8–10g), Sả (4–6g).</li>
            <li><strong>Cửa 2 — Nước tiểu &amp; Lợi mật:</strong> <strong>Rễ tranh</strong> (8–10g: <em>lợi tiểu</em>, cầm máu, hạ sốt), <strong>Rau má</strong> (10–12g: <em>thanh nhiệt</em>, lợi mật, chống viêm), Cam thảo đất (10–12g).</li>
            <li><strong>Cửa 3 — Đại tiện (Nhuận trường):</strong> Muồng trâu (3–5g lá).</li>
            <li><strong>Hỗ trợ Hạ sốt &amp; Bảo vệ dạ dày:</strong> Cỏ mực (10–12g), Cỏ mần trầu (10–15g) hạ sốt chống viêm; Gừng (3–5g) &amp; Trần bì (4–6g) làm ấm, kích thích tiêu hóa, loãng đàm để trung hòa tính mát của cả thang thuốc!</li>
          </ul>
        </div>
      `,
      quiz: {
        question: 'Trong Toa căn bản, Rễ tranh (Bạch mao căn) có tác dụng nổi bật nào sau đây?',
        options: ['Giải cảm', 'Chống co thắt', 'Lợi tiểu', 'An thần'],
        answerIndex: 2,
        explanation: 'Rễ tranh (8–10g) có tác dụng chính là lợi tiểu, cầm máu, hạ sốt (thay thế bằng râu ngô, râu mèo, mã đề).'
      }
    }
  ],
  flashcards: [
    { tag: 'Bài 13 · Giải biểu', front: 'Quế chi: Bộ phận dùng, liều dùng và kiêng kị?', back: 'Bộ phận: Cành · Liều: 6–12g/ngày · Kiêng kị: Phụ nữ có thai', tip: '“Chi” = cành. Hỏi rất nhiều trong đề thi!' },
    { tag: 'Bài 13 · Giải biểu', front: 'Thuốc giải biểu thường có vị gì? Gồm 3 phân nhóm nào?', back: 'Vị CAY · 3 nhóm: Phát tán phong hàn (ấm), Phong nhiệt (mát), Phong thấp (khớp)', tip: 'Cay làm ấm/mở lỗ chân lông để đẩy tà qua mồ hôi.' },
    { tag: 'Bài 13 · Dược liệu', front: 'Bộ phận dùng của Gừng (Sinh khương) là gì?', back: 'Thân rễ', tip: 'Củ gừng thực chất về thực vật học là thân rễ.' },
    { tag: 'Bài 13 · Thanh nhiệt', front: 'Bạch mao căn là cây gì? Thuộc nhóm thuốc nào?', back: 'Thân rễ Cỏ tranh · Thuộc nhóm Thanh nhiệt (và Lợi tiểu)', tip: '“Mao” = cỏ tranh, “Căn” = rễ.' },
    { tag: 'Bài 13 · Thanh nhiệt', front: 'Kể tên 5 vị thuốc Thanh nhiệt điển hình hay ra thi?', back: 'Bạch mao căn, Cúc hoa, Khổ qua, Nhân trần, Kim ngân hoa (hoặc Sài đất, Bồ công anh)', tip: 'Nhớ phân biệt với Kinh giới, Quế chi, Gừng (nhóm Giải biểu!).' },
    { tag: 'Bài 13 · Thuốc bổ', front: '4 phân nhóm thuốc bổ dưỡng và mỗi nhóm 1 vị tiêu biểu?', back: 'Bổ Âm (Thiên môn, Câu kỷ tử) · Bổ Dương (Đỗ trọng, Hải mã) · Bổ Khí (Nhân sâm, Đinh lăng) · Bổ Huyết (Đương quy, Hà thủ ô, Thục địa)', tip: 'Tương ứng 4 mặt Âm – Dương – Khí – Huyết.' },
    { tag: 'Bài 13 · An thần', front: 'Kể tên 5 vị thuốc An thần trong giáo trình?', back: 'Toan táo nhân (sao đen), Long nhãn, Viễn chí (bỏ lõi), Lạc tiên, Tâm sen (2–4g)', tip: 'Tâm sen liều rất nhỏ (2–4g) vì đắng lạnh.' },
    { tag: 'Bài 13 · Điều kinh', front: '2 vị thuốc Điều kinh kinh điển trong Bài 13?', back: 'Ích mẫu (15–20g, bỏ rễ) và Ngải cứu (6–12g, lá cành non)', tip: '“Ích mẫu” nghĩa đen là có ích cho người mẹ!' },
    { tag: 'Bài 14 · Toa căn bản', front: 'Bộ phận dùng của Cam thảo đất là gì?', back: 'Toàn cây bỏ rễ (liều 10–12g)', tip: 'Rau má & Sả dùng cả rễ; Cam thảo đất, Cỏ mần trầu, Ké đầu ngựa đều BỎ RỄ.' },
    { tag: 'Bài 14 · Toa căn bản', front: 'Tên gọi khác của dược liệu Cam già vs Cam non?', back: 'Cam già = Chỉ xác · Cam non = Chỉ thực', tip: 'Xác (vỏ/già) ↔ Thực (hạt/non).' },
    { tag: 'Bài 14 · Toa căn bản', front: 'Thảo quyết minh dùng sống có tác dụng chữa bệnh gì?', back: 'Chữa Táo bón (nhuận trường)', tip: 'Dùng sống nhuận trường; sao vàng mới an thần, sáng mắt.' },
    { tag: 'Bài 14 · Toa căn bản', front: 'Ứng dụng tổng quát của Toa căn bản (10 vị thuốc Nam)?', back: 'Thanh lọc cơ thể (hạ sốt, lợi tiểu, lợi mật/tiêu hóa, nhuận trường, chống viêm)', tip: 'Gồm 10 cây quanh nhà, có thể thay thế bằng vị cùng công năng.' }
  ]
};
