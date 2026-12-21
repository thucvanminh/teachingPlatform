const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '../frontend/public/images/yhct');
fs.mkdirSync(OUT_DIR, { recursive: true });

function save(name, svg) {
  fs.writeFileSync(path.join(OUT_DIR, name), svg.trim() + '\n', 'utf-8');
  console.log('Generated:', name);
}

const FONT = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

// ============================================================================
// SVG 07: Kỹ thuật Châm cứu (3 Góc độ kim + Bổ/Tả + Cứu ngải)
// ============================================================================
save('yhct_07_cham_cuu_goc_do.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="420" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 8: GÓC ĐỘ CHÂM KIM — THỦ THUẬT BỔ/TẢ &amp; KỸ THUẬT CỨU</text>

  <!-- TOP: 3 Needle Angles -->
  <rect x="18" y="60" width="724" height="148" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="380" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">1. BA GÓC ĐỘ CHÂM KIM (NHỚ THEO ĐỘ DÀY CƠ)</text>

  <!-- Skin layer bar -->
  <rect x="34" y="148" width="210" height="22" rx="4" fill="#FDE68A" stroke="#F59E0B"/>
  <rect x="275" y="148" width="210" height="22" rx="4" fill="#FDE68A" stroke="#F59E0B"/>
  <rect x="516" y="148" width="210" height="22" rx="4" fill="#FDE68A" stroke="#F59E0B"/>

  <!-- 15 deg -->
  <line x1="62" y1="130" x2="180" y2="158" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
  <circle cx="62" cy="130" r="5" fill="#0F766E"/>
  <text x="139" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#0F766E">15° (Châm ngang)</text>
  <text x="139" y="190" text-anchor="middle" font-size="11" fill="#334155">Da sát xương: Đầu, mặt, khớp</text>

  <!-- 45 deg -->
  <line x1="312" y1="100" x2="375" y2="164" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
  <circle cx="312" cy="100" r="5" fill="#2563EB"/>
  <text x="348" y="114" text-anchor="start" font-size="13.5" font-weight="800" fill="#1D4ED8">45° (Châm xuyên)</text>
  <text x="380" y="190" text-anchor="middle" font-size="11" fill="#334155">Vùng da ít cơ (cổ, lưng trên)</text>

  <!-- 70-90 deg -->
  <line x1="620" y1="94" x2="620" y2="168" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>
  <circle cx="620" cy="94" r="5" fill="#DC2626"/>
  <text x="620" y="114" text-anchor="start" dx="14" font-size="14" font-weight="800" fill="#BE123C">70°–90°</text>
  <text x="620" y="130" text-anchor="start" dx="14" font-size="11" font-weight="700" fill="#BE123C">(Châm thẳng)</text>
  <text x="621" y="190" text-anchor="middle" font-size="11" fill="#334155">Vùng nhiều cơ: Đùi, mông, lưng, bụng</text>

  <!-- BOTTOM LEFT: Bổ vs Tả -->
  <rect x="18" y="220" width="414" height="184" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="225" y="242" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">2. MẸO NHỚ BỔ (NHẸ · CHẬM · GIỮ) vs TẢ (MẠNH · XẢ)</text>

  <rect x="30" y="254" width="190" height="138" rx="9" fill="#ECFDF5" stroke="#10B981"/>
  <text x="125" y="274" text-anchor="middle" font-size="12.5" font-weight="800" fill="#047857">BỔ (Chứng HƯ)</text>
  <text x="40" y="294" font-size="11" fill="#065F46">• Lưu kim lâu: 15–20 phút</text>
  <text x="40" y="311" font-size="11" fill="#065F46">• Vê kim ít, thuận kim ĐH</text>
  <text x="40" y="328" font-size="11" fill="#065F46">• Xuôi đường kinh</text>
  <text x="40" y="345" font-size="11" fill="#065F46">• Châm chậm, rút nhanh</text>
  <text x="40" y="362" font-size="11" fill="#065F46">• Thở ra châm → Rút BỊT lỗ</text>
  <text x="40" y="380" font-size="10.5" font-weight="700" fill="#047857">💡 Nhớ: Bịt lỗ để GIỮ khí!</text>

  <rect x="230" y="254" width="190" height="138" rx="9" fill="#FFF1F2" stroke="#F43F5E"/>
  <text x="325" y="274" text-anchor="middle" font-size="12.5" font-weight="800" fill="#BE123C">TẢ (Chứng THỰC)</text>
  <text x="240" y="294" font-size="11" fill="#881337">• Lưu kim ngắn: 5–10 phút</text>
  <text x="240" y="311" font-size="11" fill="#881337">• Vê kim nhiều, ngược ĐH</text>
  <text x="240" y="328" font-size="11" fill="#881337">• Ngược đường kinh</text>
  <text x="240" y="345" font-size="11" fill="#881337">• Châm nhanh, rút chậm</text>
  <text x="240" y="362" font-size="11" fill="#881337">• Hít vào châm → KHÔNG bịt</text>
  <text x="240" y="380" font-size="10.5" font-weight="700" fill="#BE123C">💡 Nhớ: Mở lỗ để XẢ tà khí!</text>

  <!-- BOTTOM RIGHT: Cứu & Điện châm & Vựng châm -->
  <rect x="444" y="220" width="298" height="184" rx="12" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="593" y="242" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309">3. CỨU NGẢI &amp; AN TOÀN LÂM SÀNG</text>
  <text x="456" y="264" font-size="11.5" font-weight="800" fill="#92400E">🔥 Cứu ngải: CHỈ dùng chứng HÀN</text>
  <text x="456" y="281" font-size="11" fill="#78350F">• Ôn hòa (Bổ): hơ cách da 2 cm, ấm đều</text>
  <text x="456" y="297" font-size="11" fill="#78350F">• Mổ cò (Tả): hơ sát rồi nhấc lên xuống</text>
  <text x="456" y="313" font-size="11" fill="#78350F">• Lót gừng (Tỳ Vị), tỏi (u nhọt), muối (rốn)</text>
  <line x1="456" y1="324" x2="730" y2="324" stroke="#FDE68A" stroke-width="1.5"/>
  <text x="456" y="342" font-size="11.5" font-weight="800" fill="#BE123C">⚡ Điện châm: TẮT MÁY trước khi gỡ dây!</text>
  <text x="456" y="361" font-size="11" fill="#881337">• Vựng châm nhẹ: Rút hết kim → Nằm đầu thấp</text>
  <text x="456" y="377" font-size="11" fill="#881337">  nơi thoáng ấm → Uống nước/chè đường nóng.</text>
  <text x="456" y="393" font-size="11" font-weight="700" fill="#BE123C">• Chống chỉ định: Suy tim, cấp cứu, quá đói/no.</text>
</svg>
`);

// ============================================================================
// SVG 08: Bản đồ Huyệt vị thường dùng & Đo Thốn (Bài 9)
// ============================================================================
save('yhct_08_ban_do_huyet_vi.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 440" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="440" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 9: ĐO THỐN (1/75 CƠ THỂ) &amp; BẢN ĐỒ HUYỆT VỊ TRỌNG ĐIỂM</text>

  <!-- Top rule banner -->
  <rect x="18" y="58" width="724" height="44" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
  <text x="380" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="#1D4ED8">PHÂN ĐOẠN THỐN: Toàn thân = 75t | Bờ trên xương ức → Gốc 2 cung sườn = 9t | Gốc cung sườn → Rốn = 8t</text>
  <text x="380" y="94" text-anchor="middle" font-size="11" fill="#1E3A8A">3 cách lấy huyệt: ① Đo Thốn · ② Nhìn mốc giải phẫu (Khúc trì) · ③ Sờ nắn / A thị huyệt (điểm đau tức)</text>

  <!-- 4 Quadrant Region Maps -->
  <!-- Q1: Đầu - Mặt - Cổ -->
  <rect x="18" y="114" width="354" height="148" rx="12" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.5"/>
  <text x="30" y="135" font-size="13" font-weight="800" fill="#0F766E">1. ĐẦU – MẶT – CỔ (Liệt VII &amp; Đau đầu)</text>
  <text x="30" y="156" font-size="11" fill="#0F172A">• <tspan font-weight="800">Bách hội:</tspan> Đỉnh đầu (mũi thẳng ra + 2 tai ngang) → THA, đau đầu</text>
  <text x="30" y="174" font-size="11" fill="#0F172A">• <tspan font-weight="800">Ấn đường:</tspan> Giữa 2 đầu lông mày → Viêm xoang, đau trán</text>
  <text x="30" y="192" font-size="11" fill="#0F172A">• <tspan font-weight="800">Nghinh hương:</tspan> Nếp mũi má khi cười → Nghẹt mũi, liệt VII</text>
  <text x="30" y="210" font-size="11" fill="#0F172A">• <tspan font-weight="800">Nhân trung:</tspan> 1/3 trên rãnh nhân trung → Cấp cứu ngất!</text>
  <text x="30" y="228" font-size="11" fill="#0F172A">• <tspan font-weight="800">Địa thương / Giáp xa / Ế phong:</tspan> Bộ huyệt Liệt VII mặt</text>
  <text x="30" y="246" font-size="11" fill="#0F172A">• <tspan font-weight="800">Phong trì:</tspan> Giữa chẩm &amp; C1 ra 2 thốn → Đau vai gáy, cảm</text>

  <!-- Q2: Ngực - Bụng - Lưng -->
  <rect x="388" y="114" width="354" height="148" rx="12" fill="#F8FAFC" stroke="#2563EB" stroke-width="1.5"/>
  <text x="400" y="135" font-size="13" font-weight="800" fill="#1D4ED8">2. NGỰC – BỤNG – LƯNG (Nội tạng &amp; Cột sống)</text>
  <text x="400" y="156" font-size="11" fill="#0F172A">• <tspan font-weight="800">Đản trung:</tspan> Giữa 2 đầu vú → Tức ngực, hen, ít sữa</text>
  <text x="400" y="174" font-size="11" fill="#0F172A">• <tspan font-weight="800">Trung quản:</tspan> Trên rốn 4 thốn → Đau thượng vị, đầy hơi</text>
  <text x="400" y="192" font-size="11" fill="#BE123C">• <tspan font-weight="800">Khí hải (1,5t) &amp; Quan nguyên (3t) dưới rốn:</tspan> Kỵ thai!</text>
  <text x="400" y="210" font-size="11" fill="#0F172A">• <tspan font-weight="800">Đại chùy:</tspan> Giữa C7–D1 → Cảm sốt, tăng đề kháng</text>
  <text x="400" y="228" font-size="11" fill="#0F172A">• <tspan font-weight="800">Các huyệt DU (ra 1,5t):</tspan> Phế (D3-4), Can (D9-10),</text>
  <text x="400" y="246" font-size="11" fill="#0F172A">  Tỳ (D11-12), Vị (D12-L1), Thận (L2-3), Đại trường (L4-5)</text>

  <!-- Q3: Chi trên -->
  <rect x="18" y="274" width="354" height="148" rx="12" fill="#F8FAFC" stroke="#D97706" stroke-width="1.5"/>
  <text x="30" y="295" font-size="13" font-weight="800" fill="#B45309">3. CHI TRÊN (Mặt · Tim · Sốt · Tay)</text>
  <text x="30" y="316" font-size="11" fill="#BE123C">• <tspan font-weight="800">Hợp cốc:</tspan> Hổ khẩu tay → Bệnh vùng mặt, liệt VII (Kỵ thai!)</text>
  <text x="30" y="334" font-size="11" fill="#0F172A">• <tspan font-weight="800">Nội quan:</tspan> Cổ tay trong lên 2t → Hồi hộp, mất ngủ</text>
  <text x="30" y="352" font-size="11" fill="#0F172A">• <tspan font-weight="800">Ngoại quan:</tspan> Cổ tay ngoài lên 2t → Cảm sốt, đau tay</text>
  <text x="30" y="370" font-size="11" fill="#0F172A">• <tspan font-weight="800">Khúc trì:</tspan> Đầu ngoài nếp gấp khuỷu → Hạ sốt, liệt tay</text>
  <text x="30" y="388" font-size="11" fill="#0F172A">• <tspan font-weight="800">Xích trạch:</tspan> Nếp khuỷu, lõm NGOÀI gân nhị đầu → Hen, ho</text>
  <text x="30" y="406" font-size="11" fill="#0F172A">• <tspan font-weight="800">Thập tuyên:</tspan> 10 đầu ngón tay → Chích máu cấp cứu sốt/ngất</text>

  <!-- Q4: Chi dưới -->
  <rect x="388" y="274" width="354" height="148" rx="12" fill="#F8FAFC" stroke="#7C3AED" stroke-width="1.5"/>
  <text x="400" y="295" font-size="13" font-weight="800" fill="#6D28D9">4. CHI DƯỚI (Tiêu hóa · Phụ khoa · TK Tọa)</text>
  <text x="400" y="316" font-size="11" fill="#0F172A">• <tspan font-weight="800">Túc tam lý:</tspan> Dưới ngoài gối 3t → Dạ dày, tăng đề kháng</text>
  <text x="400" y="334" font-size="11" fill="#0F172A">• <tspan font-weight="800">Tam âm giao:</tspan> Mắt cá trong lên 3t → Kinh nguyệt, tiểu buốt</text>
  <text x="400" y="352" font-size="11" fill="#0F172A">• <tspan font-weight="800">Huyết hải:</tspan> Trên trong gối → Rong kinh, mẩn ngứa</text>
  <text x="400" y="370" font-size="11" fill="#0F172A">• <tspan font-weight="800">Hoàn khiêu · Ủy trung · Thừa sơn · Côn lôn:</tspan> Đau TK tọa</text>
  <text x="400" y="388" font-size="11" fill="#0F172A">• <tspan font-weight="800">Thái xung:</tspan> Kẽ ngón chân 1–2 lên 1,5t → THA, rong kinh</text>
  <text x="400" y="406" font-size="11" fill="#0F172A">• <tspan font-weight="800">Dũng tuyền:</tspan> Lõm gan bàn chân → Bí đái sau đẻ, chóng mặt</text>
</svg>
`);

