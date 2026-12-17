(function () {
  const SLIDES = [
    {
      title: '🍬 The Candy Bag Secret: Combining x!',
      desc: 'Today <span class="var-x">x</span> appears <strong>TWO times</strong> in one equation! Think of <span class="var-x">x</span> as <strong>1 Magic Candy Bag</strong>. Just like <strong>3 candy bags + 5 candy bags = 8 candy bags</strong>, we combine all the bags of <span class="var-x">x</span> into ONE single term first!',
      img: '/images/lop1/combine_x_1712/lecture_combine_x_1712.svg',
      steps: []
    },
    {
      title: '💖 Pattern 1: Add Candy Bags Together',
      desc: 'Tap <strong>"✨ Reveal Step 1"</strong> to see how 3 bags + 5 bags merge into 8 bags!',
      eqHtml: '<span class="bag-hl"><span class="var-x">x</span> × 3</span> + <span class="bag-hl"><span class="var-x">x</span> × 5</span> = 640',
      steps: [
        { tag: 'Step 1', text: 'Count the bags of <span class="var-x">x</span>: 3 bags + 5 bags ➔ <strong><span class="var-x">x</span> × (3 + 5) = 640</strong>.' },
        { tag: 'Step 2', text: 'Add inside the parentheses: <strong><span class="var-x">x</span> × 8 = 640</strong>.' },
        { tag: 'Step 3', text: 'Find 1 bag (<span class="var-x">x</span>)! Divide 640 by 8: <strong><span class="var-x">x</span> = 640 ÷ 8 = 80</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 80 back in: <strong>80 × 3 + 80 × 5 = 240 + 400 = 640</strong> ✓ Exact match!' }
      ]
    },
    {
      title: '💜 Pattern 2: Subtract Candy Bags',
      desc: 'When there is a <strong>−</strong> sign between the bags, we simply <strong>subtract</strong> the number of bags!',
      eqHtml: '<span class="bag-hl"><span class="var-x">x</span> × 9</span> − <span class="bag-hl"><span class="var-x">x</span> × 4</span> = 525',
      steps: [
        { tag: 'Step 1', text: 'Count the bags of <span class="var-x">x</span>: 9 bags − 4 bags ➔ <strong><span class="var-x">x</span> × (9 − 4) = 525</strong>.' },
        { tag: 'Step 2', text: 'Subtract inside the parentheses: <strong><span class="var-x">x</span> × 5 = 525</strong>.' },
        { tag: 'Step 3', text: 'Find <span class="var-x">x</span>! Divide 525 by 5: <strong><span class="var-x">x</span> = 525 ÷ 5 = 105</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 105 back in: <strong>105 × 9 − 105 × 4 = 945 − 420 = 525</strong> ✓ Brilliant!' }
      ]
    },
    {
      title: '⚠️ Pattern 3: The Lone x Trap (x = x × 1)!',
      desc: '<strong>FUN TRAP!</strong> What if an <span class="var-x">x</span> stands all by itself with no number next to it? A lone <span class="var-x">x</span> is ALWAYS <strong>1 secret candy bag</strong> (<span class="var-x">x</span> = <span class="var-x">x</span> × 1)!',
      eqHtml: '<span class="bag-hl"><span class="var-x">x</span> × 6</span> + <span class="bag-hl"><span class="var-x">x</span></span> = 735',
      steps: [
        { tag: 'Step 1', text: 'Spot the hidden 1! Rewrite the lone <span class="var-x">x</span> as <strong><span class="var-x">x</span> × 1</strong>: <strong><span class="var-x">x</span> × 6 + <span class="var-x">x</span> × 1 = 735</strong>.' },
        { tag: 'Step 2', text: 'Combine the bags: <strong><span class="var-x">x</span> × (6 + 1) = 735</strong> ➔ <strong><span class="var-x">x</span> × 7 = 735</strong>.' },
        { tag: 'Step 3', text: 'Divide by 7: <strong><span class="var-x">x</span> = 735 ÷ 7 = 105</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 105 back in: <strong>105 × 6 + 105 = 630 + 105 = 735</strong> ✓ Trap dodged!' }
      ]
    },
    {
      title: '⚠️ Pattern 4: Lone x with Subtraction!',
      desc: 'Same secret rule when subtracting a lone <span class="var-x">x</span>: take away <strong>1 bag</strong>!',
      eqHtml: '<span class="bag-hl"><span class="var-x">x</span> × 7</span> − <span class="bag-hl"><span class="var-x">x</span></span> = 648',
      steps: [
        { tag: 'Step 1', text: 'Rewrite lone <span class="var-x">x</span> as <strong><span class="var-x">x</span> × 1</strong>: <strong><span class="var-x">x</span> × 7 − <span class="var-x">x</span> × 1 = 648</strong>.' },
        { tag: 'Step 2', text: 'Subtract the bags: <strong><span class="var-x">x</span> × (7 − 1) = 648</strong> ➔ <strong><span class="var-x">x</span> × 6 = 648</strong>.' },
        { tag: 'Step 3', text: 'Divide by 6: <strong><span class="var-x">x</span> = 648 ÷ 6 = 108</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 108 back in: <strong>108 × 7 − 108 = 756 − 108 = 648</strong> ✓ Spot on!' }
      ]
    },
    {
      title: '👑 Pattern 5: Super Boss (3 Bags & Combo Right Side!)',
      desc: 'In the final 8 quests (Quests #21–#28), you will see <strong>3 candy bags</strong> OR a <strong>right side to simplify first</strong>. Just go one calm step at a time!',
      eqHtml: '<span class="bag-hl"><span class="var-x">x</span> × 5 + <span class="var-x">x</span></span> = 900 − 252',
      steps: [
        { tag: 'Step 1', text: 'Combine the left bags (remember lone <span class="var-x">x</span> = 1 bag): <strong><span class="var-x">x</span> × (5 + 1) = <span class="var-x">x</span> × 6</strong>.' },
        { tag: 'Step 2', text: 'Simplify the right side: <strong>900 − 252 = 648</strong>. Now we have: <strong><span class="var-x">x</span> × 6 = 648</strong>.' },
        { tag: 'Step 3', text: 'Divide by 6: <strong><span class="var-x">x</span> = 648 ÷ 6 = 108</strong>!' },
        { tag: 'Check ✓', isCheck: true, text: '<strong>108 × 5 + 108 = 540 + 108 = 648</strong> and <strong>900 − 252 = 648</strong> ✓ You are ready for all 28 Quests!' }
      ]
    }
  ];

  let curSlide = 0;
  let shownSteps = 0;

  function renderSlide() {
    const s = SLIDES[curSlide];
    document.getElementById('slideCounter').textContent = `Lesson ${curSlide + 1} of ${SLIDES.length}`;
    document.getElementById('slideDots').innerHTML = SLIDES.map((_, i) =>
      `<div class="step-dot ${i === curSlide ? 'active' : i < curSlide ? 'done' : ''}" onclick="goLessonSlide(${i})" title="Lesson ${i + 1}"></div>`
    ).join('');

    let html = `<div class="slide-title">${s.title}</div><div class="slide-desc">${s.desc}</div>`;
    if (s.img) {
      html += `<div class="lecture-img-wrap" style="margin:12px 0;"><img src="${s.img}" alt="${s.title}" /></div>`;
    }
    if (s.eqHtml) {
      html += `<div class="slide-eq-banner">${s.eqHtml}</div>`;
    }
    if (s.steps.length > 0) {
      const visible = s.steps.slice(0, shownSteps);
      html += `<div class="reveal-list">` + visible.map(st =>
        `<div class="reveal-item ${st.isCheck ? 'is-check' : ''}"><span class="reveal-tag">${st.tag}</span><span>${st.text}</span></div>`
      ).join('') + `</div>`;
      if (shownSteps === 0) {
        html += `<div style="text-align:center; padding:14px; color:#64748B; font-weight:600; background:#F8FAFC; border-radius:14px; border:2px dashed #CBD5E1;">👇 Tap <strong>"✨ Reveal Step 1"</strong> to solve one step at a time!</div>`;
      }
    }
    document.getElementById('slideBody').innerHTML = html;

    const btnPrev = document.getElementById('btnPrevSlide');
    const btnReveal = document.getElementById('btnRevealLine');
    const btnNext = document.getElementById('btnNextSlide');

    btnPrev.style.visibility = curSlide === 0 ? 'hidden' : 'visible';

    if (s.steps.length > 0 && shownSteps < s.steps.length) {
      btnReveal.style.display = 'inline-flex';
      btnReveal.textContent = shownSteps === 0 ? '✨ Reveal Step 1' : shownSteps === s.steps.length - 1 ? '✅ Reveal Check!' : `✨ Reveal Step ${shownSteps + 1}`;
    } else {
      btnReveal.style.display = 'none';
    }

    if (curSlide === SLIDES.length - 1) {
      btnNext.textContent = '👑 Start 28 Candy Bag Quests!';
      btnNext.onclick = () => window.switchTab('quizTab');
    } else {
      btnNext.textContent = 'Next Lesson ➡️';
      btnNext.onclick = () => window.nextLessonSlide();
    }
  }

  window.goLessonSlide = (i) => { curSlide = i; shownSteps = 0; if (window.playSparkle) window.playSparkle(); renderSlide(); };
  window.prevLessonSlide = () => { if (curSlide > 0) { curSlide--; shownSteps = SLIDES[curSlide].steps.length; if (window.playSparkle) window.playSparkle(); renderSlide(); } };
  window.nextLessonSlide = () => { if (curSlide < SLIDES.length - 1) { curSlide++; shownSteps = 0; if (window.playSparkle) window.playSparkle(); renderSlide(); } };
  window.revealNextLine = () => {
    const s = SLIDES[curSlide];
    if (shownSteps < s.steps.length) {
      shownSteps++;
      if (shownSteps === s.steps.length) { if (window.playWinChime) window.playWinChime(); }
      else { if (window.playSparkle) window.playSparkle(); }
      renderSlide();
    }
  };

  document.addEventListener('DOMContentLoaded', renderSlide);
})();
