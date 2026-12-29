(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '👑 Spot the Spell: All 4 Fraction Operations!',
      desc: 'Welcome back, Princess An! You know <strong>+</strong>, <strong>−</strong>, <strong>×</strong>, and <strong>÷</strong>! Today is all about looking at the sign FIRST and picking the right spell!',
      // youtubeId: 'YOUR_YOUTUBE_ID_HERE', // Drop your uploaded YouTube ID here!
      img: '/images/lop1/spot_spell_2912/lecture_spot_spell_2912.svg',
      steps: []
    },
    {
      title: '💚 Spell 1: Adding Fractions (+)',
      desc: 'When you see <strong>+</strong>, make the bottoms match first!',
      eqHtml: `${f(1, 3)} + ${f(1, 5)} = ?`,
      steps: [
        { tag: 'Friendly', text: 'Example 1: ' + f(1, 4) + ' + ' + f(1, 2) + ' = ' + f(1, 4) + ' + ' + f(2, 4) + ' = <strong>' + f(3, 4) + '</strong>.' },
        { tag: 'Swap', text: 'Example 2: ' + f(1, 3) + ' + ' + f(1, 5) + ' → Swap bottoms to <strong>15</strong>: ' + f(5, 15) + ' + ' + f(3, 15) + '.' },
        { tag: 'Done ✓', isCheck: true, text: 'Add tops only, keep bottom 15 ➔ <strong>' + f(8, 15) + '</strong>!' }
      ]
    },
    {
      title: '💗 Spell 2: Subtracting Fractions (−)',
      desc: 'When you see <strong>−</strong>, match bottoms just like +, then subtract the TOPS!',
      eqHtml: `${f(2, 3)} − ${f(1, 4)} = ?`,
      steps: [
        { tag: 'Friendly', text: 'Example 1: ' + f(5, 6) + ' − ' + f(1, 2) + ' = ' + f(5, 6) + ' − ' + f(3, 6) + ' = <strong>' + f(2, 6) + '</strong>.' },
        { tag: 'Swap', text: 'Example 2: ' + f(2, 3) + ' − ' + f(1, 4) + ' → Swap bottoms to <strong>12</strong>: ' + f(8, 12) + ' − ' + f(3, 12) + '.' },
        { tag: 'Done ✓', isCheck: true, text: 'Subtract tops only, keep bottom 12 ➔ <strong>' + f(5, 12) + '</strong>!' }
      ]
    },
    {
      title: '💙 Spell 3: Multiplying Fractions (×)',
      desc: 'When you see <strong>×</strong>, NO swapping! Just go <strong>straight across</strong>!',
      eqHtml: `${f(2, 3)} × ${f(1, 5)} = ?`,
      steps: [
        { tag: 'Across', text: 'Example 1: ' + f(2, 3) + ' × ' + f(1, 5) + ' = <strong>' + f(2, 15) + '</strong> (2×1 over 3×5).' },
        { tag: 'Whole #', text: 'Example 2: 3 × ' + f(2, 7) + ' → Write 3 as ' + f(3, 1) + ', then ' + f(3, 1) + ' × ' + f(2, 7) + '.' },
        { tag: 'Done ✓', isCheck: true, text: 'Straight across ➔ <strong>' + f(6, 7) + '</strong>! Easy!' }
      ]
    },
    {
      title: '💜 Spell 4: Dividing Fractions (÷)',
      desc: 'When you see <strong>÷</strong>, sing <strong>Keep • Change • Flip!</strong>',
      eqHtml: `${f(10, 11)} ÷ ${f(10, 13)} = ?`,
      steps: [
        { tag: '1-Digit', text: 'Example 1: ' + f(2, 3) + ' ÷ ' + f(1, 4) + ' = ' + f(2, 3) + ' × ' + f(4, 1) + ' = <strong>' + f(8, 3) + '</strong>.' },
        { tag: '2-Digit', text: 'Example 2: ' + f(10, 11) + ' ÷ ' + f(10, 13) + ' = ' + f(10, 11) + ' × ' + f(13, 10) + '.' },
        { tag: 'Done ✓', isCheck: true, text: '10×13 = 130 over 11×10 = 110 ➔ <strong>' + f(130, 110) + '</strong>!' }
      ]
    },
    {
      title: '👑 Final Boss #20: Two-Step Royal Mix!',
      desc: 'Open the parentheses FIRST, then multiply straight across!',
      img: '/images/lop1/spot_spell_2912/q20.svg',
      eqHtml: `(${f(1, 2)} + ${f(1, 3)}) × ${f(2, 5)} = ?`,
      steps: [
        { tag: 'Step 1', text: 'Inside ( ): ' + f(1, 2) + ' + ' + f(1, 3) + ' = ' + f(3, 6) + ' + ' + f(2, 6) + ' = <strong>' + f(5, 6) + '</strong>!' },
        { tag: 'Step 2', text: 'Now multiply: ' + f(5, 6) + ' × ' + f(2, 5) + ' (straight across!).' },
        { tag: 'Boss Hint ✓', isCheck: true, text: 'Unlock the Grandmaster Crown on Quest #20! 👑✨' }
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
    if (s.youtubeId) {
      html += `<div style="position:relative;width:100%;max-width:760px;aspect-ratio:16/9;margin:12px auto 16px;border-radius:20px;overflow:hidden;border:4px solid #C4B5FD;box-shadow:0 12px 26px rgba(124,58,237,0.16);background:#0F172A;">
        <iframe src="https://www.youtube.com/embed/${s.youtubeId}?rel=0" title="Lesson Video" style="position:absolute;inset:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      </div>`;
    }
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
