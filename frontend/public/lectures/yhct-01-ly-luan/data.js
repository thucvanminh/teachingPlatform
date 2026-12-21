window.YHCT_LESSON = {
  badge: 'YHCT · Chuyên đề 1 / 4',
  meta: 'Bài 1 – 4 · 3 Sơ đồ SVG · 12 Flashcards',
  title: 'Lý luận cơ bản Y học cổ truyền',
  subtitle: 'Âm Dương · Ngũ Hành · Tạng Phủ · Nguyên nhân gây bệnh (Học hiểu bản chất, không học vẹt)',
  logicBanner: {
    title: 'Mạch tư duy 1 câu cho cả 4 bài',
    html: 'Cơ thể khỏe mạnh là <strong>Âm Dương cân bằng</strong> và <strong>Ngũ Hành (5 Tạng)</strong> hỗ trợ – kiềm chế hài hòa. Khi <strong>Ngoại nhân (trời đất)</strong>, <strong>Nội nhân (cảm xúc)</strong> hoặc <strong>Lối sống</strong> phá vỡ cân bằng đó → sinh bệnh!'
  },
  sections: [
    {
      title: 'Bài 1: Học thuyết Âm Dương',
      tag: 'Hiểu quy tắc ánh nắng mặt trời → suy ra mọi thuộc tính',
      svg: {
        src: '/images/yhct/yhct_01_am_duong.svg',
        caption: 'Sơ đồ Âm Dương, 4 Quy luật cơ bản và Cơ chế sinh bệnh (Chạm để phóng to)'
      },
      bodyHtml: `
        <div class="yhct-callout tip">
          <div class="yhct-callout-title">💡 Mẹo học hiểu: Tưởng tượng người đang cúi làm ruộng dưới nắng</div>
          <ul>
            <li><strong>Chỗ nào đón nắng = DƯƠNG:</strong> Đầu, Lưng, Mặt sau, Bên ngoài, Trên, Sáng, Nóng, Động, Khí, <strong>Lục phủ</strong> (vận chuyển liên tục).</li>
            <li><strong>Chỗ nào khuất nắng = ÂM:</strong> Chân, Bụng, Mặt trước, Bên trong, Dưới, Tối, Lạnh, Tĩnh, Huyết, <strong>Ngũ tạng</strong> (tàng trữ tĩnh lặng).</li>
            <li><strong>Mẹo thời gian:</strong> Buổi sáng mặt trời lên → <strong>Dương</strong>; Tối/nửa đêm → <strong>Âm</strong>.</li>
            <li><strong>Mẹo vị thuốc:</strong> Vị <strong>Cay, Ngọt</strong> (ấm, phát tán) = Dương dược; Vị <strong>Đắng, Chua, Mặn</strong> (mát, thu liễm) = Âm dược.</li>
          </ul>
        </div>
        <div class="yhct-callout core">
          <div class="yhct-callout-title">🧠 Phân biệt 4 Quy luật trong 10 giây</div>
          <ul>
            <li><strong>Đối lập:</strong> Mâu thuẫn, chế ước (Ngày ↔ Đêm).</li>
            <li><strong>Hỗ căn:</strong> Nương tựa nhau mới sống được (Ga ↔ Thắng xe; Vật chất ↔ Cơ năng).</li>
            <li><strong>Tiêu trưởng:</strong> Vận động, chuyển hóa lẫn nhau (Tiêu chảy mất nước → sốt cao, co giật).</li>
            <li><strong>Bình hành:</strong> Giữ thế cân bằng động (Đồng hóa ↔ Dị hóa).</li>
          </ul>
        </div>
        <div class="yhct-callout warn">
          <div class="yhct-callout-title">⚠ Bẫy hay hỏi thi: Thịnh = Ngoại · Hư = Nội</div>
          <p><strong>Dương thịnh sinh NGOẠI nhiệt</strong> (sốt 39°C, khớp sưng nóng đỏ đau → Dương chứng). Đừng chọn nhầm "Âm hư sinh nội hàn" (sai! Thiếu âm mát thì trong người phải <strong>nóng</strong> → Âm hư sinh nội nhiệt!).</p>
        </div>
      `,
      quiz: {
        question: 'Bệnh nhân sốt 39°C, các khớp sưng, nóng, đỏ, đau. Dựa vào bản chất Âm Dương, đây thuộc chứng nào?',
        options: ['Dương chứng', 'Âm chứng', 'Âm hư', 'Dương hư'],
        answerIndex: 0,
        explanation: 'Nóng, đỏ, sốt cao, cấp tính là biểu hiện Dương thịnh mạnh → thuộc Dương chứng.'
      }
    },
    {
      title: 'Bài 2: Học thuyết Ngũ Hành',
      tag: 'Vòng tròn Tương Sinh – Ngôi sao Tương Khắc & Bảng quy nạp 5 Tạng',
      svg: {
        src: '/images/yhct/yhct_02_ngu_hanh.svg',
        caption: 'Vòng Tương sinh (ngoài), Sao Tương khắc (trong) & 4 mẹo nhớ nhanh Ngũ Hành'
      },
      bodyHtml: `
        <div class="yhct-callout tip">
          <div class="yhct-callout-title">💡 Mẹo nối dây chuyền tự nhiên (không cần học thuộc bảng!)</div>
          <ul>
            <li><strong>Tương sinh (Mẹ sinh Con):</strong> Gỗ (Mộc) cháy ra Lửa (Hỏa) → tro thành Đất (Thổ) → trong đất có Quặng (Kim) → kim loại nung chảy thành Nước (Thủy) → nước tưới Cây (Mộc).</li>
            <li><strong>Tương khắc (Kiềm chế):</strong> Rễ cây đâm Đất (Mộc khắc Thổ) → Đất đắp đê chặn Nước (Thổ khắc Thủy) → Nước dập Lửa (Thủy khắc Hỏa) → Lửa chảy Kim loại (Hỏa khắc Kim) → Rìu sắt chặt Cây (Kim khắc Mộc).</li>
            <li><strong>Nhớ Tương Thừa vs Tương Vũ:</strong> <em>Thừa</em> = mạnh thừa sức đè bẹp; <em>Vũ</em> (vũ nhục) = yếu quá bị đánh ngược lại!</li>
          </ul>
        </div>
        <div class="yhct-callout core">
          <div class="yhct-callout-title">🎯 Công thức vàng đi thi: Sao tẩm dẫn thuốc &amp; Kiêng ăn</div>
          <p>Mỗi tạng ăn khớp 1 vị: <strong>Can-Chua (Dấm) · Tâm-Đắng (Mật) · Tỳ-Ngọt (Đường) · Phế-Cay (Gừng) · Thận-Mặn (Muối)</strong>. Vừa đủ thì dẫn thuốc vào tạng đó, nhưng <strong>ăn quá nhiều sẽ hại chính tạng đó</strong> (VD: viêm phế quản kiêng đồ cay; muốn dẫn thuốc vào Thận sao tẩm nước muối).</p>
        </div>
      `,
      quiz: {
        question: 'Muốn dẫn thuốc vào tạng Tỳ, ta cần sao tẩm thuốc với vị gì?',
        options: ['Nước muối', 'Nước đường', 'Nước gừng', 'Dấm'],
        answerIndex: 1,
        explanation: 'Tỳ thuộc hành Thổ → vị Ngọt → sao tẩm nước Đường. (Thận-Mặn-Muối, Phế-Cay-Gừng, Can-Chua-Dấm).'
      }
    },
    {
      title: 'Bài 3 & 4: Học thuyết Tạng Phủ & Nguyên nhân gây bệnh',
      tag: 'Phân tầng Tam Tiêu + 6 Tà khí Ngoại nhân + Thất tình Nội nhân',
      svg: {
        src: '/images/yhct/yhct_03_tang_phu_nguyen_nhan.svg',
        caption: 'Bản đồ Tam Tiêu (Thượng – Trung – Hạ) & 3 Nhóm Nguyên nhân gây bệnh'
      },
      bodyHtml: `
        <div class="yhct-callout tip">
          <div class="yhct-callout-title">💡 Mẹo phân biệt Tạng vs Phủ &amp; Chức năng Ngũ Tạng</div>
          <ul>
            <li><strong>Tạng = Tàng trữ</strong> (kho chứa tinh, khí, huyết); <strong>Phủ = Chứa đựng, tiêu hóa &amp; thải trừ</strong> (ống dẫn rỗng).</li>
            <li><strong>Nhớ 5 chức năng tủ hay thi:</strong> <strong>Can</strong> tàng huyết &amp; chủ sơ tiết · <strong>Tâm</strong> tàng thần &amp; huyết mạch · <strong>Tỳ</strong> vận hóa thủy thấp (tạo Tinh hậu thiên từ thức ăn) · <strong>Phế</strong> tuyên phát – túc giáng · <strong>Thận</strong> tàng tinh (biểu lý với Bàng quang).</li>
          </ul>
        </div>
        <div class="yhct-callout warn">
          <div class="yhct-callout-title">⚠ 2 Đặc tính ĐỘC QUYỀN của Lục Dâm hay bẫy thi</div>
          <ul>
            <li><strong>Chỉ riêng HỎA tà:</strong> Có đặc tính <strong>gây chảy máu</strong> (nhiệt bức huyết vọng hành).</li>
            <li><strong>Chỉ riêng HÀN tà:</strong> Có đặc tính <strong>co rút, co cứng</strong> (lạnh làm gân mạch co lại, đau tăng khi lạnh).</li>
            <li><strong>Thất tình:</strong> Hay cáu gắt, bực bội → bệnh tạng <strong>Can</strong> (Nộ thương Can).</li>
            <li><strong>Bất nội ngoại nhân:</strong> Ăn uống, lao lực, ứ huyết, chấn thương/trùng thú cắn.</li>
          </ul>
        </div>
      `,
      quiz: {
        question: 'Đặc tính nào dưới đây chỉ thuộc RIÊNG Hỏa tà (trong Lục dâm)?',
        options: ['Gây chảy máu', 'Làm tiêu hao tân dịch', 'Nóng', 'Thuộc dương tà'],
        answerIndex: 0,
        explanation: 'Thử (nắng) cũng nóng, thuộc dương tà và hao tân dịch; chỉ riêng Hỏa tà có đặc tính gây chảy máu.'
      }
    }
  ],
  flashcards: [
    { tag: 'Bài 1 · Âm Dương', front: '4 quy luật của học thuyết Âm Dương là gì?', back: 'Đối lập – Hỗ căn – Tiêu trưởng – Bình hành', tip: 'Đừng nhầm với Tương sinh/Tương khắc (của Ngũ Hành)!' },
    { tag: 'Bài 1 · Âm Dương', front: 'Quy luật Hỗ căn nghĩa là gì?', back: 'Tuy đối lập nhưng nương tựa vào nhau để tồn tại', tip: 'Hỗ = hỗ trợ, Căn = gốc rễ (như Ga và Thắng xe).' },
    { tag: 'Bài 1 · Âm Dương', front: 'Ngũ tạng và Lục phủ, bên nào thuộc Âm, bên nào thuộc Dương?', back: 'Ngũ tạng thuộc Âm (tàng trữ, tĩnh) · Lục phủ thuộc Dương (vận chuyển, động)', tip: 'Kho chứa = Âm; Đường ống vận chuyển = Dương.' },
    { tag: 'Bài 2 · Ngũ Hành', front: '4 quy luật của học thuyết Ngũ Hành là gì?', back: 'Tương sinh – Tương khắc – Tương thừa – Tương vũ', tip: 'Sinh/Khắc là bình thường; Thừa (quá mạnh)/Vũ (ngược lại) là bệnh lý.' },
    { tag: 'Bài 2 · Ngũ Hành', front: 'Nguyên tắc điều trị theo Ngũ Hành?', back: '“Hư thì bổ mẹ, thực thì tả con”', tip: 'Yếu (Hư) nhờ Mẹ nuôi; Quá mạnh (Thực) xả bớt sang Con.' },
    { tag: 'Bài 2 · Ngũ Hành', front: 'Muốn dẫn thuốc vào Tỳ / Thận thì sao tẩm với gì?', back: 'Vào Tỳ: nước Đường (ngọt) · Vào Thận: nước Muối (mặn)', tip: 'Can-Dấm · Tâm-Mật · Tỳ-Đường · Phế-Gừng · Thận-Muối.' },
    { tag: 'Bài 3 · Tạng Phủ', front: 'Tinh hậu thiên được tạo thành từ đâu?', back: 'Từ thức ăn (do Tỳ Vị vận hóa)', tip: 'Tiên thiên = từ cha mẹ (tàng ở Thận); Hậu thiên = ăn uống sau khi sinh.' },
    { tag: 'Bài 3 · Tạng Phủ', front: 'Tạng nào chủ Tuyên phát – Túc giáng? Tạng nào chủ Sơ tiết?', back: 'Phế: Tuyên phát – Túc giáng · Can: Chủ sơ tiết & Tàng huyết', tip: 'Phổi thở ra/hít xuống = Tuyên phát/Túc giáng.' },
    { tag: 'Bài 3 · Tạng Phủ', front: 'Phủ nào có quan hệ biểu lý với tạng Thận?', back: 'Bàng quang', tip: 'Thận lọc nước tiểu → chứa ở Bàng quang.' },
    { tag: 'Bài 4 · Nguyên nhân', front: '3 nhóm nguyên nhân gây bệnh theo YHCT?', back: 'Ngoại nhân (Lục dâm) · Nội nhân (Thất tình) · Bất nội ngoại nhân', tip: 'Trời đất (ngoài) · Cảm xúc (trong) · Ăn uống/Lao lực/Chấn thương.' },
    { tag: 'Bài 4 · Nguyên nhân', front: 'Đặc tính riêng của Hỏa tà và Hàn tà?', back: 'Hỏa tà: Gây chảy máu · Hàn tà: Co rút, co cứng', tip: 'Lửa đốt vỡ mạch → chảy máu; Lạnh quá → co rúm lại.' },
    { tag: 'Bài 4 · Nguyên nhân', front: 'Hay cáu gắt, bực bội biểu hiện bệnh lý tạng nào?', back: 'Tạng Can (Giận quá hại Can)', tip: 'Can (Giận) · Tâm (Vui) · Tỳ (Lo) · Phế (Buồn) · Thận (Sợ).' }
  ]
};
