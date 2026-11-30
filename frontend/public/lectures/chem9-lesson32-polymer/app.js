/**
 * ORBITAL POLYMER LAB - LESSON 32: POLYMER
 * MONOMERS, CHAINS, REACTOR, PROPERTIES, 4 MATERIALS & 5R ECO-MISSION
 */

// ==========================================
// 1. WEB AUDIO API SYNTHESIZER
// ==========================================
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
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playChime() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [1046.5, 1567.98].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.18, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.45);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.45);
    });
  }

  playBuzzer() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.25);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  playClick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }
}

const soundFX = new SpaceSoundFX();

function renderKatexIn(element) {
  if (element && typeof renderMathInElement !== 'undefined') {
    renderMathInElement(element, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }
}

// ==========================================
// 2. STARFIELD BACKGROUND
// ==========================================
function initStarfield() {
  const canvas = document.getElementById('starfieldCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 1.8 + 0.3,
    alpha: Math.random() * 0.8 + 0.2,
    speed: Math.random() * 0.22 + 0.05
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

// ==========================================
// 3. THREE.JS 3D POLYMER CHAINS VIEWER
// ==========================================
let scene, camera, renderer, controls, molGroup;
let autoRotate = true;
let currentModel = 'pe';

function initMolecule3D() {
  const container = document.getElementById('molecule3dCanvasContainer');
  if (!container || typeof THREE === 'undefined') return;

  const width = container.clientWidth || 500;
  const height = container.clientHeight || 300;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(0, 1.2, 13.5);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  if (typeof THREE.OrbitControls !== 'undefined') {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
  }

  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const dir1 = new THREE.DirectionalLight(0x38bdf8, 1.2);
  dir1.position.set(10, 14, 10);
  scene.add(dir1);
  const dir2 = new THREE.DirectionalLight(0xa855f7, 0.85);
  dir2.position.set(-10, -8, -10);
  scene.add(dir2);

  buildModel('pe');

  window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });

  function renderLoop() {
    requestAnimationFrame(renderLoop);
    if (controls) controls.update();
    if (autoRotate && molGroup) {
      molGroup.rotation.y += 0.008;
      molGroup.rotation.x = Math.sin(Date.now() * 0.0007) * 0.15;
    }
    renderer.render(scene, camera);
  }
  renderLoop();
}

function buildModel(type) {
  if (molGroup) {
    scene.remove(molGroup);
    molGroup.traverse((c) => {
      if (c.geometry) c.geometry.dispose();
      if (c.material) c.material.dispose();
    });
  }

  molGroup = new THREE.Group();
  const cMat = new THREE.MeshPhongMaterial({ color: 0x38bdf8, shininess: 90 });
  const hMat = new THREE.MeshPhongMaterial({ color: 0xe2e8f0, shininess: 70 });
  const methylMat = new THREE.MeshPhongMaterial({ color: 0xa855f7, shininess: 90 });
  const sulfurMat = new THREE.MeshPhongMaterial({ color: 0xfbbf24, emissive: 0x78350f, shininess: 100 });
  const bondMat = new THREE.MeshPhongMaterial({ color: 0x64748b, shininess: 50 });
  const crossBondMat = new THREE.MeshPhongMaterial({ color: 0xf59e0b, shininess: 80 });

  function atom(x, y, z, mat, r) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 20), mat);
    mesh.position.set(x, y, z);
    molGroup.add(mesh);
    return mesh.position;
  }

  function bond(a, b, r, mat) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    if (len < 0.001) return;
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat);
    mesh.position.copy(new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    molGroup.add(mesh);
  }

  if (type === 'pe') {
    // Linear Zigzag Polyethylene Chain: 8 Carbons
    const carbons = [];
    const count = 8;
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * 1.35;
      const y = (i % 2 === 0 ? 0.6 : -0.6);
      const z = (Math.sin(i * 0.4) * 0.2);
      const cPos = atom(x, y, z, cMat, 0.48);
      carbons.push(cPos);

      // 2 Hydrogens per Carbon
      const hSign = i % 2 === 0 ? 1 : -1;
      const h1 = atom(x - 0.25, y + hSign * 0.7, z + 0.75, hMat, 0.26);
      const h2 = atom(x + 0.25, y + hSign * 0.7, z - 0.75, hMat, 0.26);
      bond(cPos, h1, 0.08, bondMat);
      bond(cPos, h2, 0.08, bondMat);
    }
    // Carbon-Carbon Single Bonds
    for (let i = 0; i < carbons.length - 1; i++) {
      bond(carbons[i], carbons[i + 1], 0.14, bondMat);
    }
  } else if (type === 'pp') {
    // Polypropylene Chain: 8 Carbons with alternating Methyl groups
    const carbons = [];
    const count = 8;
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * 1.35;
      const y = (i % 2 === 0 ? 0.6 : -0.6);
      const z = (Math.sin(i * 0.4) * 0.2);
      const cPos = atom(x, y, z, cMat, 0.48);
      carbons.push(cPos);

      // Alternating methyl (-CH3) branch on odd carbons
      if (i % 2 === 1) {
        const hPos = atom(x, y - 0.85, z - 0.6, hMat, 0.26);
        bond(cPos, hPos, 0.08, bondMat);

        // Methyl group extending upward
        const ch3Pos = atom(x, y + 1.25, z + 0.5, methylMat, 0.44);
        bond(cPos, ch3Pos, 0.12, bondMat);
        const mh1 = atom(x - 0.4, y + 1.8, z + 0.5, hMat, 0.22);
        const mh2 = atom(x + 0.4, y + 1.8, z + 0.5, hMat, 0.22);
        const mh3 = atom(x, y + 1.5, z + 1.1, hMat, 0.22);
        bond(ch3Pos, mh1, 0.07, bondMat);
        bond(ch3Pos, mh2, 0.07, bondMat);
        bond(ch3Pos, mh3, 0.07, bondMat);
      } else {
        const h1 = atom(x - 0.25, y + 0.75, z + 0.7, hMat, 0.26);
        const h2 = atom(x + 0.25, y + 0.75, z - 0.7, hMat, 0.26);
        bond(cPos, h1, 0.08, bondMat);
        bond(cPos, h2, 0.08, bondMat);
      }
    }
    for (let i = 0; i < carbons.length - 1; i++) {
      bond(carbons[i], carbons[i + 1], 0.14, bondMat);
    }
  } else if (type === 'network') {
    // 3D Spatial Cross-Linked Network (e.g. Vulcanized Rubber with Sulfur Bridges)
    const topCarbons = [];
    const botCarbons = [];
    const count = 6;

    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * 1.5;
      const yt = 1.6 + (i % 2 === 0 ? 0.35 : -0.35);
      const yb = -1.6 + (i % 2 === 0 ? 0.35 : -0.35);

      const tc = atom(x, yt, 0, cMat, 0.45);
      const bc = atom(x, yb, 0, cMat, 0.45);
      topCarbons.push(tc);
      botCarbons.push(bc);

      const ht1 = atom(x, yt + 0.65, 0.5, hMat, 0.24);
      const hb1 = atom(x, yb - 0.65, 0.5, hMat, 0.24);
      bond(tc, ht1, 0.08, bondMat);
      bond(bc, hb1, 0.08, bondMat);
    }

    for (let i = 0; i < count - 1; i++) {
      bond(topCarbons[i], topCarbons[i + 1], 0.13, bondMat);
      bond(botCarbons[i], botCarbons[i + 1], 0.13, bondMat);
    }

    // Cross-linking bridges at index 1 and index 4
    [1, 4].forEach((idx) => {
      const topC = topCarbons[idx];
      const botC = botCarbons[idx];
      const s1 = atom(topC.x, 0.55, 0.3, sulfurMat, 0.4);
      const s2 = atom(botC.x, -0.55, -0.3, sulfurMat, 0.4);

      bond(topC, s1, 0.12, crossBondMat);
      bond(s1, s2, 0.14, crossBondMat);
      bond(s2, botC, 0.12, crossBondMat);
    });
  }

  scene.add(molGroup);
}

