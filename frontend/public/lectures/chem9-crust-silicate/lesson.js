/**
 * ORBITAL CHEM 9 - LESSONS 33 & 34: EARTH'S CRUST & SILICATE INDUSTRY
 * Interactive Web Studio for Keithley Lake (Astronaut Cadet Thiện)
 */

const CRUST_ELEMENTS = [
  { symbol: 'O', name: 'Oxygen', pct: '46.10%', role: 'Oxides & silicates' },
  { symbol: 'Si', name: 'Silicon', pct: '28.20%', role: 'Quartz, sand & semiconductors' },
  { symbol: 'Al', name: 'Aluminum', pct: '8.23%', role: 'Bauxite ore (Al2O3)' },
  { symbol: 'Fe', name: 'Iron', pct: '5.63%', role: 'Hematite & magnetite ores' },
  { symbol: 'Ca', name: 'Calcium', pct: '4.15%', role: 'Limestone (CaCO3) & gypsum' },
  { symbol: 'Na', name: 'Sodium', pct: '2.36%', role: 'Halite & soda ash' },
  { symbol: 'Mg', name: 'Magnesium', pct: '2.33%', role: 'Dolomite & silicate minerals' },
  { symbol: 'K', name: 'Potassium', pct: '2.09%', role: 'Feldspar & potash' }
];

const KILN_STAGES = {
  calcination: {
    title: 'Stage 1: Limestone Calcination (~900°C)',
    eq: '$$\\text{CaCO}_3 \\xrightarrow{t^\\circ} \\text{CaO} + \\text{CO}_2\\uparrow$$',
    desc: 'Limestone (calcium carbonate) decomposes at high temperature into quicklime (CaO) and carbon dioxide gas.'
  },
  slaking: {
    title: 'Stage 2: Slaking Quicklime (Exothermic)',
    eq: '$$\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2$$',
    desc: 'Quicklime reacts vigorously with water, releasing heat to form slaked lime, used in mortar and neutralizing acidic soil.'
  },
  slag: {
    title: 'Stage 3: Silicate Slag Formation',
    eq: '$$\\text{CaO} + \\text{SiO}_2 \\xrightarrow{t^\\circ} \\text{CaSiO}_3$$',
    desc: 'At furnace temperatures, basic oxide CaO combines with acidic oxide SiO2 to form molten calcium silicate slag.'
  }
};

