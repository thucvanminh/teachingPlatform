/* ==========================================================================
   YHCT Studio — Shared Core Runtime
   Reads window.YHCT_LESSON and renders:
     1) Tab 1: Sơ đồ SVG + Mẹo Học Hiểu + Quick Check Drills
     2) Tab 2: Flashcard 3D Ôn Nhanh (Touch + Keyboard Space / Arrows)
   ========================================================================== */
(function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function init() {
    const data = window.YHCT_LESSON;
    if (!data) return;

    document.title = data.title + ' — YHCT Studio';

    const root = document.getElementById('yhct-app');
    if (!root) return;

    const flashcards = Array.isArray(data.flashcards) ? data.flashcards.slice() : [];
    let fcIndex = 0;
    let fcFlipped = false;

    // Build HTML shell
    root.innerHTML = `
      <header class="yhct-header">
        <div class="yhct-header-inner">
          <div class="yhct-badge-row">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <button type="button" class="yhct-back-btn" id="yhct-back-home" aria-label="Quay về trang chủ">
                ← Trang chủ
              </button>
              <span class="yhct-badge">${escapeHtml(data.badge || 'Y học cổ truyền')}</span>
            </div>
            <span class="yhct-meta">${escapeHtml(data.meta || '')}</span>
          </div>
          <h1 class="yhct-title">${escapeHtml(data.title)}</h1>
          <p class="yhct-subtitle">${escapeHtml(data.subtitle || '')}</p>
          <div class="yhct-tabs" role="tablist">
            <button class="yhct-tab-btn active" data-tab="study" role="tab" aria-selected="true">
              🧭 Sơ đồ & Mẹo Học Hiểu
            </button>
            <button class="yhct-tab-btn" data-tab="flashcards" role="tab" aria-selected="false">
              ⚡ Flashcard Ôn Nhanh (${flashcards.length})
            </button>
          </div>
        </div>
      </header>

      <main class="yhct-container">
        <section id="panel-study" class="yhct-panel active">
          ${data.logicBanner ? `
            <div class="yhct-logic-banner">
              <h2>💡 ${escapeHtml(data.logicBanner.title)}</h2>
              <p>${data.logicBanner.html}</p>
            </div>
          ` : ''}
          <div id="yhct-sections"></div>
        </section>

        <section id="panel-flashcards" class="yhct-panel">
          <div class="yhct-fc-toolbar">
            <div class="yhct-fc-progress" id="fc-progress">Thẻ 1 / ${flashcards.length}</div>
            <div class="yhct-fc-actions">
              <button class="yhct-btn" id="fc-shuffle">🔀 Trộn thẻ</button>
              <button class="yhct-btn" id="fc-flip-btn">🔄 Lật thẻ</button>
            </div>
          </div>
          <div class="yhct-fc-stage">
            <div class="yhct-fc-card" id="fc-card" tabindex="0" role="button" aria-label="Lật thẻ flashcard">
              <div class="yhct-fc-face yhct-fc-front">
                <span class="yhct-fc-label" id="fc-tag">CÂU HỎI / KHÁI NIỆM</span>
                <div class="yhct-fc-front-text" id="fc-front"></div>
                <div class="yhct-fc-hint">Chạm vào thẻ (hoặc phím Space) để xem đáp án & mẹo nhớ</div>
              </div>
              <div class="yhct-fc-face yhct-fc-back">
                <span class="yhct-fc-label">BẢN CHẤT & ĐÁP ÁN</span>
                <div class="yhct-fc-back-text" id="fc-back"></div>
                <div class="yhct-fc-tip" id="fc-tip" style="display:none"></div>
              </div>
            </div>
          </div>
          <div class="yhct-fc-nav">
            <button class="yhct-btn" id="fc-prev">← Thẻ trước</button>
            <button class="yhct-btn yhct-btn-primary" id="fc-next">Thẻ tiếp →</button>
          </div>
        </section>
      </main>

      <div class="yhct-lightbox" id="yhct-lightbox" title="Chạm để đóng">
        <img id="yhct-lightbox-img" src="" alt="Phóng to sơ đồ" />
      </div>
    `;

    // Render study sections
    const sectionsEl = document.getElementById('yhct-sections');
    (data.sections || []).forEach((sec, idx) => {
      const el = document.createElement('article');
      el.className = 'yhct-section open';

      let bodyHtml = '';

      if (sec.svg) {
        bodyHtml += `
          <figure class="yhct-figure">
            <img src="${sec.svg.src}" alt="${escapeHtml(sec.svg.caption || sec.title)}" class="yhct-zoomable" loading="lazy" />
            <figcaption class="yhct-figure-caption">🔍 ${escapeHtml(sec.svg.caption || 'Chạm vào sơ đồ để phóng to')}</figcaption>
          </figure>
        `;
      }

      if (sec.bodyHtml) {
        bodyHtml += sec.bodyHtml;
      }

      if (sec.quiz) {
        const qId = `q-${idx}`;
        const optsHtml = sec.quiz.options.map((opt, oi) => `
          <button type="button" class="yhct-quiz-opt" data-qid="${qId}" data-idx="${oi}">
            <strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}
          </button>
        `).join('');
        bodyHtml += `
          <div class="yhct-quiz-box" data-answer="${sec.quiz.answerIndex}">
            <div class="yhct-quiz-head">✅ Kiểm tra hiểu nhanh (30 giây)</div>
            <div class="yhct-quiz-q">${sec.quiz.question}</div>
            <div class="yhct-quiz-opts">${optsHtml}</div>
            <div class="yhct-quiz-exp" id="exp-${qId}">${sec.quiz.explanation}</div>
          </div>
        `;
      }

      el.innerHTML = `
        <button type="button" class="yhct-section-header" aria-expanded="true">
          <div class="yhct-section-title-wrap">
            <span class="yhct-section-num">${idx + 1}</span>
            <div>
              <div class="yhct-section-title">${escapeHtml(sec.title)}</div>
              ${sec.tag ? `<div class="yhct-section-tag">${escapeHtml(sec.tag)}</div>` : ''}
            </div>
          </div>
          <svg class="yhct-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
          </svg>
        </button>
        <div class="yhct-section-body">${bodyHtml}</div>
      `;

      const headerBtn = el.querySelector('.yhct-section-header');
      headerBtn.addEventListener('click', () => {
        const isOpen = el.classList.toggle('open');
        headerBtn.setAttribute('aria-expanded', String(isOpen));
      });

      sectionsEl.appendChild(el);
    });

    // Quick quiz interaction
    sectionsEl.querySelectorAll('.yhct-quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.yhct-quiz-box');
        const correctIdx = Number(box.dataset.answer);
        const pickedIdx = Number(btn.dataset.idx);
        const allBtns = box.querySelectorAll('.yhct-quiz-opt');

        allBtns.forEach((b, bi) => {
          b.disabled = true;
          if (bi === correctIdx) b.classList.add('correct');
          else if (bi === pickedIdx && pickedIdx !== correctIdx) b.classList.add('wrong');
        });

        const exp = box.querySelector('.yhct-quiz-exp');
        if (exp) exp.classList.add('show');
      });
    });

    // Lightbox zoom
    const lightbox = document.getElementById('yhct-lightbox');
    const lightboxImg = document.getElementById('yhct-lightbox-img');
    sectionsEl.querySelectorAll('.yhct-zoomable').forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', () => lightbox.classList.remove('open'));

    // Back to home button (works both inside dashboard iframe modal and standalone tab)
    const backBtn = document.getElementById('yhct-back-home');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (window.self !== window.top) {
          window.parent.postMessage({ type: 'YHCT_CLOSE_LECTURE' }, '*');
        } else {
          window.location.href = '/student';
        }
      });
    }

    // Tabs switching
    const tabBtns = root.querySelectorAll('.yhct-tab-btn');
    const panels = {
      study: document.getElementById('panel-study'),
      flashcards: document.getElementById('panel-flashcards'),
    };
    function switchTab(name) {
      tabBtns.forEach((b) => {
        const active = b.dataset.tab === name;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      Object.keys(panels).forEach((k) => {
        panels[k].classList.toggle('active', k === name);
      });
    }
    tabBtns.forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

    // Support #tab-flashcards from dashboard button
    if (window.location.hash === '#tab-flashcards') {
      switchTab('flashcards');
    }

    // Flashcards rendering
    const fcCard = document.getElementById('fc-card');
    const fcFront = document.getElementById('fc-front');
    const fcBack = document.getElementById('fc-back');
    const fcTip = document.getElementById('fc-tip');
    const fcTag = document.getElementById('fc-tag');
    const fcProgress = document.getElementById('fc-progress');

    function renderFlashcard() {
      if (!flashcards.length) return;
      const item = flashcards[fcIndex];
      fcFlipped = false;
      fcCard.classList.remove('flipped');
      fcTag.textContent = item.tag || 'CÂU HỎI / KHÁI NIỆM';
      fcFront.innerHTML = item.front;
      fcBack.innerHTML = item.back;
      if (item.tip) {
        fcTip.innerHTML = '💡 <strong>Mẹo nhớ:</strong> ' + item.tip;
        fcTip.style.display = 'block';
      } else {
        fcTip.style.display = 'none';
      }
      fcProgress.textContent = `Thẻ ${fcIndex + 1} / ${flashcards.length}`;
    }

    function toggleFlip() {
      fcFlipped = !fcFlipped;
      fcCard.classList.toggle('flipped', fcFlipped);
    }

    fcCard.addEventListener('click', toggleFlip);
    document.getElementById('fc-flip-btn').addEventListener('click', toggleFlip);
    document.getElementById('fc-prev').addEventListener('click', () => {
      fcIndex = (fcIndex - 1 + flashcards.length) % flashcards.length;
      renderFlashcard();
    });
    document.getElementById('fc-next').addEventListener('click', () => {
      fcIndex = (fcIndex + 1) % flashcards.length;
      renderFlashcard();
    });
    document.getElementById('fc-shuffle').addEventListener('click', () => {
      for (let i = flashcards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
      }
      fcIndex = 0;
      renderFlashcard();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('open') && e.key === 'Escape') {
        lightbox.classList.remove('open');
        return;
      }
      if (!panels.flashcards.classList.contains('active')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        toggleFlip();
      } else if (e.key === 'ArrowRight') {
        fcIndex = (fcIndex + 1) % flashcards.length;
        renderFlashcard();
      } else if (e.key === 'ArrowLeft') {
        fcIndex = (fcIndex - 1 + flashcards.length) % flashcards.length;
        renderFlashcard();
      }
    });

    renderFlashcard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
