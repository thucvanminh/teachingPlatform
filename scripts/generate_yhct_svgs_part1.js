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
// SVG 01: Học thuyết Âm Dương (4 Quy luật + Cân bằng Bệnh sinh)
// ============================================================================
save('yhct_01_am_duong.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 410" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="410" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 1: HỌC THUYẾT ÂM DƯƠNG — BẢN CHẤT &amp; 4 QUY LUẬT CỐT LÕI</text>

  <!-- LEFT: Yin Yang Symbol -->
  <rect x="18" y="62" width="228" height="330" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="132" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">1. HAI MẶT ĐỐI LẬP</text>
  <!-- Taijitu centered at (132, 165), r=64 -->
  <circle cx="132" cy="165" r="64" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/>
  <path d="M 132 101 A 64 64 0 0 1 132 229 A 32 32 0 0 1 132 165 A 32 32 0 0 0 132 101 Z" fill="#1E293B"/>
  <circle cx="132" cy="133" r="9" fill="#FFFFFF"/>
  <circle cx="132" cy="197" r="9" fill="#1E293B"/>

  <!-- Duong box -->
  <rect x="28" y="242" width="208" height="64" rx="8" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="38" y="260" font-size="12" font-weight="800" fill="#B45309">☀ DƯƠNG (Sáng · Nóng · Động)</text>
  <text x="38" y="277" font-size="11" fill="#78350F">Đầu, lưng, ngoài, trái, sáng</text>
  <text x="38" y="293" font-size="11" fill="#78350F">Lục phủ · Khí · Vị cay, ngọt</text>

  <!-- Am box -->
  <rect x="28" y="315" width="208" height="66" rx="8" fill="#EFF6FF" stroke="#93C5FD"/>
  <text x="38" y="333" font-size="12" font-weight="800" fill="#1D4ED8">☾ ÂM (Tối · Lạnh · Tĩnh)</text>
  <text x="38" y="350" font-size="11" fill="#1E3A8A">Chân, bụng, trong, phải, tối</text>
  <text x="38" y="366" font-size="11" fill="#1E3A8A">Ngũ tạng · Huyết · Vị đắng, chua, mặn</text>

  <!-- CENTER: 4 Laws -->
  <rect x="260" y="62" width="250" height="330" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="385" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">2. BỐN QUY LUẬT CƠ BẢN</text>

  <rect x="272" y="98" width="226" height="62" rx="9" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.5"/>
  <text x="284" y="117" font-size="12" font-weight="800" fill="#0F766E">① ĐỐI LẬP (Chế ước nhau)</text>
  <text x="284" y="135" font-size="11" fill="#334155">Mâu thuẫn kìm hãm nhau.</text>
  <text x="284" y="150" font-size="10.5" fill="#64748B">VD: Ngày – Đêm; Hưng phấn – Ức chế</text>

  <rect x="272" y="169" width="226" height="62" rx="9" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5"/>
  <text x="284" y="188" font-size="12" font-weight="800" fill="#0369A1">② HỖ CĂN (Nương tựa nhau)</text>
  <text x="284" y="206" font-size="11" fill="#334155">Không có mặt này → mất mặt kia.</text>
  <text x="284" y="221" font-size="10.5" fill="#64748B">VD: Ga – Thắng xe; Vật chất – Cơ năng</text>

  <rect x="272" y="240" width="226" height="62" rx="9" fill="#FFFFFF" stroke="#D97706" stroke-width="1.5"/>
  <text x="284" y="259" font-size="12" font-weight="800" fill="#B45309">③ TIÊU TRƯỞNG (Chuyển hóa)</text>
  <text x="284" y="277" font-size="11" fill="#334155">Vận động không ngừng, cực thì đổi.</text>
  <text x="284" y="292" font-size="10.5" fill="#64748B">VD: 4 mùa; Tiêu chảy mất nước → sốt</text>

  <rect x="272" y="311" width="226" height="68" rx="9" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.5"/>
  <text x="284" y="330" font-size="12" font-weight="800" fill="#6D28D9">④ BÌNH HÀNH (Cân bằng động)</text>
  <text x="284" y="348" font-size="11" fill="#334155">Giữ thế cân bằng sinh lý cơ thể.</text>
  <text x="284" y="363" font-size="10.5" fill="#64748B">VD: Đồng hóa ↔ Dị hóa cân bằng</text>

  <!-- RIGHT: Pathogenesis Seesaw -->
  <rect x="524" y="62" width="218" height="330" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="633" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">3. MẤT CÂN BẰNG = BỆNH</text>

  <!-- Balanced -->
  <text x="633" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Khỏe mạnh: Bình hành</text>
  <line x1="560" y1="126" x2="706" y2="126" stroke="#0F766E" stroke-width="3"/>
  <polygon points="633,126 623,144 643,144" fill="#0F766E"/>
  <rect x="562" y="110" width="38" height="14" rx="4" fill="#1D4ED8"/>
  <text x="581" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFF">ÂM</text>
  <rect x="666" y="110" width="38" height="14" rx="4" fill="#EA580C"/>
  <text x="685" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFF">DƯƠNG</text>

  <!-- Duong thinh -->
  <rect x="536" y="158" width="194" height="66" rx="9" fill="#FFF1F2" stroke="#FDA4AF"/>
  <text x="546" y="176" font-size="11.5" font-weight="800" fill="#BE123C">🔥 Dương thịnh → Ngoại nhiệt</text>
  <text x="546" y="193" font-size="10.5" fill="#881337">Sốt 39°C, sưng nóng đỏ đau</text>
  <text x="546" y="209" font-size="10.5" font-weight="700" fill="#9F1239">→ Thuộc DƯƠNG CHỨNG</text>

  <!-- Am thinh -->
  <rect x="536" y="234" width="194" height="62" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
  <text x="546" y="252" font-size="11.5" font-weight="800" fill="#1D4ED8">❄ Âm thịnh → Ngoại hàn</text>
  <text x="546" y="269" font-size="10.5" fill="#1E3A8A">Sợ lạnh, tay chân lạnh, rêu trắng</text>
  <text x="546" y="285" font-size="10.5" font-weight="700" fill="#1E40AF">→ Thuộc ÂM CHỨNG</text>

  <!-- Tip -->
  <rect x="536" y="306" width="194" height="74" rx="9" fill="#F0FDFA" stroke="#5EEAD4"/>
  <text x="546" y="324" font-size="11" font-weight="800" fill="#0F766E">💡 MẸO NHỚ NHANH:</text>
  <text x="546" y="340" font-size="10.5" fill="#115E59">• Hư sinh NỘI, Thịnh sinh NGOẠI</text>
  <text x="546" y="355" font-size="10.5" fill="#115E59">• Dương nhiều/Âm thiếu → Nóng</text>
  <text x="546" y="370" font-size="10.5" fill="#115E59">• Âm nhiều/Dương thiếu → Lạnh</text>
</svg>
`);

// ============================================================================
// SVG 02: Học thuyết Ngũ Hành (Tương sinh + Tương khắc + 5 Tạng + Bổ Mẹ Tả Con)
// ============================================================================
save('yhct_02_ngu_hanh.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 440" width="100%" height="auto" font-family='${FONT}'>
  <defs>
    <marker id="arrow-sinh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
    </marker>
    <marker id="arrow-khac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#E11D48"/>
    </marker>
  </defs>
  <rect width="760" height="440" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 2: NGŨ HÀNH — VÒNG TƯƠNG SINH (NGOÀI) &amp; SAO TƯƠNG KHẮC (TRONG)</text>

  <!-- Outer Tương sinh arrows (Pentagon: Moc(95,195) -> Hoa(235,100) -> Tho(375,195) -> Kim(320,350) -> Thuy(150,350) -> Moc) -->
  <path d="M 128 162 Q 160 118 190 108" fill="none" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arrow-sinh)"/>
  <path d="M 280 108 Q 315 118 345 160" fill="none" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arrow-sinh)"/>
  <path d="M 378 242 Q 370 290 348 318" fill="none" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arrow-sinh)"/>
  <path d="M 274 362 Q 235 372 196 362" fill="none" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arrow-sinh)"/>
  <path d="M 122 318 Q 100 288 94 242" fill="none" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arrow-sinh)"/>

  <!-- Inner Tương khắc star arrows (Moc->Tho, Tho->Thuy, Thuy->Hoa, Hoa->Kim, Kim->Moc) -->
  <line x1="142" y1="196" x2="322" y2="196" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrow-khac)"/>
  <line x1="336" y1="226" x2="188" y2="325" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrow-khac)"/>
  <line x1="165" y1="306" x2="220" y2="148" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrow-khac)"/>
  <line x1="250" y1="148" x2="305" y2="306" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrow-khac)"/>
  <line x1="282" y1="325" x2="134" y2="226" stroke="#E11D48" stroke-width="1.8" stroke-dasharray="5,4" marker-end="url(#arrow-khac)"/>

  <!-- 5 Nodes -->
  <!-- HỎA (Top) -->
  <circle cx="235" cy="102" r="44" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
  <text x="235" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#991B1B">HỎA · TÂM</text>
  <text x="235" y="104" text-anchor="middle" font-size="10.5" fill="#7F1D1D">Đỏ · Đắng</text>
  <text x="235" y="119" text-anchor="middle" font-size="10.5" fill="#7F1D1D">Lưỡi · Vui</text>

  <!-- THỔ (Right) -->
  <circle cx="375" cy="196" r="44" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
  <text x="375" y="182" text-anchor="middle" font-size="13" font-weight="800" fill="#92400E">THỔ · TỲ</text>
  <text x="375" y="198" text-anchor="middle" font-size="10.5" fill="#78350F">Vàng · Ngọt</text>
  <text x="375" y="213" text-anchor="middle" font-size="10.5" fill="#78350F">Môi · Lo</text>

  <!-- KIM (Bottom Right) -->
  <circle cx="320" cy="348" r="44" fill="#F1F5F9" stroke="#475569" stroke-width="2.5"/>
  <text x="320" y="334" text-anchor="middle" font-size="13" font-weight="800" fill="#1E293B">KIM · PHẾ</text>
  <text x="320" y="350" text-anchor="middle" font-size="10.5" fill="#334155">Trắng · Cay</text>
  <text x="320" y="365" text-anchor="middle" font-size="10.5" fill="#334155">Mũi · Buồn</text>

  <!-- THỦY (Bottom Left) -->
  <circle cx="150" cy="348" r="44" fill="#E0F2FE" stroke="#0369A1" stroke-width="2.5"/>
  <text x="150" y="334" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0C4A6E">THỦY · THẬN</text>
  <text x="150" y="350" text-anchor="middle" font-size="10.5" fill="#075985">Đen · Mặn</text>
  <text x="150" y="365" text-anchor="middle" font-size="10.5" fill="#075985">Tai · Sợ</text>

  <!-- MỘC (Left) -->
  <circle cx="95" cy="196" r="44" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/>
  <text x="95" y="182" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">MỘC · CAN</text>
  <text x="95" y="198" text-anchor="middle" font-size="10.5" fill="#14532D">Xanh · Chua</text>
  <text x="95" y="213" text-anchor="middle" font-size="10.5" fill="#14532D">Mắt · Giận</text>

  <!-- Legend below pentagon -->
  <line x1="55" y1="418" x2="90" y2="418" stroke="#0F766E" stroke-width="2.5" marker-end="url(#arrow-sinh)"/>
  <text x="98" y="422" font-size="11" font-weight="700" fill="#0F766E">Tương sinh (Nuôi dưỡng)</text>
  <line x1="250" y1="418" x2="285" y2="418" stroke="#E11D48" stroke-width="2" stroke-dasharray="5,4" marker-end="url(#arrow-khac)"/>
  <text x="293" y="422" font-size="11" font-weight="700" fill="#E11D48">Tương khắc (Kiềm chế)</text>

  <!-- RIGHT PANEL: Mẹo Học Hiểu -->
  <rect x="448" y="64" width="294" height="358" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="595" y="88" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F172A">💡 MẸO HỌC HIỂU KHÔNG CẦN VẸT</text>

  <rect x="462" y="102" width="266" height="72" rx="9" fill="#F0FDFA" stroke="#5EEAD4"/>
  <text x="474" y="121" font-size="12" font-weight="800" fill="#0F766E">1. Hiểu tự nhiên → nhớ Sinh &amp; Khắc</text>
  <text x="474" y="138" font-size="11" fill="#115E59">• Sinh: Cây cháy ra Lửa → Tro (Đất) → Quặng</text>
  <text x="474" y="153" font-size="11" fill="#115E59">  (Kim) → Nung chảy (Nước) → Tưới Cây.</text>
  <text x="474" y="167" font-size="10.2" fill="#115E59">• Khắc: Rễ đâm Đất, Đất chặn Nước, Nước dập Lửa</text>

  <rect x="462" y="184" width="266" height="66" rx="9" fill="#FFF1F2" stroke="#FDA4AF"/>
  <text x="474" y="202" font-size="12" font-weight="800" fill="#BE123C">2. Bệnh lý: Thừa (quá) vs Vũ (ngược)</text>
  <text x="474" y="219" font-size="11" fill="#881337">• Tương THỪA = khắc QUÁ MẠNH (đè bẹp)</text>
  <text x="474" y="236" font-size="11" fill="#881337">• Tương VŨ = yếu quá bị KHẮC NGƯỢC lại</text>

  <rect x="462" y="260" width="266" height="54" rx="9" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="474" y="279" font-size="12" font-weight="800" fill="#B45309">3. Nguyên tắc vàng điều trị:</text>
  <text x="474" y="298" font-size="12" font-weight="800" fill="#78350F">“HƯ thì BỔ MẸ · THỰC thì TẢ CON”</text>

  <rect x="462" y="324" width="266" height="84" rx="9" fill="#FFFFFF" stroke="#CBD5E1"/>
  <text x="474" y="342" font-size="11.5" font-weight="800" fill="#0F172A">4. Sao tẩm dẫn thuốc (theo Ngũ vị):</text>
  <text x="474" y="359" font-size="11" fill="#334155">• Can (Chua): Dấm   |  • Tâm (Đắng): Mật</text>
  <text x="474" y="375" font-size="11" fill="#334155">• Tỳ (Ngọt): Đường  |  • Phế (Cay): Gừng</text>
  <text x="474" y="391" font-size="11" fill="#334155">• Thận (Mặn): Muối (Ăn quá vị nào → hại tạng đó)</text>
</svg>
`);