const QUIZ_QUESTIONS = [
  {
    q: 'Which two elements together make up nearly 75% of Earth\'s crust by mass?',
    options: [
      { id: 'A', text: 'Iron (Fe) and Aluminum (Al)' },
      { id: 'B', text: 'Oxygen (O) and Silicon (Si)' },
      { id: 'C', text: 'Calcium (Ca) and Sodium (Na)' },
      { id: 'D', text: 'Magnesium (Mg) and Potassium (K)' }
    ],
    correct: 'B',
    exp: 'Oxygen (46.10%) and Silicon (28.20%) are the two most abundant elements in Earth\'s crust.'
  },
  {
    q: 'What are the products when limestone ($\\text{CaCO}_3$) is strongly heated in a kiln?',
    options: [
      { id: 'A', text: '$\\text{Ca(OH)}_2$ and $\\text{H}_2$' },
      { id: 'B', text: '$\\text{CaSiO}_3$ and $\\text{O}_2$' },
      { id: 'C', text: '$\\text{CaO}$ and $\\text{CO}_2$' },
      { id: 'D', text: '$\\text{Ca}$ and $\\text{CO}$' }
    ],
    correct: 'C',
    exp: 'Thermal decomposition of limestone: $\\text{CaCO}_3 \\xrightarrow{t^\\circ} \\text{CaO} + \\text{CO}_2\\uparrow$.'
  },
  {
    q: 'Why is gypsum ($\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O}$) ground together with clinker during cement production?',
    options: [
      { id: 'A', text: 'To give cement a bright white color' },
      { id: 'B', text: 'To regulate and slow down the setting time of cement' },
      { id: 'C', text: 'To lower the melting point of quartz sand' },
      { id: 'D', text: 'To release carbon dioxide gas' }
    ],
    correct: 'B',
    exp: 'Gypsum is added to clinker to control the hardening (setting) rate so builders have time to work with concrete.'
  },
  {
    q: 'Which high-purity material extracted from quartz sand ($\\text{SiO}_2$) is essential for computer microchips and solar cells?',
    options: [
      { id: 'A', text: 'Pure crystalline silicon ($\\text{Si}$)' },
      { id: 'B', text: 'Quicklime ($\\text{CaO}$)' },
      { id: 'C', text: 'Sodium carbonate ($\\text{Na}_2\\text{CO}_3$)' },
      { id: 'D', text: 'Aluminum oxide ($\\text{Al}_2\\text{O}_3$)' }
    ],
    correct: 'A',
    exp: 'Ultra-pure silicon is a semiconductor used in microelectronics and photovoltaic solar panels.'
  },
  {
    q: 'Which reaction represents the formation of sodium silicate during glass manufacturing?',
    options: [
      { id: 'A', text: '$\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2$' },
      { id: 'B', text: '$\\text{Na}_2\\text{CO}_3 + \\text{SiO}_2 \\xrightarrow{t^\\circ} \\text{Na}_2\\text{SiO}_3 + \\text{CO}_2\\uparrow$' },
      { id: 'C', text: '$\\text{CaCO}_3 \\xrightarrow{t^\\circ} \\text{CaO} + \\text{CO}_2\\uparrow$' },
      { id: 'D', text: '$2\\text{Al}_2\\text{O}_3 \\rightarrow 4\\text{Al} + 3\\text{O}_2$' }
    ],
    correct: 'B',
    exp: 'Soda ash ($\\text{Na}_2\\text{CO}_3$) reacts with silica sand ($\\text{SiO}_2$) at high temperature to form $\\text{Na}_2\\text{SiO}_3$.'
  }
];

