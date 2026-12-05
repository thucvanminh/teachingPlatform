(function () {
  const LAB_CASES = [
    {
      label: '✖️ x × 4 = 84',
      eq: 'x × 4 = 84',
      top: '84', left: 'x', right: '4',
      op: 'div',
      ruleText: 'x is at the BOTTOM! Cover x ➔ You see 84 on top and 4 at the bottom ➔ DIVIDE: x = 84 ÷ 4!',
      ans: 21,
      checkText: 'Check: 21 × 4 = 84 ✓ Perfect!'
    },
    {
      label: '➗ x ÷ 4 = 125',
      eq: 'x ÷ 4 = 125',
      top: 'x', left: '4', right: '125',
      op: 'mul',
      ruleText: 'x is on TOP (the BIG total)! Cover x ➔ You see 4 and 125 side-by-side ➔ MULTIPLY: x = 125 × 4!',
      ans: 500,
      checkText: 'Check: 500 ÷ 4 = 125 ✓ Awesome!'
    },
    {
      label: '⚠️ 824 ÷ x = 4',
      eq: '824 ÷ x = 4',
      top: '824', left: 'x', right: '4',
      op: 'div',
      ruleText: 'TRAP ALERT! x is the DIVISOR (at the bottom)! Cover x ➔ You see 824 over 4 ➔ DIVIDE: x = 824 ÷ 4!',
      ans: 206,
      checkText: 'Check: 824 ÷ 206 = 4 ✓ You dodged the trap!'
    },
    {
      label: '✖️ 6 × x = 138',
      eq: '6 × x = 138',
      top: '138', left: '6', right: 'x',
      op: 'div',
      ruleText: 'x is at the BOTTOM right! Cover x ➔ You see 138 over 6 ➔ DIVIDE: x = 138 ÷ 6!',
      ans: 23,
      checkText: 'Check: 6 × 23 = 138 ✓ Brilliant!'
    },
    {
      label: '💎 x ÷ 4 = 115 (R 3)',
      eq: 'x ÷ 4 = 115 (R 3)',
      top: 'x', left: '4', right: '115',
      op: 'mul',
      ruleText: 'x is on TOP (BIG total) with Remainder 3! MULTIPLY first (115 × 4 = 460), THEN add Remainder (+ 3)!',
      ans: 463,
      checkText: 'Check: 463 ÷ 4 = 115 (R 3) ✓ Super smart!'
    },
    {
      label: '⭐ x × 5 = 240 + 110',
      eq: 'x × 5 = 240 + 110',
      top: '350', left: 'x', right: '5',
      op: 'div',
      ruleText: 'First simplify the right side: 240 + 110 = 350! Now x is at the bottom ➔ DIVIDE: x = 350 ÷ 5!',
      ans: 70,
      checkText: 'Check: 70 × 5 = 350 = 240 + 110 ✓ Master level!'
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
    const isTopX = c.top === 'x';
    const isLeftX = c.left === 'x';
    const isRightX = c.right === 'x';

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
        <polygon points="120,16 22,182 218,182" fill="#FFF1F2" stroke="#EC4899" stroke-width="4" stroke-linejoin="round"/>
        <line x1="71" y1="99" x2="169" y2="99" stroke="#F472B6" stroke-width="3"/>
        <line x1="120" y1="99" x2="120" y2="182" stroke="#F472B6" stroke-width="3"/>
        <circle cx="94" cy="99" r="11" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.8"/>
        <text x="94" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">÷</text>
        <circle cx="146" cy="99" r="11" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.8"/>
        <text x="146" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#B45309">÷</text>
        <circle cx="120" cy="144" r="11" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.8"/>
        <text x="120" y="149" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1D4ED8">×</text>
        ${valNode(isTopX, c.top, 120, 74)}
        ${valNode(isLeftX, c.left, 76, 154)}
        ${valNode(isRightX, c.right, 164, 154)}
      </svg>
    `;
  }

  function loadCase() {
    const c = LAB_CASES[activeIdx];
    covered = false;
    document.getElementById('triLabEq').textContent = c.eq;
    document.getElementById('triRuleHint').innerHTML = 'Click the red <strong>x</strong> in the triangle on the left to cover it!';
    document.getElementById('btnOpMul').className = 'tri-op-btn';
    document.getElementById('btnOpDiv').className = 'tri-op-btn';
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
    const btnM = document.getElementById('btnOpMul'), btnD = document.getElementById('btnOpDiv');
    btnM.className = 'tri-op-btn'; btnD.className = 'tri-op-btn';
    const pickedBtn = op === 'mul' ? btnM : btnD;
    const st = document.getElementById('triStatusBox');
    if (op === c.op) {
      pickedBtn.classList.add('ok');
      if (window.playWinChime) window.playWinChime();
      st.style.background = '#D1FAE5'; st.style.color = '#065F46';
      st.innerHTML = `✅ Spot on! ${c.ruleText} Now type the value of <strong>x</strong> below!`;
    } else {
      pickedBtn.classList.add('bad');
      if (window.playWrongBuzzer) window.playWrongBuzzer();
      st.style.background = '#FFE4E6'; st.style.color = '#9F1239';
      st.innerHTML = `❌ Not quite! Look at the triangle: is <strong>x</strong> on TOP (multiply) or at the BOTTOM (divide)? Try again!`;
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
