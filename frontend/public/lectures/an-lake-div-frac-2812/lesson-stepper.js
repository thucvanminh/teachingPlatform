(function () {
  const f = (t, b) => `<span class="frac"><span class="top">${t}</span><span class="bot">${b}</span></span>`;

  const SLIDES = [
    {
      title: '👑 Dividing Fractions: Keep • Change • Flip!',
      desc: 'Welcome, Princess An! Watch the magic video below first, then learn the chant: <strong>KEEP the 1st • CHANGE ÷ to × • FLIP the 2nd!</strong>',
      youtubeId: 'XdgHtdpHmuw',
      img: '/images/lop1/div_frac_2812/lecture_div_frac_2812.svg',
      steps: []
    },
    {
      title: '✨ Step 1: Try the Chant on a Small Example!',
      desc: 'Let us solve <strong>' + f(3, 5) + ' ÷ ' + f(2, 3) + '</strong> one tiny step at a time!',
      eqHtml: `${f(3, 5)} ÷ ${f(2, 3)} = ?`,
      steps: [
        { tag: 'KEEP', text: 'Keep the FIRST fraction the same: <strong>' + f(3, 5) + '</strong>.' },
        { tag: 'CHANGE', text: 'Change the sign from <strong>÷</strong> into <strong>×</strong>!' },
        { tag: 'FLIP', text: 'Flip the SECOND fraction upside down: ' + f(2, 3) + ' ➔ <strong>' + f(3, 2) + '</strong>!' },
        { tag: 'Multiply ✓', isCheck: true, text: 'Straight across! ' + f(3, 5) + ' × ' + f(3, 2) + ' = <strong>' + f(9, 10) + '</strong>!' }
      ]
    },
    {
      title: '🚀 Step 2: 2-Digit Numbers Use the EXACT Same Spell!',
      desc: 'After 3 warm-up quests, BOTH the top and bottom numbers are <strong>2-digit numbers</strong>! Do not worry — just do K • C • F!',
      img: '/images/lop1/div_frac_2812/q04.svg',
      eqHtml: `${f(10, 11)} ÷ ${f(10, 12)} = ?`,
      steps: [
        { tag: 'K • C • F', text: f(10, 11) + ' ÷ ' + f(10, 12) + ' becomes <strong>' + f(10, 11) + ' × ' + f(12, 10) + '</strong>!' },
        { tag: 'TOP × TOP', text: 'Multiply the TOP numbers: <strong>10 × 12 = 120</strong>.' },
        { tag: 'BOT × BOT', text: 'Multiply the BOTTOM numbers: <strong>11 × 10 = 110</strong>.' },
        { tag: 'Done ✓', isCheck: true, text: 'Put them together ➔ <strong>' + f(120, 110) + '</strong>!' }
      ]
    },
    {
      title: '💡 Step 3: Fast ×10 Trick!',
      desc: 'Most quests have a friendly <strong>10</strong>! Multiplying by <strong>10</strong> is super fast — just add a <strong>0</strong> at the end!',
      eqHtml: `15 × 10 = 150 &nbsp;•&nbsp; 12 × 10 = 120`,
      steps: [
        { tag: 'Secret', text: '<strong>10 × 13</strong> = put a 0 after 13 ➔ <strong>130</strong>!' },
        { tag: 'Secret', text: '<strong>20 × 11</strong> = 2 × 11 (= 22), then add a 0 ➔ <strong>220</strong>!' },
        { tag: 'Awesome ✓', isCheck: true, text: 'You can solve 2-digit fractions like a math queen! 👑' }
      ]
    },
    {
      title: '🎗️ Step 4: Sneak Peek at Final Boss #20!',
      desc: 'Princess An has <strong>20/25</strong> of a starlight ribbon and cuts it into pieces of <strong>10/15</strong> each!',
      img: '/images/lop1/div_frac_2812/q20.svg',
      eqHtml: `${f(20, 25)} ÷ ${f(10, 15)} = ?`,
      steps: [
        { tag: 'Flip', text: 'Keep ' + f(20, 25) + ', change ÷ to ×, flip ' + f(10, 15) + ' ➔ <strong>' + f(15, 10) + '</strong>!' },
        { tag: 'Multiply', text: 'TOP: <strong>20 × 15 = ?</strong>  •  BOT: <strong>25 × 10 = ?</strong>' },
        { tag: 'Boss Hint ✓', isCheck: true, text: 'Unlock the Ribbon Division Crown when you reach Quest #20!' }
      ]
    },
    {
      title: '👑 Ready for 20 Division Quests!',
      desc: 'Remember the Magic Chant:',
      eqHtml: `<span>KEEP 1st</span> <span>•</span> <span>CHANGE ÷ to ×</span> <span>•</span> <span>FLIP 2nd!</span>`,
      steps: [
        { tag: 'Quests 1–3', text: '<strong>Warm-Up</strong> with 1-digit fractions!' },
        { tag: 'Quests 4–19', text: '<strong>2-Digit Super Quests</strong> — every top &amp; bottom is 2 digits!' },
        { tag: 'Quest 20', isCheck: true, text: '<strong>Final Boss:</strong> Starlight Ribbon Division! 👑✨' }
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
