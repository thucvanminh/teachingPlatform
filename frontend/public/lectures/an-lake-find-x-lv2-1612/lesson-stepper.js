(function () {
  const SLIDES = [
    {
      title: '🔍 Magic Box Detective: 3 Golden Questions',
      desc: 'Before calculating, ALWAYS wrap <strong>×</strong> or <strong>÷</strong> in a golden Magic Box <strong>[ ... ]</strong>, then ask our 3 Detective Questions!',
      img: '/images/lop1/find_x_lv2_1612/lecture_find_x_lv2_1612.svg',
      steps: []
    },
    {
      title: '💖 Detective Rule 1: Addition (+) Pattern',
      desc: 'Watch how our 3 Golden Questions solve an <strong>Addition (+)</strong> problem without any guessing! Tap <strong>"✨ Reveal Next Step"</strong>.',
      eqHtml: '<span class="box-hl">[ <span class="var-x">x</span> × 4 ]</span> + 120 = 440',
      steps: [
        { tag: 'Q1 · Wrap', text: 'Wrap <strong>[<span class="var-x">x</span> × 4]</strong> in a Box ➔ Outside sign is <strong>+</strong>, so this is an <strong>Addition (+)</strong> problem!' },
        { tag: 'Q2 · BIG #', text: 'In Addition (+), the <strong>BIG Number</strong> is ALWAYS the <strong>3rd number (Result)</strong> ➔ here it is <strong>440</strong>!' },
        { tag: 'Q3 · Op?', text: 'Do we KNOW the BIG Number (440)? <strong>YES!</strong> ➔ So we <strong>Subtract (−)</strong>: <strong>Box = 440 − 120 = 320</strong>.' },
        { tag: 'Unlock x ✓', isCheck: true, text: 'Open the Box: <strong><span class="var-x">x</span> × 4 = 320</strong> ➔ <strong><span class="var-x">x</span> = 320 ÷ 4 = 80</strong> ✓' }
      ]
    },
    {
      title: '💖 Detective Rule 2: Box − Number (Unknown BIG!)',
      desc: 'When the Magic Box is the <strong>1st number</strong> in Subtraction (−), the Box ITSELF is the BIG Number!',
      eqHtml: '<span class="box-hl">[ <span class="var-x">x</span> ÷ 3 ]</span> − 45 = 55',
      steps: [
        { tag: 'Q1 · Wrap', text: 'Wrap <strong>[<span class="var-x">x</span> ÷ 3]</strong> in a Box ➔ Outside sign is <strong>−</strong>, so this is a <strong>Subtraction (−)</strong> problem!' },
        { tag: 'Q2 · BIG #', text: 'In Subtraction (−), the <strong>BIG Number</strong> is ALWAYS the <strong>1st number</strong> ➔ here it is the <strong>Box</strong>!' },
        { tag: 'Q3 · Op?', text: 'Do we KNOW the BIG Number? <strong>NO, it is the Box!</strong> ➔ So we <strong>Add (+)</strong>: <strong>Box = 55 + 45 = 100</strong>.' },
        { tag: 'Unlock x ✓', isCheck: true, text: 'Open the Box: <strong><span class="var-x">x</span> ÷ 3 = 100</strong> ➔ <strong><span class="var-x">x</span> = 100 × 3 = 300</strong> ✓' }
      ]
    },
    {
      title: '⚠️ Detective Rule 3: Number − Box (Known BIG!)',
      desc: '<strong>WATCH OUT!</strong> Here 840 is the 1st number in Subtraction (−), so we ALREADY KNOW the BIG Number!',
      eqHtml: '840 − <span class="box-hl">[ <span class="var-x">x</span> × 5 ]</span> = 340',
      steps: [
        { tag: 'Q1 · Wrap', text: 'Wrap <strong>[<span class="var-x">x</span> × 5]</strong> in a Box ➔ Outside sign is <strong>−</strong>, so this is a <strong>Subtraction (−)</strong> problem!' },
        { tag: 'Q2 · BIG #', text: 'In Subtraction (−), the <strong>BIG Number</strong> is the <strong>1st number</strong> ➔ here it is <strong>840</strong>!' },
        { tag: 'Q3 · Op?', text: 'Do we KNOW the BIG Number (840)? <strong>YES!</strong> ➔ So we <strong>Subtract (−)</strong>: <strong>Box = 840 − 340 = 500</strong>.' },
        { tag: 'Unlock x ✓', isCheck: true, text: 'Open the Box: <strong><span class="var-x">x</span> × 5 = 500</strong> ➔ <strong><span class="var-x">x</span> = 500 ÷ 5 = 100</strong> ✓' }
      ]
    },
    {
      title: '👑 Ready for 25 Magic Quests!',
      desc: 'Quests #1–#20 train your <strong>Detective Eyes</strong> (Wrap, BIG Number position, and Add/Subtract). Quests #21–#25 are <strong>5 Boss Solves</strong> to unlock <span class="var-x">x</span>!',
      eqHtml: '900 − <span class="box-hl">[ 450 ÷ <span class="var-x">x</span> ]</span> = 850',
      steps: [
        { tag: 'Q1–Q3', text: 'Subtraction (−) ➔ BIG Number is 1st (<strong>900</strong>, known!) ➔ Subtract: <strong>[450 ÷ <span class="var-x">x</span>] = 900 − 850 = 50</strong>.' },
        { tag: 'Unlock x ✓', isCheck: true, text: 'In <strong>450 ÷ <span class="var-x">x</span> = 50</strong>, 450 is the BIG total (known!) ➔ Divide: <strong><span class="var-x">x</span> = 450 ÷ 50 = 9</strong>! Click Tab 2 to start!' }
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
      html += `<div class="reveal-list">`;
      for (let i = 0; i < shownSteps; i++) {
        const st = s.steps[i];
        html += `<div class="reveal-item ${st.isCheck ? 'is-check' : ''}"><span class="reveal-tag">${st.tag}</span><div>${st.text}</div></div>`;
      }
      html += `</div>`;
    }
    document.getElementById('slideBody').innerHTML = html;

    const btnPrev = document.getElementById('btnPrevSlide');
    const btnRev = document.getElementById('btnRevealLine');
    const btnNext = document.getElementById('btnNextSlide');

    btnPrev.disabled = curSlide === 0;
    btnPrev.style.opacity = curSlide === 0 ? '0.45' : '1';

    if (shownSteps < s.steps.length) {
      btnRev.style.display = 'inline-block';
      btnRev.textContent = shownSteps === 0 ? '✨ Reveal Step 1' : `✨ Reveal Step ${shownSteps + 1}`;
      btnNext.style.display = 'none';
    } else {
      btnRev.style.display = 'none';
      btnNext.style.display = 'inline-block';
      btnNext.textContent = curSlide === SLIDES.length - 1 ? '👑 Start 25 Quests!' : 'Next Lesson ➡️';
    }
  }

  window.revealNextLine = function () {
    const s = SLIDES[curSlide];
    if (shownSteps < s.steps.length) {
      shownSteps++;
      renderSlide();
    }
  };

  window.prevLessonSlide = function () {
    if (curSlide > 0) { curSlide--; shownSteps = 0; renderSlide(); }
  };

  window.nextLessonSlide = function () {
    if (curSlide < SLIDES.length - 1) {
      curSlide++; shownSteps = 0; renderSlide();
    } else {
      const quizBtn = document.getElementById('tabBtnQuiz');
      if (quizBtn) quizBtn.click();
    }
  };

  window.goLessonSlide = function (i) {
    curSlide = i; shownSteps = 0; renderSlide();
  };

  document.addEventListener('DOMContentLoaded', renderSlide);
})();