function initModelControls() {
  const buttons = document.querySelectorAll('[data-model]');
  const titleEl = document.getElementById('moleculeTitle');
  const descEl = document.getElementById('moleculeFormulaDesc');
  const badgeEl = document.getElementById('moleculeMassBadge');
  const labelEl = document.getElementById('currentModelLabel');
  const rotateBtn = document.getElementById('toggle3dRotateBtn');

  const INFO = {
    pe: {
      title: 'Polyethylene (PE) Chain &bull; Linear Unbranched Macromolecule',
      desc: 'Repeating unit: <strong>$(-\\text{CH}_2-\\text{CH}_2-)_n$</strong> &bull; Monomer: <strong>Ethylene ($\\text{CH}_2=\\text{CH}_2$)</strong>',
      badge: 'Tens of thousands – Millions amu',
      label: 'Polyethylene (PE) Linear Chain'
    },
    pp: {
      title: 'Polypropylene (PP) Chain &bull; Branched Pendant Methyl Groups',
      desc: 'Repeating unit: <strong>$[-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-]_n$</strong> &bull; Monomer: <strong>Propylene ($\\text{CH}_2=\\text{CH}-\\text{CH}_3$)</strong>',
      badge: 'M = (42)n g/mol',
      label: 'Polypropylene (PP) Chain'
    },
    network: {
      title: '3D Spatial Network &bull; Cross-Linked Polymer Chains',
      desc: 'Polymer backbones joined by covalent bridge groups (e.g., <strong>sulfur bridges</strong> in vulcanized rubber or phenolic cross-links in bakelite).',
      badge: 'Giant 3D Network',
      label: 'Cross-Linked 3D Spatial Network'
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.playClick();
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentModel = btn.dataset.model;
      const meta = INFO[currentModel];
      titleEl.innerHTML = meta.title;
      descEl.innerHTML = meta.desc;
      badgeEl.textContent = meta.badge;
      labelEl.textContent = meta.label;
      buildModel(currentModel);
      renderKatexIn(titleEl);
      renderKatexIn(descEl);
    });
  });

  if (rotateBtn) {
    rotateBtn.addEventListener('click', () => {
      autoRotate = !autoRotate;
      rotateBtn.classList.toggle('active', autoRotate);
    });
  }
}

