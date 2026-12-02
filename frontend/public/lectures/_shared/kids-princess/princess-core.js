/** KIDS PRINCESS THEME ENGINE (An Lake) - reads window.PRINCESS_LESSON */
(function () {
  let audioCtx = null, soundEnabled = true;

  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, type, dur, delay = 0) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      setTimeout(() => {
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + dur);
      }, delay * 1000);
    } catch {}
  }

  window.playSparkle = () => { playTone(659.25, 'sine', 0.12, 0); playTone(880, 'sine', 0.14, 0.07); };
  window.playWinChime = () => {
    [ [523.25, 0], [659.25, 0.09], [783.99, 0.18], [1046.5, 0.27] ].forEach(([f, d], i) => playTone(f, 'triangle', i === 3 ? 0.32 : 0.16, d));
  };
  window.playWrongBuzzer = () => { playTone(210, 'sawtooth', 0.18, 0); playTone(165, 'sawtooth', 0.22, 0.12); };

  window.switchTab = (tabId) => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === tabId));
    window.playSparkle();
  };

  // Confetti Engine
  let confettiPieces = [], cctx = null, canvas = null;
  function initConfetti() {
    canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    cctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize); resize();
    (function tick() {
      cctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiPieces = confettiPieces.filter(p => p.y < canvas.height + 20);
      for (const p of confettiPieces) {
        p.x += p.vx; p.y += p.vy; p.rot += 5;
        cctx.save(); cctx.translate(p.x, p.y); cctx.rotate((p.rot * Math.PI) / 180);
        cctx.fillStyle = p.color; cctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6); cctx.restore();
      }
      requestAnimationFrame(tick);
    })();
  }

  window.launchConfetti = () => {
    if (!canvas) return;
    const colors = ['#EC4899', '#A855F7', '#FACC15', '#38BDF8', '#10B981', '#F97316'];
    for (let i = 0; i < 90; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width, y: -20 - Math.random() * 120, r: 5 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 6, vy: 3 + Math.random() * 5, color: colors[i % colors.length], rot: Math.random() * 360
      });
    }
  };

  // Long Division Simulator
  let simCases = [], activeSimIdx = 0, activeStepIdx = 0;
  function renderSimPicker() {
    const el = document.getElementById('simPicker');
    if (!el) return;
    el.innerHTML = simCases.map((c, idx) =>
      `<button class="sim-pill ${idx === activeSimIdx ? 'active' : ''}" onclick="selectSimCase(${idx})">${c.label}</button>`
    ).join('');
  }

  window.selectSimCase = (idx) => { activeSimIdx = idx; activeStepIdx = 0; window.playSparkle(); renderSimPicker(); renderSimStage(); };
  window.resetSim = () => { activeStepIdx = 0; window.playSparkle(); renderSimStage(); };
  window.nextSimStep = () => {
    const c = simCases[activeSimIdx];
    if (!c || !c.steps || activeStepIdx >= c.steps.length - 1) return;
    activeStepIdx++;
    if (activeStepIdx === c.steps.length - 1) { window.playWinChime(); window.launchConfetti(); } else { window.playSparkle(); }
    renderSimStage();
  };

  function renderSimStage() {
    const c = simCases[activeSimIdx];
    if (!c || !c.steps) return;
    const step = c.steps[activeStepIdx], board = document.getElementById('longDivBoard');
    if (!board || !step) return;
    const isFinal = (activeStepIdx === c.steps.length - 1);
    const rowsHtml = (step.rows || []).map((r, rIdx) => {
      let color = '#7C3AED';
      if (r.trim().startsWith('-')) color = '#E11D48';
      else if (isFinal && rIdx === step.rows.length - 1) color = '#B45309';
      else if (r.trim() === '0') color = '#059669';
      const weight = (isFinal && rIdx === step.rows.length - 1) ? 'bold; background:#FEF3C7; border-radius:6px; padding:0 4px;' : 'bold;';
      return `<div style="color:${color}; letter-spacing: 6px; white-space: pre; font-weight:${weight}">${r}</div>`;
    }).join('');

    const qDisp = step.q ? (step.q.includes('dư') ? `<span style="color:#059669;">${step.q.split('(')[0]}</span><span style="color:#B45309; font-size:1.15rem;">(${step.q.split('(')[1]}</span>` : `<span style="color:#059669;">${step.q}</span>`) : '?';
    board.innerHTML = `
      <div style="display:flex; gap:18px; align-items:flex-start;">
        <div style="text-align:right; min-width:130px;"><div style="color:#DB2777; letter-spacing: 6px;">${c.dividend}</div>${rowsHtml}</div>
        <div style="border-left: 4px solid #BE185D; padding-left: 14px; min-width: 140px;">
          <div style="color:#0F766E; border-bottom: 4px solid #BE185D; padding-bottom: 4px;">${c.divisor}</div>
          <div style="padding-top: 6px; white-space: nowrap;">${qDisp}</div>
        </div>
      </div>
    `;
    const narration = document.getElementById('simNarration');
    if (narration) narration.innerHTML = step.msg;
    const btn = document.getElementById('simNextBtn');
    if (btn) btn.style.opacity = activeStepIdx >= c.steps.length - 1 ? '0.5' : '1';
  }

  // Quiz Engine
  let quizData = [], curQ = 0, score = 0, solvedCurrent = false;
  const t = (k, fallback) => ((window.PRINCESS_LESSON && window.PRINCESS_LESSON.i18n && window.PRINCESS_LESSON.i18n[k]) || fallback);

  window.renderQuiz = () => {
    if (!quizData.length) return;
    const q = quizData[curQ]; solvedCurrent = false;
    const tracker = document.getElementById('quizTracker');
    if (tracker) tracker.textContent = `${t('questionWord', 'Câu hỏi')} ${curQ + 1} / ${quizData.length}`;
    const prompt = document.getElementById('quizPrompt');
    if (prompt) prompt.innerHTML = q.prompt;
    const visual = document.getElementById('quizVisual');
    if (visual) visual.innerHTML = q.img ? `<img src="${q.img}" alt="${t('questionWord', 'Minh họa câu')} ${curQ + 1}" />` : '';
    const fb = document.getElementById('quizFeedback');
    if (fb) fb.innerHTML = '';
    const nextBtn = document.getElementById('btnNextQuiz');
    if (nextBtn) nextBtn.style.display = 'none';

    const optsEl = document.getElementById('quizOptions');
    if (optsEl) {
      optsEl.innerHTML = q.options.map(opt => `
        <button class="quiz-opt-btn" onclick="pickQuizOpt('${opt.id}', this)">
          <span class="opt-letter">${opt.id}</span><span>${opt.text}</span>
        </button>
      `).join('');
    }
  };

  window.pickQuizOpt = (optId, btnEl) => {
    if (solvedCurrent) return;
    const q = quizData[curQ], fb = document.getElementById('quizFeedback');
    if (optId === q.correct) {
      solvedCurrent = true; score++;
      const scoreEl = document.getElementById('quizScore');
      if (scoreEl) scoreEl.textContent = score;
      btnEl.classList.add('correct'); window.playWinChime(); window.launchConfetti();
      if (fb) fb.innerHTML = `<span style="color:#059669;">${t('correctPrefix', '🎉 TUYỆT VỜI CÔNG CHÚA AN!')} ${q.explain}</span>`;
      document.querySelectorAll('.quiz-opt-btn').forEach(b => b.disabled = true);
      const nextBtn = document.getElementById('btnNextQuiz');
      if (nextBtn) {
        nextBtn.textContent = curQ === quizData.length - 1 ? t('finishBtn', '👑 Nhận Vương Miện Chiến Thắng!') : t('nextBtn', '➡️ Thử Thách Tiếp Theo');
        nextBtn.style.display = 'inline-flex';
      }
    } else {
      btnEl.classList.add('wrong'); window.playWrongBuzzer();
      if (fb) fb.innerHTML = `<span style="color:#E11D48;">${t('wrongMsg', 'Ôi chưa đúng rồi, Công chúa thử tính lại nhé! 💖')}</span>`;
      setTimeout(() => btnEl.classList.remove('wrong'), 450);
    }
  };

  window.restartQuiz = () => {
    curQ = 0; score = 0;
    const scoreEl = document.getElementById('quizScore');
    if (scoreEl) scoreEl.textContent = 0;
    const box = document.getElementById('quizBox');
    if (box) {
      box.innerHTML = `<div id="quizPrompt" style="font-size: 1.22rem; font-weight: 700; color: #0F172A; line-height: 1.55;"></div><div class="quiz-visual" id="quizVisual"></div><div class="quiz-options" id="quizOptions"></div>`;
    }
    window.renderQuiz();
  };

  window.nextQuiz = () => {
    if (curQ < quizData.length - 1) {
      curQ++; window.renderQuiz();
    } else {
      window.playWinChime(); window.launchConfetti();
      const qCfg = (window.PRINCESS_LESSON && window.PRINCESS_LESSON.quiz) || {};
      const winTitle = qCfg.winTitle || 'CHÚC MỪNG CÔNG CHÚA AN LAKE!';
      const winSummary = qCfg.winSummaryHtml || `Công chúa đã xuất sắc hoàn thành trọn vẹn <strong>${quizData.length}/${quizData.length} thử thách</strong> và rinh về Vương Miện Pha Lê Hoàng Gia!`;
      const box = document.getElementById('quizBox');
      if (box) {
        box.innerHTML = `
          <div style="text-align:center; padding: 28px 14px;">
            <div style="font-size: 4.5rem;">👑🧁✨💎</div>
            <h2 style="color:#BE185D; font-size: 2rem; margin: 10px 0;">${winTitle}</h2>
            <p style="font-size: 1.15rem; color:#475569; margin-bottom: 18px;">${winSummary}</p>
            <button class="big-action-btn" onclick="restartQuiz()">${t('playAgainBtn', '🔄 Chơi Lại Từ Đầu')}</button>
          </div>
        `;
      }
      const fb = document.getElementById('quizFeedback');
      if (fb) fb.innerHTML = '';
      const nextBtn = document.getElementById('btnNextQuiz');
      if (nextBtn) nextBtn.style.display = 'none';
    }
  };

  function initLesson() {
    const d = window.PRINCESS_LESSON || {}, meta = d.meta || {}, story = d.story || {}, sim = d.sim || {}, quiz = d.quiz || {}, parents = d.parents || {};
    const setHtml = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.innerHTML = val; };
    const setText = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.textContent = val; };

    if (meta.title) { document.title = meta.title; setText('kidTitle', meta.title); }
    setHtml('dateBadge', meta.dateBadge); setHtml('kidSubtitle', meta.subtitleHtml); setHtml('cardFooter', meta.footerHtml);
    setHtml('tabBtnStory', meta.storyTabLabel); setHtml('tabBtnSim', meta.simTabLabel); setHtml('tabBtnQuiz', meta.quizTabLabel); setHtml('tabBtnParents', meta.parentsTabLabel);

    setHtml('storyEmoji', story.emoji); setHtml('storyBody', story.html);
    if (story.imgSrc) setHtml('lectureImgWrap', `<img src="${story.imgSrc}" alt="${story.imgAlt || ''}" />`);
    setHtml('storyStepsTitle', story.stepsTitle);
    if (Array.isArray(story.steps)) {
      setHtml('storyStepsGrid', story.steps.map(s => `<div class="step-card"><span class="step-badge" style="background: ${s.color || '#EC4899'};">${s.badge}</span><p>${s.html}</p></div>`).join(''));
    }
    setHtml('storyExamplesTitle', story.examplesTitle);
    if (Array.isArray(story.examples)) {
      setHtml('storyExamplesGrid', story.examples.map(ex => `<div class="example-card"><div style="font-weight: 700; color: ${ex.titleColor || '#BE185D'}; font-size: 1.08rem;">${ex.title}</div><p style="margin-top: 6px; font-size: 0.96rem;">${ex.html}</p><div class="example-formula">${ex.formula}</div></div>`).join(''));
    }

    setHtml('simTitle', sim.title); setHtml('simSubtitle', sim.subtitle);
    simCases = sim.cases || [];
    renderSimPicker(); renderSimStage();

    setHtml('quizTitle', quiz.title);
    quizData = quiz.questions || [];
    setText('quizMaxScore', quizData.length);
    renderQuiz();

    setHtml('parentsTitle', parents.title);
    if (Array.isArray(parents.tips)) setHtml('parentsGuideList', parents.tips.map(t => `<li>${t}</li>`).join(''));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initConfetti();
    const soundBtn = document.getElementById('soundToggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
      });
    }
    document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => window.switchTab(btn.dataset.tab)));
    initLesson();
  });
})();
