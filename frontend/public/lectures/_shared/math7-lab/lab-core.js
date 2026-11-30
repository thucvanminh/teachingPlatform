/**
 * Cosmic Math 7 Lab - Shared Core Engine (lab-core.js)
 * Astronaut Cadet Keithley Lake • Unified Mission & Station Controller
 */
(function () {
  'use strict';

  let audioCtx = null;
  function getAudioContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx && AudioCtx) audioCtx = new AudioCtx();
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playSound(type) {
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
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start(); osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'buzzer') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.start(); osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {}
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
      throwOnError: false, output: 'html'
    });
  }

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
    if (fb) {
      fb.classList.add('show');
      fb.classList.remove('success', 'error');
      fb.classList.add(isCorrect ? 'success' : 'error');
      const prefix = isCorrect ? '✓ Correct!' : '✗ Review telemetry:';
      const detail = explanation || (window.MATH7_LESSON && window.MATH7_LESSON.explanations && window.MATH7_LESSON.explanations[qId]) || '';
      fb.innerHTML = `<strong>${prefix}</strong> ${detail}`;
      renderMath(fb);
    }
    playSound(isCorrect ? 'chime' : 'buzzer');
  }

  let stations = [];
  let currentIdx = 0;

  function renderStation(idx) {
    if (idx < 0 || idx >= stations.length) return;
    currentIdx = idx;
    const st = stations[idx];
    const lessonEl = document.getElementById('lesson');
    if (!lessonEl) return;

    if (typeof st.render === 'function') {
      lessonEl.innerHTML = '';
      st.render(lessonEl, st, idx);
    } else {
      const cleanTitle = (st.title || `Station ${idx + 1}`).replace(/^Station \d+:\s*/, '');
      const subtitleHtml = st.subtitle ? `<p class="intro">${st.subtitle}</p>` : '';
      lessonEl.innerHTML = `<div class="panel"><h2>${cleanTitle}</h2>${subtitleHtml}${st.html || st.content || ''}</div>`;
    }

    if (typeof st.onMount === 'function') st.onMount(lessonEl, st, idx);

    const locEl = document.getElementById('location');
    if (locEl) locEl.textContent = `Station ${idx + 1} of ${stations.length}${st.badge ? ` · ${st.badge}` : ''}`;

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
      if (cadetEl && meta.cadet) cadetEl.textContent = meta.cadet;
      if (titleEl && meta.title) titleEl.textContent = meta.title;
      if (subEl && meta.subtitle) subEl.textContent = meta.subtitle;
      if (badgeEl && meta.badge) badgeEl.textContent = meta.badge;
    }

    const nav = document.getElementById('stations');
    if (nav) {
      nav.innerHTML = '';
      stations.forEach((st, i) => {
        const btn = document.createElement('button');
        const cleanTitle = (st.title || `Station ${i + 1}`).replace(/^Station \d+:\s*/, '');
        const badgeText = st.badge ? ` · ${st.badge}` : '';
        btn.innerHTML = `<small>Station ${i + 1}${badgeText}</small>${cleanTitle}`;
        btn.onclick = () => renderStation(i);
        nav.appendChild(btn);
      });
    }

    const prevBtn = document.getElementById('previous');
    const nextBtn = document.getElementById('next');
    if (prevBtn) prevBtn.onclick = () => { if (currentIdx > 0) renderStation(currentIdx - 1); };
    if (nextBtn) nextBtn.onclick = () => { if (currentIdx < stations.length - 1) renderStation(currentIdx + 1); };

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