// ==========================================
// 4. SECTOR 2: POLYMERIZATION REACTOR & YIELD
// ==========================================
const MONOMERS = {
  pe: {
    name: 'Ethylene (PE)',
    unit: 'CH₂=CH₂',
    polymerUnit: '[-CH₂-CH₂-]',
    eq: '$$n\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ, p, \\text{cat.}} (-\\text{CH}_2-\\text{CH}_2-)_n$$',
    desc: 'Ethylene gas polymerizes under high pressure and temperature to yield solid Polyethylene (PE).'
  },
  pp: {
    name: 'Propylene (PP)',
    unit: 'CH₂=CH-CH₃',
    polymerUnit: '[-CH₂-CH(CH₃)-]',
    eq: '$$n\\text{CH}_2=\\text{CH}-\\text{CH}_3 \\xrightarrow{t^\\circ, p, \\text{cat.}} [-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-]_n$$',
    desc: 'Propylene monomer with pendant methyl group forms heat-resistant Polypropylene (PP).'
  },
  pvc: {
    name: 'Vinyl Chloride (PVC)',
    unit: 'CH₂=CH-Cl',
    polymerUnit: '[-CH₂-CH(Cl)-]',
    eq: '$$n\\text{CH}_2=\\text{CH}-\\text{Cl} \\xrightarrow{t^\\circ, p, \\text{cat.}} [-\\text{CH}_2-\\text{CH}(\\text{Cl})-]_n$$',
    desc: 'Vinyl chloride undergoes addition polymerization to produce flame-retardant Poly(vinyl chloride) (PVC).'
  },
  ptfe: {
    name: 'Tetrafluoroethylene (PTFE)',
    unit: 'CF₂=CF₂',
    polymerUnit: '[-CF₂-CF₂-]',
    eq: '$$n\\text{CF}_2=\\text{CF}_2 \\xrightarrow{t^\\circ, p, \\text{cat.}} (-\\text{CF}_2-\\text{CF}_2-)_n$$',
    desc: 'Tetrafluoroethylene forms Teflon (PTFE), famous for ultra-low friction and extreme heat resistance.'
  }
};

let currentMonomerKey = 'pe';

