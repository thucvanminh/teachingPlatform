/**
 * ORBITAL BIO-LAB: Biomolecules & Polymers (Lessons 28-32)
 * Uses window.ChemLabCore for starfield, tabs, 3D viewer, and quiz.
 */
document.addEventListener('DOMContentLoaded', () => {
  const Core = window.ChemLabCore;
  if (!Core) return;

  const sfx = new Core.SpaceSoundFX();
  const soundBtn = document.getElementById('soundToggleBtn');
  const soundIcon = document.getElementById('soundIcon');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      const enabled = sfx.toggle();
      if (soundIcon) soundIcon.textContent = enabled ? '🔊' : '🔇';
    });
  }

  Core.initStarfield();
  Core.initSectorNavigation((sectorId) => {
    if (sectorId === 'sector1' && orbital) setTimeout(() => orbital.resize(), 60);
  }, sfx);

  const orbital = Core.createOrbitalScene('molecule3dCanvasContainer');
  const MODELS = {
    glucose: {
      title: 'Glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$)',
      desc: 'Hexagonal ring fuel molecule for cellular respiration.',
      mass: 'M = 180 g/mol',
      label: 'Glucose Ring',
      draw: (sceneApi) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const x = 1.8 * Math.cos(a), z = 1.8 * Math.sin(a), y = (i % 2 === 0 ? 0.22 : -0.22);
          pts.push(sceneApi.addAtom(x, y, z, i === 5 ? 0xf43f5e : 0x38bdf8, i === 5 ? 0.42 : 0.36));
        }
        for (let i = 0; i < 6; i++) sceneApi.addBond(pts[i], pts[(i + 1) % 6], 0.09);
      }
    },
    lipid: {
      title: 'Lipid (Triglyceride)',
      desc: 'Glycerol backbone linked to three long fatty acid chains.',
      mass: 'Ester Structure',
      label: 'Triglyceride',
      draw: (sceneApi) => {
        for (let row = -1; row <= 1; row++) {
          let prev = sceneApi.addAtom(-2.0, row * 0.95, 0, 0xfbbf24, 0.34);
          for (let k = 1; k <= 5; k++) {
            const cur = sceneApi.addAtom(-2.0 + k * 0.8, row * 0.95 + (k % 2 === 0 ? 0.18 : -0.18), 0, 0x34d399, 0.25);
            sceneApi.addBond(prev, cur, 0.08);
            prev = cur;
          }
        }
      }
    },
    polymer: {
      title: 'Polyethylene $(-\\text{CH}_2-\\text{CH}_2-)_n$',
      desc: 'Long macromolecular chain formed from ethylene monomers.',
      mass: 'M = 28n g/mol',
      label: 'PE Chain',
      draw: (sceneApi) => {
        let prev = null;
        for (let i = -3; i <= 3; i++) {
          const cur = sceneApi.addAtom(i * 0.85, i % 2 === 0 ? 0.32 : -0.32, 0, 0xa855f7, 0.34);
          if (prev) sceneApi.addBond(prev, cur, 0.09);
          prev = cur;
        }
      }
    }
  };

  function loadModel(key) {
    const m = MODELS[key];
    if (!m || !orbital) return;
    orbital.clearGroup();
    m.draw(orbital);
    const titleEl = document.getElementById('moleculeTitle');
    const descEl = document.getElementById('moleculeFormulaDesc');
    const massEl = document.getElementById('moleculeMassBadge');
    const labelEl = document.getElementById('currentModelLabel');
    if (titleEl) { titleEl.innerHTML = m.title; Core.renderKatexIn(titleEl); }
    if (descEl) descEl.textContent = m.desc;
    if (massEl) massEl.textContent = m.mass;
    if (labelEl) labelEl.textContent = m.label;
  }

  document.querySelectorAll('#modelActionsContainer [data-model]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playClick();
      document.querySelectorAll('#modelActionsContainer [data-model]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      loadModel(btn.dataset.model);
    });
  });

  const rotateBtn = document.getElementById('toggle3dRotateBtn');
  let rotating = true;
  if (rotateBtn && orbital) {
    rotateBtn.addEventListener('click', () => {
      sfx.playClick();
      rotating = orbital.setAutoRotate(!rotating);
      rotateBtn.classList.toggle('active', rotating);
    });
  }
  loadModel('glucose');

  const SIM_DATA = {
    silver: {
      title: 'Silver Mirror Reaction (Glucose)',
      eq: '$$\\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{Ag}_2\\text{O} \\xrightarrow{\\text{NH}_3, t^\\circ} \\text{C}_6\\text{H}_{12}\\text{O}_7 + 2\\text{Ag}\\downarrow$$',
      obs: 'Observation: A bright metallic silver mirror coats the test tube.'
    },
    iodine: {
      title: 'Iodine Starch Test',
      eq: '$$\\text{Starch} + \\text{I}_2 \\longrightarrow \\text{Deep Blue Complex}$$',
      obs: 'Observation: Solution turns deep blue-violet; cellulose shows no color.'
    },
    saponify: {
      title: 'Saponification (Soap Making)',
      eq: '$$(\\text{RCOO})_3\\text{C}_3\\text{H}_5 + 3\\text{NaOH} \\xrightarrow{t^\\circ} \\text{C}_3\\text{H}_5(\\text{OH})_3 + 3\\text{RCOONa}$$',
      obs: 'Observation: Produces glycerol and sodium salts of fatty acids (soap).'
    },
    protein: {
      title: 'Protein Coagulation & Burning',
      eq: '$$\\text{Protein} \\xrightarrow{\\text{Heat / Acid}} \\text{Coagulated Solid}$$',
      obs: 'Observation: Egg white turns solid white; burning gives a burnt horn odor.'
    },
    polymer: {
      title: 'Polymerization of Ethylene',
      eq: '$$n\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ, p, \\text{cat}} (-\\text{CH}_2-\\text{CH}_2-)_n$$',
      obs: 'Observation: Double bonds open to form a long polyethylene (PE) chain.'
    }
  };

  const simOut = document.getElementById('simOutput');
  const simBtns = document.querySelectorAll('#simBtnGroup .tool-btn');
  function renderSim(key) {
    const d = SIM_DATA[key];
    if (!d || !simOut) return;
    simOut.innerHTML = `<strong>${d.title}</strong>${d.eq}<p style="margin-top:6px;">${d.obs}</p>`;
    Core.renderKatexIn(simOut);
  }
  simBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playClick();
      simBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderSim(btn.dataset.sim);
    });
  });
  renderSim('silver');

  const QUIZ_QUESTIONS = [
    {
      q: '1. Heating a lipid with $\\text{NaOH}$ solution produces glycerol and:',
      options: [
        { id: 'A', text: 'Glucose' },
        { id: 'B', text: 'Soap ($\\text{RCOONa}$)' },
        { id: 'C', text: 'Ethanol' },
        { id: 'D', text: 'Amino acid' }
      ],
      correct: 'B',
      exp: 'Saponification of $(\\text{RCOO})_3\\text{C}_3\\text{H}_5$ with $\\text{NaOH}$ yields glycerol and soap.'
    },
    {
      q: '2. Fermentation of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) with enzymes produces $\\text{CO}_2$ and:',
      options: [
        { id: 'A', text: 'Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)' },
        { id: 'B', text: 'Acetic acid' },
        { id: 'C', text: 'Saccharose' },
        { id: 'D', text: 'Polyethylene' }
      ],
      correct: 'A',
      exp: '$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2\\uparrow$.'
    },
    {
      q: '3. Which reagent distinguishes starch from cellulose?',
      options: [
        { id: 'A', text: '$\\text{NaOH}$' },
        { id: 'B', text: '$\\text{H}_2\\text{O}$' },
        { id: 'C', text: 'Iodine ($\\text{I}_2$)' },
        { id: 'D', text: '$\\text{NaCl}$' }
      ],
      correct: 'C',
      exp: 'Starch turns deep blue with $\\text{I}_2$, whereas cellulose does not.'
    },
    {
      q: '4. Burning a natural protein fiber (such as wool or silk) produces:',
      options: [
        { id: 'A', text: 'No odor' },
        { id: 'B', text: 'A sweet caramel odor' },
        { id: 'C', text: 'A burnt horn/hair odor' },
        { id: 'D', text: 'A green flame' }
      ],
      correct: 'C',
      exp: 'Proteins contain nitrogen and sulfur, giving a distinct burnt horn/hair odor.'
    },
    {
      q: '5. Which of the following is a synthetic polymer?',
      options: [
        { id: 'A', text: 'Polyvinyl chloride (PVC)' },
        { id: 'B', text: 'Starch' },
        { id: 'C', text: 'Cellulose' },
        { id: 'D', text: 'Protein' }
      ],
      correct: 'A',
      exp: 'PVC is synthesized from vinyl chloride monomers; starch, cellulose, and protein are natural.'
    }
  ];

  Core.initChemQuiz(QUIZ_QUESTIONS, {
    containerId: 'quizContainer',
    scoreBadgeId: 'quizScoreBadge',
    soundFX: sfx
  });
  Core.renderKatexIn(document.body);
});
