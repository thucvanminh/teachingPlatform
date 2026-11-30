/**
 * ORBITAL CHEMISTRY LAB - SHARED CORE ENGINE (Grade 9 / CHEM_9)
 * Exposes window.ChemLabCore for Keithley Lake's interactive chemistry lecture studios.
 */

// 1. WEB AUDIO API SYNTHESIZER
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
  playChime() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [1046.5, 1567.98].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.18, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.45);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.08); osc.stop(now + idx * 0.08 + 0.45);
    });
  }
  playBuzzer() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.25);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + 0.25);
  }
  playClick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain); gain.connect(this.ctx.destination);
    osc.start(now); osc.stop(now + 0.045);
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
      throwOnError: false
    });
  }
}

// 3. STARFIELD BACKGROUND
function initStarfield(canvasId = 'starfieldCanvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth), height = (canvas.height = window.innerHeight);
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  const stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    size: Math.random() * 1.8 + 0.3, alpha: Math.random() * 0.8 + 0.2, speed: Math.random() * 0.22 + 0.05
  }));
  function animateStars() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach((s) => {
      s.y -= s.speed;
      if (s.y < 0) s.y = height;
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(animateStars);
  }
  animateStars();
}

// 4. CONFETTI CELEBRATION
function launchConfetti(canvasId = 'confettiCanvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * -canvas.height,
    w: 7 + Math.random() * 6, h: 7 + Math.random() * 6,
    c: ['#38bdf8', '#34d399', '#fbbf24', '#a855f7', '#f43f5e'][Math.floor(Math.random() * 5)],
    vy: 2.5 + Math.random() * 4, vx: (Math.random() - 0.5) * 2
  }));
  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy; p.x += p.vx;
      ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.w, p.h);
    });
    if (++frames < 180) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

// 5. SECTOR NAVIGATION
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

// 6. INTERACTIVE FLIGHT CHECK QUIZ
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
      <div class="quiz-header"><span class="quiz-badge">Flight Check ${idx + 1} / ${questions.length}</span></div>
      <div style="font-weight:600; color:#f8fafc; font-size:0.95rem;">${item.q}</div>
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
        if (score === questions.length) launchConfetti();
      });
    });
    container.appendChild(card);
    renderKatexIn(card);
  });
}

// 7. THREE.JS ORBITAL SCENE BOILERPLATE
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
    controls.dampingFactor = 0.05;
  }
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const dir1 = new THREE.DirectionalLight(0x38bdf8, 1.2);
  dir1.position.set(10, 14, 10); scene.add(dir1);
  const dir2 = new THREE.DirectionalLight(0xa855f7, 0.85);
  dir2.position.set(-10, -8, -10); scene.add(dir2);
  const group = new THREE.Group();
  scene.add(group);
  let autoRotate = true;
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
      : new THREE.MeshPhongMaterial({ color: matOrColor || 0x38bdf8, shininess: 80 });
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
      : new THREE.MeshPhongMaterial({ color: matOrColor || 0x64748b, shininess: 50 });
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
      group.rotation.y += 0.008;
      group.rotation.x = Math.sin(Date.now() * 0.0007) * 0.15;
    }
    renderer.render(scene, camera);
  }
  renderLoop();
  return { scene, camera, renderer, controls, group, clearGroup, addAtom, addBond, setAutoRotate, resize };
}

// 8. GLOBAL EXPORT
const ChemLabCore = {
  SpaceSoundFX, renderKatexIn, initStarfield, launchConfetti,
  initSectorNavigation, initChemQuiz, createOrbitalScene
};
if (typeof window !== 'undefined') window.ChemLabCore = ChemLabCore;
if (typeof module !== 'undefined' && module.exports) module.exports = ChemLabCore;