function initReactorLab() {
  const pills = document.querySelectorAll('[data-monomer]');
  const eqDisplay = document.getElementById('reactorEquationDisplay');
  const track = document.getElementById('reactorTrack');
  const statusText = document.getElementById('reactorStatusText');
  const runBtn = document.getElementById('runPolymerizeBtn');
  const resetBtn = document.getElementById('resetReactorBtn');

  // Yield Calculator elements
  const massSlider = document.getElementById('monomerMassSlider');
  const yieldSlider = document.getElementById('reactionYieldSlider');
  const massVal = document.getElementById('monomerMassVal');
  const yieldVal = document.getElementById('reactionYieldVal');
  const theoMass = document.getElementById('theoMassDisplay');
  const actualMass = document.getElementById('actualMassDisplay');

  function updateYieldCalculation() {
    const m = parseFloat(massSlider.value);
    const y = parseFloat(yieldSlider.value);
    massVal.textContent = `${m} kg`;
    yieldVal.textContent = `${y}%`;
    theoMass.textContent = `${m} kg`;
    const actual = Math.round((m * y) / 100);
    actualMass.textContent = `${actual} kg`;
  }

  massSlider.addEventListener('input', updateYieldCalculation);
  yieldSlider.addEventListener('input', updateYieldCalculation);

  function renderTrack(isPolymerized) {
    const data = MONOMERS[currentMonomerKey];
    const unitText = isPolymerized ? data.polymerUnit : data.unit;
    track.innerHTML = `
      <span class="monomer-unit-badge ${isPolymerized ? 'linked' : ''}">${unitText}</span>
      <span class="chain-connector ${isPolymerized ? 'active' : ''}"></span>
      <span class="monomer-unit-badge ${isPolymerized ? 'linked' : ''}">${unitText}</span>
      <span class="chain-connector ${isPolymerized ? 'active' : ''}"></span>
      <span class="monomer-unit-badge ${isPolymerized ? 'linked' : ''}">${unitText}</span>
      <span class="chain-connector ${isPolymerized ? 'active' : ''}"></span>
      <span class="monomer-unit-badge ${isPolymerized ? 'linked' : ''}">${unitText}</span>
    `;
  }

  pills.forEach((p) => {
    p.addEventListener('click', () => {
      soundFX.playClick();
      pills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      currentMonomerKey = p.dataset.monomer;
      eqDisplay.innerHTML = MONOMERS[currentMonomerKey].eq;
      renderKatexIn(eqDisplay);
      renderTrack(false);
      statusText.textContent = `Feedstock loaded: ${MONOMERS[currentMonomerKey].name}. Ready for polymerization.`;
      statusText.style.color = 'var(--text-muted)';
    });
  });

  runBtn.addEventListener('click', () => {
    soundFX.playChime();
    renderTrack(true);
    statusText.textContent = `Polymerization complete! Double bonds opened to link into continuous macromolecular chains.`;
    statusText.style.color = 'var(--emerald-glow)';
  });

  resetBtn.addEventListener('click', () => {
    soundFX.playClick();
    renderTrack(false);
    statusText.textContent = `Reactor purged. Monomer feedstock loaded in original state.`;
    statusText.style.color = 'var(--text-muted)';
  });

  updateYieldCalculation();
}

// ==========================================
// 5. SECTOR 3: 4 POLYMER MATERIALS LAB
// ==========================================
const MATERIALS = {
  plastics: {
    label: 'Plastics',
    force: '30 kN',
    strain: '+55.0%',
    cls: 'plastic-deformed',
    stressDesc: 'Plastic deformation! Chains slip and reshape under heat/pressure, permanently locking the new shape.',
    releasedDesc: 'Shape retained! Material does not bounce back—this permanent malleability is known as plasticity.',
    info: '<strong>Plastics:</strong> Exhibit <strong>plasticity</strong>. Under heat and pressure, they deform and permanently retain the new shape after force is released.'
  },
  fibers: {
    label: 'Fibers',
    force: '45 kN',
    strain: '+120.0%',
    cls: 'fiber-drawn',
    stressDesc: 'Tensile drawing! Unbranched linear macromolecular chains align parallel along the pull axis.',
    releasedDesc: 'Drawn fiber state retained! Long, thin, high-tensile threads ready for textile weaving.',
    info: '<strong>Fibers:</strong> Long, thin, pliable polymer threads with high tensile strength (e.g., natural silk/cotton vs synthetic nylon/polyester).'
  },
  rubber: {
    label: 'Rubber',
    force: '18 kN',
    strain: '+180.0%',
    cls: 'rubber-stretched',
    stressDesc: 'Elastic elongation! Coiled chains uncoil under tensile pull, stretching to nearly triple length.',
    releasedDesc: 'Elastic snap-back! Cross-linked sulfur bridges pull polymer chains immediately back to resting shape.',
    info: '<strong>Rubber:</strong> Characterized by high <strong>elasticity</strong>. It deforms under external force and instantly snaps back to its original shape when released.'
  },
  composite: {
    label: 'Composite',
    force: '95 kN',
    strain: '+1.5%',
    cls: 'composite-loaded',
    stressDesc: 'High-strength load bearing! High-modulus reinforcing fibers bear extreme tensile stress while matrix protects.',
    releasedDesc: 'Zero permanent deformation! Near-perfect structural recovery with outstanding stiffness-to-weight ratio.',
    info: '<strong>Composites:</strong> Structural synergy of a <strong>reinforcement material</strong> (glass/carbon fibers) embedded in a <strong>matrix polymer</strong> (e.g., epoxy, PE).'
  }
};

