// Chuyên đề 4: Dược học cổ truyền & Toa căn bản (Bài 13–14) — 60 câu hỏi trắc nghiệm
// Bao gồm 15 câu gốc từ yhct_questions_part2.js (card4) + 45 câu mới bám sát 04-duoc-hoc-toa-can-ban.md
module.exports = [
  // =========================================================================
  // BÀI 13: CÁC NHÓM THUỐC YHCT (38 câu: 10 câu gốc + 28 câu mới)
  // =========================================================================

  // --- 10 câu gốc Bài 13 ---
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bộ phận dùng của Quế chi:',
    options: [
      { id: 'A', text: 'Thân.' },
      { id: 'B', text: 'Rễ.' },
      { id: 'C', text: 'Lá.' },
      { id: 'D', text: 'Cành.' },
    ],
    correct: 'D',
    exp: 'Mẹo Hán-Việt: “Chi” nghĩa là cành → Quế chi dùng cành quế.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Liều dùng của Quế chi:',
    options: [
      { id: 'A', text: '3–5g.' },
      { id: 'B', text: '2–8g.' },
      { id: 'C', text: '4–10g.' },
      { id: 'D', text: '6–12g.' },
    ],
    correct: 'D',
    exp: 'Liều dùng chuẩn của Quế chi theo giáo trình là 6–12g/ngày.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Quế chi kiêng kị:',
    options: [
      { id: 'A', text: 'Phụ nữ có thai.' },
      { id: 'B', text: 'Cảm phong hàn.' },
      { id: 'C', text: 'Đau nhức xương khớp.' },
      { id: 'D', text: 'Dương hư.' },
    ],
    correct: 'A',
    exp: 'Quế chi vị cay tính ấm, hoạt huyết mạnh → kiêng kị với phụ nữ có thai.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Thuốc giải biểu thường có vị:',
    options: [
      { id: 'A', text: 'Mặn.' },
      { id: 'B', text: 'Ngọt.' },
      { id: 'C', text: 'Cay.' },
      { id: 'D', text: 'Đắng.' },
    ],
    correct: 'C',
    exp: 'Thuốc giải biểu đa số có vị CAY (phát tán, làm ra mồ hôi để đẩy ngoại tà ở biểu ra ngoài).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bộ phận dùng của Gừng:',
    options: [
      { id: 'A', text: 'Quả non.' },
      { id: 'B', text: 'Thân rễ.' },
      { id: 'C', text: 'Hạt.' },
      { id: 'D', text: 'Lá.' },
    ],
    correct: 'B',
    exp: 'Gừng (Sinh khương) dùng phần thân rễ (củ gừng mọc ngầm dưới đất).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Thuốc có tác dụng thanh nhiệt là:',
    options: [
      { id: 'A', text: 'Quế chi.' },
      { id: 'B', text: 'Kinh giới.' },
      { id: 'C', text: 'Thiên hóa phấn.' },
      { id: 'D', text: 'Bạc hà.' },
    ],
    correct: 'C',
    exp: 'Quế chi, Kinh giới, Bạc hà đều thuộc nhóm Giải biểu; Thiên hoa (hóa) phấn là vị thuốc Thanh nhiệt.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bạch mao căn thuộc nhóm thuốc:',
    options: [
      { id: 'A', text: 'Giải biểu.' },
      { id: 'B', text: 'Giải cơ.' },
      { id: 'C', text: 'Thanh nhiệt.' },
      { id: 'D', text: 'Phát hãn.' },
    ],
    correct: 'C',
    exp: 'Bạch mao căn (thân rễ cỏ tranh) thuộc nhóm thuốc Thanh nhiệt (và lợi tiểu).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Những thuốc thuộc nhóm thanh nhiệt:',
    options: [
      { id: 'A', text: 'Quế chi, Sinh khương, Cát căn.' },
      { id: 'B', text: 'Sinh khương, Kinh giới, Hành lá.' },
      { id: 'C', text: 'Quế chi, Bạc hà, Tía tô.' },
      { id: 'D', text: 'Bạch mao căn, Sinh địa, Khổ qua.' },
    ],
    correct: 'D',
    exp: 'Bạch mao căn (cỏ tranh), Sinh địa, Khổ qua (mướp đắng) đều tính mát/lạnh thuộc nhóm Thanh nhiệt. Các đáp án A, B, C đều là thuốc Giải biểu.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Thuốc KHÔNG phải nhóm thanh nhiệt:',
    options: [
      { id: 'A', text: 'Nhân trần.' },
      { id: 'B', text: 'Cúc hoa.' },
      { id: 'C', text: 'Mướp.' },
      { id: 'D', text: 'Kinh giới.' },
    ],
    correct: 'D',
    exp: 'Kinh giới vị cay tính ấm, thuộc nhóm thuốc Giải biểu phát tán phong hàn (không phải Thanh nhiệt).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Những thuốc thuộc nhóm thanh nhiệt (tổ hợp đúng):',
    options: [
      { id: 'A', text: 'Quế chi, Sinh khương, Cát căn.' },
      { id: 'B', text: 'Cúc hoa, Khổ qua, Nhân trần.' },
      { id: 'C', text: 'Quế chi, Cỏ tranh, Tía tô.' },
      { id: 'D', text: 'Dưa hấu, Kinh giới, Bạc hà.' },
    ],
    correct: 'B',
    exp: 'Cúc hoa, Khổ qua (mướp đắng), Nhân trần là bộ 3 vị thuốc Thanh nhiệt điển hình trong Bài 13.',
  },

  // --- 28 câu mới Bài 13 ---
  // 1. Nguyên tắc dùng & cấm kỵ thuốc giải biểu (3 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Thuốc giải biểu đưa ngoại tà (Phong, Hàn, Thấp, Nhiệt) ra ngoài chủ yếu qua con đường nào?',
    options: [
      { id: 'A', text: 'Đường mồ hôi.' },
      { id: 'B', text: 'Đường đại tiện.' },
      { id: 'C', text: 'Đường nước tiểu.' },
      { id: 'D', text: 'Đường hô hấp.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: “Giải biểu” = mở cửa bề mặt cơ thể (da lông) để đẩy ngoại tà ra bằng mồ hôi khi tà còn ở biểu.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Trường hợp nào sau đây thuộc CẤM KỴ khi dùng thuốc giải biểu?',
    options: [
      { id: 'A', text: 'Đau vai gáy do lạnh.' },
      { id: 'B', text: 'Viêm mũi dị ứng do lạnh.' },
      { id: 'C', text: 'Đang ra mồ hôi, tân dịch hao tổn.' },
      { id: 'D', text: 'Cảm mạo khi tà còn ở biểu.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Đã ra mồ hôi nhiều mà còn phát hãn nữa sẽ làm hao kiệt tân dịch, dễ trụy mạch.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Cách dùng đúng để hỗ trợ thuốc giải biểu phát huy tác dụng ra mồ hôi là:',
    options: [
      { id: 'A', text: 'Uống lạnh và nằm phòng gió mát.' },
      { id: 'B', text: 'Uống nóng, ăn cháo nóng, đắp chăn ấm.' },
      { id: 'C', text: 'Dùng kéo dài nhiều tuần liên tục.' },
      { id: 'D', text: 'Mùa hè dùng liều cao hơn mùa đông.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Nguyên tắc dùng giải biểu là chỉ dùng khi tà còn ở biểu, không dùng lâu; uống nóng, ăn cháo nóng, mặc ấm để trợ hãn.',
  },

  // 1.1. Thuốc phát tán phong hàn (4 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bộ phận dùng và liều dùng mỗi ngày của vị thuốc Kinh giới là:',
    options: [
      { id: 'A', text: 'Rễ củ; 6–12g/ngày.' },
      { id: 'B', text: 'Hoa phơi khô; 12–30g/ngày.' },
      { id: 'C', text: 'Toàn cây bỏ rễ; 15–20g/ngày.' },
      { id: 'D', text: 'Cành mang lá, hoa; 4–16g/ngày.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Kinh giới là vị phát tán phong hàn dùng cành mang lá, hoa (4–16g/ngày) — phần trên mặt đất giàu tinh dầu.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Hai vị thuốc Tô diệp và Hương nhu tía cùng thuộc nhóm phát tán phong hàn có liều dùng mỗi ngày giống nhau là:',
    options: [
      { id: 'A', text: '4–12g.' },
      { id: 'B', text: '8–20g.' },
      { id: 'C', text: '12–24g.' },
      { id: 'D', text: '20–40g.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Tô diệp (lá tía tô) và Hương nhu tía (phần trên mặt đất) đều là dược liệu nhẹ, thơm, liều chuẩn 4–12g/ngày.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Trong nhóm phát tán phong hàn, vị thuốc nào dùng toàn cây với liều rất rộng 4–40g/ngày?',
    options: [
      { id: 'A', text: 'Sinh khương.' },
      { id: 'B', text: 'Hành.' },
      { id: 'C', text: 'Quế chi.' },
      { id: 'D', text: 'Địa liền.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Hành vừa là gia vị quen thuộc vừa làm thuốc phát tán phong hàn, dùng toàn cây với liều rộng 4–40g/ngày.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bộ phận dùng và cách dùng đặc trưng của Địa liền (4–12g/ngày) là:',
    options: [
      { id: 'A', text: 'Lá; hãm trà uống nguội.' },
      { id: 'B', text: 'Vỏ thân; tán bột rắc vết thương.' },
      { id: 'C', text: 'Củ; sắc hoặc ngâm rượu xoa bóp chỗ đau nhức.' },
      { id: 'D', text: 'Hạt; sao đen sắc uống buổi tối.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Củ Địa liền ấm nóng, ngoài sắc uống chữa cảm lạnh còn rất hay dùng ngâm rượu xoa bóp chỗ đau nhức.',
  },

  // 1.2. Thuốc phát tán phong nhiệt (2 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Đặc điểm tính vị và chỉ định chính của nhóm thuốc phát tán phong nhiệt là:',
    options: [
      { id: 'A', text: 'Vị cay, tính ấm; chữa cảm lạnh và co cứng cơ.' },
      { id: 'B', text: 'Vị đắng, tính nóng; chữa thoái hóa khớp mạn.' },
      { id: 'C', text: 'Vị ngọt, tính ấm; chữa khí hư, mệt mỏi.' },
      { id: 'D', text: 'Vị cay, tính mát; chữa cảm phong nhiệt, viêm màng tiếp hợp.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Phân biệt ngay bằng tính vị — phong hàn dùng cay ấm, phong nhiệt dùng cay mát (như Bạc hà, Cúc hoa, Cát căn).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Cặp bộ phận dùng – liều dùng/ngày nào sau đây ĐÚNG với vị thuốc phát tán phong nhiệt?',
    options: [
      { id: 'A', text: 'Cát căn (sắn dây): rễ củ; 9–15g.' },
      { id: 'B', text: 'Bạc hà: thân rễ; 4–8g.' },
      { id: 'C', text: 'Cúc hoa: lá và cành non; 6–12g.' },
      { id: 'D', text: 'Cát căn: hoa phơi khô; 12–30g.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Bạc hà dùng phần trên mặt đất (12–20g); Cúc hoa dùng hoa (12–30g); Cát căn dùng rễ củ (9–15g).',
  },

  // 1.3. Thuốc phát tán phong thấp (4 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Hai vị thuốc phát tán phong thấp đều dùng phần cây trên mặt đất nhưng khác biệt lớn về liều dùng (Lá lốt dùng khô 5–10g, tươi 15–30g; còn vị kia dùng tới 20–100g) là:',
    options: [
      { id: 'A', text: 'Tang chi.' },
      { id: 'B', text: 'Dây đau xương.' },
      { id: 'C', text: 'Cây xấu hổ.' },
      { id: 'D', text: 'Thiên niên kiện.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Cây xấu hổ (trinh nữ) dùng phần trên mặt đất với liều rất cao 20–100g/ngày để chữa phong thấp nhức mỏi.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Điểm khác nhau về bộ phận dùng và liều dùng giữa Tang chi và Tang ký sinh là:',
    options: [
      { id: 'A', text: 'Tang chi dùng vỏ rễ cây dâu (12–24g); Tang ký sinh dùng lá cây dâu non (4–12g).' },
      { id: 'B', text: 'Tang chi là cành non dâu tằm (4–12g); Tang ký sinh là tầm gửi cây dâu (12–24g).' },
      { id: 'C', text: 'Tang chi dùng quả dâu chín phơi khô (6–12g); Tang ký sinh dùng thân già (10–20g).' },
      { id: 'D', text: 'Tang chi dùng rễ củ dâu tằm (8–12g); Tang ký sinh dùng hoa và nụ cây dâu (10–20g).' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: “Chi” là cành (Tang chi = cành non dâu tằm, 4–12g); “Ký sinh” là thân, cành, lá tầm gửi mọc trên cây dâu (12–24g).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Vị thuốc phát tán phong thấp nào dùng bộ phận là vỏ thân, vỏ rễ (10–20g/ngày), có thể sắc hoặc ngâm rượu xoa bóp?',
    options: [
      { id: 'A', text: 'Ngũ gia bì.' },
      { id: 'B', text: 'Thiên niên kiện.' },
      { id: 'C', text: 'Dây đau xương.' },
      { id: 'D', text: 'Lá lốt.' },
    ],
    correct: 'A',
    exp: 'Mẹo Hán-Việt: “Bì” nghĩa là vỏ → Ngũ gia bì dùng vỏ thân, vỏ rễ (10–20g/ngày), hay ngâm rượu xoa bóp.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Thiên niên kiện thuộc nhóm phát tán phong thấp có bộ phận dùng và liều dùng/ngày là:',
    options: [
      { id: 'A', text: 'Dây; 8–12g.' },
      { id: 'B', text: 'Cành non; 4–12g.' },
      { id: 'C', text: 'Thân rễ; 6–12g.' },
      { id: 'D', text: 'Phần trên mặt đất; 20–100g.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Dây đau xương dùng dây (8–12g), còn Thiên niên kiện dùng thân rễ (6–12g), sắc hoặc ngâm rượu xoa bóp.',
  },

  // 2. Thuốc thanh nhiệt (3 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Cặp dược liệu thanh nhiệt nào sau đây có cùng liều dùng 6–12g/ngày?',
    options: [
      { id: 'A', text: 'Kim ngân hoa và Rau diếp cá.' },
      { id: 'B', text: 'Sài đất và Bạch mao căn.' },
      { id: 'C', text: 'Diệp hạ châu và Nhân trần.' },
      { id: 'D', text: 'Bồ công anh và Khổ qua.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Nhớ cặp 6–12g nhóm thanh nhiệt gồm Kim ngân hoa (dùng hoa) và Rau diếp cá/ngư tinh thảo (cả cây bỏ rễ).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Trong các vị thuốc thanh nhiệt của Bài 13, vị nào có liều dùng cao nhất (50–100g/ngày, dùng toàn cây trên mặt đất)?',
    options: [
      { id: 'A', text: 'Bồ công anh.' },
      { id: 'B', text: 'Diệp hạ châu.' },
      { id: 'C', text: 'Nhân trần.' },
      { id: 'D', text: 'Sài đất.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Sài đất là vị thanh nhiệt giải độc dùng liều rất lớn: 50–100g/ngày (toàn cây trên mặt đất).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Tên gọi khác và bộ phận dùng của Diệp hạ châu (8–12g/ngày) là:',
    options: [
      { id: 'A', text: 'Ngư tinh thảo; cả cây bỏ rễ.' },
      { id: 'B', text: 'Chó đẻ răng cưa; toàn cây.' },
      { id: 'C', text: 'Mướp đắng; quả, hoa, rễ.' },
      { id: 'D', text: 'Cỏ tranh; thân rễ.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: “Diệp hạ châu” = dưới lá có hạt tròn như ngọc, tên dân gian là cây chó đẻ răng cưa (dùng toàn cây, 8–12g/ngày).',
  },

  // 3. Thuốc lợi tiểu (3 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bộ phận dùng và lưu ý sơ chế của vị thuốc Trạch tả (mã đề nước, 8–16g/ngày) là:',
    options: [
      { id: 'A', text: 'Nhân hạt đã sao vàng.' },
      { id: 'B', text: 'Vòi và núm của hoa.' },
      { id: 'C', text: 'Thân rễ cạo sạch vỏ ngoài.' },
      { id: 'D', text: 'Rễ đã bỏ lõi gỗ.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Trạch tả (mã đề nước) dùng thân rễ cạo sạch vỏ ngoài, liều 8–16g/ngày.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Trong nhóm thuốc lợi tiểu, bộ phận dùng của Râu ngô (12–24g/ngày) là gì?',
    options: [
      { id: 'A', text: 'Vòi và núm của hoa ngô.' },
      { id: 'B', text: 'Nhân hạt ngô non.' },
      { id: 'C', text: 'Lá non trên ngọn cây.' },
      { id: 'D', text: 'Toàn bộ rễ chùm.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Râu ngô chính là vòi và núm của hoa ngô (12–24g/ngày); còn Râu mèo dùng phần trên mặt đất (6–8g/ngày).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Cặp vị thuốc lợi tiểu cùng có giới hạn liều tối đa 40g/ngày nhưng khác bộ phận dùng (nhân hạt so với phần trên mặt đất) là:',
    options: [
      { id: 'A', text: 'Trạch tả và Râu mèo.' },
      { id: 'B', text: 'Râu ngô và Bạch mao căn.' },
      { id: 'C', text: 'Bạch mao căn và Râu mèo.' },
      { id: 'D', text: 'Ý dĩ và Kim tiền thảo.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Ý dĩ dùng nhân hạt (8–40g/ngày), Kim tiền thảo dùng phần trên mặt đất (10–40g/ngày).',
  },

  // 4. Thuốc ho long đờm (2 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Trong nhóm thuốc ho long đờm, bộ phận dùng của Tử tô (tía tô, 3–9g/ngày) khác với Tô diệp (phát tán phong hàn) ở điểm nào?',
    options: [
      { id: 'A', text: 'Dùng lá tươi giã vắt nước.' },
      { id: 'B', text: 'Dùng quả chín già phơi khô.' },
      { id: 'C', text: 'Dùng vỏ rễ cạo sạch.' },
      { id: 'D', text: 'Dùng thân già thái lát.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Lá tía tô (Tô diệp) để giải cảm lạnh; còn hạt/quả chín già phơi khô của Tử tô dùng giảm ho, long đờm (3–9g/ngày).',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Liều dùng mỗi ngày của Trần bì (vỏ quýt), Húng chanh và Rẻ quạt (xạ can) trong nhóm ho long đờm lần lượt là:',
    options: [
      { id: 'A', text: 'Trần bì 4–8g; Húng chanh 10–16g; Rẻ quạt 3–6g.' },
      { id: 'B', text: 'Trần bì 10–16g; Húng chanh 3–6g; Rẻ quạt 12–24g.' },
      { id: 'C', text: 'Trần bì 2–4g; Húng chanh 4–8g; Rẻ quạt 10–20g.' },
      { id: 'D', text: 'Trần bì 8–16g; Húng chanh 20–40g; Rẻ quạt 6–12g.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Húng chanh dùng lá, cành non tươi nên liều cao hơn (10–16g); Trần bì vỏ quýt khô 4–8g; Xạ can (thân rễ) liều nhỏ 3–6g.',
  },

  // 5. Thuốc an thần (2 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Quy cách bào chế bắt buộc của Toan táo nhân và Viễn chí khi dùng làm thuốc an thần (đều liều 6–12g/ngày) là:',
    options: [
      { id: 'A', text: 'Toan táo nhân dùng sống; Viễn chí giữ nguyên lõi.' },
      { id: 'B', text: 'Toan táo nhân tẩm mật; Viễn chí sao cháy.' },
      { id: 'C', text: 'Toan táo nhân sao đen; Viễn chí bỏ lõi.' },
      { id: 'D', text: 'Cả hai đều ngâm rượu trắng uống lạnh.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: “Táo nhân sao đen ngủ yên, Viễn chí bỏ lõi tâm bình” — nhớ đúng bộ phận là nhân hạt sao đen và rễ bỏ lõi.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Trong nhóm thuốc an thần, vị thuốc nào dùng chồi mầm lấy ở hạt sen với liều nhỏ nhất (2–4g/ngày)?',
    options: [
      { id: 'A', text: 'Long nhãn.' },
      { id: 'B', text: 'Lạc tiên.' },
      { id: 'C', text: 'Toan táo nhân.' },
      { id: 'D', text: 'Tâm sen.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Tâm sen rất đắng và tính hàn, chỉ cần liều 2–4g/ngày (trong khi Long nhãn 6–12g, Lạc tiên toàn cây 8–16g).',
  },

  // 6. Thuốc nhuận tràng (1 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Cặp vị thuốc thuộc nhóm nhuận tràng được nêu trong Bài 13 là:',
    options: [
      { id: 'A', text: 'Muồng trâu (lá, hạt; 10–12g) và Ma nhân/mè đen (hạt; 12–60g).' },
      { id: 'B', text: 'Ích mẫu (toàn cây bỏ rễ; 15–20g) và Ngải cứu (lá, cành non; 6–12g).' },
      { id: 'C', text: 'Lạc tiên (toàn cây; 8–16g) và Long nhãn (cùi quả; 6–12g).' },
      { id: 'D', text: 'Trạch tả (thân rễ; 8–16g) và Ý dĩ (nhân hạt; 8–40g).' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Nhóm nhuận tràng chỉ gồm 2 vị dễ nhớ: Muồng trâu (lá, hạt; 10–12g) và Ma nhân/mè đen (hạt; 12–60g).',
  },

  // 7. Thuốc điều kinh (1 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bộ phận dùng và liều dùng/ngày của hai vị thuốc điều kinh là Ích mẫu và Ngải cứu lần lượt là:',
    options: [
      { id: 'A', text: 'Ích mẫu: hoa (6–12g); Ngải cứu: thân rễ (15–20g).' },
      { id: 'B', text: 'Ích mẫu: toàn cây bỏ rễ (15–20g); Ngải cứu: lá, cành non (6–12g).' },
      { id: 'C', text: 'Ích mẫu: rễ củ (8–16g); Ngải cứu: hạt chín (4–8g).' },
      { id: 'D', text: 'Cả hai đều dùng vỏ thân với liều 10–20g.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Ích mẫu (“có ích cho mẹ”) dùng toàn cây bỏ rễ 15–20g; Ngải cứu dùng lá, cành non 6–12g.',
  },

  // 8. Thuốc bổ dưỡng — 4 phân nhóm (3 câu)
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Nhóm thuốc nào sau đây gồm ĐÚNG các vị thuốc Bổ dương trong Bài 13?',
    options: [
      { id: 'A', text: 'Thiên môn (rễ củ), Câu kỷ tử (quả chín đỏ), Thục địa (củ).' },
      { id: 'B', text: 'Đương quy (thân rễ), Hà thủ ô (củ), Đại táo (quả chín khô).' },
      { id: 'C', text: 'Đỗ trọng, Cáp giới (tắc kè), Hải mã, Đông trùng hạ thảo.' },
      { id: 'D', text: 'Đinh lăng (rễ), Linh chi (nấm), Cam thảo (rễ), Nhân sâm (củ).' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Bổ dương thường nhớ bộ vỏ cây + dược liệu động vật/trùng thảo: Đỗ trọng (vỏ cây), Cáp giới (cả con đủ đuôi), Hải mã, Đông trùng hạ thảo.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Vị thuốc nào sau đây KHÔNG thuộc phân nhóm Bổ khí trong Bài 13?',
    options: [
      { id: 'A', text: 'Đinh lăng (rễ; 1–6g).' },
      { id: 'B', text: 'Linh chi (nấm; 2–5g).' },
      { id: 'C', text: 'Hoài sơn (củ mài; 10–20g).' },
      { id: 'D', text: 'Câu kỷ tử (quả chín đỏ; 6–12g).' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Câu kỷ tử (cùng với Thiên môn) thuộc phân nhóm BỔ ÂM; nhóm Bổ khí gồm Đinh lăng, Linh chi, Cam thảo, Nhân sâm, Đại táo, Hoài sơn.',
  },
  {
    part: 'Bài 13: Các nhóm thuốc YHCT',
    prompt: 'Bộ ba vị thuốc thuộc phân nhóm Bổ huyết cùng bộ phận dùng/liều dùng ĐÚNG là:',
    options: [
      { id: 'A', text: 'Thiên môn (hoa; 8–16g), Câu kỷ tử (lá non; 6–12g), Đỗ trọng (quả; 12–20g).' },
      { id: 'B', text: 'Đương quy (thân rễ; 4–12g), Hà thủ ô (củ; 12–40g), Thục địa (củ; 8–16g).' },
      { id: 'C', text: 'Cam thảo (lá; 4–8g), Đại táo (rễ củ; 8–14g), Nhân sâm (quả chín; 4–12g).' },
      { id: 'D', text: 'Đương quy (quả; 2–5g), Hà thủ ô (vỏ rễ; 4–8g), Thục địa (thân rễ; 20–40g).' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Bổ huyết nhớ 3 vị “Quy – Ô – Thục”: Đương quy (4–12g), Hà thủ ô (12–40g), Thục địa (8–16g).',
  },

  // =========================================================================
  // BÀI 14: TOA CĂN BẢN (22 câu: 5 câu gốc + 17 câu mới)
  // =========================================================================

  // --- 5 câu gốc Bài 14 ---
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Bộ phận dùng của dược liệu cam thảo đất:',
    options: [
      { id: 'A', text: 'Toàn cây bỏ rễ.' },
      { id: 'B', text: 'Lá.' },
      { id: 'C', text: 'Thân.' },
      { id: 'D', text: 'Toàn cây cả rễ.' },
    ],
    correct: 'A',
    exp: 'Cam thảo đất (cũng như Cỏ mần trầu, Ké đầu ngựa) dùng toàn cây bỏ rễ (liều 10–12g).',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Tên gọi khác của dược liệu cam già:',
    options: [
      { id: 'A', text: 'Chỉ thực.' },
      { id: 'B', text: 'Chỉ xác.' },
      { id: 'C', text: 'Bạch chỉ.' },
      { id: 'D', text: 'Chi tử.' },
    ],
    correct: 'B',
    exp: 'Mẹo phân biệt: Cam già (sắp chín) = Chỉ xác; Cam non (rụng sớm) = Chỉ thực.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Rau má là vị thuốc có tác dụng:',
    options: [
      { id: 'A', text: 'Tiêu sưng.' },
      { id: 'B', text: 'Bổ.' },
      { id: 'C', text: 'Nhuận tràng.' },
      { id: 'D', text: 'Thanh nhiệt.' },
    ],
    correct: 'D',
    exp: 'Rau má tính mát, có tác dụng thanh nhiệt, lợi mật, chống dị ứng, chống viêm.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Thảo quyết minh dùng sống có tác dụng điều trị bệnh:',
    options: [
      { id: 'A', text: 'Táo bón.' },
      { id: 'B', text: 'Tiểu ít.' },
      { id: 'C', text: 'Tiêu chảy.' },
      { id: 'D', text: 'An thần.' },
    ],
    correct: 'A',
    exp: 'Thảo quyết minh (hạt muồng) dùng sống có tác dụng nhuận trường chữa táo bón; sao vàng mới an thần, sáng mắt.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Rễ tranh có tác dụng gì?',
    options: [
      { id: 'A', text: 'Giải cảm.' },
      { id: 'B', text: 'Chống co thắt.' },
      { id: 'C', text: 'Lợi tiểu.' },
      { id: 'D', text: 'An thần.' },
    ],
    correct: 'C',
    exp: 'Rễ tranh (Bạch mao căn, 8–10g) trong Toa căn bản có tác dụng nổi bật là lợi tiểu, cầm máu, hạ sốt.',
  },

  // --- 17 câu mới Bài 14 ---
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Khái niệm và ứng dụng trị liệu chung của “Toa căn bản” là:',
    options: [
      { id: 'A', text: 'Gồm 10 loại cây thuốc Nam quanh nhà dễ tìm; ứng dụng thanh lọc cơ thể.' },
      { id: 'B', text: 'Gồm 8 vị thuốc bổ quý hiếm; ứng dụng bồi bổ tâm tỳ lâu dài.' },
      { id: 'C', text: 'Gồm 6 vị thuốc phong hàn cố định; không được thay thế bằng vị khác.' },
      { id: 'D', text: 'Gồm 12 vị thuốc giải biểu; chỉ dùng cho người lớn tuổi vào mùa đông.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Toa căn bản gồm 10 cây thuốc Nam quanh nhà, linh hoạt thay thế theo địa phương để hạ sốt, lợi tiểu, lợi mật, nhuận trường, chống viêm và thanh lọc cơ thể.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Trong Toa căn bản, bộ phận dùng và liều dùng của Cỏ mực là:',
    options: [
      { id: 'A', text: 'Toàn cây cả rễ; 4–6g.' },
      { id: 'B', text: 'Thân, lá; 10–12g.' },
      { id: 'C', text: 'Thân rễ; 8–10g.' },
      { id: 'D', text: 'Toàn cây bỏ rễ; 3–5g.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Cỏ mực dùng thân, lá (10–12g) có tác dụng cầm máu, hạ sốt, thải độc, chống viêm.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Dược liệu nào sau đây có thể THAY THẾ cho Cỏ mực trong Toa căn bản?',
    options: [
      { id: 'A', text: 'Sơn tra, Hậu phác, Chỉ xác, Vỏ Bưởi.' },
      { id: 'B', text: 'Vỏ Cây đại, Lá mơ lông, Đậu xanh.' },
      { id: 'C', text: 'Lá Huyết dụ, Trắc bá diệp, Rau dền tía.' },
      { id: 'D', text: 'Râu ngô, Râu mèo, Mã đề, Ý dĩ.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Cỏ mực chủ yếu cầm máu nên nhóm thay thế đều có vị chát/mát giúp cầm máu: Lá Huyết dụ, Trắc bá diệp, Rau dền tía.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Liều dùng của Rễ tranh trong Toa căn bản và nhóm dược liệu thay thế phù hợp là:',
    options: [
      { id: 'A', text: '3–5g; thay bằng Củ riềng, Vỏ Bưởi, Vỏ Phật thủ, Chỉ thực, Chỉ xác.' },
      { id: 'B', text: '10–15g; thay bằng Vòi voi, Sài đất, Lá dâu tằm, Kim ngân hoa, Rau sam.' },
      { id: 'C', text: '4–6g; thay bằng Vỏ Cam, Vỏ Chanh, Vỏ Bưởi, Sơn tra, Húng chanh.' },
      { id: 'D', text: '8–10g; thay bằng Râu ngô, Râu mèo, Mã đề, Rễ cây Dứa dại, Ý dĩ.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Rễ tranh (thân rễ, 8–10g) đảm nhận vai trò lợi tiểu trong Toa căn bản, nên thay bằng các vị lợi tiểu quen thuộc như Râu ngô, Râu mèo, Mã đề, Rễ Dứa dại, Ý dĩ.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Bộ phận dùng và liều dùng của Rau má trong Toa căn bản là:',
    options: [
      { id: 'A', text: 'Toàn cây cả rễ; 10–12g.' },
      { id: 'B', text: 'Toàn cây bỏ rễ; 10–15g.' },
      { id: 'C', text: 'Chỉ dùng lá tươi; 3–5g.' },
      { id: 'D', text: 'Thân rễ thái lát; 8–10g.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Trong Toa căn bản có 2 vị dùng “Toàn cây cả rễ” là Rau má (10–12g) và Sả (4–6g).',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Nhóm dược liệu có thể THAY THẾ cho Rau má (tác dụng lợi mật, chống dị ứng, kháng sinh, chống viêm) là:',
    options: [
      { id: 'A', text: 'Bồ công anh, Xạ can, Mía, Cam thảo dây, Đậu xanh.' },
      { id: 'B', text: 'Nhân trần, Trái khổ qua, Rau đắng lá lớn, Tinh tre.' },
      { id: 'C', text: 'Kim ngân hoa, Sài đất, Lá dâu tằm, Vòi voi, Rau sam.' },
      { id: 'D', text: 'Râu ngô, Râu mèo, Mã đề, Rễ cây Dứa dại, Ý dĩ.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Nhóm thay thế Rau má gồm các vị đắng mát lợi mật: Nhân trần, Trái khổ qua, Rau đắng lá lớn, Tinh tre.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Bộ phận dùng, liều dùng và tác dụng chính của Muồng trâu trong Toa căn bản là:',
    options: [
      { id: 'A', text: 'Hạt; 10–12g; an thần, sáng mắt.' },
      { id: 'B', text: 'Toàn cây cả rễ; 8–10g; cầm máu, hạ sốt.' },
      { id: 'C', text: 'Lá; 3–5g; nhuận trường, lợi mật, lợi tiểu.' },
      { id: 'D', text: 'Vỏ thân; 4–6g; loãng đàm, giảm ho.' },
    ],
    correct: 'C',
    exp: 'Mẹo phân biệt: Ở Bài 13 Muồng trâu dùng lá/hạt liều 10–12g; còn trong Toa căn bản (Bài 14) chỉ dùng LÁ liều nhỏ 3–5g để nhuận trường, lợi mật, lợi tiểu.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Hai dược liệu nào có thể dùng THAY THẾ cho Muồng trâu trong Toa căn bản?',
    options: [
      { id: 'A', text: 'Lá Huyết dụ và Trắc bá diệp.' },
      { id: 'B', text: 'Củ riềng và Vỏ Phật thủ.' },
      { id: 'C', text: 'Kim ngân hoa và Sài đất.' },
      { id: 'D', text: 'Vỏ Cây đại và Lá mơ lông.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Trong bảng Toa căn bản, Muồng trâu (3–5g) có 2 vị thay thế rất đặc trưng là Vỏ Cây đại và Lá mơ lông.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Vị thuốc nào trong Toa căn bản dùng toàn cây bỏ rễ với liều CAO NHẤT (10–15g) để hạ nhiệt, chống viêm, diệt khuẩn?',
    options: [
      { id: 'A', text: 'Cỏ Mần trầu.' },
      { id: 'B', text: 'Cam thảo đất.' },
      { id: 'C', text: 'Ké đầu ngựa.' },
      { id: 'D', text: 'Muồng trâu.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: So liều 3 vị dùng toàn cây bỏ rễ: Ké đầu ngựa 8–10g < Cam thảo đất 10–12g < Cỏ Mần trầu 10–15g.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Nhóm dược liệu THAY THẾ cho Cỏ Mần trầu trong Toa căn bản là:',
    options: [
      { id: 'A', text: 'Râu ngô, Râu mèo, Mã đề, Ý dĩ.' },
      { id: 'B', text: 'Vòi voi, Sài đất, Lá dâu tằm, Kim ngân hoa, Rau sam.' },
      { id: 'C', text: 'Bồ công anh, Xạ can, Mía, Cam thảo dây, Đậu xanh.' },
      { id: 'D', text: 'Nhân trần, Trái khổ qua, Tinh tre.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Cỏ Mần trầu thiên về hạ nhiệt – chống viêm – diệt khuẩn, thay bằng nhóm Vòi voi, Sài đất, Lá dâu tằm, Kim ngân hoa, Rau sam.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Trong Toa căn bản, vị thuốc Gừng (thân rễ) được dùng với liều bao nhiêu và có tác dụng chính là gì?',
    options: [
      { id: 'A', text: '8–10g; lợi tiểu, cầm máu, hạ sốt.' },
      { id: 'B', text: '10–12g; hạ nhiệt, diệt khuẩn.' },
      { id: 'C', text: '3–5g; loãng đàm, kích thích tiêu hóa, chống viêm.' },
      { id: 'D', text: '4–6g; nhuận trường, lợi mật.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Trong Toa căn bản có 2 vị liều nhỏ nhất 3–5g là Muồng trâu và Gừng; Gừng giúp loãng đàm, kích thích tiêu hóa, chống viêm.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Dược liệu nào sau đây có thể THAY THẾ cho Gừng trong Toa căn bản?',
    options: [
      { id: 'A', text: 'Sơn tra, Râu ngô, Râu mèo, Mã đề, Ý dĩ.' },
      { id: 'B', text: 'Vỏ Cây đại, Lá mơ lông, Rau dền tía, Trắc bá diệp.' },
      { id: 'C', text: 'Lá Huyết dụ, Rau dền tía, Kim ngân hoa, Sài đất.' },
      { id: 'D', text: 'Củ riềng, Vỏ Bưởi, Vỏ Phật thủ, Chỉ thực, Chỉ xác.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Thay Gừng cần các vị cay ấm kích thích tiêu hóa và loãng đàm: Củ riềng, Vỏ Bưởi, Vỏ Phật thủ, Chỉ thực, Chỉ xác.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Liều dùng của Cam thảo đất trong Toa căn bản và nhóm dược liệu thay thế là:',
    options: [
      { id: 'A', text: '10–12g; thay bằng Bồ công anh, Xạ can, Mía, Cam thảo dây, Đậu xanh.' },
      { id: 'B', text: '4–6g; thay bằng Vỏ Cam, Vỏ Chanh, Vỏ Bưởi, Củ riềng, Chỉ xác.' },
      { id: 'C', text: '8–10g; thay bằng Kim ngân hoa, Sài đất, Rau dền tía, Trắc bá diệp.' },
      { id: 'D', text: '10–15g; thay bằng Vòi voi, Sài đất, Lá dâu tằm, Kim ngân hoa, Rau sam.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Cam thảo đất có vị ngọt mát (giải nhiệt, lợi tiểu, chống viêm), nên có thể thay bằng Mía, Cam thảo dây, Đậu xanh, Bồ công anh, Xạ can.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Bộ phận dùng, liều dùng và tác dụng chính của Ké đầu ngựa trong Toa căn bản là:',
    options: [
      { id: 'A', text: 'Quả có gai; 3–5g; cầm máu, nhuận trường, lợi mật, giảm ho.' },
      { id: 'B', text: 'Toàn cây bỏ rễ; 8–10g; ra mồ hôi, hạ sốt, kháng sinh, chống dị ứng.' },
      { id: 'C', text: 'Thân, lá; 10–12g; lợi tiểu, cầm máu, tiêu thức ăn, kháng viêm.' },
      { id: 'D', text: 'Toàn cây cả rễ; 4–6g; loãng đàm, giảm ho, kích thích tiêu hóa.' },
    ],
    correct: 'B',
    exp: 'Mẹo học hiểu: Ké đầu ngựa (toàn cây bỏ rễ, 8–10g) nổi bật với tác dụng ra mồ hôi, hạ sốt, kháng sinh, chống dị ứng.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Khi thiếu Ké đầu ngựa trong Toa căn bản, có thể thay thế bằng cặp vị thuốc nào?',
    options: [
      { id: 'A', text: 'Râu ngô và Ý dĩ.' },
      { id: 'B', text: 'Vỏ Cam và Vỏ Chanh.' },
      { id: 'C', text: 'Kim ngân hoa và Sài đất.' },
      { id: 'D', text: 'Vỏ Cây đại và Lá mơ lông.' },
    ],
    correct: 'C',
    exp: 'Mẹo học hiểu: Bộ đôi kháng sinh – chống viêm – chống dị ứng thay thế gọn nhẹ cho Ké đầu ngựa là Kim ngân hoa và Sài đất.',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Trong Toa căn bản, Sả (toàn cây cả rễ; 4–6g) có tác dụng kích thích tiêu hóa, ra mồ hôi, tiêu thức ăn và được thay thế bằng vị thuốc nào?',
    options: [
      { id: 'A', text: 'Nhân trần.' },
      { id: 'B', text: 'Mía.' },
      { id: 'C', text: 'Rau sam.' },
      { id: 'D', text: 'Sơn tra.' },
    ],
    correct: 'D',
    exp: 'Mẹo học hiểu: Sả giúp “tiêu thức ăn”, nên vị thay thế duy nhất được nêu trong bảng là Sơn tra (vị thuốc tiêu thực quen thuộc).',
  },
  {
    part: 'Bài 14: Toa căn bản',
    prompt: 'Trong Toa căn bản, Trần bì (vỏ quả quýt) được dùng với liều nào và có thể thay thế bằng những vị gì?',
    options: [
      { id: 'A', text: '4–6g; thay bằng Vỏ Cam, Chanh, Bưởi.' },
      { id: 'B', text: '10–12g; thay bằng Bồ công anh, Xạ can.' },
      { id: 'C', text: '3–5g; thay bằng Vỏ Cây đại, Lá mơ lông.' },
      { id: 'D', text: '8–10g; thay bằng Râu ngô, Mã đề.' },
    ],
    correct: 'A',
    exp: 'Mẹo học hiểu: Trần bì (4–6g) giúp kích thích tiêu hóa, loãng đàm, giảm ho; thay thế ngay bằng các vỏ họ cam chanh quanh nhà: Vỏ Cam, Chanh, Bưởi.',
  },
];
