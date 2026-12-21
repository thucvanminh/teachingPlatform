window.YHCT_LESSON = {
  badge: 'YHCT · Chuyên đề 2 / 4',
  meta: 'Bài 5 – 7 · 3 Sơ đồ SVG · 12 Flashcards',
  title: 'Chẩn đoán & Nguyên tắc điều trị',
  subtitle: 'Tứ chẩn (Khám) → Bát cương (Phân loại) → Bát pháp (Chọn phép chữa)',
  logicBanner: {
    title: 'Luồng tư duy lâm sàng 3 bước (Học 1 lần nhớ suốt đời)',
    html: '<strong>Bước 1 (Tứ chẩn):</strong> Thu thập triệu chứng bằng 4 giác quan (Nhìn – Nghe – Hỏi – Sờ/Mạch). → <strong>Bước 2 (Bát cương):</strong> Gom triệu chứng thành 4 cặp đối lập (Nông/Sâu · Lạnh/Nóng · Yếu/Mạnh · Âm/Dương). → <strong>Bước 3 (Bát pháp):</strong> Bệnh ở đâu, tính gì thì dùng đúng 1 trong 8 phép trị!'
  },
  sections: [
    {
      title: 'Bài 5: Tứ chẩn (Vọng – Văn – Vấn – Thiết)',
      tag: 'Bí kíp đọc nhanh Mạch & Lưỡi trong 5 giây',
      svg: {
        src: '/images/yhct/yhct_04_tu_chan_mach.svg',
        caption: 'Sơ đồ 4 bước Tứ chẩn, Thước đo Tần số/Độ sâu Mạch & So sánh Lưỡi Hàn–Nhiệt'
      },
      bodyHtml: `
        <div class="yhct-callout tip">
          <div class="yhct-callout-title">💡 Mẹo học hiểu 4 chữ Hán-Việt của Tứ chẩn</div>
          <ul>
            <li><strong>Vọng</strong> (vọng cảnh = <em>Nhìn</em>): Nhìn Thần, Sắc mặt, Lưỡi. Rêu <strong>vàng dày khô</strong> = Nhiệt; Rêu <strong>trắng ướt</strong> = Hàn.</li>
            <li><strong>Văn</strong> (văn thanh = <em>Nghe, ngửi</em>): Tiếng nhỏ/thở ngắn = Hư; Nói sang sảng = Thực.</li>
            <li><strong>Vấn</strong> (vấn đáp = <em>Hỏi</em>): Hỏi nóng lạnh, mồ hôi, khát, tiêu tiểu, kinh nguyệt.</li>
            <li><strong>Thiết</strong> (thiết mạch = <em>Bắt mạch &amp; Sờ nắn</em>): Nhớ 2 cặp mạch vàng:
              <strong>Phù</strong> (nổi trên = Biểu) ↔ <strong>Trầm</strong> (chìm sâu = Lý);
              <strong>Trì</strong> (&lt;60 = Hàn) · <strong>Hoãn</strong> (60–80 = Bình thường) · <strong>Sác</strong> (&gt;80 = Nhiệt).</li>
          </ul>
        </div>
      `,
      quiz: {
        question: 'Đếm mạch bệnh nhân được 65 lần/phút (nằm trong khoảng 60–80 lần/phút), đây là loại mạch gì?',
        options: ['Mạch trì', 'Mạch sác', 'Mạch huyền', 'Mạch hoãn'],
        answerIndex: 3,
        explanation: 'Mạch Hoãn là mạch bình thường (60–80 lần/phút). Trì < 60 (Hàn), Sác > 80 (Nhiệt).'
      }
    },
    {
      title: 'Bài 6: Bát cương (8 nguyên tắc chẩn đoán)',
      tag: 'Ghép 3 cặp (Biểu/Lý · Hàn/Nhiệt · Hư/Thực) → Tổng cương Âm/Dương',
      svg: {
        src: '/images/yhct/yhct_05_bat_cuong.svg',
        caption: 'Ma trận 4 cặp đối lập của Bát cương & Dấu hiệu chìa khóa phân biệt nhanh'
      },
      bodyHtml: `
        <div class="yhct-callout tip">
          <div class="yhct-callout-title">💡 Mẹo ghép chứng cực nhanh khi làm bài thi trắc nghiệm</div>
          <ul>
            <li><strong>Nhìn MẠCH để tách ngay Biểu/Lý và Hàn/Nhiệt:</strong>
              <ul>
                <li>Thấy <strong>Mạch Phù + Sác</strong>, rêu vàng, sốt ho đờm đặc → <strong>Biểu Nhiệt</strong>!</li>
                <li>Thấy <strong>Mạch Trầm + Trì</strong>, sợ lạnh, tiểu trong, phân lỏng, rêu trắng → <strong>Lý Hàn</strong>!</li>
              </ul>
            </li>
            <li><strong>Phân biệt Hư vs Thực bằng phản xạ cơ thể:</strong> Người yếu (<strong>Hư</strong>) thì ho nhỏ yếu kéo dài, rất thích được xoa bóp ấn nắn (<em>Thiện án</em>). Người ứ trệ (<strong>Thực</strong>) thở ồn ào, sợ đụng vào (<em>Cự án</em>).</li>
          </ul>
        </div>
      `,
      quiz: {
        question: 'Bệnh nhân sợ lạnh, chân tay lạnh, không khát, nước tiểu trong, phân lỏng, rêu lưỡi trắng, mạch TRẦM TRÌ là chứng gì?',
        options: ['Biểu hàn', 'Lý hàn', 'Biểu nhiệt', 'Lý nhiệt'],
        answerIndex: 1,
        explanation: 'Mạch Trầm = bệnh ở sâu (Lý); sợ lạnh, rêu trắng, mạch Trì = Hàn → ghép lại là Lý Hàn!'
      }
    },
    {
      title: 'Bài 7: Bát pháp (8 phương pháp điều trị)',
      tag: 'Bệnh ở đâu dùng phép đó + Chống chỉ định bắt buộc nhớ',
      svg: {
        src: '/images/yhct/yhct_06_bat_phap.svg',
        caption: 'Bản đồ 8 phép trị Bát pháp, vị thuốc đại diện & chống chỉ định lâm sàng'
      },
      bodyHtml: `
        <div class="yhct-callout core">
          <div class="yhct-callout-title">🎯 Câu thần chú nhớ 8 phép &amp; vị thuốc tủ</div>
          <ul>
            <li><strong>Hãn</strong> (mồ hôi → giải biểu): <em>Tía tô</em>, kinh giới, gừng.</li>
            <li><strong>Thổ</strong> (nôn → ứ dạ dày): Muối ăn, phèn xanh (cấm người hư suyễn).</li>
            <li><strong>Hạ</strong> (xổ → táo bón): Muồng trâu, đại hoàng, dầu mè.</li>
            <li><strong>Hòa</strong> (hòa giải → bán biểu bán lý): Lá chanh, bạc hà.</li>
            <li><strong>Ôn</strong> (ấm → chân hàn): Gừng khô, quế chi, phụ tử.</li>
            <li><strong>Thanh</strong> (mát → nhiệt): Rau má, sài đất, lá tre (tránh hư hàn/mới sanh).</li>
            <li><strong>Tiêu</strong> (tiêu viêm/ứ bầm): <em>Tam lăng</em>, hồng hoa, tô mộc (<strong>Cấm người có thai</strong>).</li>
            <li><strong>Bổ</strong> (chữa chính khí <strong>Hư</strong>): 4 nhóm Bổ Âm – Dương – Khí – Huyết.</li>
          </ul>
        </div>
      `,
      quiz: {
        question: 'Bệnh nhân bị té ngã sưng tím cẳng chân (ứ huyết, viêm tấy). Nên chọn phép trị nào trong Bát pháp?',
        options: ['Pháp bổ', 'Bổ dương', 'Pháp tiêu', 'Bổ âm'],
        answerIndex: 2,
        explanation: 'Ngã sưng tím là chấn thương ứ huyết → dùng Pháp Tiêu (tiêu viêm, tiêu ứ) với vị tiêu biểu như Tam lăng, Hồng hoa.'
      }
    }
  ],
  flashcards: [
    { tag: 'Bài 5 · Tứ chẩn', front: 'Tứ chẩn gồm 4 phương pháp nào?', back: 'Vọng (nhìn) – Văn (nghe, ngửi) – Vấn (hỏi) – Thiết (bắt mạch, sờ nắn)', tip: '4 giác quan của người thầy thuốc.' },
    { tag: 'Bài 5 · Tứ chẩn', front: 'Rêu lưỡi vàng, dày, khô báo hiệu bệnh gì?', back: 'Bệnh Nhiệt (nóng bên trong làm khô và vàng rêu lưỡi)', tip: 'Trắng ướt = Hàn · Vàng dày khô = Nhiệt.' },
    { tag: 'Bài 5 · Tứ chẩn', front: 'Mạch Phù vs Mạch Trầm khác nhau thế nào?', back: 'Phù: sờ nhẹ đã thấy (bệnh ở Biểu) · Trầm: ấn sát xương mới thấy (bệnh ở Lý)', tip: 'Phù = nổi trên mặt nước; Trầm = chìm dưới đáy.' },
    { tag: 'Bài 5 · Tứ chẩn', front: 'Phân loại tốc độ mạch Trì – Hoãn – Sác?', back: 'Trì: < 60 (Hàn) · Hoãn: 60–80 (Bình thường) · Sác: > 80 (Nhiệt)', tip: 'Lạnh thì chạy chậm (Trì); Nóng sốt tim đập nhanh (Sác).' },
    { tag: 'Bài 6 · Bát cương', front: 'Bát cương gồm 4 cặp cương lĩnh nào?', back: 'Biểu–Lý · Hàn–Nhiệt · Hư–Thực · Âm–Dương', tip: 'Vị trí · Tính chất · Chính/Tà · Tổng cương.' },
    { tag: 'Bài 6 · Bát cương', front: 'Thiện án vs Cự án nghĩa là gì?', back: 'Thiện án: thích ấn nắn (Hư chứng) · Cự án: sợ ấn nắn (Thực chứng)', tip: 'Đau mỏi do thiếu sức → thích bóp; Đau do sưng ứ → đụng là đau.' },
    { tag: 'Bài 6 · Bát cương', front: 'Sốt, ho, đờm đặc, lưỡi đỏ, rêu vàng, mạch Phù Sác là chứng gì?', back: 'Biểu Nhiệt', tip: 'Phù = Biểu; Lưỡi đỏ, rêu vàng, Sác = Nhiệt.' },
    { tag: 'Bài 7 · Bát pháp', front: 'Pháp Hãn là gì? Vị thuốc tiêu biểu?', back: 'Làm ra mồ hôi để giải biểu · Vị tiêu biểu: Tía tô, kinh giới, gừng', tip: 'Hãn = mồ hôi (như “hãn mã”). Cấm dùng khi mất nước, mất máu.' },
    { tag: 'Bài 7 · Bát pháp', front: 'Pháp Bổ dùng để chữa chứng gì?', back: 'Chữa chứng HƯ (chính khí suy yếu)', tip: 'Gồm 4 nhánh: Bổ Âm, Bổ Dương, Bổ Khí, Bổ Huyết.' },
    { tag: 'Bài 7 · Bát pháp', front: 'Pháp Tiêu dùng khi nào? Vị thuốc nào tiêu biểu? Chống chỉ định?', back: 'Chấn thương, sưng tím, viêm ứ · Vị: Tam lăng, hồng hoa · Cấm phụ nữ có thai', tip: 'Tiêu = làm tan khối ứ/viêm.' },
    { tag: 'Bài 7 · Bát pháp', front: 'Pháp Hòa dùng cho loại bệnh nào?', back: 'Bệnh Bán biểu bán lý (lúc nóng lúc lạnh)', tip: 'Không dùng khi bệnh còn ở Biểu hoặc đã vào sâu trong Lý.' },
    { tag: 'Bài 7 · Bát pháp', front: 'Pháp Thanh tránh dùng cho đối tượng nào?', back: 'Người hư hàn và phụ nữ mới sanh', tip: 'Thuốc tính mát lạnh sẽ làm lạnh thêm cơ thể đang hư hàn.' }
  ]
};
