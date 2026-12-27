(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '🎀 Multiply Fractions: The Easiest Spell Ever!',
      desc: 'Welcome, Princess An! Great news: <strong>multiplying (×)</strong> fractions is <strong>even easier</strong> than adding or subtracting! You do <strong>NOT</strong> need to swap bottoms. Just go <strong>straight across!</strong>',
      img: '/images/lop1/mul_frac_2712/lecture_mul_frac_2712.svg',
      steps: []
    },
    {
      title: '✨ Step 1: Go Straight Across!',
      desc: 'Let us try <strong>' + f(2, 3) + ' × ' + f(1, 5) + '</strong>. Draw two straight arrows — one on top, one on bottom!',
      eqHtml: `${f(2, 3)} × ${f(1, 5)} = ?`,
      steps: [
        { tag: 'TOP × TOP', text: 'Multiply the TOP numbers: <strong>2 × 1 = 2</strong>!' },
        { tag: 'BOT × BOT', text: 'Multiply the BOTTOM numbers: <strong>3 × 5 = 15</strong>!' },
        { tag: 'Answer ✓', isCheck: true, text: 'Put them together ➔ <strong>' + f(2, 15) + '</strong>! So easy!' }
      ]
    },
    {
      title: '🧩 Step 2: See It With a Magic Grid!',
      desc: 'Why does <strong>' + f(1, 2) + ' × ' + f(1, 3) + '</strong> equal <strong>' + f(1, 6) + '</strong>? Look at the purple overlap box!',
      img: '/images/lop1/mul_frac_2712/q01.svg',
      eqHtml: `${f(1, 2)} × ${f(1, 3)} = ?`,
      steps: [
        { tag: 'Total', text: 'Count all boxes in the grid: <strong>2 × 3 = 6 boxes</strong>.' },
        { tag: 'Overlap', text: 'How many dark purple boxes? <strong>1 × 1 = 1 box</strong>!' },
        { tag: 'Done ✓', isCheck: true, text: 'So the answer is <strong>' + f(1, 6) + '</strong>! Grid matches the arrows!' }
      ]
    },
    {
      title: '🎩 Step 3: The Whole Number Secret Trick!',
      desc: 'What if you see a whole number like <strong>2 × ' + f(1, 5) + '</strong>? Give the whole number a secret bottom of <strong>1</strong>!',
      img: '/images/lop1/mul_frac_2712/q18.svg',
      eqHtml: `2 × ${f(1, 5)} = ?`,
      steps: [
        { tag: 'Secret 1', text: 'Rewrite <strong>2</strong> as <strong>' + f(2, 1) + '</strong> (two over one).' },
        { tag: 'Arrows', text: 'Go straight across: TOP <strong>2 × 1 = 2</strong>, BOT <strong>1 × 5 = 5</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'The answer is <strong>' + f(2, 5) + '</strong>! NEVER multiply the bottom by 2!' }
      ]
    },
    {
      title: '🎗️ Step 4: Sneak Peek at Final Boss #20!',
      desc: 'Princess An has <strong>3/4</strong> of a magic ribbon and uses <strong>2/5</strong> of it for a royal crown bow!',
      img: '/images/lop1/mul_frac_2712/q20.svg',
      eqHtml: `${f(3, 4)} × ${f(2, 5)} = ?`,
      steps: [
        { tag: 'TOP × TOP', text: 'Multiply the TOP numbers: <strong>3 × 2 = ?</strong>' },
        { tag: 'BOT × BOT', text: 'Multiply the BOTTOM numbers: <strong>4 × 5 = ?</strong>' },
        { tag: 'Boss Hint ✓', isCheck: true, text: 'Put TOP over BOT when you reach Quest #20 to win the Ribbon Crown!' }
      ]
    },
    {
      title: '👑 Ready for 20 Multiply Quests!',
      desc: 'Remember the <strong>Golden Rule</strong>:',
      eqHtml: `<span>TOP × TOP</span> <span>over</span> <span>BOT × BOT!</span>`,
      steps: [
        { tag: 'Quests 1–5', text: '<strong>Unit Fractions</strong> with Magic Area Grids!' },
        { tag: 'Quests 6–17', text: '<strong>Straight-Across Multiply</strong> with friendly fractions!' },
        { tag: 'Quests 18–20', isCheck: true, text: '<strong>Whole Number Magic</strong> + the Ribbon Bow Boss! 🎀👑' }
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
      btnNext.textContent = '👑 Start 20 Magic Quests!';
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
