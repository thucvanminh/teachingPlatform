(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '🍰 Welcome to Princess Bakery: What Is a Fraction?',
      desc: 'A <strong>fraction</strong> is just a fun way to talk about <strong>EQUAL slices</strong> of a cake, pizza, or chocolate bar! Let us look at the big picture first.',
      img: '/images/lop1/fractions_1812/lecture_fractions_1812.svg',
      steps: []
    },
    {
      title: '⚖️ Secret #1: Fair Sharing ONLY (Equal Slices!)',
      desc: 'Imagine sharing a cake with your best friend. Would it be fair if one person got a tiny crumb and the other got a giant piece? <strong>NO!</strong>',
      img: '/images/lop1/fractions_1812/q01.svg',
      steps: [
        { tag: 'Rule 1', text: 'For a fraction to be real, EVERY slice must be the <strong>EXACT SAME SIZE</strong>.' },
        { tag: 'Cake 1', text: 'Cake 1 is cut right down the middle into 2 equal halves ➔ <strong>YES! That is ' + f(1, 2) + '!</strong>' },
        { tag: 'Cake 2', isCheck: true, text: 'Cake 2 has 1 tiny piece and 1 huge piece ➔ <strong>NOT fair, NOT ' + f(1, 2) + '!</strong>' }
      ]
    },
    {
      title: '🍕 Secret #2: The TOP Number & The BOTTOM Number',
      desc: 'Every fraction has TWO numbers stacked like a bunk bed! Let us meet them with a 4-slice pizza.',
      eqHtml: `${f(1, 4)} <span>= One Quarter</span>`,
      steps: [
        { tag: 'BOTTOM', text: 'The <strong>BOTTOM number (4)</strong> counts ALL equal slices in the whole pizza.' },
        { tag: 'TOP', text: 'The <strong>TOP number (1)</strong> counts the yummy shaded slices Princess An picked!' },
        { tag: 'Try It ✓', isCheck: true, text: 'If you pick <strong>3 slices</strong> out of <strong>4</strong>, you write ' + f(3, 4) + ' (Three Quarters)!' }
      ]
    },
    {
      title: '🎂 Secret #3: Whole Cake Magic!',
      desc: 'What happens when ALL the slices of a cake are still on the plate?',
      eqHtml: `${f(2, 2)} = 1 Whole &nbsp;•&nbsp; ${f(4, 4)} = 1 Whole`,
      steps: [
        { tag: 'Step 1', text: 'Cut a cake into 4 equal slices and keep ALL 4 slices: that is ' + f(4, 4) + '.' },
        { tag: 'Step 2', text: 'When the TOP and BOTTOM numbers are the <strong>SAME</strong>, you have the entire cake!' },
        { tag: 'Magic ✓', isCheck: true, text: 'So ' + f(2, 2) + ', ' + f(3, 3) + ', and ' + f(4, 4) + ' all equal <strong>1 WHOLE cake</strong>!' }
      ]
    },
    {
      title: '👀 Secret #4: Which Slice Is BIGGER?',
      desc: 'Careful! Sometimes a <strong>smaller bottom number</strong> actually gives you a <strong>BIGGER slice</strong>! Look at the pizzas below.',
      img: '/images/lop1/fractions_1812/q16.svg',
      steps: [
        { tag: 'Compare', text: f(1, 2) + ' means cutting a pizza for <strong>2 kids</strong> (HUGE slices!).' },
        { tag: 'Compare', text: f(1, 4) + ' means cutting the same pizza for <strong>4 kids</strong> (smaller slices!).' },
        { tag: 'Winner ✓', isCheck: true, text: '<strong>Fewer cuts = BIGGER slice!</strong> So ' + f(1, 2) + ' is BIGGER than ' + f(1, 4) + '!' }
      ]
    },
    {
      title: '➕ Secret #5: Adding Fractions with the SAME Bottom!',
      desc: 'When two fractions have the <strong>SAME bottom number</strong> (same pizza size!), adding them is as easy as counting slices!',
      img: '/images/lop1/fractions_1812/q18.svg',
      eqHtml: `${f(1, 4)} + ${f(2, 4)} = ${f(3, 4)}`,
      steps: [
        { tag: 'Step 1', text: 'Check the bottom numbers: both are <strong>4</strong> (same 4-slice pizza!).' },
        { tag: 'Step 2', text: 'Add ONLY the TOP numbers: <strong>1 slice + 2 slices = 3 slices</strong>.' },
        { tag: 'Rule ✓', isCheck: true, text: 'NEVER add the bottom numbers! Keep 4 on the bottom ➔ Answer: <strong>' + f(3, 4) + '</strong>!' }
      ]
    },
    {
      title: '➖ Secret #6: Subtracting Fractions with the SAME Bottom!',
      desc: 'Subtracting slices from the SAME cake works the exact same way — just take away on the TOP and keep the BOTTOM!',
      img: '/images/lop1/fractions_1812/q33.svg',
      eqHtml: `${f(5, 6)} − ${f(2, 6)} = ${f(3, 6)}`,
      steps: [
        { tag: 'Step 1', text: 'Check the bottom numbers: both are <strong>6</strong> (same 6-slice cake!).' },
        { tag: 'Step 2', text: 'Subtract ONLY the TOP numbers: <strong>5 slices − 2 slices = 3 slices left</strong>.' },
        { tag: 'Rule ✓', isCheck: true, text: 'NEVER subtract the bottom numbers! Keep 6 on the bottom ➔ Answer: <strong>' + f(3, 6) + '</strong>!' }
      ]
    },
    {
      title: '👑 Secret #7: Super Boss Tricks (Whole 1 & Missing ?)',
      desc: 'In Quests #41–#65, you will level up to <strong>3-fraction chains</strong>, <strong>1 minus a fraction</strong>, and <strong>Missing Fraction Detective</strong>!',
      eqHtml: `1 − ${f(3, 7)} = ${f(7, 7)} − ${f(3, 7)} = ${f(4, 7)}`,
      steps: [
        { tag: 'Trick 1', text: '<strong>Whole 1 Trick:</strong> Turn <strong>1</strong> into a matching fraction! For bottom 7, <strong>1 = ' + f(7, 7) + '</strong>, so ' + f(7, 7) + ' − ' + f(3, 7) + ' = <strong>' + f(4, 7) + '</strong>!' },
        { tag: 'Trick 2', text: '<strong>Parentheses ( ):</strong> Always solve inside <strong>( )</strong> first before subtracting!' },
        { tag: 'Ready ✓', isCheck: true, text: '<strong>Missing ?:</strong> Just count on TOP! In ' + f(2, 7) + ' + ? = ' + f(6, 7) + ', 2 + <strong>4</strong> = 6 ➔ Answer: <strong>' + f(4, 7) + '</strong>! Ready for all 65 Quests!' }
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
      btnNext.textContent = '👑 Start 65 Bakery Quests!';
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