let currentMatKey = 'plastics';
let isStressApplied = false;

function initStressSimulator() {
  const pills = document.querySelectorAll('[data-mat]');
  const sampleBar = document.getElementById('materialSampleBar');
  const forceReadout = document.getElementById('forceReadout');
  const strainReadout = document.getElementById('strainReadout');
  const behaviorReadout = document.getElementById('behaviorReadout');
  const feedback = document.getElementById('stressBehaviorFeedback');
  const applyBtn = document.getElementById('applyStressBtn');
  const releaseBtn = document.getElementById('releaseStressBtn');

  function resetSampleBar() {
    isStressApplied = false;
    sampleBar.className = 'material-sample-bar';
    sampleBar.textContent = MATERIALS[currentMatKey].label;
    forceReadout.textContent = '0 kN';
    strainReadout.textContent = '0.0%';
    behaviorReadout.textContent = 'Resting State';
    behaviorReadout.style.color = 'var(--amber-glow)';
  }

  pills.forEach((p) => {
    p.addEventListener('click', () => {
      soundFX.playClick();
      pills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      currentMatKey = p.dataset.mat;
      resetSampleBar();
      feedback.innerHTML = `<span class="callout-icon">📋</span><div>${MATERIALS[currentMatKey].info}</div>`;
    });
  });

  applyBtn.addEventListener('click', () => {
    soundFX.playChime();
    isStressApplied = true;
    const data = MATERIALS[currentMatKey];
    sampleBar.className = `material-sample-bar ${data.cls}`;
    forceReadout.textContent = data.force;
    strainReadout.textContent = data.strain;
    behaviorReadout.textContent = data.stressDesc;
    behaviorReadout.style.color = 'var(--cyan-glow)';
  });

  releaseBtn.addEventListener('click', () => {
    if (!isStressApplied) return;
    const data = MATERIALS[currentMatKey];
    if (currentMatKey === 'rubber') {
      soundFX.playChime();
      // Snaps back immediately!
      sampleBar.className = 'material-sample-bar';
      forceReadout.textContent = '0 kN';
      strainReadout.textContent = '0.0%';
      behaviorReadout.textContent = data.releasedDesc;
      behaviorReadout.style.color = 'var(--emerald-glow)';
    } else if (currentMatKey === 'composite') {
      soundFX.playClick();
      sampleBar.className = 'material-sample-bar';
      forceReadout.textContent = '0 kN';
      strainReadout.textContent = '0.0%';
      behaviorReadout.textContent = data.releasedDesc;
      behaviorReadout.style.color = 'var(--emerald-glow)';
    } else {
      // Plastics and fibers retain their deformed shape!
      soundFX.playClick();
      forceReadout.textContent = '0 kN';
      behaviorReadout.textContent = data.releasedDesc;
      behaviorReadout.style.color = 'var(--amber-glow)';
    }
  });
}

