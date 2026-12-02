/**
 * ORBITAL BIO-LAB: Biomolecules & Polymers (Lessons 28-32)
 * Uses window.ChemLabCore for starfield, tabs, 3D viewer, and quiz.
 */
document.addEventListener('DOMContentLoaded', () => {
  const Core = window.ChemLabCore;
  if (!Core) return;

  const sfx = new Core.SpaceSoundFX();
  sfx.bindSoundToggle();
  Core.initStarfield();
  Core.initSectorTabs(sfx);

  const MODELS = {
    glucose: {
      title: 'Glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$)',
      desc: 'Hexagonal ring fuel molecule for cellular respiration.',
      mass: 'M = 180 g/mol',
      label: 'Glucose Ring',
      build: (THREE) => {
        const g = new THREE.Group();
        const cMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 });
        const oMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.3 });
        const bMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 });
        const r = 1.6;
        const pts = [];
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const x = r * Math.cos(a), z = r * Math.sin(a), y = (i % 2 === 0 ? 0.2 : -0.2);
          pts.push(new THREE.Vector3(x, y, z));
          const atom = new THREE.Mesh(new THREE.SphereGeometry(i === 5 ? 0.38 : 0.34, 20, 20), i === 5 ? oMat : cMat);
          atom.position.set(x, y, z);
          g.add(atom);
        }
        for (let i = 0; i < 6; i++) {
          const p1 = pts[i], p2 = pts[(i + 1) % 6];
          const dir = new THREE.Vector3().subVectors(p2, p1);
          const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, dir.length(), 10), bMat);
          bond.position.copy(p1).add(p2).multiplyScalar(0.5);
          bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
          g.add(bond);
        }
        return g;
      }
    },
    lipid: {
      title: 'Lipid (Triglyceride)',
      desc: 'Glycerol backbone linked to three long fatty acid chains.',
      mass: 'Ester Structure',
      label: 'Triglyceride',
      build: (THREE) => {
        const g = new THREE.Group();
        const gMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3 });
        const cMat = new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.35 });
        for (let row = -1; row <= 1; row++) {
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), gMat);
          head.position.set(-1.6, row * 0.9, 0);
          g.add(head);
          for (let k = 1; k <= 5; k++) {
            const tail = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 14), cMat);
            tail.position.set(-1.6 + k * 0.65, row * 0.9 + (k % 2 === 0 ? 0.15 : -0.15), 0);
            g.add(tail);
          }
        }
        return g;
      }
    },
    polymer: {
      title: 'Polyethylene $( -\\text{CH}_2-\\text{CH}_2- )_n$',
      desc: 'Long macromolecular chain formed from ethylene monomers.',
      mass: 'M = 28n g/mol',
      label: 'PE Chain',
      build: (THREE) => {
        const g = new THREE.Group();
        const cMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.3 });
        const bMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 });
        for (let i = -3; i <= 3; i++) {
          const x = i * 0.7, y = (i % 2 === 0 ? 0.28 : -0.28);
          const atom = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 18), cMat);
          atom.position.set(x, y, 0);
          g.add(atom);
          if (i < 3) {
            const nx = (i + 1) * 0.7, ny = ((i + 1) % 2 === 0 ? 0.28 : -0.28);
            const p1 = new THREE.Vector3(x, y, 0), p2 = new THREE.Vector3(nx, ny, 0);
            const dir = new THREE.Vector3().subVectors(p2, p1);
            const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, dir.length(), 10), bMat);
            bond.position.copy(p1).add(p2).multiplyScalar(0.5);
            bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
            g.add(bond);
          }
        }
        return g;
      }
    }
  };

  Core.init3DMoleculeViewer({
    containerId: 'molecule3dCanvasContainer',
    models: MODELS,
    initialModel: 'glucose',
    sfx
  });

  // Interactive Reaction Simulator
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

  // 5-Question Flight Readiness Quiz
  const QUIZ_QUESTIONS = [
    {
      question: '1. Heating a lipid with $\\text{NaOH}$ solution produces glycerol and:',
      options: ['Glucose', 'Soap ($\\text{RCOONa}$)', 'Ethanol', 'Amino acid'],
      correctIndex: 1,
      explanation: 'Saponification of $(\\text{RCOO})_3\\text{C}_3\\text{H}_5$ with $\\text{NaOH}$ yields glycerol and soap.'
    },
    {
      question: '2. Fermentation of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) with enzymes produces $\\text{CO}_2$ and:',
      options: ['Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)', 'Acetic acid', 'Saccharose', 'Polyethylene'],
      correctIndex: 0,
      explanation: '$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{enzyme}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2\\uparrow$.'
    },
    {
      question: '3. Which reagent distinguishes starch from cellulose?',
      options: ['$\\text{NaOH}$', '$\\text{H}_2\\text{O}$', 'Iodine ($\\text{I}_2$)', '$\\text{NaCl}$'],
      correctIndex: 2,
      explanation: 'Starch turns deep blue with $\\text{I}_2$, whereas cellulose does not.'
    },
    {
      question: '4. Burning a natural protein fiber (such as wool or silk) produces:',
      options: ['No odor', 'A sweet caramel odor', 'A burnt horn/hair odor', 'A green flame'],
      correctIndex: 2,
      explanation: 'Proteins contain nitrogen and sulfur, giving a distinct burnt horn/hair odor.'
    },
    {
      question: '5. Which of the following is a synthetic polymer?',
      options: ['Polyvinyl chloride (PVC)', 'Starch', 'Cellulose', 'Protein'],
      correctIndex: 0,
      explanation: 'PVC is synthesized from vinyl chloride monomers; starch, cellulose, and protein are natural.'
    }
  ];

  Core.initQuiz({
    containerId: 'quizContainer',
    scoreBadgeId: 'quizScoreBadge',
    questions: QUIZ_QUESTIONS,
    sfx
  });
  Core.renderKatexIn(document.body);
});
