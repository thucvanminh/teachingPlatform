(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '🦋 Swap-Multiply: When Bottoms Are NOT Friendly!',
      desc: 'You already mastered <strong>Friendly Bottoms</strong>! Today we unlock a super magic spell for pairs like <strong>2 &amp; 3</strong>, <strong>3 &amp; 4</strong>, and <strong>2 &amp; 5</strong> — we <strong>SWAP</strong> their bottom numbers and multiply BOTH fractions!',
      img: '/images/lop1/swap_mul_2312/lecture_swap_mul_2312.svg',
      gallery: [
        { img: '/images/lop1/swap_mul_2312/pizza_swap_3d.png', label: '3D Cake: 3/6 + 2/6 = 5/6!' },
        { img: '/images/lop1/swap_mul_2312/boss_cup_3d.png', label: '3D Teacup: Final Boss #20!' },
        { img: '/images/lop1/swap_mul_2312/mascot_crown_3d.png', label: '3D Royal Crown Prize!' }
      ],
      steps: []
    },
    {
      title: '🔮 Step 1: The Swap Trick!',
      desc: 'Look at our 3D cake: <strong>3 pink slices (1/2)</strong> + <strong>2 purple slices (1/3)</strong>! Can 2 jump neatly into 3? <strong>NO!</strong> So they swap numbers!',
      img: '/images/lop1/swap_mul_2312/pizza_swap_3d.png',
      eqHtml: `${f(1, 2)} + ${f(1, 3)} = ?`,
      steps: [
        { tag: 'Left ×3', text: 'Multiply the LEFT fraction (' + f(1, 2) + ') by the RIGHT bottom <strong>3</strong> ➔ <strong>' + f(3, 6) + '</strong>!' },
        { tag: 'Right ×2', text: 'Multiply the RIGHT fraction (' + f(1, 3) + ') by the LEFT bottom <strong>2</strong> ➔ <strong>' + f(2, 6) + '</strong>!' },
        { tag: 'Magic ✓', isCheck: true, text: 'Now BOTH cakes have <strong>6 matching slices</strong> (just like the 3D cake above)!' }
      ]
    },
    {
      title: '➕ Step 2: Swap-Multiply ADDITION!',
      desc: 'Now finish <strong>' + f(1, 2) + ' + ' + f(1, 3) + '</strong> one tiny step at a time!',
      eqHtml: `${f(1, 2)} + ${f(1, 3)} = ${f(3, 6)} + ${f(2, 6)}`,
      steps: [
        { tag: 'Step 1', text: 'Count the pink slices: <strong>3</strong>. Count the purple slices: <strong>2</strong>.' },
        { tag: 'Step 2', text: 'Add ONLY the TOP numbers: <strong>3 + 2 = 5</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Keep the matching bottom <strong>6</strong> ➔ <strong>' + f(5, 6) + '</strong>!' }
      ]
    },
    {
      title: '➖ Step 3: Swap-Multiply SUBTRACTION!',
      desc: 'The exact same spell works for subtraction! Let us try <strong>' + f(2, 3) + ' − ' + f(1, 4) + '</strong>.',
      eqHtml: `${f(2, 3)} − ${f(1, 4)} = ?`,
      steps: [
        { tag: 'Left ×4', text: 'Multiply ' + f(2, 3) + ' by <strong>4</strong> (top &amp; bottom) ➔ <strong>' + f(8, 12) + '</strong>.' },
        { tag: 'Right ×3', text: 'Multiply ' + f(1, 4) + ' by <strong>3</strong> (top &amp; bottom) ➔ <strong>' + f(3, 12) + '</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Subtract TOP (8 − 3 = 5), keep bottom 12 ➔ <strong>' + f(5, 12) + '</strong>!' }
      ]
    },
    {
      title: '🍵 Step 4: Sneak Peek at Final Boss #20!',
      desc: 'For the Final Boss, Princess An mixes <strong>2/5 berry juice</strong> and <strong>1/3 honey</strong> in her 3D royal teacup!',
      img: '/images/lop1/swap_mul_2312/boss_cup_3d.png',
      eqHtml: `${f(2, 5)} + ${f(1, 3)} = ?`,
      steps: [
        { tag: 'Swap', text: '5 × 3 = <strong>15</strong>! Turn BOTH fractions into bottom <strong>15</strong>.' },
        { tag: 'Tops', text: f(2, 5) + ' (×3) = ' + f(6, 15) + ' and ' + f(1, 3) + ' (×5) = ' + f(5, 15) + '.' },
        { tag: 'Boss Hint ✓', isCheck: true, text: 'When you reach Quest #20, add <strong>6 + 5</strong> and keep bottom <strong>15</strong>!' }
      ]
    },
    {
      title: '👑 Ready for 20 Swap-Multiply Quests!',
      desc: 'Remember the <strong>3-Step Butterfly Swap</strong>:',
      eqHtml: `<span>1. Swap Bottoms</span> <span>➔</span> <span>2. Add/Sub TOP</span> <span>➔</span> <span>3. Keep Bottom!</span>`,
      steps: [
        { tag: 'Warm-Up 1–2', text: 'Quick <strong>Friendly Subtract (−)</strong> check so you stay super sharp!' },
        { tag: 'Quests 3–11', text: '<strong>Swap-Multiply Addition (+)</strong> with pairs 2&amp;3, 2&amp;5, 3&amp;4, 3&amp;5, 4&amp;5!' },
        { tag: 'Quests 12–20', isCheck: true, text: '<strong>Swap-Multiply Subtraction (−)</strong> + the Berry-Honey Teacup Boss! 👑' }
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