// ==========================================
// 6. SECTOR 4: 5R PRINCIPLE EXPLORER
// ==========================================
const R_DATA = {
  renew: {
    title: '1. Renew (Bio-Based & Renewable)',
    badge: 'Alternative Materials',
    desc: 'Replace fossil petroleum-based plastics with bio-based, compostable polymers derived from renewable biomass such as corn starch, sugarcane, or cassava.',
    action: '<strong>Cadet Action:</strong> Choose biodegradable PLA starch food containers and natural paper/fabric wraps instead of conventional PE films.'
  },
  refuse: {
    title: '2. Refuse (Say NO to Single-Use)',
    badge: 'Source Prevention',
    desc: 'Actively refuse unnecessary disposable plastics such as single-use plastic bags, plastic drinking straws, disposable cutlery, and extra packaging.',
    action: '<strong>Cadet Action:</strong> Bring your own reusable canvas tote bag to stores and carry a stainless-steel water bottle and straw.'
  },
  reduce: {
    title: '3. Reduce (Minimize Consumption)',
    badge: 'Usage Conservation',
    desc: 'Minimize overall plastic consumption by choosing products with minimal packaging, buying items in bulk, and avoiding over-packaged consumer goods.',
    action: '<strong>Cadet Action:</strong> Buy dry foods in bulk dispensers, purchase concentrated cleaning refills, and avoid individually wrapped treats.'
  },
  reuse: {
    title: '4. Reuse (Repurpose & Extend Life)',
    badge: 'Product Longevity',
    desc: 'Clean, preserve, and repurpose plastic containers, bottles, boxes, and bags multiple times before considering them as waste.',
    action: '<strong>Cadet Action:</strong> Wash sturdy takeout containers for pantry storage, turn used plastic bottles into plant pots, and reuse carry bags.'
  },
  recycle: {
    title: '5. Recycle (Sort & Re-Process)',
    badge: 'Circular Economy',
    desc: 'Clean and sort recyclable plastics (PET #1, HDPE #2, PP #5) into dedicated municipal bins so factories can melt and reprocess them into new materials.',
    action: '<strong>Cadet Action:</strong> Rinse containers clean, check resin identification codes on the base, and separate plastics into community recycling stations.'
  }
};

function init5RExplorer() {
  const buttons = document.querySelectorAll('[data-r]');
  const titleEl = document.getElementById('rTitleDisplay');
  const badgeEl = document.getElementById('rBadgeDisplay');
  const descEl = document.getElementById('rDescDisplay');
  const actionEl = document.getElementById('rActionDisplay');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.playClick();
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.r;
      const data = R_DATA[key];
      titleEl.textContent = data.title;
      badgeEl.textContent = data.badge;
      descEl.textContent = data.desc;
      actionEl.innerHTML = data.action;
    });
  });
}

// ==========================================
// 7. SECTOR 5: FLIGHT READINESS QUICK QUIZ
// ==========================================
const QUIZ_QUESTIONS = [
  {
    q: 'By chemical definition, what is a polymer?',
    options: [
      { id: 'A', text: 'A small molecule of low molecular mass' },
      { id: 'B', text: 'An inorganic salt dissolved in sea water' },
      { id: 'C', text: 'A giant molecule of many repeating units' },
      { id: 'D', text: 'A simple hydrocarbon gas like methane' }
    ],
    correct: 'C',
    exp: 'Polymers are compounds of very large molecular mass composed of many repeating units linked chemically.'
  },
  {
    q: 'Which monomer undergoes addition polymerization to manufacture polyethylene (PE)?',
    options: [
      { id: 'A', text: 'Ethylene ($\\text{CH}_2=\\text{CH}_2$)' },
      { id: 'B', text: 'Methane ($\\text{CH}_4$)' },
      { id: 'C', text: 'Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)' },
      { id: 'D', text: 'Acetic acid ($\\text{CH}_3\\text{COOH}$)' }
    ],
    correct: 'A',
    exp: 'Polyethylene (PE) is produced by addition polymerization of ethylene: $n\\text{CH}_2=\\text{CH}_2 \\to (-\\text{CH}_2-\\text{CH}_2-)_n$.'
  },
  {
    q: 'Which polymer features a cross-linked 3D spatial network structure?',
    options: [
      { id: 'A', text: 'Amylose in starch' },
      { id: 'B', text: 'Polyethylene film' },
      { id: 'C', text: 'Vulcanized rubber' },
      { id: 'D', text: 'Natural silk fiber' }
    ],
    correct: 'C',
    exp: 'Vulcanized rubber and bakelite contain 3D spatial networks with covalent cross-link bridges between polymer chains.'
  },
  {
    q: 'Which mechanical characteristic primarily distinguishes rubber from ordinary plastics?',
    options: [
      { id: 'A', text: 'High electrical conductivity' },
      { id: 'B', text: 'High solubility in cold water' },
      { id: 'C', text: 'Snapping back after stretching' },
      { id: 'D', text: 'Melting instantly at zero degrees' }
    ],
    correct: 'C',
    exp: 'Rubber possesses high elasticity: when stretched, it returns quickly and completely to its original shape upon release.'
  },
  {
    q: 'If 500 kg of ethylene is polymerized with a 90% reaction yield, what mass of PE is obtained?',
    options: [
      { id: 'A', text: '400 kg' },
      { id: 'B', text: '450 kg' },
      { id: 'C', text: '500 kg' },
      { id: 'D', text: '550 kg' }
    ],
    correct: 'B',
    exp: '$$m_{\\text{PE}} = m_{\\text{monomer}} \\times \\frac{H}{100} = 500 \\times \\frac{90}{100} = 450\\text{ kg}$$.'
  },
  {
    q: 'Under the 5R environmental principles, which action directly exemplifies "Refuse"?',
    options: [
      { id: 'A', text: 'Repurposing a plastic bottle as a pot' },
      { id: 'B', text: 'Turning down single-use plastic straws' },
      { id: 'C', text: 'Melting collected bottles into park benches' },
      { id: 'D', text: 'Synthesizing polymer from corn starch' }
    ],
    correct: 'B',
    exp: '"Refuse" means actively saying NO to single-use disposable items (like plastic straws or bags) at the point of consumption.'
  }
];