// ============================================================================
// SVG 09: 18 Thủ thuật Xoa bóp (4 Tầng) & Chăm sóc Lâm sàng (Bài 10–12)
// ============================================================================
save('yhct_09_xoa_bop_lam_sang.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="420" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 10–12: 4 TẦNG XOA BÓP BẤM HUYỆT &amp; CHĂM SÓC ĐIỀU DƯỠNG</text>

  <!-- LEFT: 4 Layers of 18 Techniques -->
  <rect x="18" y="60" width="368" height="344" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="202" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">GOM 18 THỦ THUẬT THÀNH 4 TẦNG TÁC ĐỘNG</text>

  <rect x="30" y="96" width="344" height="62" rx="9" fill="#FEF3C7" stroke="#F59E0B"/>
  <text x="42" y="114" font-size="12" font-weight="800" fill="#92400E">Tầng 1: Tác động lên DA (Làm nóng, khu phong)</text>
  <text x="42" y="132" font-size="11" fill="#78350F"><tspan font-weight="800">Xát</tspan> (mô ngón cái) · <tspan font-weight="800">Xoa</tspan> (tròn) · <tspan font-weight="800">Miết</tspan> (thẳng) ·</text>
  <text x="42" y="148" font-size="11" fill="#78350F"><tspan font-weight="800">Phân – Hợp</tspan> · <tspan font-weight="800">Véo cuộn</tspan> · <tspan font-weight="800">Phát</tspan> (vỗ khum tay)</text>

  <rect x="30" y="168" width="344" height="62" rx="9" fill="#DCFCE7" stroke="#16A34A"/>
  <text x="42" y="186" font-size="12" font-weight="800" fill="#166534">Tầng 2: Tác động lên CƠ (Làm mềm, giảm đau)</text>
  <text x="42" y="204" font-size="11" fill="#14532D"><tspan font-weight="800">Day</tspan> (ấn tròn) · <tspan font-weight="800">Đấm</tspan> (ô mô út) · <tspan font-weight="800">Chặt</tspan> (cạnh ngón 5) ·</text>
  <text x="42" y="220" font-size="11" fill="#14532D"><tspan font-weight="800">Lăn</tspan> · <tspan font-weight="800">Bóp</tspan> (kéo cơ) · <tspan font-weight="800">Vờn</tspan> (2 tay ngược chiều)</text>

  <rect x="30" y="240" width="344" height="54" rx="9" fill="#EFF6FF" stroke="#2563EB"/>
  <text x="42" y="258" font-size="12" font-weight="800" fill="#1D4ED8">Tầng 3: Tác động vào HUYỆT (Thông kinh lạc)</text>
  <text x="42" y="278" font-size="11" fill="#1E3A8A"><tspan font-weight="800">Ấn huyệt</tspan> (vân ngón cái) → <tspan font-weight="800">Bấm huyệt</tspan> (1 phút) → <tspan font-weight="800">Điểm huyệt</tspan></text>

  <rect x="30" y="304" width="344" height="54" rx="9" fill="#F5F3FF" stroke="#7C3AED"/>
  <text x="42" y="322" font-size="12" font-weight="800" fill="#6D28D9">Tầng 4: Tác động lên KHỚP (Phá dính, linh hoạt)</text>
  <text x="42" y="342" font-size="11" fill="#4C1D95"><tspan font-weight="800">Vê</tspan> (khớp ngón) · <tspan font-weight="800">Rung</tspan> (viêm dính khớp vai) · <tspan font-weight="800">Vận động khớp</tspan></text>

  <text x="202" y="380" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">💡 Kích thích nhẹ → Hưng phấn · Da co giãn bóng đẹp · Hạ HA</text>

  <!-- RIGHT: Clinical Nursing Care Highlights -->
  <rect x="400" y="60" width="342" height="344" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="571" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">CHĂM SÓC ĐIỀU DƯỠNG TRỌNG TÂM</text>

  <rect x="412" y="96" width="318" height="68" rx="9" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.5"/>
  <text x="424" y="114" font-size="12" font-weight="800" fill="#0F766E">1. Liệt nửa người (Chống loét &amp; Viêm phổi)</text>
  <text x="424" y="132" font-size="11" fill="#334155">• Đệm hơi/nước, <tspan font-weight="800">lăn trở 2 giờ/lần</tspan>, lau khô.</text>
  <text x="424" y="149" font-size="11" fill="#BE123C">• KHÔNG bôi mỡ / rắc bột kháng sinh lên da!</text>

  <rect x="412" y="174" width="318" height="68" rx="9" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.5"/>
  <text x="424" y="192" font-size="12" font-weight="800" fill="#1D4ED8">2. Liệt VII ngoại biên (Dấu Charles Bell)</text>
  <text x="424" y="210" font-size="11" fill="#334155">• Miệng méo sang BÊN LÀNH, mắt nhắm không kín.</text>
  <text x="424" y="227" font-size="11" fill="#334155">• Bảo vệ mắt (kính, NaCl 0,9%, gạc ngủ); giữ ấm cổ gáy.</text>

  <rect x="412" y="252" width="318" height="64" rx="9" fill="#FFFFFF" stroke="#D97706" stroke-width="1.5"/>
  <text x="424" y="270" font-size="12" font-weight="800" fill="#B45309">3. Tăng huyết áp</text>
  <text x="424" y="288" font-size="11" fill="#334155">• Nằm đầu cao, đo HA nhiều lần/ngày.</text>
  <text x="424" y="304" font-size="11" fill="#334155">• Ăn nhạt <tspan font-weight="800">&lt; 2,4 g Na/ngày (~6 g muối)</tspan>, tập 30–40p/ngày.</text>

  <rect x="412" y="326" width="318" height="66" rx="9" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.5"/>
  <text x="424" y="344" font-size="12" font-weight="800" fill="#6D28D9">4. Đau lưng – Đau dây TK tọa</text>
  <text x="424" y="362" font-size="11" fill="#334155">• Nghỉ tư thế giảm đau, giữ ấm, XBBH (Thận du, Ủy trung).</text>
  <text x="424" y="379" font-size="11" fill="#334155">• Uống thuốc kháng viêm <tspan font-weight="800">sau khi ăn no</tspan>.</text>
</svg>
`);

// ============================================================================
// SVG 10: Bản đồ 8 Nhóm thuốc YHCT (Bài 13)
// ============================================================================
save('yhct_10_nhom_thuoc_yhct.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 430" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="430" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 13: BẢN ĐỒ 8 NHÓM THUỐC YHCT THƯỜNG DÙNG</text>

  <!-- 8 Cards in 2x4 grid -->
  <!-- 1 -->
  <rect x="18" y="60" width="354" height="82" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="30" y="80" font-size="12.5" font-weight="800" fill="#B45309">1. GIẢI BIỂU (Vị CAY · Đuổi tà qua mồ hôi)</text>
  <text x="30" y="98" font-size="11" fill="#78350F">• Phong hàn (ấm): Quế chi (kỵ thai), Gừng, Kinh giới, Tía tô</text>
  <text x="30" y="114" font-size="11" fill="#78350F">• Phong nhiệt (mát): Bạc hà, Cúc hoa, Cát căn (sắn dây)</text>
  <text x="30" y="130" font-size="11" fill="#78350F">• Phong thấp (khớp): Lá lốt, Xấu hổ, Tang ký sinh, Thiên niên kiện</text>

  <!-- 2 -->
  <rect x="388" y="60" width="354" height="82" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
  <text x="400" y="80" font-size="12.5" font-weight="800" fill="#0369A1">2. THANH NHIỆT (Mát · Giải độc · Hạ sốt)</text>
  <text x="400" y="99" font-size="11" fill="#0C4A6E">• Kim ngân hoa, Diếp cá, Cúc hoa, Diệp hạ châu</text>
  <text x="400" y="116" font-size="11" fill="#0C4A6E">• Nhân trần, Bạch mao căn (cỏ tranh), Khổ qua</text>
  <text x="400" y="132" font-size="11" fill="#0C4A6E">• Sài đất (50–100g), Bồ công anh</text>

  <!-- 3 -->
  <rect x="18" y="152" width="354" height="74" rx="10" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
  <text x="30" y="172" font-size="12.5" font-weight="800" fill="#0F766E">3. LỢI TIỂU (Thông tiểu · Tiêu phù · Sỏi)</text>
  <text x="30" y="192" font-size="11" fill="#115E59">• Trạch tả (mã đề nước), Râu ngô, Râu mèo</text>
  <text x="30" y="210" font-size="11" fill="#115E59">• Bạch mao căn (cỏ tranh), Ý dĩ, Kim tiền thảo</text>

  <!-- 4 -->
  <rect x="388" y="152" width="354" height="74" rx="10" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.5"/>
  <text x="400" y="172" font-size="12.5" font-weight="800" fill="#C2410C">4. HO LONG ĐỜM (Ấm phế · Tiêu đờm)</text>
  <text x="400" y="192" font-size="11" fill="#7C2D12">• Gừng (củ), Trần bì (vỏ quýt), Tử tô (quả chín)</text>
  <text x="400" y="210" font-size="11" fill="#7C2D12">• Húng chanh (lá tươi), Rẻ quạt / Xạ can (viêm họng)</text>

  <!-- 5 -->
  <rect x="18" y="236" width="354" height="74" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>
  <text x="30" y="256" font-size="12.5" font-weight="800" fill="#6D28D9">5. AN THẦN (Dễ ngủ · Giảm hồi hộp)</text>
  <text x="30" y="276" font-size="11" fill="#4C1D95">• Toan táo nhân (sao đen), Long nhãn, Viễn chí (bỏ lõi)</text>
  <text x="30" y="294" font-size="11" fill="#4C1D95">• Lạc tiên (toàn cây), Tâm sen (2–4g)</text>

  <!-- 6 -->
  <rect x="388" y="236" width="354" height="74" rx="10" fill="#ECFDF5" stroke="#16A34A" stroke-width="1.5"/>
  <text x="400" y="256" font-size="12.5" font-weight="800" fill="#166534">6. NHUẬN TRÀNG &amp; 7. ĐIỀU KINH</text>
  <text x="400" y="276" font-size="11" fill="#14532D">• Nhuận tràng: <tspan font-weight="800">Muồng trâu</tspan> (lá, hạt), <tspan font-weight="800">Ma nhân</tspan> (mè đen)</text>
  <text x="400" y="294" font-size="11" fill="#14532D">• Điều kinh: <tspan font-weight="800">Ích mẫu</tspan> (bỏ rễ), <tspan font-weight="800">Ngải cứu</tspan> (lá, cành non)</text>

  <!-- 8 Full width -->
  <rect x="18" y="320" width="724" height="94" rx="10" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.5"/>
  <text x="30" y="340" font-size="12.5" font-weight="800" fill="#BE123C">8. THUỐC BỔ DƯỠNG (4 Nhóm theo Âm – Dương – Khí – Huyết)</text>
  <text x="30" y="361" font-size="11.5" fill="#881337">• <tspan font-weight="800">Bổ Âm:</tspan> Thiên môn, Câu kỷ tử   |   • <tspan font-weight="800">Bổ Dương:</tspan> Đỗ trọng, Cáp giới (tắc kè), Hải mã (cá ngựa), Đông trùng hạ thảo</text>
  <text x="30" y="381" font-size="11.5" fill="#881337">• <tspan font-weight="800">Bổ Khí:</tspan> Đinh lăng, Linh chi, Cam thảo, Nhân sâm, Đại táo, Hoài sơn (củ mài)</text>
  <text x="30" y="401" font-size="11.5" fill="#881337">• <tspan font-weight="800">Bổ Huyết:</tspan> Đương quy, Hà thủ ô, Thục địa</text>
</svg>
`);