function renderCrustTable() {
  const container = document.getElementById('crustElementsTable');
  if (!container) return;
  const rows = CRUST_ELEMENTS.map((el) => `
    <tr>
      <td><strong>${el.symbol}</strong> (${el.name})</td>
      <td><span class="tag cyan">${el.pct}</span></td>
      <td>${el.role}</td>
    </tr>`).join('');
  container.innerHTML = `
    <table style="width:100%; border-collapse:collapse; font-size:0.88rem;">
      <thead>
        <tr style="border-bottom:1px solid rgba(148,163,184,0.25); text-align:left; color:#94a3b8;">
          <th style="padding:6px 4px;">Element</th>
          <th style="padding:6px 4px;">Mass %</th>
          <th style="padding:6px 4px;">Primary Form / Use</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function initKilnSimulator(soundFX) {
  const btns = document.querySelectorAll('#kilnStageButtons .tool-btn');
  const output = document.getElementById('kilnSimOutput');
  if (!output) return;

  function renderStage(key) {
    const stage = KILN_STAGES[key] || KILN_STAGES.calcination;
    output.innerHTML = `<strong>${stage.title}</strong><br>${stage.eq}<br><span>${stage.desc}</span>`;
    if (window.ChemLabCore) window.ChemLabCore.renderKatexIn(output);
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (soundFX) soundFX.playClick();
      btns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderStage(btn.dataset.stage);
    });
  });
  renderStage('calcination');
}

function buildMolecule(sceneCtrl, modelKey) {
  if (!sceneCtrl) return;
  sceneCtrl.clearGroup();
  const titleEl = document.getElementById('moleculeTitle');
  const massEl = document.getElementById('moleculeMassBadge');
  const descEl = document.getElementById('moleculeFormulaDesc');
  const labelEl = document.getElementById('currentModelLabel');

  if (modelKey === 'caco3') {
    const ca = sceneCtrl.addAtom(-2.0, 0, 0, 0x34d399, 0.55);
    const c = sceneCtrl.addAtom(0.5, 0, 0, 0x64748b, 0.42);
    const o1 = sceneCtrl.addAtom(0.5, 1.35, 0, 0xf43f5e, 0.38);
    const o2 = sceneCtrl.addAtom(1.65, -0.7, 0.4, 0xf43f5e, 0.38);
    const o3 = sceneCtrl.addAtom(1.65, -0.7, -0.4, 0xf43f5e, 0.38);
    sceneCtrl.addBond(c, o1, 0.09); sceneCtrl.addBond(c, o2, 0.09); sceneCtrl.addBond(c, o3, 0.09);
    sceneCtrl.addBond(ca, c, 0.05, 0x94a3b8);
    if (titleEl) titleEl.textContent = 'Calcium Carbonate (CaCO3)';
    if (massEl) massEl.textContent = 'M = 100 g/mol';
    if (descEl) descEl.textContent = 'Ionic crystal of Ca2+ and trigonal planar CO3(2-) carbonate ions; main component of limestone.';
    if (labelEl) labelEl.textContent = 'Model: CaCO3';
  } else if (modelKey === 'cao') {
    const ca = sceneCtrl.addAtom(-1.1, 0, 0, 0x34d399, 0.58);
    const o = sceneCtrl.addAtom(1.1, 0, 0, 0xf43f5e, 0.44);
    sceneCtrl.addBond(ca, o, 0.12, 0x94a3b8);
    if (titleEl) titleEl.textContent = 'Calcium Oxide / Quicklime (CaO)';
    if (massEl) massEl.textContent = 'M = 56 g/mol';
    if (descEl) descEl.textContent = 'Basic oxide produced by heating limestone; reacts vigorously with water to form Ca(OH)2.';
    if (labelEl) labelEl.textContent = 'Model: CaO';
  } else {
    const si = sceneCtrl.addAtom(0, 0, 0, 0x38bdf8, 0.52);
    const coords = [[1.2, 1.2, 1.2], [-1.2, -1.2, 1.2], [-1.2, 1.2, -1.2], [1.2, -1.2, -1.2]];
    coords.forEach(([x, y, z]) => {
      const o = sceneCtrl.addAtom(x, y, z, 0xf43f5e, 0.36);
      sceneCtrl.addBond(si, o, 0.09);
    });
    if (titleEl) titleEl.textContent = 'Silicon Dioxide (SiO2)';
    if (massEl) massEl.textContent = 'M = 60 g/mol';
    if (descEl) descEl.textContent = 'Tetrahedral silicate unit: each silicon atom bonds to oxygen atoms, forming quartz and sand.';
    if (labelEl) labelEl.textContent = 'Model: SiO2';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const core = window.ChemLabCore;
  if (!core) return;
  const soundFX = new core.SpaceSoundFX();
  soundFX.bindSoundToggle();
  core.initStarfield();
  core.initSectorNavigation(() => {
    if (sceneCtrl) sceneCtrl.resize();
  }, soundFX);

  renderCrustTable();
  initKilnSimulator(soundFX);
  core.initChemQuiz(QUIZ_QUESTIONS, { soundFX });

  const sceneCtrl = core.createOrbitalScene('molecule3dCanvasContainer');
  buildMolecule(sceneCtrl, 'sio2');

  const modelBtns = document.querySelectorAll('#modelActionsContainer .tool-btn[data-model]');
  modelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      soundFX.playClick();
      modelBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      buildMolecule(sceneCtrl, btn.dataset.model);
    });
  });

  const rotateBtn = document.getElementById('toggle3dRotateBtn');
  if (rotateBtn && sceneCtrl) {
    let rotating = true;
    rotateBtn.addEventListener('click', () => {
      rotating = sceneCtrl.setAutoRotate(!rotating);
      rotateBtn.classList.toggle('active', rotating);
    });
  }

  core.renderKatexIn(document.body);
});
