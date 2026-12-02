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

  const HARD_QUIZ_QUESTIONS = [
    {
      q: '1. Complete saponification of $44.5\\text{ g}$ of pure triglyceride $(\\text{C}_{17}\\text{H}_{35}\\text{COO})_3\\text{C}_3\\text{H}_5$ ($M=890$) with excess $\\text{NaOH}$ yields what mass of soap $\\text{C}_{17}\\text{H}_{35}\\text{COONa}$ ($M=306$) and glycerol ($M=92$)?',
      options: [
        { id: 'A', text: '$45.9\\text{ g}$ soap and $4.6\\text{ g}$ glycerol' },
        { id: 'B', text: '$30.6\\text{ g}$ soap and $9.2\\text{ g}$ glycerol' },
        { id: 'C', text: '$45.9\\text{ g}$ soap and $9.2\\text{ g}$ glycerol' },
        { id: 'D', text: '$15.3\\text{ g}$ soap and $4.6\\text{ g}$ glycerol' }
      ],
      correct: 'A',
      exp: '$n_{\\text{lipid}} = 44.5 / 890 = 0.05\\text{ mol}$. $m_{\\text{soap}} = 0.15 \\times 306 = 45.9\\text{ g}$; $m_{\\text{glycerol}} = 0.05 \\times 92 = 4.6\\text{ g}$.'
    },
    {
      q: '2. Saponify $17.8\\text{ g}$ of $(\\text{C}_{17}\\text{H}_{35}\\text{COO})_3\\text{C}_3\\text{H}_5$ ($M=890$) with $100\\text{ mL}$ of $1\\text{ M}$ $\\text{NaOH}$, then evaporate to dryness (removing water and glycerol). What is the mass of the remaining dry solid (soap + excess $\\text{NaOH}$)?',
      options: [
        { id: 'A', text: '$18.36\\text{ g}$' },
        { id: 'B', text: '$19.96\\text{ g}$' },
        { id: 'C', text: '$21.80\\text{ g}$' },
        { id: 'D', text: '$20.20\\text{ g}$' }
      ],
      correct: 'B',
      exp: '$n_{\\text{lipid}} = 0.02\\text{ mol} \\Rightarrow n_{\\text{NaOH reacted}} = 0.06\\text{ mol}$, $n_{\\text{NaOH excess}} = 0.04\\text{ mol}$ ($1.60\\text{ g}$). $m_{\\text{soap}} = 0.06 \\times 306 = 18.36\\text{ g}$. Total $= 18.36 + 1.60 = 19.96\\text{ g}$.'
    },
    {
      q: '3. A $36\\text{ g}$ sample of impure glucose ($25\\%$ inert impurities) undergoes the silver mirror reaction with excess $\\text{AgNO}_3/\\text{NH}_3$ at $80\\%$ yield. Calculate the mass of $\\text{Ag}$ formed.',
      options: [
        { id: 'A', text: '$32.40\\text{ g}$' },
        { id: 'B', text: '$21.60\\text{ g}$' },
        { id: 'C', text: '$25.92\\text{ g}$' },
        { id: 'D', text: '$28.80\\text{ g}$' }
      ],
      correct: 'C',
      exp: '$m_{\\text{glucose}} = 36 \\times 0.75 = 27\\text{ g}$ ($0.15\\text{ mol}$). $n_{\\text{Ag}} = 2 \\times 0.15 \\times 0.80 = 0.24\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 0.24 \\times 108 = 25.92\\text{ g}$.'
    },
    {
      q: '4. Ferment $m\\text{ g}$ of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) with $75\\%$ yield. All $\\text{CO}_2$ gas evolved is absorbed into excess $\\text{Ca(OH)}_2$, forming $30\\text{ g}$ of $\\text{CaCO}_3$ precipitate. Find $m$.',
      options: [
        { id: 'A', text: '$27.0\\text{ g}$' },
        { id: 'B', text: '$45.0\\text{ g}$' },
        { id: 'C', text: '$54.0\\text{ g}$' },
        { id: 'D', text: '$36.0\\text{ g}$' }
      ],
      correct: 'D',
      exp: '$n_{\\text{CO}_2} = n_{\\text{CaCO}_3} = 0.30\\text{ mol} \\Rightarrow n_{\\text{glucose reacted}} = 0.15\\text{ mol}$. Initial $n_{\\text{glucose}} = 0.15 / 0.75 = 0.20\\text{ mol} \\Rightarrow m = 0.20 \\times 180 = 36.0\\text{ g}$.'
    },
    {
      q: '5. Hydrolyze $34.2\\text{ g}$ of saccharose ($M=342$) in acid at $90\\%$ yield, neutralize, and react the entire mixture with excess $\\text{AgNO}_3/\\text{NH}_3$ (both glucose and fructose give $2\\text{Ag}$). Find $m_{\\text{Ag}}$.',
      options: [
        { id: 'A', text: '$38.88\\text{ g}$' },
        { id: 'B', text: '$19.44\\text{ g}$' },
        { id: 'C', text: '$43.20\\text{ g}$' },
        { id: 'D', text: '$21.60\\text{ g}$' }
      ],
      correct: 'A',
      exp: '$n_{\\text{sac}} = 0.10\\text{ mol} \\Rightarrow 0.09\\text{ mol}$ hydrolyzed $\\Rightarrow 0.09\\text{ mol}$ glucose $+ 0.09\\text{ mol}$ fructose $= 0.18\\text{ mol}$ reducing sugars $\\Rightarrow n_{\\text{Ag}} = 0.36\\text{ mol} \\Rightarrow m_{\\text{Ag}} = 38.88\\text{ g}$.'
    },
    {
      q: '6. From $1\\text{ ton}$ ($1000\\text{ kg}$) of rice containing $81\\%$ starch, ethanol is produced via hydrolysis ($80\\%$ yield) and fermentation ($75\\%$ yield). Calculate the mass of ethanol ($M=46$) obtained.',
      options: [
        { id: 'A', text: '$460\\text{ kg}$' },
        { id: 'B', text: '$276\\text{ kg}$' },
        { id: 'C', text: '$345\\text{ kg}$' },
        { id: 'D', text: '$230\\text{ kg}$' }
      ],
      correct: 'B',
      exp: '$m_{\\text{starch}} = 810\\text{ kg}$ ($n_{\\text{unit}} = 5\\text{ kmol}$). Overall yield $= 0.80 \\times 0.75 = 0.60$. $n_{\\text{ethanol}} = 2 \\times 5 \\times 0.60 = 6\\text{ kmol} \\Rightarrow m = 6 \\times 46 = 276\\text{ kg}$.'
    },
    {
      q: '7. Using $276\\text{ kg}$ of pure ethanol (density $d = 0.8\\text{ g/mL}$), how many liters of $40^\\circ$ ($40\\%$ by volume) ethanol solution can be prepared?',
      options: [
        { id: 'A', text: '$345.0\\text{ L}$' },
        { id: 'B', text: '$690.0\\text{ L}$' },
        { id: 'C', text: '$862.5\\text{ L}$' },
        { id: 'D', text: '$552.0\\text{ L}$' }
      ],
      correct: 'C',
      exp: '$V_{\\text{pure}} = 276 / 0.8 = 345\\text{ L}$. $V_{40^\\circ} = 345 / 0.40 = 862.5\\text{ L}$.'
    },
    {
      q: '8. Hydrolyze $48.6\\text{ g}$ of cellulose ($(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n$) with $75\\%$ efficiency. What mass of glucose ($M=180$) is produced?',
      options: [
        { id: 'A', text: '$54.0\\text{ g}$' },
        { id: 'B', text: '$36.0\\text{ g}$' },
        { id: 'C', text: '$48.6\\text{ g}$' },
        { id: 'D', text: '$40.5\\text{ g}$' }
      ],
      correct: 'D',
      exp: '$n_{\\text{unit}} = 48.6 / 162 = 0.30\\text{ mol}$. $m_{\\text{glucose}} = 0.30 \\times 0.75 \\times 180 = 40.5\\text{ g}$.'
    },
    {
      q: '9. A PE sample ($(-\\text{CH}_2-\\text{CH}_2-)_n$) has average molar mass $140{,}000\\text{ g/mol}$, and a PVC sample ($(-\\text{CH}_2-\\text{CHCl}-)_n$) has $125{,}000\\text{ g/mol}$. Find the degree of polymerization ratio $n_{\\text{PE}} : n_{\\text{PVC}}$.',
      options: [
        { id: 'A', text: '$5 : 2$' },
        { id: 'B', text: '$2 : 5$' },
        { id: 'C', text: '$7 : 5$' },
        { id: 'D', text: '$3 : 1$' }
      ],
      correct: 'A',
      exp: '$n_{\\text{PE}} = 140000 / 28 = 5000$; $n_{\\text{PVC}} = 125000 / 62.5 = 2000$. Ratio $= 5000 : 2000 = 5 : 2$.'
    },
    {
      q: '10. A $52.2\\text{ g}$ mixture of glucose ($M=180$) and saccharose ($M=342$) reacts directly with excess $\\text{AgNO}_3/\\text{NH}_3$ (no acid hydrolysis), yielding $21.6\\text{ g}$ of $\\text{Ag}$. Find the mass percentage of saccharose.',
      options: [
        { id: 'A', text: '$34.48\\%$' },
        { id: 'B', text: '$65.52\\%$' },
        { id: 'C', text: '$50.00\\%$' },
        { id: 'D', text: '$72.41\\%$' }
      ],
      correct: 'B',
      exp: 'Only glucose reacts directly: $n_{\\text{Ag}} = 0.20\\text{ mol} \\Rightarrow n_{\\text{glucose}} = 0.10\\text{ mol}$ ($18.0\\text{ g}$). $m_{\\text{sac}} = 52.2 - 18.0 = 34.2\\text{ g} \\Rightarrow \\%\\text{sac} = 34.2 / 52.2 \\times 100\\% \\approx 65.52\\%$.'
    }
  ];

  Core.initChemQuiz(HARD_QUIZ_QUESTIONS, {
    containerId: 'hardQuizContainer',
    scoreBadgeId: 'hardQuizScoreBadge',
    soundFX: sfx
  });
  Core.renderKatexIn(document.body);
});
