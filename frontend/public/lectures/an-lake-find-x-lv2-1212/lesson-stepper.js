(function () {
  const SLIDES = [
    {
      title: '✨ The Golden Glue Rule: Draw ONE Magic Box!',
      desc: 'In Level 2, <strong>×</strong> and <strong>÷</strong> stick tightly together like glue, while <strong>+</strong> and <strong>−</strong> stay on the outside. So we NEVER rush to find <span class="var-x">x</span> right away — we always <strong>draw a Magic Box</strong> around the <strong>× or ÷</strong> part first!',
      img: '/images/lop1/find_x_lv2_1212/lecture_find_x_lv2_1212.svg',
      steps: []
    },
    {
      title: '💖 Pattern 1: Add Outside the Box',
      desc: 'Watch how easy this is when we reveal one tiny step at a time! Tap <strong>"✨ Reveal Next Step"</strong> below.',
      eqHtml: '<span class="box-hl">[ <span class="var-x">x</span> × 4 ]</span> + 135 = 555',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> × 4]</strong>. Now it looks like: <strong>Box + 135 = 555</strong>.' },
        { tag: 'Step 2', text: 'Find the Box first! Opposite of + 135 is − 135: <strong>[<span class="var-x">x</span> × 4] = 555 − 135 = 420</strong>.' },
        { tag: 'Step 3', text: 'Now open the Box! <strong><span class="var-x">x</span> × 4 = 420</strong> ➔ Divide by 4: <strong><span class="var-x">x</span> = 420 ÷ 4 = 105</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 105 back in: <strong>105 × 4 + 135 = 420 + 135 = 555</strong> ✓ Exact match!' }
      ]
    },
    {
      title: '💖 Pattern 2: Subtract Outside the Box',
      desc: 'Here the Magic Box is at the start, so the Box is the <strong>BIG start</strong>! Tap to reveal each step.',
      eqHtml: '<span class="box-hl">[ <span class="var-x">x</span> ÷ 3 ]</span> − 45 = 115',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> ÷ 3]</strong>. Now it is: <strong>Box − 45 = 115</strong>.' },
        { tag: 'Step 2', text: 'The Box is the BIG start! Put 45 back: <strong>[<span class="var-x">x</span> ÷ 3] = 115 + 45 = 160</strong>.' },
        { tag: 'Step 3', text: 'Open the Box! In <strong><span class="var-x">x</span> ÷ 3 = 160</strong>, <span class="var-x">x</span> is the BIG total ➔ Multiply: <strong><span class="var-x">x</span> = 160 × 3 = 480</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 480 back in: <strong>480 ÷ 3 − 45 = 160 − 45 = 115</strong> ✓ Brilliant!' }
      ]
    },
    {
      title: '⚠️ Pattern 3: The Subtraction Trap!',
      desc: '<strong>WATCH OUT!</strong> When a big number comes FIRST (like 800 − Box), 800 is the BIG start — so you MUST <strong>subtract</strong> to find the Box (never add!).',
      eqHtml: '800 − <span class="box-hl">[ <span class="var-x">x</span> × 5 ]</span> = 275',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> × 5]</strong>. Now it is: <strong>800 − Box = 275</strong>.' },
        { tag: 'Step 2', text: '800 is the BIG start! Subtract 275 from 800: <strong>[<span class="var-x">x</span> × 5] = 800 − 275 = 525</strong>.' },
        { tag: 'Step 3', text: 'Open the Box! <strong><span class="var-x">x</span> × 5 = 525</strong> ➔ Divide by 5: <strong><span class="var-x">x</span> = 525 ÷ 5 = 105</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 105 back in: <strong>800 − 105 × 5 = 800 − 525 = 275</strong> ✓ Trap dodged!' }
      ]
    },
    {
      title: '⚠️ Pattern 4: Subtraction Trap + Division',
      desc: 'Same Subtraction Trap, but this time <strong><span class="var-x">x</span> ÷ 4</strong> is inside the Box! Reveal each step slowly.',
      eqHtml: '640 − <span class="box-hl">[ <span class="var-x">x</span> ÷ 4 ]</span> = 515',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> ÷ 4]</strong>. Now it is: <strong>640 − Box = 515</strong>.' },
        { tag: 'Step 2', text: '640 is the BIG start! Subtract 515 from 640: <strong>[<span class="var-x">x</span> ÷ 4] = 640 − 515 = 125</strong>.' },
        { tag: 'Step 3', text: 'Open the Box! In <strong><span class="var-x">x</span> ÷ 4 = 125</strong>, <span class="var-x">x</span> is the BIG total ➔ Multiply: <strong><span class="var-x">x</span> = 125 × 4 = 500</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 500 back in: <strong>640 − 500 ÷ 4 = 640 − 125 = 515</strong> ✓ Spot on!' }
      ]
    },
    {
      title: '👑 Pattern 5: Double Trap (Hidden Divisor!)',
      desc: 'Final Boss Pattern! Both a <strong>Subtraction Trap</strong> AND a <strong>Hidden Divisor</strong> inside the Box — easy when you go step by step!',
      eqHtml: '900 − <span class="box-hl">[ 720 ÷ <span class="var-x">x</span> ]</span> = 810',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[720 ÷ <span class="var-x">x</span>]</strong>. Now it is: <strong>900 − Box = 810</strong>.' },
        { tag: 'Step 2', text: 'Trap #1: 900 is the BIG start ➔ Subtract: <strong>[720 ÷ <span class="var-x">x</span>] = 900 − 810 = 90</strong>.' },
        { tag: 'Step 3', text: 'Trap #2: In <strong>720 ÷ <span class="var-x">x</span> = 90</strong>, <span class="var-x">x</span> is the Divisor (at the bottom) ➔ Divide: <strong><span class="var-x">x</span> = 720 ÷ 90 = 8</strong>!' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 8 back in: <strong>900 − 720 ÷ 8 = 900 − 90 = 810</strong> ✓ You are ready for all 20 Quests!' }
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
        html += `<div style="text-align:center; padding:14px; color:#64748B; font-weight:600; background:#F8FAFC; border-radius:14px; border:2px dashed #CBD5E1;">👇 Tap <strong>"✨ Reveal Next Step"</strong> to solve Step 1!</div>`;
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
      btnNext.textContent = '👑 Start 20 LV 2 Quests!';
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
