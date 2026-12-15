(function () {
  const SLIDES = [
    {
      title: '✨ The Golden Glue Rule: Draw ONE Magic Box!',
      desc: 'In Level 2, <strong>×</strong> and <strong>÷</strong> stick tightly together like glue, while <strong>+</strong> and <strong>−</strong> stay on the outside. So we NEVER rush to find <span class="var-x">x</span> right away — we always <strong>draw a Magic Box</strong> around the <strong>× or ÷</strong> part first!',
      img: '/images/lop1/find_x_lv2_1512/lecture_find_x_lv2_1512.svg',
      steps: []
    },
    {
      title: '💖 Pattern 1: Add Outside the Box',
      desc: 'Watch how easy this is when we reveal one tiny step at a time! Tap <strong>"✨ Reveal Next Step"</strong> below.',
      eqHtml: '<span class="box-hl">[ <span class="var-x">x</span> × 3 ]</span> + 145 = 460',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> × 3]</strong>. Now it looks like: <strong>Box + 145 = 460</strong>.' },
        { tag: 'Step 2', text: 'Find the Box first! Opposite of + 145 is − 145: <strong>[<span class="var-x">x</span> × 3] = 460 − 145 = 315</strong>.' },
        { tag: 'Step 3', text: 'Now open the Box! <strong><span class="var-x">x</span> × 3 = 315</strong> ➔ Divide by 3: <strong><span class="var-x">x</span> = 315 ÷ 3 = 105</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 105 back in: <strong>105 × 3 + 145 = 315 + 145 = 460</strong> ✓ Exact match!' }
      ]
    },
    {
      title: '💖 Pattern 2: Subtract Outside the Box',
      desc: 'Here the Magic Box is at the start, so the Box is the <strong>BIG start</strong>! Tap to reveal each step.',
      eqHtml: '<span class="box-hl">[ <span class="var-x">x</span> ÷ 4 ]</span> − 65 = 85',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> ÷ 4]</strong>. Now it is: <strong>Box − 65 = 85</strong>.' },
        { tag: 'Step 2', text: 'The Box is the BIG start! Put 65 back: <strong>[<span class="var-x">x</span> ÷ 4] = 85 + 65 = 150</strong>.' },
        { tag: 'Step 3', text: 'Open the Box! In <strong><span class="var-x">x</span> ÷ 4 = 150</strong>, <span class="var-x">x</span> is the BIG total ➔ Multiply: <strong><span class="var-x">x</span> = 150 × 4 = 600</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 600 back in: <strong>600 ÷ 4 − 65 = 150 − 65 = 85</strong> ✓ Brilliant!' }
      ]
    },
    {
      title: '⚠️ Pattern 3: The Subtraction Trap!',
      desc: '<strong>WATCH OUT!</strong> When a big number comes FIRST (like 820 − Box), 820 is the BIG start — so you MUST <strong>subtract</strong> to find the Box (never add!).',
      eqHtml: '820 − <span class="box-hl">[ <span class="var-x">x</span> × 4 ]</span> = 388',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> × 4]</strong>. Now it is: <strong>820 − Box = 388</strong>.' },
        { tag: 'Step 2', text: '820 is the BIG start! Subtract 388 from 820: <strong>[<span class="var-x">x</span> × 4] = 820 − 388 = 432</strong>.' },
        { tag: 'Step 3', text: 'Open the Box! <strong><span class="var-x">x</span> × 4 = 432</strong> ➔ Divide by 4: <strong><span class="var-x">x</span> = 432 ÷ 4 = 108</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 108 back in: <strong>820 − 108 × 4 = 820 − 432 = 388</strong> ✓ Trap dodged!' }
      ]
    },
    {
      title: '⚠️ Pattern 4: Subtraction Trap + Division',
      desc: 'Same Subtraction Trap, but this time <strong><span class="var-x">x</span> ÷ 5</strong> is inside the Box! Reveal each step slowly.',
      eqHtml: '700 − <span class="box-hl">[ <span class="var-x">x</span> ÷ 5 ]</span> = 565',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[<span class="var-x">x</span> ÷ 5]</strong>. Now it is: <strong>700 − Box = 565</strong>.' },
        { tag: 'Step 2', text: '700 is the BIG start! Subtract 565 from 700: <strong>[<span class="var-x">x</span> ÷ 5] = 700 − 565 = 135</strong>.' },
        { tag: 'Step 3', text: 'Open the Box! In <strong><span class="var-x">x</span> ÷ 5 = 135</strong>, <span class="var-x">x</span> is the BIG total ➔ Multiply: <strong><span class="var-x">x</span> = 135 × 5 = 675</strong>.' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 675 back in: <strong>700 − 675 ÷ 5 = 700 − 135 = 565</strong> ✓ Spot on!' }
      ]
    },
    {
      title: '👑 Pattern 5: Double Trap (Hidden Divisor!)',
      desc: 'Final Boss Pattern! Both a <strong>Subtraction Trap</strong> AND a <strong>Hidden Divisor</strong> inside the Box — easy when you go step by step!',
      eqHtml: '860 − <span class="box-hl">[ 630 ÷ <span class="var-x">x</span> ]</span> = 770',
      steps: [
        { tag: 'Step 1', text: 'Draw a golden Magic Box around <strong>[630 ÷ <span class="var-x">x</span>]</strong>. Now it is: <strong>860 − Box = 770</strong>.' },
        { tag: 'Step 2', text: 'Trap #1: 860 is the BIG start ➔ Subtract: <strong>[630 ÷ <span class="var-x">x</span>] = 860 − 770 = 90</strong>.' },
        { tag: 'Step 3', text: 'Trap #2: In <strong>630 ÷ <span class="var-x">x</span> = 90</strong>, <span class="var-x">x</span> is the Divisor (at the bottom) ➔ Divide: <strong><span class="var-x">x</span> = 630 ÷ 90 = 7</strong>!' },
        { tag: 'Check ✓', isCheck: true, text: 'Plug 7 back in: <strong>860 − 630 ÷ 7 = 860 − 90 = 770</strong> ✓ You are ready for all 20 Quests!' }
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
