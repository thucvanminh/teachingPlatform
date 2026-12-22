(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '🍕 Friendly Bottoms: Make the Slices Match!',
      desc: 'Today we become masters of <strong>Friendly Bottoms</strong>! When one bottom number jumps neatly into the other (like <strong>2 → 4</strong>, <strong>3 → 6</strong>, <strong>4 → 8</strong>), we ONLY change <strong>ONE fraction</strong>!',
      img: '/images/lop1/friendly_bottom_2212/lecture_friendly_bottom_2212.svg',
      steps: []
    },
    {
      title: '👯 Step 1: Spot the Friendly Pair!',
      desc: 'Which pairs are <strong>Friendly Bottoms</strong>? Look at the smaller bottom number and see if it multiplies into the bigger one!',
      eqHtml: `<span>2 → 4</span> <span>•</span> <span>3 → 6</span> <span>•</span> <span>4 → 8</span> <span>•</span> <span>5 → 10</span>`,
      steps: [
        { tag: '2 & 4', text: '<strong>2 × 2 = 4</strong>! So turn halves into quarters (and keep the 4 fraction!).' },
        { tag: '3 & 6', text: '<strong>3 × 2 = 6</strong>! Also works for <strong>3 → 9</strong> (×3) and <strong>4 → 12</strong> (×3)!' },
        { tag: 'Super Rule ✓', isCheck: true, text: 'The smaller bottom can be on the <strong>LEFT</strong> OR on the <strong>RIGHT</strong> — always check BOTH!' }
      ]
    },
    {
      title: '💖 Step 2: The Fair Twins Rule!',
      desc: 'When you change the bottom number, remember that <strong>TOP and BOTTOM are twins</strong>! Whatever you multiply the bottom by, multiply the TOP by the EXACT SAME number!',
      eqHtml: `${f(1, 2)} = ${f('1 × 2', '2 × 2')} = ${f(2, 4)}`,
      steps: [
        { tag: 'Bottom', text: 'To turn bottom <strong>2</strong> into <strong>4</strong>, we multiply by <strong>2</strong>.' },
        { tag: 'Top Twin', text: 'Multiply the TOP by the same <strong>2</strong>: <strong>1 × 2 = 2</strong>.' },
        { tag: 'Same Pizza ✓', isCheck: true, text: '<strong>' + f(1, 2) + ' = ' + f(2, 4) + '</strong> — exact same amount of pizza, just smaller slices!' }
      ]
    },
    {
      title: '➕ Step 3: Friendly Bottoms — ADDITION!',
      desc: 'Let us solve <strong>' + f(1, 2) + ' + ' + f(1, 4) + '</strong> one tiny step at a time!',
      eqHtml: `${f(1, 2)} + ${f(1, 4)} = ?`,
      steps: [
        { tag: 'Step 1', text: 'Can 2 jump to 4? <strong>YES! 2 × 2 = 4</strong>! Change ' + f(1, 2) + ' using Fair Twins (×2) ➔ <strong>' + f(2, 4) + '</strong>.' },
        { tag: 'Step 2', text: 'Rewrite with matching bottoms: <strong>' + f(2, 4) + ' + ' + f(1, 4) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Add ONLY the TOP numbers (2 + 1 = 3), keep bottom 4 ➔ <strong>' + f(3, 4) + '</strong>!' }
      ]
    },
    {
      title: '➖ Step 4: Friendly Bottoms — SUBTRACTION!',
      desc: 'The exact same trick works for subtraction! Let us try <strong>' + f(3, 4) + ' − ' + f(1, 8) + '</strong>.',
      eqHtml: `${f(3, 4)} − ${f(1, 8)} = ?`,
      steps: [
        { tag: 'Step 1', text: 'Can 4 jump to 8? <strong>YES! 4 × 2 = 8</strong>! Multiply TOP and BOTTOM of ' + f(3, 4) + ' by 2 ➔ <strong>' + f(6, 8) + '</strong>.' },
        { tag: 'Step 2', text: 'Now both have bottom 8: <strong>' + f(6, 8) + ' − ' + f(1, 8) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Subtract ONLY the TOP numbers (6 − 1 = 5), keep bottom 8 ➔ <strong>' + f(5, 8) + '</strong>!' }
      ]
    },
    {
      title: '👑 Ready for 20 Friendly-Bottom Quests!',
      desc: 'Keep this <strong>3-Step Checklist</strong> handy for every quest:',
      eqHtml: `<span>1. Change ONE Fraction</span> <span>➔</span> <span>2. Add/Sub TOP</span> <span>➔</span> <span>3. Keep Bottom!</span>`,
      steps: [
        { tag: 'Quests 1–10', text: '<strong>Friendly Addition (+)</strong> — change the smaller bottom to match, then add the tops!' },
        { tag: 'Quests 11–19', text: '<strong>Friendly Subtraction (−)</strong> — change the smaller bottom to match, then subtract the tops!' },
        { tag: 'Boss #20', isCheck: true, text: 'Help Princess An share her <strong>bunny strawberry cake</strong> and claim the Royal Crown! 👑' }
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
        html += `<div style="text-align:center; padding:14px; color:#64748B; font-weight:600; background:#F8FAFC; border-radius:14px; border:2px dashed #CBD5E1;">👇 Tap <strong>"✨ Reveal Step 1"</strong> to learn one tiny step at a time!</div>`;
      }
    }
    document.getElementById('slideBody').innerHTML = html;

    const btnPrev = document.getElementById('btnPrevSlide');
    const btnReveal = document.getElementById('btnRevealLine');
    const btnNext = document.getElementById('btnNextSlide');

    btnPrev.style.visibility = curSlide === 0 ? 'hidden' : 'visible';

    if (s.steps.length > 0 && shownSteps < s.steps.length) {
      btnReveal.style.display = 'inline-flex';
      btnReveal.textContent = shownSteps === 0 ? '✨ Reveal Step 1' : shownSteps === s.steps.length - 1 ? '✅ Reveal Secret!' : `✨ Reveal Step ${shownSteps + 1}`;
    } else {
      btnReveal.style.display = 'none';
    }

    if (curSlide === SLIDES.length - 1) {
      btnNext.textContent = '👑 Start 20 Friendly Quests!';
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