// ============================================================================
// SVG 03: Tạng Phủ (Tam Tiêu) & 3 Nhóm Nguyên Nhân Gây Bệnh
// ============================================================================
save('yhct_03_tang_phu_nguyen_nhan.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="420" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 3 &amp; 4: BẢN ĐỒ TAM TIÊU – TẠNG PHỦ &amp; 3 NHÓM NGUYÊN NHÂN</text>

  <!-- LEFT: Tam Tiêu & Ngũ Tạng -->
  <rect x="18" y="60" width="354" height="344" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="195" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">TẠNG (Tàng trữ) vs PHỦ (Tiêu hóa · Thải trừ)</text>

  <!-- Thượng tiêu -->
  <rect x="30" y="96" width="330" height="88" rx="10" fill="#FEE2E2" stroke="#FCA5A5"/>
  <text x="42" y="114" font-size="12" font-weight="800" fill="#991B1B">▲ THƯỢNG TIÊU (Đầu → Cơ hoành)</text>
  <text x="42" y="133" font-size="11.5" fill="#7F1D1D"><tspan font-weight="800">TÂM:</tspan> Chủ thần minh · Huyết mạch · Khai khiếu Lưỡi</text>
  <text x="42" y="151" font-size="11.5" fill="#7F1D1D"><tspan font-weight="800">PHẾ:</tspan> Chủ khí · Tuyên phát túc giáng · Bì mao · Mũi</text>
  <text x="42" y="170" font-size="10.5" fill="#991B1B">💡 Nhớ: Ngực có Tim &amp; Phổi = bơm máu &amp; hít thở</text>

  <!-- Trung tiêu -->
  <rect x="30" y="194" width="330" height="86" rx="10" fill="#FEF3C7" stroke="#FCD34D"/>
  <text x="42" y="212" font-size="12" font-weight="800" fill="#92400E">● TRUNG TIÊU (Cơ hoành → Rốn)</text>
  <text x="42" y="231" font-size="10.6" fill="#78350F"><tspan font-weight="800">TỲ:</tspan> Vận hóa thủy cốc · Thống nhiếp huyết · Cơ nhục · Miệng</text>
  <text x="42" y="249" font-size="11.5" fill="#78350F"><tspan font-weight="800">VỊ &amp; ĐỞM:</tspan> Thu nạp thức ăn · Tiết mật · Chủ quyết đoán</text>
  <text x="42" y="268" font-size="10.5" fill="#92400E">💡 Nhớ: Bụng trên = Nhà máy tiêu hóa (Tinh hậu thiên)</text>

  <!-- Hạ tiêu -->
  <rect x="30" y="290" width="330" height="102" rx="10" fill="#E0F2FE" stroke="#7DD3FC"/>
  <text x="42" y="308" font-size="12" font-weight="800" fill="#075985">▼ HẠ TIÊU (Rốn → Hậu môn)</text>
  <text x="42" y="327" font-size="11.5" fill="#0C4A6E"><tspan font-weight="800">CAN:</tspan> Tàng huyết · Chủ sơ tiết · Chủ cân · Mắt</text>
  <text x="42" y="345" font-size="11.5" fill="#0C4A6E"><tspan font-weight="800">THẬN:</tspan> Tàng tinh · Chủ thủy · Cốt tủy · Nạp khí · Tai</text>
  <text x="42" y="363" font-size="11.5" fill="#0C4A6E"><tspan font-weight="800">PHỦ:</tspan> Bàng quang (biểu lý Thận), Tiểu/Đại trường</text>
  <text x="42" y="381" font-size="10.5" fill="#0369A1">💡 Nhớ: Bụng dưới = Lọc thải &amp; Gốc sinh dục (Tinh tiên thiên)</text>

  <!-- RIGHT: 3 Nhóm Nguyên nhân -->
  <rect x="386" y="60" width="356" height="344" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="564" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">3 NHÓM NGUYÊN NHÂN GÂY BỆNH</text>

  <!-- Ngoại nhân -->
  <rect x="398" y="96" width="332" height="132" rx="10" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.5"/>
  <text x="410" y="114" font-size="12" font-weight="800" fill="#0F766E">1. NGOẠI NHÂN — LỤC DÂM (6 Khí hậu bất thường)</text>
  <!-- 6 tags 2x3 -->
  <rect x="408" y="124" width="152" height="28" rx="6" fill="#DCFCE7"/>
  <text x="414" y="142" font-size="10.3" font-weight="700" fill="#166534">Phong: Đột ngột, chạy</text>
  <rect x="566" y="124" width="154" height="28" rx="6" fill="#E0F2FE"/>
  <text x="572" y="142" font-size="10.3" font-weight="700" fill="#075985">Hàn: Co rút, đau tăng lạnh</text>

  <rect x="408" y="158" width="152" height="28" rx="6" fill="#FEF3C7"/>
  <text x="414" y="176" font-size="10.3" font-weight="700" fill="#92400E">Thử: Nắng hè, mất nước</text>
  <rect x="566" y="158" width="154" height="28" rx="6" fill="#F1F5F9"/>
  <text x="572" y="176" font-size="10.3" font-weight="700" fill="#334155">Thấp: Nặng, dính, đục</text>

  <rect x="408" y="192" width="152" height="28" rx="6" fill="#FFEDD5"/>
  <text x="414" y="210" font-size="10.3" font-weight="700" fill="#9A3412">Táo: Khô họng, ho khan</text>
  <rect x="566" y="192" width="154" height="28" rx="6" fill="#FEE2E2"/>
  <text x="572" y="210" font-size="10.3" font-weight="700" fill="#991B1B">Hỏa: Riêng gây chảy máu!</text>

  <!-- Nội nhân -->
  <rect x="398" y="238" width="332" height="82" rx="10" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="410" y="256" font-size="12" font-weight="800" fill="#B45309">2. NỘI NHÂN — THẤT TÌNH (7 Tình chí hại Tạng)</text>
  <text x="410" y="276" font-size="11" fill="#78350F">• <tspan font-weight="800">Giận</tspan> → hại Can   |   • <tspan font-weight="800">Vui quá</tspan> → hại Tâm</text>
  <text x="410" y="293" font-size="11" fill="#78350F">• <tspan font-weight="800">Lo nghĩ</tspan> → hại Tỳ |   • <tspan font-weight="800">Buồn</tspan> → hại Phế</text>
  <text x="410" y="310" font-size="11" fill="#78350F">• <tspan font-weight="800">Sợ hãi / Kinh</tspan> → hại Thận</text>

  <!-- Bất nội ngoại nhân -->
  <rect x="398" y="330" width="332" height="62" rx="10" fill="#F1F5F9" stroke="#94A3B8"/>
  <text x="410" y="349" font-size="12" font-weight="800" fill="#334155">3. BẤT NỘI NGOẠI NHÂN (Lối sống &amp; Chấn thương)</text>
  <text x="410" y="368" font-size="11" fill="#475569">Ăn uống thất điều · Lao lực quá độ · Ứ huyết · Té ngã,</text>
  <text x="410" y="383" font-size="11" fill="#475569">sang chấn, trùng thú cắn.</text>
</svg>
`);

// ============================================================================
// SVG 04: Tứ chẩn & Thước đo Mạch – Lưỡi (Bài 5)
// ============================================================================
save('yhct_04_tu_chan_mach.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 410" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="410" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 5: TỨ CHẨN (4 BƯỚC KHÁM) &amp; BÍ KÍP ĐỌC MẠCH – LƯỠI</text>

  <!-- 4 Cards top -->
  <rect x="18" y="60" width="172" height="104" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
  <text x="104" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#1D4ED8">👁 1. VỌNG (Nhìn)</text>
  <text x="28" y="102" font-size="11" fill="#1E3A8A">• Thần (mắt sáng/lờ đờ)</text>
  <text x="28" y="119" font-size="11" fill="#1E3A8A">• Sắc mặt (5 màu Ngũ hành)</text>
  <text x="28" y="136" font-size="11" fill="#1E3A8A">• Hình thái, Mũi, Môi</text>
  <text x="28" y="153" font-size="11" font-weight="700" fill="#1D4ED8">• Chất lưỡi &amp; Rêu lưỡi</text>

  <rect x="202" y="60" width="172" height="104" rx="10" fill="#F0FDFA" stroke="#5EEAD4"/>
  <text x="288" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#0F766E">👂 2. VĂN (Nghe/Ngửi)</text>
  <text x="212" y="104" font-size="11" fill="#115E59">• Nói nhỏ, thở ngắn:</text>
  <text x="212" y="120" font-size="11" font-weight="700" fill="#0F766E">  → HƯ CHỨNG</text>
  <text x="212" y="139" font-size="11" fill="#115E59">• Nói sang sảng, thở to:</text>
  <text x="212" y="155" font-size="11" font-weight="700" fill="#0F766E">  → THỰC CHỨNG</text>

  <rect x="386" y="60" width="172" height="104" rx="10" fill="#FFFBEB" stroke="#FCD34D"/>
  <text x="472" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309">💬 3. VẤN (Hỏi)</text>
  <text x="396" y="102" font-size="11" fill="#78350F">• Hàn nhiệt &amp; Mồ hôi</text>
  <text x="396" y="119" font-size="11" fill="#78350F">• Khát? Thích nóng/mát?</text>
  <text x="396" y="136" font-size="11" fill="#78350F">• Đại tiểu tiện, Giấc ngủ</text>
  <text x="396" y="153" font-size="11" fill="#78350F">• Kinh nguyệt (nữ), Sởi (nhi)</text>

  <rect x="570" y="60" width="172" height="104" rx="10" fill="#FFF1F2" stroke="#FDA4AF"/>
  <text x="656" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="#BE123C">✋ 4. THIẾT (Sờ/Mạch)</text>
  <text x="580" y="102" font-size="11" fill="#881337">• Bắt mạch quay (sáng sớm)</text>
  <text x="580" y="119" font-size="11" fill="#881337">• Sờ nắn bụng/tay chân:</text>
  <text x="580" y="136" font-size="11" fill="#881337">  Thích ấn (Thiện án) = Hư</text>
  <text x="580" y="153" font-size="11" fill="#881337">  Sợ ấn (Cự án) = Thực</text>

  <!-- Bottom Left: Pulse Gauge -->
  <rect x="18" y="180" width="380" height="214" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="208" y="202" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">THƯỚC ĐO MẠCH KINH ĐIỂN (THIẾT CHẨN)</text>

  <!-- Speed Bar -->
  <text x="32" y="226" font-size="11.5" font-weight="700" fill="#334155">1. Tần số nhịp / phút:</text>
  <rect x="32" y="236" width="110" height="44" rx="8" fill="#DBEAFE" stroke="#3B82F6"/>
  <text x="87" y="255" text-anchor="middle" font-size="12" font-weight="800" fill="#1D4ED8">TRÌ (&lt; 60)</text>
  <text x="87" y="272" text-anchor="middle" font-size="10.5" fill="#1E40AF">Chậm → HÀN</text>

  <rect x="150" y="236" width="116" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A"/>
  <text x="208" y="255" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">HOÃN (60–80)</text>
  <text x="208" y="272" text-anchor="middle" font-size="10.5" fill="#14532D">Bình thường</text>

  <rect x="274" y="236" width="110" height="44" rx="8" fill="#FEE2E2" stroke="#EF4444"/>
  <text x="329" y="255" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">SÁC (&gt; 80)</text>
  <text x="329" y="272" text-anchor="middle" font-size="10.5" fill="#991B1B">Nhanh → NHIỆT</text>

  <!-- Depth Diagram -->
  <text x="32" y="302" font-size="11.5" font-weight="700" fill="#334155">2. Độ nông – sâu khi đặt ngón tay:</text>
  <rect x="32" y="312" width="352" height="30" rx="6" fill="#FEF3C7" stroke="#F59E0B"/>
  <text x="44" y="331" font-size="11.5" font-weight="800" fill="#92400E">MẠCH PHÙ (Nông)</text>
  <text x="172" y="331" font-size="11" fill="#78350F">Sờ nhẹ đã thấy nảy → Bệnh ở BIỂU</text>

  <rect x="32" y="350" width="352" height="30" rx="6" fill="#E0E7FF" stroke="#6366F1"/>
  <text x="44" y="369" font-size="11.5" font-weight="800" fill="#3730A3">MẠCH TRẦM (Sâu)</text>
  <text x="172" y="369" font-size="11" fill="#312E81">Ấn sát xương mới thấy → Bệnh ở LÝ</text>

  <!-- Bottom Right: Tongue Visual -->
  <rect x="412" y="180" width="330" height="214" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
  <text x="577" y="202" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">NHÌN LƯỠI ĐỌC NGAY HÀN – NHIỆT</text>

  <!-- Tongue 1: Hàn -->
  <rect x="426" y="216" width="146" height="164" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
  <path d="M 465 234 Q 499 224 533 234 L 528 282 Q 499 306 470 282 Z" fill="#FBCFE8" stroke="#94A3B8" stroke-width="2"/>
  <ellipse cx="499" cy="262" rx="18" ry="18" fill="#FFFFFF" opacity="0.9"/>
  <text x="499" y="324" text-anchor="middle" font-size="12" font-weight="800" fill="#1D4ED8">CHỨNG HÀN / HƯ</text>
  <text x="499" y="343" text-anchor="middle" font-size="11" fill="#1E3A8A">Chất lưỡi: Nhạt màu</text>
  <text x="499" y="360" text-anchor="middle" font-size="11" fill="#1E3A8A">Rêu lưỡi: Trắng, ướt</text>

  <!-- Tongue 2: Nhiệt -->
  <rect x="584" y="216" width="144" height="164" rx="10" fill="#FFF1F2" stroke="#FDA4AF"/>
  <path d="M 622 234 Q 656 224 690 234 L 685 282 Q 656 306 627 282 Z" fill="#E11D48" stroke="#9F1239" stroke-width="2"/>
  <ellipse cx="656" cy="262" rx="18" ry="18" fill="#FDE047" opacity="0.92"/>
  <text x="656" y="324" text-anchor="middle" font-size="12" font-weight="800" fill="#BE123C">CHỨNG NHIỆT</text>
  <text x="656" y="343" text-anchor="middle" font-size="11" fill="#881337">Chất lưỡi: Đỏ sẫm</text>
  <text x="656" y="360" text-anchor="middle" font-size="11" fill="#881337">Rêu lưỡi: Vàng, dày, khô</text>
</svg>
`);

