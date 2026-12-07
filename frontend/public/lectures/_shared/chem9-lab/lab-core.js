/**
 * MINIMALIST CHEMISTRY 9 LAB - SHARED CORE ENGINE (Grade 9 / CHEM_9)
 * Exposes window.ChemLabCore for Keithley Lake's distraction-free chemistry lecture studios.
 * Zero starfield motion, zero confetti fireworks, calm chime/buzzer feedback.
 */

// 1. GENTLE WEB AUDIO API SYNTHESIZER
class SpaceSoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }
  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  toggle() {
    this.muted = !this.muted;
    return !this.muted;
  }
  playChime() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [880, 1174.66].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.12, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.08); osc.stop(now + idx * 0.08 + 0.35);
    });
  }
  playBuzzer() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.2);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + 0.2);
  }
  playClick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.04);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + 0.04);
  }
  bindSoundToggle(btnId = 'soundToggleBtn', iconId = 'soundIcon') {
    const btn = document.getElementById(btnId), icon = document.getElementById(iconId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      this.muted = !this.muted;
      if (icon) icon.textContent = this.muted ? '🔇' : '🔊';
    });
  }
}

// 2. KATEX HELPER
function renderKatexIn(element) {
  if (element && typeof renderMathInElement !== 'undefined') {
    renderMathInElement(element, {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
      throwOnError: false,
      output: 'html'
    });
  }
}

// 3. STARFIELD BACKGROUND (Disabled in Minimalist Focus Mode; kept as no-op for backward compatibility)
function initStarfield() {}

// 4. CONFETTI CELEBRATION (Disabled in Minimalist Focus Mode; kept as no-op for backward compatibility)
function launchConfetti() {}

// 5. SECTION NAVIGATION
function initSectorNavigation(onSectorChange, soundFX) {
  const tabs = document.querySelectorAll('.nav-tab');
  const panes = document.querySelectorAll('.sector-pane');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (soundFX && typeof soundFX.playClick === 'function') soundFX.playClick();
      tabs.forEach((t) => t.classList.remove('active'));
      panes.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const sectorId = tab.dataset.sector;
      const target = document.getElementById(sectorId);
      if (target) target.classList.add('active');
      if (typeof onSectorChange === 'function') onSectorChange(sectorId);
    });
  });
}

// 6. INTERACTIVE QUICK CHECK QUIZ
function initChemQuiz(questions, { containerId = 'quizContainer', scoreBadgeId = 'quizScoreBadge', soundFX } = {}) {
  const container = document.getElementById(containerId);
  const scoreBadge = document.getElementById(scoreBadgeId);
  if (!container || !Array.isArray(questions)) return;
  container.innerHTML = '';
  let score = 0;
  const answered = new Set();
  questions.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'quiz-card';
    const opts = (item.options || []).map((opt) =>
      `<button class="option-btn" data-id="${opt.id}"><span class="option-letter">${opt.id}</span><span>${opt.text}</span></button>`
    ).join('');
    card.innerHTML = `
      <div class="quiz-header"><span class="quiz-badge">Question ${idx + 1} / ${questions.length}</span></div>
      <div class="quiz-question-text">${item.q}</div>
      <div class="quiz-options">${opts}</div>
      <div class="quiz-explanation">${item.exp || ''}</div>`;
    const btns = card.querySelectorAll('.option-btn'), expBox = card.querySelector('.quiz-explanation');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered.has(idx)) return;
        answered.add(idx);
        const chosen = btn.dataset.id;
        btns.forEach((b) => (b.disabled = true));
        if (chosen === item.correct) {
          btn.classList.add('selected-correct'); card.classList.add('answered-correct');
          score++;
          if (soundFX && typeof soundFX.playChime === 'function') soundFX.playChime();
        } else {
          btn.classList.add('selected-wrong'); card.classList.add('answered-wrong');
          const rightBtn = card.querySelector(`[data-id="${item.correct}"]`);
          if (rightBtn) rightBtn.classList.add('selected-correct');
          if (soundFX && typeof soundFX.playBuzzer === 'function') soundFX.playBuzzer();
        }
        if (scoreBadge) scoreBadge.textContent = `Score: ${score} / ${questions.length}`;
        if (expBox) { expBox.classList.add('show'); renderKatexIn(expBox); }
      });
    });
    container.appendChild(card);
    renderKatexIn(card);
  });
}

// 6B. INLINE SINGLE-QUESTION MICRO-CHECK (For 45-60s Micro-Loop inside any Part)
function initInlineMicroQuiz(containerId, item, { soundFX } = {}) {
  if (!item) return;
  initChemQuiz([item], { containerId, scoreBadgeId: null, soundFX });
}

// 7. THREE.JS 3D MOLECULE VIEWER (Calm Light Canvas, Auto-Rotate OFF by default)
function createOrbitalScene(containerId, { cameraPos = [0, 2.2, 8.5] } = {}) {
  const container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
  if (!container || typeof THREE === 'undefined') return null;
  const width = container.clientWidth || 500, height = container.clientHeight || 300;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(...cameraPos);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.appendChild(renderer.domElement);
  let controls = null;
  if (typeof THREE.OrbitControls !== 'undefined') {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
  }
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const dir1 = new THREE.DirectionalLight(0xffffff, 0.9);
  dir1.position.set(10, 14, 10); scene.add(dir1);
  const dir2 = new THREE.DirectionalLight(0x94a3b8, 0.5);
  dir2.position.set(-10, -8, -10); scene.add(dir2);
  const group = new THREE.Group();
  scene.add(group);
  let autoRotate = false;
  function setAutoRotate(val) { autoRotate = !!val; return autoRotate; }
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    }
  }
  window.addEventListener('resize', resize);
  function clearGroup() {
    while (group.children.length > 0) {
      const c = group.children[0];
      group.remove(c);
      if (c.geometry) c.geometry.dispose();
      if (c.material) {
        if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
        else c.material.dispose();
      }
    }
  }
  function addAtom(x, y, z, matOrColor, radius = 0.45) {
    const mat = (matOrColor instanceof THREE.Material)
      ? matOrColor
      : new THREE.MeshPhongMaterial({ color: matOrColor || 0x2563eb, shininess: 60 });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 20), mat);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh.position;
  }
  function addBond(posA, posB, radius = 0.1, matOrColor) {
    const a = posA instanceof THREE.Vector3 ? posA : new THREE.Vector3(posA.x, posA.y, posA.z);
    const b = posB instanceof THREE.Vector3 ? posB : new THREE.Vector3(posB.x, posB.y, posB.z);
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    if (len < 0.001) return null;
    const mat = (matOrColor instanceof THREE.Material)
      ? matOrColor
      : new THREE.MeshPhongMaterial({ color: matOrColor || 0x64748b, shininess: 40 });
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 12), mat);
    mesh.position.copy(new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    group.add(mesh);
    return mesh;
  }
  function renderLoop() {
    requestAnimationFrame(renderLoop);
    if (controls) controls.update();
    if (autoRotate && group) {
      group.rotation.y += 0.006;
    }
    renderer.render(scene, camera);
  }
  renderLoop();
  return { scene, camera, renderer, controls, group, clearGroup, addAtom, addBond, setAutoRotate, resize };
}

// 8. GLOBAL EXPORT
const ChemLabCore = {
  SpaceSoundFX, renderKatexIn, initStarfield, launchConfetti,
  initSectorNavigation, initChemQuiz, initInlineMicroQuiz, createOrbitalScene
};
if (typeof window !== 'undefined') window.ChemLabCore = ChemLabCore;
if (typeof module !== 'undefined' && module.exports) module.exports = ChemLabCore;
