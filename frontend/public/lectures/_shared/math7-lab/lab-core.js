/**
 * Minimalist Focus Math 7 Lab - Shared Core Engine (lab-core.js)
 * Keithley Lake • Distraction-Free Micro-Step & Quick-Check Controller
 */
(function () {
  'use strict';

  let audioCtx = null;
  let soundMuted = false;
  let streak = 0;

  function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx && AudioCtx) audioCtx = new AudioCtx();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playSound(type) {
    if (soundMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (type === 'chime') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.14, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start(); osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'buzzer') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(165, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.14, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        osc.start(); osc.stop(ctx.currentTime + 0.2);
      }
    } catch (e) {}
  }

  function updateStreakUI() {
    const pill = document.getElementById('streakPill');
    if (!pill) return;
    if (streak > 0) {
      pill.textContent = `Streak: ${streak}`;
      pill.classList.add('show');
    } else {
      pill.classList.remove('show');
    }
  }

  function renderMath(target) {
    const el = target || document.getElementById('lesson');
    if (!el || !window.renderMathInElement) return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false,
      output: 'html'
    });
  }

  const solvedDrills = new Set();

  function checkDrill(qId, opt, isCorrect, explanation) {
    const box = document.getElementById(qId);
    if (!box) return;
    const fb = document.getElementById(`${qId}-fb`) || box.querySelector('.quiz-feedback');
    const buttons = box.querySelectorAll('.quiz-btn');
    buttons.forEach((b) => {
      const txt = b.textContent.trim();
      if (opt && (txt.startsWith(opt) || b.dataset.option === opt)) {
        b.classList.remove('correct', 'wrong');
        b.classList.add(isCorrect ? 'correct' : 'wrong');
      }
    });
    if (isCorrect) {
      if (!solvedDrills.has(qId)) {
        solvedDrills.add(qId);
        streak++;
        updateStreakUI();
      }
    } else {
      streak = 0;
      updateStreakUI();
    }
    if (fb) {
      fb.classList.add('show');
      fb.classList.remove('success', 'error');
      fb.classList.add(isCorrect ? 'success' : 'error');
      const prefix = isCorrect ? 'Correct!' : 'Try again:';
      const detail = explanation || (window.MATH7_LESSON && window.MATH7_LESSON.explanations && window.MATH7_LESSON.explanations[qId]) || '';
      fb.innerHTML = `<strong>${prefix}</strong> ${detail}`;
      renderMath(fb);
    }
    playSound(isCorrect ? 'chime' : 'buzzer');
  }

  let stations = [];
  let currentIdx = 0;
  let currentStepIdx = 0;

  function renderStepDeck(lessonEl, st, idx, stepIdx) {
    const steps = st.steps || [];
    if (!steps.length) return;
    currentStepIdx = Math.max(0, Math.min(steps.length - 1, stepIdx));
    const step = steps[currentStepIdx];
    const cleanTitle = (st.title || `Part ${idx + 1}`).replace(/^(Station|Part) \d+:\s*/i, '');
    const pct = Math.round(((currentStepIdx + 1) / steps.length) * 100);

    lessonEl.innerHTML = `
      <div class="panel">
        <div class="step-deck-header">
          <div>
            <span class="step-progress-text">Step ${currentStepIdx + 1} of ${steps.length}</span>
            <h2 style="margin:2px 0 0;">${step.title || cleanTitle}</h2>
          </div>
        </div>
        <div class="step-progress-bar"><div class="step-progress-fill" style="width:${pct}%"></div></div>
        <div class="step-body">${step.html || ''}</div>
        <div class="step-nav-row">
          <button type="button" id="stepPrevBtn" ${currentStepIdx === 0 ? 'disabled' : ''}>&larr; Previous Step</button>
          <span class="step-progress-text">${currentStepIdx + 1} / ${steps.length}</span>
          <button type="button" id="stepNextBtn" class="primary-btn">
            ${currentStepIdx < steps.length - 1 ? 'Next Step &rarr;' : (idx < stations.length - 1 ? 'Next Part &rarr;' : 'Done')}
          </button>
        </div>
      </div>
    `;

    const prevStepBtn = document.getElementById('stepPrevBtn');
    const nextStepBtn = document.getElementById('stepNextBtn');
    if (prevStepBtn) {
      prevStepBtn.onclick = () => {
        if (currentStepIdx > 0) renderStepDeck(lessonEl, st, idx, currentStepIdx - 1);
      };
    }
    if (nextStepBtn) {
      nextStepBtn.onclick = () => {
        if (currentStepIdx < steps.length - 1) {
          renderStepDeck(lessonEl, st, idx, currentStepIdx + 1);
        } else if (idx < stations.length - 1) {
          renderStation(idx + 1);
        }
      };
    }

    if (typeof step.onMount === 'function') step.onMount(lessonEl, step, currentStepIdx);
    renderMath(lessonEl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderStation(idx) {
    if (idx < 0 || idx >= stations.length) return;
    currentIdx = idx;
    currentStepIdx = 0;
    const st = stations[idx];
    const lessonEl = document.getElementById('lesson');
    if (!lessonEl) return;

    if (Array.isArray(st.steps) && st.steps.length > 0) {
      renderStepDeck(lessonEl, st, idx, 0);
    } else if (typeof st.render === 'function') {
      lessonEl.innerHTML = '';
      st.render(lessonEl, st, idx);
    } else {
      const cleanTitle = (st.title || `Part ${idx + 1}`).replace(/^(Station|Part) \d+:\s*/i, '');
      const subtitleHtml = st.subtitle ? `<p class="intro">${st.subtitle}</p>` : '';
      lessonEl.innerHTML = `<div class="panel"><h2>${cleanTitle}</h2>${subtitleHtml}${st.html || st.content || ''}</div>`;
    }

    if (typeof st.onMount === 'function') st.onMount(lessonEl, st, idx);

    const locEl = document.getElementById('location');
    if (locEl) locEl.textContent = `Part ${idx + 1} of ${stations.length}${st.badge ? ` · ${st.badge}` : ''}`;

    const prevBtn = document.getElementById('previous');
    const nextBtn = document.getElementById('next');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === stations.length - 1;

    document.querySelectorAll('#stations button').forEach((btn, i) => {
      if (i === idx) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });

    renderMath(lessonEl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindHeaderTools() {
    const focusBtn = document.getElementById('focusToggleBtn');
    if (focusBtn) {
      focusBtn.addEventListener('click', () => {
        const active = document.body.classList.toggle('focus-mode');
        focusBtn.classList.toggle('active', active);
        focusBtn.textContent = active ? 'Focus: ON' : 'Focus';
      });
    }
    const soundBtn = document.getElementById('soundToggleBtn');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundMuted = !soundMuted;
        soundBtn.textContent = soundMuted ? 'Sound: OFF' : 'Sound: ON';
      });
    }
  }

  let initialized = false;

  function init(config) {
    if (!config || initialized) return;
    initialized = true;
    const meta = config.meta || null;
    stations = Array.isArray(config) ? config : (config.stations || []);

    if (meta) {
      const cadetEl = document.getElementById('missionCadet');
      const titleEl = document.getElementById('missionTitle');
      const subEl = document.getElementById('missionSubtitle');
      const badgeEl = document.getElementById('missionBadge');
      if (cadetEl && meta.cadet) cadetEl.textContent = meta.cadet.replace(/CADET\s+/i, '');
      if (titleEl && meta.title) titleEl.textContent = meta.title;
      if (subEl && meta.subtitle) subEl.textContent = meta.subtitle;
      if (badgeEl && meta.badge) badgeEl.textContent = meta.badge.replace(/COSMIC LAB/i, 'MATH 7');
    }

    const nav = document.getElementById('stations');
    if (nav) {
      nav.innerHTML = '';
      stations.forEach((st, i) => {
        const btn = document.createElement('button');
        const cleanTitle = (st.title || `Part ${i + 1}`).replace(/^(Station|Part) \d+:\s*/i, '');
        btn.innerHTML = `<small>Part ${i + 1}</small>${cleanTitle}`;
        btn.onclick = () => renderStation(i);
        nav.appendChild(btn);
      });
    }

    const prevBtn = document.getElementById('previous');
    const nextBtn = document.getElementById('next');
    if (prevBtn) prevBtn.onclick = () => { if (currentIdx > 0) renderStation(currentIdx - 1); };
    if (nextBtn) nextBtn.onclick = () => { if (currentIdx < stations.length - 1) renderStation(currentIdx + 1); };

    bindHeaderTools();

    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft' && currentIdx > 0) renderStation(currentIdx - 1);
      else if (e.key === 'ArrowRight' && currentIdx < stations.length - 1) renderStation(currentIdx + 1);
    });

    renderStation(0);
  }

  function autoInit() {
    if (!initialized && window.MATH7_LESSON) init(window.MATH7_LESSON);
  }

  if (document.readyState === 'complete') {
    autoInit();
  } else {
    document.addEventListener('DOMContentLoaded', autoInit);
    window.addEventListener('load', autoInit);
  }

  window.playSound = playSound;
  window.checkDrill = checkDrill;
  window.Math7LabCore = {
    init: init,
    setStation: renderStation,
    getStation: () => currentIdx,
    playSound: playSound,
    renderMath: renderMath,
    checkDrill: checkDrill
  };
})();