// ============================================================================
// SVG 05: Ma trận Bát Cương (4 cặp đối lập quy về Âm - Dương)
// ============================================================================
save('yhct_05_bat_cuong.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 410" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="410" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 6: MA TRẬN BÁT CƯƠNG — 4 CẶP ĐỐI LẬP PHÂN LOẠI BỆNH</text>

  <!-- Row 1: Biểu - Lý -->
  <rect x="20" y="60" width="136" height="72" rx="10" fill="#F1F5F9" stroke="#CBD5E1"/>
  <text x="88" y="90" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A">VỊ TRÍ BỆNH</text>
  <text x="88" y="109" text-anchor="middle" font-size="11" fill="#475569">Nông hay Sâu?</text>

  <rect x="168" y="60" width="276" height="72" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="180" y="80" font-size="12.5" font-weight="800" fill="#B45309">BIỂU (Nông: Da, Cơ, Kinh lạc)</text>
  <text x="180" y="99" font-size="11" fill="#78350F">Sốt, sợ gió, đau đầu, nghẹt mũi, rêu trắng mỏng</text>
  <text x="180" y="117" font-size="11" font-weight="800" fill="#92400E">→ Chìa khóa: MẠCH PHÙ</text>

  <rect x="458" y="60" width="282" height="72" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
  <text x="470" y="80" font-size="12.5" font-weight="800" fill="#1D4ED8">LÝ (Sâu: Tạng phủ bên trong)</text>
  <text x="470" y="99" font-size="11" fill="#1E3A8A">Sốt cao, mê sảng, đau bụng, táo/lỏng, rêu dày</text>
  <text x="470" y="117" font-size="11" font-weight="800" fill="#1E40AF">→ Chìa khóa: MẠCH TRẦM</text>

  <!-- Row 2: Hàn - Nhiệt -->
  <rect x="20" y="144" width="136" height="72" rx="10" fill="#F1F5F9" stroke="#CBD5E1"/>
  <text x="88" y="174" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A">TÍNH CHẤT</text>
  <text x="88" y="193" text-anchor="middle" font-size="11" fill="#475569">Lạnh hay Nóng?</text>

  <rect x="168" y="144" width="276" height="72" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
  <text x="180" y="164" font-size="12.5" font-weight="800" fill="#0369A1">HÀN (Lạnh · Mát)</text>
  <text x="180" y="183" font-size="11" fill="#0C4A6E">Sợ lạnh, không khát, tiểu trong nhiều, phân lỏng</text>
  <text x="180" y="201" font-size="11" font-weight="800" fill="#075985">→ Rêu trắng ướt · MẠCH TRÌ</text>

  <rect x="458" y="144" width="282" height="72" rx="10" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.5"/>
  <text x="470" y="164" font-size="12.5" font-weight="800" fill="#BE123C">NHIỆT (Nóng · Khô)</text>
  <text x="470" y="183" font-size="11" fill="#881337">Khát, thích mát, tiểu ít vàng, táo bón, mặt đỏ</text>
  <text x="470" y="201" font-size="11" font-weight="800" fill="#9F1239">→ Lưỡi đỏ rêu vàng · MẠCH SÁC</text>

  <!-- Row 3: Hư - Thực -->
  <rect x="20" y="228" width="136" height="72" rx="10" fill="#F1F5F9" stroke="#CBD5E1"/>
  <text x="88" y="258" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A">CHÍNH / TÀ</text>
  <text x="88" y="277" text-anchor="middle" font-size="11" fill="#475569">Yếu hay Mạnh?</text>

  <rect x="168" y="228" width="276" height="72" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>
  <text x="180" y="248" font-size="12.5" font-weight="800" fill="#6D28D9">HƯ (Chính khí suy yếu)</text>
  <text x="180" y="267" font-size="11" fill="#4C1D95">Gầy yếu, nói nhỏ thều thào, ho kéo dài yếu</text>
  <text x="180" y="285" font-size="11" font-weight="800" fill="#5B21B6">→ THIỆN ÁN (Thích xoa bóp, ấn nắn)</text>

  <rect x="458" y="228" width="282" height="72" rx="10" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
  <text x="470" y="248" font-size="12.5" font-weight="800" fill="#047857">THỰC (Tà khí mạnh, ứ trệ)</text>
  <text x="470" y="267" font-size="11" fill="#065F46">Nói sang sảng, thở mạnh, khí trệ huyết ứ</text>
  <text x="470" y="285" font-size="11" font-weight="800" fill="#064E3B">→ CỰ ÁN (Sợ ấn, không thích nắn)</text>

  <!-- Row 4: Tổng cương Âm - Dương -->
  <rect x="20" y="316" width="352" height="78" rx="12" fill="#1E293B"/>
  <text x="36" y="340" font-size="13" font-weight="800" fill="#93C5FD">☾ TỔNG CƯƠNG: ÂM CHỨNG (Lý · Hàn · Hư)</text>
  <text x="36" y="360" font-size="11.5" fill="#E2E8F0">Mệt mỏi, nằm quay mặt vào tường, nói nhỏ,</text>
  <text x="36" y="378" font-size="11.5" fill="#CBD5E1">tay chân lạnh, thích ấm, tiêu lỏng, tiểu trong.</text>

  <rect x="388" y="316" width="352" height="78" rx="12" fill="#9A3412"/>
  <text x="400" y="340" font-size="11.8" font-weight="800" fill="#FDE68A">☀ TỔNG CƯƠNG: DƯƠNG CHỨNG (Biểu · Nhiệt · Thực)</text>
  <text x="404" y="360" font-size="11.5" fill="#FFEDD5">Hiếu động, thích quay mặt ra ngoài, nói to,</text>
  <text x="404" y="378" font-size="11.5" fill="#FED7AA">tay chân nóng, khát, táo bón, tiểu ít vàng.</text>
</svg>
`);

// ============================================================================
// SVG 06: Bản đồ Quyết định Bát Pháp (8 Phép trị + Chống chỉ định)
// ============================================================================
save('yhct_06_bat_phap.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 440" width="100%" height="auto" font-family='${FONT}'>
  <rect width="760" height="440" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <rect x="0" y="0" width="760" height="46" rx="16" fill="#F0FDFA"/>
  <rect x="0" y="30" width="760" height="16" fill="#F0FDFA"/>
  <line x1="0" y1="46" x2="760" y2="46" stroke="#99F6E4" stroke-width="1.5"/>
  <text x="380" y="29" text-anchor="middle" font-size="16" font-weight="800" fill="#115E59">BÀI 7: BÁT PHÁP — 8 PHÉP CHỮA THEO NGUYÊN TẮC “BỆNH NÀO PHÉP NẤY”</text>

  <!-- Column 1: 1-4 -->
  <rect x="18" y="60" width="354" height="82" rx="10" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
  <text x="30" y="80" font-size="13" font-weight="800" fill="#0F766E">1. HÃN (Làm ra mồ hôi)</text>
  <text x="30" y="99" font-size="11.5" fill="#115E59">Khi bệnh còn ở BIỂU · Vị: Tía tô, Kinh giới, Gừng</text>
  <text x="30" y="118" font-size="11" font-weight="700" fill="#BE123C">⛔ Cấm: Đang mất nước, mất máu; hết biểu phải ngưng</text>

  <rect x="18" y="152" width="354" height="82" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
  <text x="30" y="172" font-size="13" font-weight="800" fill="#B45309">2. THỔ (Gây nôn)</text>
  <text x="30" y="191" font-size="11.5" fill="#78350F">Khi trúng thực, ứ dạ dày · Vị: Muối ăn, Phèn xanh</text>
  <text x="30" y="210" font-size="11" font-weight="700" fill="#BE123C">⛔ Cấm: Người hư suyễn, cơ thể suy nhược</text>

  <rect x="18" y="244" width="354" height="82" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>
  <text x="30" y="264" font-size="13" font-weight="800" fill="#1D4ED8">3. HẠ (Nhuận trường, tẩy xổ)</text>
  <text x="30" y="283" font-size="11.5" fill="#1E3A8A">Khi táo bón, tích trệ đại trường · Đẩy qua đại tiện</text>
  <text x="30" y="302" font-size="11" fill="#1E40AF">🌿 Vị: Dầu mè, Dầu dừa, Muồng trâu, Đại hoàng</text>

  <rect x="18" y="336" width="354" height="86" rx="10" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>
  <text x="30" y="356" font-size="13" font-weight="800" fill="#6D28D9">4. HÒA (Hòa giải)</text>
  <text x="30" y="375" font-size="11.5" fill="#4C1D95">Bệnh BÁN BIỂU BÁN LÝ (lúc nóng lúc lạnh)</text>
  <text x="30" y="394" font-size="11" fill="#5B21B6">🌿 Lá chanh, Bạc hà, Gừng · ⛔ Không dùng khi còn ở Biểu/Lý</text>

  <!-- Column 2: 5-8 -->
  <rect x="388" y="60" width="354" height="82" rx="10" fill="#FFEDD5" stroke="#EA580C" stroke-width="1.5"/>
  <text x="400" y="80" font-size="13" font-weight="800" fill="#C2410C">5. ÔN (Làm ấm nóng)</text>
  <text x="400" y="99" font-size="11.5" fill="#7C2D12">Chữa chứng HÀN · Vị: Gừng khô, Quế chi, Phụ tử</text>
  <text x="400" y="118" font-size="11" font-weight="700" fill="#BE123C">⛔ Chỉ dùng CHÂN HÀN, không dùng cho giả hàn</text>

  <rect x="388" y="152" width="354" height="82" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
  <text x="400" y="172" font-size="13" font-weight="800" fill="#0369A1">6. THANH (Làm mát, giải nhiệt)</text>
  <text x="400" y="191" font-size="11.5" fill="#0C4A6E">Chữa chứng NHIỆT, dị ứng · Lá tre, Sài đất, Rau má</text>
  <text x="400" y="210" font-size="11" font-weight="700" fill="#BE123C">⛔ Tránh dùng cho người hư hàn, phụ nữ mới sanh</text>

  <rect x="388" y="244" width="354" height="82" rx="10" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.5"/>
  <text x="400" y="264" font-size="13" font-weight="800" fill="#BE123C">7. TIÊU (Tiêu viêm, tiêu ứ bầm)</text>
  <text x="400" y="283" font-size="11.5" fill="#881337">Ngã sưng tím, chấn thương · Tam lăng, Hồng hoa, Tô mộc</text>
  <text x="400" y="302" font-size="11" font-weight="700" fill="#BE123C">⛔ CẤM thuốc tiêu mạnh cho PHỤ NỮ CÓ THAI</text>

  <rect x="388" y="336" width="354" height="86" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/>
  <text x="400" y="356" font-size="13" font-weight="800" fill="#166534">8. BỔ (Bồi bổ chính khí HƯ)</text>
  <text x="400" y="375" font-size="11.5" fill="#14532D">• Bổ Âm (THA, mất ngủ) · Bổ Dương (trầm cảm, lão suy)</text>
  <text x="400" y="394" font-size="11.5" fill="#14532D">• Bổ Khí (sa trệ, tiêu hóa kém) · Bổ Huyết (thiếu máu)</text>
</svg>
`);
