(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '🍕 Big Secret: Make the Slices the SAME Size First!',
      desc: 'When two pizzas are cut into <strong>DIFFERENT slice sizes</strong> (like ' + f(1, 2) + ' and ' + f(1, 4) + '), we CANNOT add them right away! First, we cut them so BOTH have the <strong>SAME bottom number</strong>!',
      img: '/images/lop1/diff_den_1912/lecture_diff_den_1912.svg',
      steps: []
    },
    {
      title: '👯 Secret #1: The Fair Twins Rule (Equivalent Fractions)',
      desc: 'How do we turn ' + f(1, 2) + ' into quarters (' + f('?', 4) + ') without changing how much pizza we have?',
      img: '/images/lop1/diff_den_1912/q01.svg',
      steps: [
        { tag: 'Step 1', text: 'Look at the bottom: <strong>2</strong> needs to become <strong>4</strong>. What do we multiply by? <strong>2 × 2 = 4</strong>!' },
        { tag: 'Fair Twins', text: 'TOP and BOTTOM are twins! Multiply the TOP by the <strong>EXACT SAME 2</strong>: <strong>1 × 2 = 2</strong>!' },
        { tag: 'Magic ✓', isCheck: true, text: 'So <strong>' + f(1, 2) + ' = ' + f(2, 4) + '</strong>! Look at the two pizzas — they are the EXACT same amount of pizza!' }
      ]
    },
    {
      title: '💖 Trick #1: Friendly Bottoms — ADDITION!',
      desc: 'Sometimes the smaller bottom number jumps neatly into the bigger bottom number (like 2 → 4, 3 → 6, 4 → 8). Then you ONLY need to change <strong>ONE fraction</strong>!',
      eqHtml: `${f(1, 2)} + ${f(1, 4)} = ?`,
      steps: [
        { tag: 'Step 1', text: 'Can 2 jump to 4? <strong>YES! 2 × 2 = 4</strong>! So change ' + f(1, 2) + ' using Fair Twins (×2): <strong>' + f(1, 2) + ' = ' + f(2, 4) + '</strong>.' },
        { tag: 'Step 2', text: 'Rewrite the equation with matching bottoms: <strong>' + f(2, 4) + ' + ' + f(1, 4) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Add ONLY the TOP numbers (2 + 1 = 3), keep 4 on bottom ➔ <strong>' + f(3, 4) + '</strong>!' }
      ]
    },
    {
      title: '❤️ Trick #1: Friendly Bottoms — SUBTRACTION!',
      desc: 'The exact same Friendly Bottoms trick works for subtraction too! Let us try <strong>' + f(3, 4) + ' − ' + f(1, 8) + '</strong>.',
      eqHtml: `${f(3, 4)} − ${f(1, 8)} = ?`,
      steps: [
        { tag: 'Step 1', text: 'Can 4 jump to 8? <strong>YES! 4 × 2 = 8</strong>! Multiply TOP and BOTTOM of ' + f(3, 4) + ' by 2 ➔ <strong>' + f(6, 8) + '</strong>.' },
        { tag: 'Step 2', text: 'Now both have bottom 8: <strong>' + f(6, 8) + ' − ' + f(1, 8) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Subtract ONLY the TOP numbers (6 − 1 = 5), keep 8 on bottom ➔ <strong>' + f(5, 8) + '</strong>!' }
      ]
    },
    {
      title: '🦋 Trick #2: Swap-Multiply Trick — ADDITION!',
      desc: 'What if 2 CANNOT jump to 3 (like ' + f(1, 2) + ' + ' + f(1, 3) + ')? Easy! They <strong>SHARE each other\'s bottom number</strong>!',
      img: '/images/lop1/diff_den_1912/q27.svg',
      steps: [
        { tag: 'Left ×3', text: 'Multiply Left (' + f(1, 2) + ') TOP & BOTTOM by the right bottom (<strong>3</strong>) ➔ <strong>' + f(3, 6) + '</strong>.' },
        { tag: 'Right ×2', text: 'Multiply Right (' + f(1, 3) + ') TOP & BOTTOM by the left bottom (<strong>2</strong>) ➔ <strong>' + f(2, 6) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Now BOTH have bottom 6! Add: <strong>' + f(3, 6) + ' + ' + f(2, 6) + ' = ' + f(5, 6) + '</strong>!' }
      ]
    },
    {
      title: '🦋 Trick #2: Swap-Multiply Trick — SUBTRACTION!',
      desc: 'Let us try Swap-Multiply with subtraction on <strong>' + f(2, 3) + ' − ' + f(1, 4) + '</strong>!',
      eqHtml: `${f(2, 3)} − ${f(1, 4)} = ?`,
      steps: [
        { tag: 'Left ×4', text: 'Multiply ' + f(2, 3) + ' TOP & BOTTOM by <strong>4</strong> ➔ <strong>' + f(8, 12) + '</strong>.' },
        { tag: 'Right ×3', text: 'Multiply ' + f(1, 4) + ' TOP & BOTTOM by <strong>3</strong> ➔ <strong>' + f(3, 12) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Both have bottom 12! Subtract on TOP: 8 − 3 = 5 ➔ <strong>' + f(5, 12) + '</strong>!' }
      ]
    },
    {
      title: '👑 Ready for 40 Royal Fraction Quests!',
      desc: 'Always remember the <strong>3-Step Checklist</strong> for every quest:',
      eqHtml: `<span>1. Match Bottoms</span> <span>➔</span> <span>2. Add/Sub TOP</span> <span>➔</span> <span>3. Keep Bottom!</span>`,
      steps: [
        { tag: 'Quests 1–6', text: 'Warm-up with <strong>Fair Twins</strong> (making matching bottoms).' },
        { tag: 'Quests 7–26', text: '<strong>Friendly Bottoms</strong> (+ and −) — only change 1 fraction!' },
        { tag: 'Quests 27–40', isCheck: true, text: '<strong>Swap-Multiply Bosses</strong> (+ and −) — change both fractions and claim the Royal Crown!' }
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
      btnNext.textContent = '👑 Start 40 Fraction Quests!';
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
