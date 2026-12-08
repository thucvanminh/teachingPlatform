(function () {
  const LAB_CASES = [
    {
      label: '➕ x + 15 = 40',
      mode: 'addsub',
      eq: 'x + 15 = 40',
      top: '40', left: 'x', right: '15',
      op: 'sub',
      ruleText: 'x is at the BOTTOM! Cover x ➔ 40 is over 15 ➔ SUBTRACT: x = 40 - 15!',
      ans: 25,
      checkText: 'Check: 25 + 15 = 40 ✓ Super easy!'
    },
    {
      label: '➖ x - 12 = 30',
      mode: 'addsub',
      eq: 'x - 12 = 30',
      top: 'x', left: '12', right: '30',
      op: 'add',
      ruleText: 'x is on TOP (BIG start)! Cover x ➔ 12 and 30 are side-by-side ➔ ADD: x = 30 + 12!',
      ans: 42,
      checkText: 'Check: 42 - 12 = 30 ✓ Awesome!'
    },
    {
      label: '➖ 50 - x = 18',
      mode: 'addsub',
      eq: '50 - x = 18',
      top: '50', left: 'x', right: '18',
      op: 'sub',
      ruleText: '50 is on TOP (BIG start)! Cover x at the bottom ➔ SUBTRACT: x = 50 - 18!',
      ans: 32,
      checkText: 'Check: 50 - 32 = 18 ✓ Brilliant!'
    },
    {
      label: '✖️ x × 4 = 36',
      mode: 'muldiv',
      eq: 'x × 4 = 36',
      top: '36', left: 'x', right: '4',
      op: 'div',
      ruleText: 'x is at the BOTTOM! Cover x ➔ 36 is over 4 ➔ DIVIDE: x = 36 ÷ 4!',
      ans: 9,
      checkText: 'Check: 9 × 4 = 36 ✓ Perfect!'
    },
    {
      label: '➗ x ÷ 5 = 12',
      mode: 'muldiv',
      eq: 'x ÷ 5 = 12',
      top: 'x', left: '5', right: '12',
      op: 'mul',
      ruleText: 'x is on TOP (BIG total)! Cover x ➔ 5 and 12 are side-by-side ➔ MULTIPLY: x = 12 × 5!',
      ans: 60,
      checkText: 'Check: 60 ÷ 5 = 12 ✓ Yay!'
    },
    {
      label: '➗ 48 ÷ x = 6',
      mode: 'muldiv',
      eq: '48 ÷ x = 6',
      top: '48', left: 'x', right: '6',
      op: 'div',
      ruleText: '48 is on TOP (BIG total)! Cover x at the bottom ➔ DIVIDE: x = 48 ÷ 6!',
      ans: 8,
      checkText: 'Check: 48 ÷ 8 = 6 ✓ Master!'
    }
  ];

  let activeIdx = 0;
  let covered = false;

  function renderPicker() {
    const el = document.getElementById('triLabPicker');
    if (!el) return;
    el.innerHTML = LAB_CASES.map((c, i) =>
      `<button class="sim-pill ${i === activeIdx ? 'active' : ''}" onclick="selectTriCase(${i})">${c.label}</button>`
    ).join('');
  }

  function renderTriangleSvg(c) {
    const wrap = document.getElementById('triLabSvgWrap');
    if (!wrap) return;
    const isAddSub = c.mode === 'addsub';
    const border = isAddSub ? '#EC4899' : '#3B82F6';
    const inner = isAddSub ? '#F472B6' : '#60A5FA';
    const topSym = isAddSub ? '−' : '÷';
    const botSym = isAddSub ? '+' : '×';
    const topFill = isAddSub ? '#FCE7F3' : '#FEF3C7';
    const topStroke = isAddSub ? '#EC4899' : '#F59E0B';
    const topColor = isAddSub ? '#BE185D' : '#B45309';
    const botFill = isAddSub ? '#D1FAE5' : '#DBEAFE';
    const botStroke = isAddSub ? '#10B981' : '#3B82F6';
    const botColor = isAddSub ? '#047857' : '#1D4ED8';

    const valNode = (isX, txt, x, y) => {
      if (isX && covered) {
        return `<g class="tri-svg-btn" onclick="toggleCoverX()"><circle cx="${x}" cy="${y - 5}" r="18" fill="#FACC15" stroke="#B45309" stroke-width="2.5"/><text x="${x}" y="${y + 1}" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#92400E">⭐</text></g>`;
      }
      if (isX) {
        return `<g class="tri-svg-btn" onclick="toggleCoverX()"><circle cx="${x}" cy="${y - 5}" r="18" fill="#FFE4E6" stroke="#E11D48" stroke-width="2.5"/><text x="${x}" y="${y + 2}" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#DC2626">x</text></g>`;
      }
      return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1E293B">${txt}</text>`;
    };

    wrap.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200" width="230" height="190">
        <polygon points="120,16 22,182 218,182" fill="#FFFDF7" stroke="${border}" stroke-width="4" stroke-linejoin="round"/>
        <line x1="71" y1="99" x2="169" y2="99" stroke="${inner}" stroke-width="3"/>
        <line x1="120" y1="99" x2="120" y2="182" stroke="${inner}" stroke-width="3"/>
        <circle cx="94" cy="99" r="11" fill="${topFill}" stroke="${topStroke}" stroke-width="1.8"/>
        <text x="94" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="${topColor}">${topSym}</text>
        <circle cx="146" cy="99" r="11" fill="${topFill}" stroke="${topStroke}" stroke-width="1.8"/>
        <text x="146" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="${topColor}">${topSym}</text>
        <circle cx="120" cy="144" r="11" fill="${botFill}" stroke="${botStroke}" stroke-width="1.8"/>
        <text x="120" y="149" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="${botColor}">${botSym}</text>
        ${valNode(c.top === 'x', c.top, 120, 74)}
        ${valNode(c.left === 'x', c.left, 76, 154)}
        ${valNode(c.right === 'x', c.right, 164, 154)}
      </svg>
    `;
  }

  function resetBtns() {
    ['btnOpAdd', 'btnOpSub', 'btnOpMul', 'btnOpDiv'].forEach(id => {
      const b = document.getElementById(id);
      if (b) b.className = 'tri-op-btn';
    });
  }

  function loadCase() {
    const c = LAB_CASES[activeIdx];
    covered = false;
    document.getElementById('triLabEq').textContent = c.eq;
    document.getElementById('triRuleHint').innerHTML = 'Click the red <strong>x</strong> in the triangle on the left to cover it!';
    resetBtns();
    document.getElementById('triAnswerInput').value = '';
    const st = document.getElementById('triStatusBox');
    st.style.background = '#F8FAFC'; st.style.color = '#475569';
    st.innerHTML = 'Ready! Cover <strong>x</strong>, choose the operation, and type your answer.';
    renderPicker();
    renderTriangleSvg(c);
  }

  window.selectTriCase = (idx) => { activeIdx = idx; if (window.playSparkle) window.playSparkle(); loadCase(); };

  window.toggleCoverX = () => {
    const c = LAB_CASES[activeIdx];
    covered = !covered;
    if (window.playSparkle) window.playSparkle();
    renderTriangleSvg(c);
    document.getElementById('triRuleHint').innerHTML = covered
      ? `<span style="color:#047857;">⭐ ${c.ruleText}</span>`
      : 'Click the red <strong>x</strong> in the triangle on the left to cover it!';
  };

  window.pickTriOp = (op) => {
    const c = LAB_CASES[activeIdx];
    resetBtns();
    const map = { add: 'btnOpAdd', sub: 'btnOpSub', mul: 'btnOpMul', div: 'btnOpDiv' };
    const pickedBtn = document.getElementById(map[op]);
    const st = document.getElementById('triStatusBox');
    if (op === c.op) {
      if (pickedBtn) pickedBtn.classList.add('ok');
      if (window.playWinChime) window.playWinChime();
      st.style.background = '#D1FAE5'; st.style.color = '#065F46';
      st.innerHTML = `✅ Spot on! ${c.ruleText} Now type <strong>x</strong> below!`;
    } else {
      if (pickedBtn) pickedBtn.classList.add('bad');
      if (window.playWrongBuzzer) window.playWrongBuzzer();
      st.style.background = '#FFE4E6'; st.style.color = '#9F1239';
      st.innerHTML = `❌ Not quite! Tap <strong>x</strong> in the triangle and look at the symbol between the other two numbers!`;
    }
  };

  window.checkTriAnswer = () => {
    const c = LAB_CASES[activeIdx];
    const val = parseInt(document.getElementById('triAnswerInput').value, 10);
    const st = document.getElementById('triStatusBox');
    if (val === c.ans) {
      if (window.playWinChime) window.playWinChime();
      if (window.launchConfetti) window.launchConfetti();
      st.style.background = '#D1FAE5'; st.style.color = '#065F46';
      st.innerHTML = `🎉 YES!! <strong>x = ${c.ans}</strong>! ${c.checkText}`;
    } else {
      if (window.playWrongBuzzer) window.playWrongBuzzer();
      st.style.background = '#FFE4E6'; st.style.color = '#9F1239';
      st.innerHTML = `Oops! Try calculating one more time! Hint: ${c.ruleText}`;
    }
  };

  document.addEventListener('DOMContentLoaded', loadCase);
})();
