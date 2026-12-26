(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '🦋 Swap-Multiply Round 2: Master the Butterfly Spell!',
      desc: 'Welcome back, Princess An! You rocked Swap-Multiply on 23/12 — today we play <strong>Round 2</strong> with <strong>20 brand-new quests</strong> and fun pairs like <strong>2 &amp; 7</strong>, <strong>3 &amp; 7</strong>, <strong>4 &amp; 6</strong>, and <strong>5 &amp; 6</strong>!',
      img: '/images/lop1/swap_mul_2612/lecture_swap_mul_2612.svg',
      gallery: [
        { img: '/images/lop1/swap_mul_2612/pizza_swap_3d.png', label: '3D Fraction Cake!' },
        { img: '/images/lop1/swap_mul_2612/boss_cup_3d.png', label: '3D Royal Teacup!' },
        { img: '/images/lop1/swap_mul_2612/mascot_crown_3d.png', label: '3D Butterfly Crown!' }
      ],
      steps: []
    },
    {
      title: '🔮 Step 1: Quick Swap Warm-Up!',
      desc: 'Let us practice swapping bottoms on <strong>' + f(1, 3) + ' + ' + f(2, 5) + '</strong>! Can 3 jump neatly into 5? <strong>NO!</strong> So they swap!',
      img: '/images/lop1/swap_mul_2612/pizza_swap_3d.png',
      eqHtml: `${f(1, 3)} + ${f(2, 5)} = ?`,
      steps: [
        { tag: 'Left ×5', text: 'Multiply ' + f(1, 3) + ' by the RIGHT bottom <strong>5</strong> (top &amp; bot) ➔ <strong>' + f(5, 15) + '</strong>!' },
        { tag: 'Right ×3', text: 'Multiply ' + f(2, 5) + ' by the LEFT bottom <strong>3</strong> (top &amp; bot) ➔ <strong>' + f(6, 15) + '</strong>!' },
        { tag: 'Magic ✓', isCheck: true, text: 'Now BOTH fractions share bottom <strong>15</strong>!' }
      ]
    },
    {
      title: '➕ Step 2: Add ONLY the TOP Numbers!',
      desc: 'Now finish <strong>' + f(5, 15) + ' + ' + f(6, 15) + '</strong> one tiny step at a time!',
      eqHtml: `${f(5, 15)} + ${f(6, 15)} = ?`,
      steps: [
        { tag: 'Step 1', text: 'Look at the TOP numbers: <strong>5</strong> and <strong>6</strong>.' },
        { tag: 'Step 2', text: 'Add them up: <strong>5 + 6 = 11</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Keep the matching bottom <strong>15</strong> ➔ <strong>' + f(11, 15) + '</strong>!' }
      ]
    },
    {
      title: '🌟 Step 3: Bigger Pairs Are Easy Too!',
      desc: 'What about <strong>' + f(1, 2) + ' + ' + f(1, 7) + '</strong>? The exact same Swap spell works!',
      eqHtml: `${f(1, 2)} + ${f(1, 7)} = ?`,
      steps: [
        { tag: 'Left ×7', text: 'Multiply ' + f(1, 2) + ' by <strong>7</strong> ➔ <strong>' + f(7, 14) + '</strong>.' },
        { tag: 'Right ×2', text: 'Multiply ' + f(1, 7) + ' by <strong>2</strong> ➔ <strong>' + f(2, 14) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Add TOP (7 + 2 = 9), keep bottom 14 ➔ <strong>' + f(9, 14) + '</strong>!' }
      ]
    },
    {
      title: '➖ Step 4: Sneak Peek at Final Boss #20!',
      desc: 'Princess An has <strong>3/4</strong> of a starlight cake and shares <strong>1/5</strong> with her butterfly friend!',
      img: '/images/lop1/swap_mul_2612/boss_cup_3d.png',
      eqHtml: `${f(3, 4)} − ${f(1, 5)} = ?`,
      steps: [
        { tag: 'Swap', text: '4 × 5 = <strong>20</strong>! Turn BOTH fractions into bottom <strong>20</strong>.' },
        { tag: 'Tops', text: f(3, 4) + ' (×5) = ' + f(15, 20) + ' and ' + f(1, 5) + ' (×4) = ' + f(4, 20) + '.' },
        { tag: 'Boss Hint ✓', isCheck: true, text: 'When you reach Quest #20, subtract <strong>15 − 4</strong> and keep bottom <strong>20</strong>!' }
      ]
    },
    {
      title: '👑 Ready for 20 Brand-New Quests!',
      desc: 'Remember the <strong>3-Step Butterfly Swap</strong>:',
      eqHtml: `<span>1. Swap Bottoms</span> <span>➔</span> <span>2. Add/Sub TOP</span> <span>➔</span> <span>3. Keep Bottom!</span>`,
      steps: [
        { tag: 'Warm-Up 1–2', text: 'Quick <strong>Friendly Subtract (−)</strong> check with eighths!' },
        { tag: 'Quests 3–11', text: '<strong>Swap-Multiply Addition (+)</strong> with pairs 3&amp;5, 4&amp;5, 2&amp;7, 3&amp;7, 4&amp;6, 5&amp;6!' },
        { tag: 'Quests 12–20', isCheck: true, text: '<strong>Swap-Multiply Subtraction (−)</strong> + the Starlight Cake Boss! 👑' }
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
      const maxW = s.img.endsWith('.png') ? 'max-width:300px; margin:0 auto; display:block; border-radius:20px;' : '';
      html += `<div class="lecture-img-wrap" style="margin:12px 0;"><img src="${s.img}" alt="${s.title}" style="${maxW}" /></div>`;
    }
    if (s.gallery) {
      html += `<div class="sculta-gallery">` + s.gallery.map(g =>
        `<div class="sculta-card"><img src="${g.img}" alt="${g.label}" /><span>${g.label}</span></div>`
      ).join('') + `</div>`;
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
      btnNext.textContent = '👑 Start 20 Swap Quests!';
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