// ============================================================================
// SVG 11: Mẹo Phân biệt Bộ phận dùng & Điểm hay bẫy thi Bài 13
// ============================================================================
save('yhct_11_thuoc_bo_4_nhom.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 390" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="390" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">MẸO HỌC HIỂU DƯỢC HỌC: TÊN VỊ THUỐC = BỘ PHẬN DÙNG!</text>

  <!-- Left: Etymology Decoder -->
  <rect x="18" y="60" width="386" height="314" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="211" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">1. DỊCH CHỮ HÁN-VIỆT → KHÔNG BAO GIỜ NHẦM</text>

  <rect x="30" y="98" width="362" height="44" rx="8" fill="#FFFFFF" stroke="#0F766E"/>
  <text x="42" y="117" font-size="12" font-weight="800" fill="#0F766E">“CHI” = Cành</text>
  <text x="42" y="134" font-size="11" fill="#334155">Quế <tspan font-weight="800">chi</tspan> (cành quế, 6–12g) · Tang <tspan font-weight="800">chi</tspan> (cành non dâu)</text>

  <rect x="30" y="150" width="362" height="44" rx="8" fill="#FFFFFF" stroke="#2563EB"/>
  <text x="42" y="169" font-size="12" font-weight="800" fill="#1D4ED8">“CĂN” = Rễ / Thân rễ</text>
  <text x="42" y="186" font-size="11" fill="#334155">Cát <tspan font-weight="800">căn</tspan> (rễ củ sắn dây) · Bạch mao <tspan font-weight="800">căn</tspan> (thân rễ cỏ tranh)</text>

  <rect x="30" y="202" width="362" height="44" rx="8" fill="#FFFFFF" stroke="#D97706"/>
  <text x="42" y="221" font-size="12" font-weight="800" fill="#B45309">“BÌ” = Vỏ · “DIỆP” = Lá · “NHÂN” = Hạt</text>
  <text x="42" y="238" font-size="11" fill="#334155">Trần <tspan font-weight="800">bì</tspan> (vỏ quýt) · Tô <tspan font-weight="800">diệp</tspan> (lá tía tô) · Ma <tspan font-weight="800">nhân</tspan> (hạt mè)</text>

  <rect x="30" y="254" width="362" height="44" rx="8" fill="#FFFFFF" stroke="#7C3AED"/>
  <text x="42" y="273" font-size="12" font-weight="800" fill="#6D28D9">“KHƯƠNG” = Gừng (Thân rễ)</text>
  <text x="42" y="290" font-size="11" fill="#334155">Sinh khương (gừng tươi = <tspan font-weight="800">thân rễ</tspan>, không phải quả/hạt!)</text>

  <rect x="30" y="306" width="362" height="56" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="42" y="324" font-size="11.5" font-weight="800" fill="#92400E">💡 Phân biệt bộ đôi Cam non vs Cam già (Bài 14):</text>
  <text x="42" y="341" font-size="11" fill="#78350F">• Quả non (rụng sớm) = <tspan font-weight="800">CHỈ THỰC</tspan></text>
  <text x="42" y="356" font-size="11" fill="#78350F">• Quả già (sắp chín) = <tspan font-weight="800">CHỈ XÁC</tspan></text>

  <!-- Right: Red Alert Exam Traps -->
  <rect x="418" y="60" width="324" height="314" rx="12" fill="#FFF1F2" stroke="#FDA4AF"/>
  <text x="580" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#BE123C">2. TOP 4 BẪY THI TRẮC NGHIỆM DƯỢC HỌC</text>

  <rect x="430" y="98" width="300" height="58" rx="9" fill="#FFFFFF" stroke="#FECDD3"/>
  <text x="442" y="117" font-size="12" font-weight="800" fill="#BE123C">⚠ Quế chi: Cành · 6–12g · KỴ CÓ THAI</text>
  <text x="442" y="135" font-size="11" fill="#881337">Hỏi đi hỏi lại 3 câu liền! Nhớ: vị cay ấm làm</text>
  <text x="442" y="149" font-size="11" fill="#881337">hoạt huyết mạnh → cấm dùng cho thai phụ.</text>

  <rect x="430" y="166" width="300" height="58" rx="9" fill="#FFFFFF" stroke="#FECDD3"/>
  <text x="442" y="185" font-size="12" font-weight="800" fill="#0369A1">⚠ Giải biểu (Cay) vs Thanh nhiệt (Mát)</text>
  <text x="442" y="203" font-size="11" fill="#1E3A8A">• Kinh giới, Quế chi, Gừng, Bạc hà = GIẢI BIỂU</text>
  <text x="442" y="217" font-size="10.2" fill="#1E3A8A">• Cỏ tranh, Cúc hoa, Khổ qua, Nhân trần = THANH NHIỆT</text>

  <rect x="430" y="234" width="300" height="58" rx="9" fill="#FFFFFF" stroke="#FECDD3"/>
  <text x="442" y="253" font-size="12" font-weight="800" fill="#0F766E">⚠ Cam thảo đất: Toàn cây BỎ RỄ</text>
  <text x="442" y="271" font-size="11" fill="#115E59">Khác với Rau má &amp; Sả (dùng cả rễ)!</text>
  <text x="442" y="285" font-size="11" fill="#115E59">Cỏ mần trầu, Ké đầu ngựa, Diếp cá cũng BỎ RỄ.</text>

  <rect x="430" y="302" width="300" height="58" rx="9" fill="#FFFFFF" stroke="#FECDD3"/>
  <text x="442" y="321" font-size="12" font-weight="800" fill="#6D28D9">⚠ Thảo quyết minh (Hạt muồng)</text>
  <text x="442" y="339" font-size="11" fill="#4C1D95">• Dùng SỐNG → nhuận trường (chữa TÁO BÓN)</text>
  <text x="442" y="353" font-size="11" fill="#4C1D95">• Sao vàng/cháy → an thần, hạ áp, sáng mắt.</text>
</svg>
`);

// ============================================================================
// SVG 12: Sơ đồ 10 Vị Toa Căn Bản (Nhóm theo 5 công năng thanh lọc)
// ============================================================================
save('yhct_12_toa_can_ban.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 430" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="430" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 14: TOA CĂN BẢN — GOM 10 VỊ THUỐC NAM THÀNH 5 CẶP CÔNG NĂNG</text>

  <!-- Center Hub -->
  <rect x="260" y="58" width="240" height="42" rx="21" fill="#0F766E"/>
  <text x="380" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">🌿 10 VỊ THANH LỌC CƠ THỂ</text>

  <!-- Group 1: Hạ sốt - Chống viêm (3 vị) -->
  <rect x="18" y="116" width="354" height="122" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
  <text x="30" y="138" font-size="12.5" font-weight="800" fill="#0369A1">① BỘ 3 HẠ SỐT · CHỐNG VIÊM · DIỆT KHUẨN</text>
  <text x="30" y="159" font-size="11.5" fill="#0C4A6E">• <tspan font-weight="800">Cỏ mực</tspan> (10–12g, thân lá): Cầm máu, hạ sốt, thải độc</text>
  <text x="30" y="179" font-size="11.5" fill="#0C4A6E">• <tspan font-weight="800">Cỏ mần trầu</tspan> (10–15g, bỏ rễ): Hạ nhiệt, chống viêm</text>
  <text x="30" y="199" font-size="11.5" fill="#0C4A6E">• <tspan font-weight="800">Cam thảo đất</tspan> (10–12g, bỏ rễ): Lợi tiểu, hạ nhiệt</text>
  <text x="30" y="222" font-size="10.5" font-weight="700" fill="#0369A1">💡 Liều đều 10–15g (nhóm chủ lực làm mát cơ thể)</text>

  <!-- Group 2: Lợi tiểu - Lợi mật (2 vị) -->
  <rect x="388" y="116" width="354" height="122" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/>
  <text x="400" y="138" font-size="12.5" font-weight="800" fill="#166534">② CẶP LỢI TIỂU · LỢI MẬT · THANH NHIỆT</text>
  <text x="400" y="161" font-size="11.5" fill="#14532D">• <tspan font-weight="800">Rễ tranh</tspan> (8–10g, thân rễ): Lợi tiểu, cầm máu, hạ sốt</text>
  <text x="400" y="182" font-size="11.5" fill="#14532D">• <tspan font-weight="800">Rau má</tspan> (10–12g, cả rễ): Thanh nhiệt, lợi mật, dị ứng</text>
  <text x="400" y="204" font-size="11" fill="#166534">🔄 Thay Rễ tranh: Râu ngô, Râu mèo, Mã đề</text>
  <text x="400" y="222" font-size="11" fill="#166534">🔄 Thay Rau má: Nhân trần, Khổ qua, Rau đắng</text>

  <!-- Group 3: Ra mồ hôi - Giải biểu (2 vị) -->
  <rect x="18" y="250" width="232" height="162" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
  <text x="30" y="272" font-size="12" font-weight="800" fill="#B45309">③ RA MỒ HÔI (Giải biểu)</text>
  <text x="30" y="294" font-size="11.5" fill="#78350F">• <tspan font-weight="800">Ké đầu ngựa</tspan> (8–10g)</text>
  <text x="30" y="311" font-size="10.5" fill="#92400E">  Bỏ rễ · Chống dị ứng, hạ sốt</text>
  <text x="30" y="334" font-size="11.5" fill="#78350F">• <tspan font-weight="800">Sả</tspan> (4–6g, cả rễ)</text>
  <text x="30" y="351" font-size="10.5" fill="#92400E">  Ra mồ hôi + Tiêu thức ăn</text>
  <text x="30" y="378" font-size="10.5" font-weight="700" fill="#B45309">💡 Mở cửa mồ hôi để đẩy</text>
  <text x="30" y="394" font-size="10.5" font-weight="700" fill="#B45309">   độc qua da!</text>

  <!-- Group 4: Tiêu hóa - Loãng đàm (2 vị) -->
  <rect x="264" y="250" width="232" height="162" rx="12" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.5"/>
  <text x="276" y="272" font-size="12" font-weight="800" fill="#C2410C">④ TIÊU HÓA · LOÃNG ĐÀM</text>
  <text x="276" y="294" font-size="11.5" fill="#7C2D12">• <tspan font-weight="800">Gừng</tspan> (3–5g, thân rễ)</text>
  <text x="276" y="311" font-size="10.5" fill="#9A3412">  Ấm bụng, tiêu hóa, loãng đàm</text>
  <text x="276" y="334" font-size="11.5" fill="#7C2D12">• <tspan font-weight="800">Trần bì</tspan> (4–6g, vỏ quýt)</text>
  <text x="276" y="351" font-size="10.5" fill="#9A3412">  Kích thích tiêu hóa, giảm ho</text>
  <text x="276" y="378" font-size="10.5" font-weight="700" fill="#C2410C">💡 Liều nhỏ 3–6g vì tính ấm,</text>
  <text x="276" y="394" font-size="10.5" font-weight="700" fill="#C2410C">   cân bằng vị mát của toa!</text>

  <!-- Group 5: Nhuận trường (1 vị) -->
  <rect x="510" y="250" width="232" height="162" rx="12" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>
  <text x="522" y="272" font-size="12" font-weight="800" fill="#6D28D9">⑤ NHUẬN TRƯỜNG (1 vị)</text>
  <text x="522" y="296" font-size="11.5" fill="#4C1D95">• <tspan font-weight="800">Muồng trâu</tspan> (3–5g, lá)</text>
  <text x="522" y="314" font-size="10.5" fill="#5B21B6">  Nhuận trường, lợi mật, lợi tiểu</text>
  <text x="522" y="338" font-size="10.5" fill="#4C1D95">🔄 Thay thế: Vỏ cây đại,</text>
  <text x="522" y="354" font-size="10.5" fill="#4C1D95">   Lá mơ lông.</text>
  <text x="522" y="378" font-size="10.5" font-weight="700" fill="#6D28D9">💡 Mở đường đại tiện →</text>
  <text x="522" y="394" font-size="10.5" font-weight="700" fill="#6D28D9">   Khép kín 3 cửa thải độc!</text>
</svg>
`);