function initQuiz() {
  const container = document.getElementById('quizContainer');
  const scoreBadge = document.getElementById('quizScoreBadge');
  if (!container) return;

  let score = 0;
  const answered = new Set();

  QUIZ_QUESTIONS.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'quiz-card';
    card.innerHTML = `
      <div class="quiz-header">
        <span class="quiz-badge">Flight Check ${idx + 1} / ${QUIZ_QUESTIONS.length}</span>
      </div>
      <div style="font-weight:600; color:#f8fafc; font-size:0.95rem;">${item.q}</div>
      <div class="quiz-options">
        ${item.options
          .map(
            (opt) => `
          <button class="option-btn" data-id="${opt.id}">
            <span class="option-letter">${opt.id}</span>
            <span>${opt.text}</span>
          </button>`
          )
          .join('')}
      </div>
      <div class="quiz-explanation">${item.exp}</div>
    `;

    const btns = card.querySelectorAll('.option-btn');
    const expBox = card.querySelector('.quiz-explanation');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered.has(idx)) return;
        answered.add(idx);
        const chosen = btn.dataset.id;
        btns.forEach((b) => (b.disabled = true));

        if (chosen === item.correct) {
          btn.classList.add('selected-correct');
          card.classList.add('answered-correct');
          score++;
          soundFX.playChime();
        } else {
          btn.classList.add('selected-wrong');
          card.classList.add('answered-wrong');
          const rightBtn = card.querySelector(`[data-id="${item.correct}"]`);
          if (rightBtn) rightBtn.classList.add('selected-correct');
          soundFX.playBuzzer();
        }

        scoreBadge.textContent = `Score: ${score} / ${QUIZ_QUESTIONS.length}`;
        expBox.classList.add('show');
        renderKatexIn(expBox);

        if (score === QUIZ_QUESTIONS.length) {
          launchConfetti();
        }
      });
    });

    container.appendChild(card);
    renderKatexIn(card);
  });
}

function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    w: 7 + Math.random() * 6,
    h: 7 + Math.random() * 6,
    c: ['#38bdf8', '#34d399', '#fbbf24', '#a855f7', '#f43f5e'][Math.floor(Math.random() * 5)],
    vy: 2.5 + Math.random() * 4,
    vx: (Math.random() - 0.5) * 2
  }));
  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x, p.y, p.w, p.h);
    });
    if (++frames < 180) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

// ==========================================
// 8. NAVIGATION & INITIALIZATION
// ==========================================
function initNavigation() {
  const tabs = document.querySelectorAll('.nav-tab');
  const panes = document.querySelectorAll('.sector-pane');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      soundFX.playClick();
      tabs.forEach((t) => t.classList.remove('active'));
      panes.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.sector);
      if (target) target.classList.add('active');
    });
  });

  const soundBtn = document.getElementById('soundToggleBtn');
  const soundIcon = document.getElementById('soundIcon');
  soundBtn.addEventListener('click', () => {
    soundFX.muted = !soundFX.muted;
    soundIcon.textContent = soundFX.muted ? '🔇' : '🔊';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNavigation();
  initMolecule3D();
  initModelControls();
  initReactorLab();
  initStressSimulator();
  init5RExplorer();
  initQuiz();
  renderKatexIn(document.body);
});
