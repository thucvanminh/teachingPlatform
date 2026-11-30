const path = require('path');
const { PrismaClient } = require(path.resolve(__dirname, 'node_modules/@prisma/client'));
const prisma = new PrismaClient();

const CONSTANTS = {
  TEACHER_ID: 'dc62e5df-2344-4785-b058-b95f5dbe0983', // Thầy Thức
  STUDENT_ID: '4745136c-bd25-4f45-a488-9f00f2121b70', // Keithley Lake
  SUBJECT_ID: '6fc7387b-13b8-4e27-8240-a60c03dc1d51', // CHEM_9
  ASSIGNED_DATE: '2026-11-30'
};

const LECTURE_MARKDOWN = "# 🚀 FLIGHT BRIEFING: LESSON 32 • POLYMER\n**Keithley Lake • Grade 9 Chemistry • 30 Nov 2026**\n\n### 🌐 Interactive 3D Lab Studio\n> **Launch Studio:** [/lectures/chem9-lesson32-polymer/index.html](/lectures/chem9-lesson32-polymer/index.html)\n*(3D PE/PP/Network Chains, Polymerization Reactor & Yield Calculator, 4 Materials Stress Lab & 5R Explorer)*\n\n---\n\n## 🧬 1. Concept, Structure & Classification (SGK pp. 141–142)\n* **Polymer:** Very large molecular mass compound built from many small **repeating units** linked together.\n* **Monomer:** Small reactive molecules that combine to form a polymer.\n* **Common Polymers:**\n\n| Polymer | Monomer | Repeating Unit | Reaction |\n| :--- | :--- | :--- | :--- |\n| **PE** $(-\\text{CH}_2-\\text{CH}_2-)_n$ | Ethylene ($\\text{CH}_2=\\text{CH}_2$) | $-\\text{CH}_2-\\text{CH}_2-$ | $n\\,\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ, p, \\text{cat.}} (-\\text{CH}_2-\\text{CH}_2-)_n$ |\n| **PP** $(-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-)_n$ | Propylene ($\\text{CH}_2=\\text{CH}-\\text{CH}_3$) | $-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-$ | $n\\,\\text{CH}_2=\\text{CH}(\\text{CH}_3) \\xrightarrow{t^\\circ, p, \\text{cat.}} (-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-)_n$ |\n\n* **3 Chain Structures:** Unbranched (amylose), Branched (amylopectin, glycogen), 3D Network (bakelite, vulcanized rubber).\n* **2 Origins:** **Natural** (starch, cellulose, silk, wool, natural rubber) vs. **Synthetic** (PE, PP, PVC, nylon).\n\n---\n\n## 🧊 2. Physical Properties & 4 Polymer Materials (SGK pp. 142–144)\n* **Physical Traits:** Solids, non-volatile, no sharp melting point, insoluble in water (some dissolve in organic solvents). **Thermoplastics** melt on heating and can be molded.\n\n| Material | Key Property & Structure | Safe Use & Examples |\n| :--- | :--- | :--- |\n| **Plastics** | **Plasticity** (deforms under heat/force, keeps new shape) | Keep away from high heat/hot food; check safety icons |\n| **Fibers** | **Unbranched chains** drawn into long thin threads | Natural (silk, cotton, wool) vs. Synthetic (nylon, polyester) |\n| **Rubber** | **Elasticity** (deforms under force, snaps back on release) | Avoid heat, extreme cold, UV sunlight, oil/gasoline |\n| **Composite** | **Reinforcement** (fibers/powder) + **Matrix** (polymer) | Wood-plastic board, pipes, aircraft/boat hulls |\n\n---\n\n## 🌍 3. PE Applications & The 5R Principle (SGK pp. 144–145)\n* **PE Uses:** Bags, food wrap, bottles, pipes, cable insulation, toys. Non-biodegradable PE harms ecosystems.\n* **The 5R Principle:** **Renew** (bioplastics) • **Refuse** (no single-use plastics) • **Reduce** (use less) • **Reuse** (repurpose items) • **Recycle** (collect & sort).\n* **Yield Formula (SBT 32.11):** $$m_{\\text{polymer}} = m_{\\text{monomer}} \\times \\frac{H}{100}$$\n";

const QUESTIONS_DATA = [
  {
    "order_index": 1,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 1: Mercury Orbit • Polymer Concepts, Monomers & Repeating Units",
    "content_markdown": "During an orbital survey around Mercury, Cadet Keithley analyzes advanced structural polymers used in space probe thermal shields. In chemistry, what defines a **polymer**?",
    "options": [
      {
        "id": "A",
        "text": "A low-molecular-mass compound containing simple inorganic ionic bonds"
      },
      {
        "id": "B",
        "text": "A high-molecular-mass compound composed of many repeating units joined together"
      },
      {
        "id": "C",
        "text": "A volatile organic liquid with low boiling point and high vapor pressure"
      },
      {
        "id": "D",
        "text": "A microscopic crystalline mineral formed exclusively by radioactive isotopes"
      }
    ],
    "correct_option_id": "B",
    "explanation": "A polymer is a high-molecular-mass compound whose macromolecular structure is built from many repeating structural units linked together by covalent bonds."
  },
  {
    "order_index": 2,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 1: Mercury Orbit • Polymer Concepts, Monomers & Repeating Units",
    "content_markdown": "Telemetry from the Mercury Base chemical synthesizer tracks raw feedstock. What is the fundamental difference between a **monomer** and a **repeating unit** in polymer chemistry?",
    "options": [
      {
        "id": "A",
        "text": "A monomer is an inert noble gas, while a repeating unit is a radioactive subatomic particle."
      },
      {
        "id": "B",
        "text": "A monomer is an inorganic catalytic solvent, while a repeating unit is an insoluble precipitate."
      },
      {
        "id": "C",
        "text": "A monomer is the starting small molecule, while a repeating unit is the structural fragment recurring in the chain."
      },
      {
        "id": "D",
        "text": "A monomer is a dense refractory metallic crystal, while a repeating unit is an evaporated hydrocarbon vapor molecule."
      }
    ],
    "correct_option_id": "C",
    "explanation": "A monomer is the reactive small molecule used as the starting material for polymerization, whereas a repeating unit (structural unit) is the group of atoms derived from the monomer that repeats throughout the polymer chain."
  },
  {
    "order_index": 3,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 1: Mercury Orbit • Polymer Concepts, Monomers & Repeating Units",
    "content_markdown": "An orbital sample container is lined with polyethylene (PE), represented by the general structural formula $(-\\text{CH}_2-\\text{CH}_2-)_n$. Which small molecule serves as the monomer to synthesize polyethylene?",
    "options": [
      {
        "id": "A",
        "text": "Methane ($\\text{CH}_4$)"
      },
      {
        "id": "B",
        "text": "Acetylene ($\\text{CH}\\equiv\\text{CH}$)"
      },
      {
        "id": "C",
        "text": "Ethane ($\\text{CH}_3-\\text{CH}_3$)"
      },
      {
        "id": "D",
        "text": "Ethylene ($\\text{CH}_2=\\text{CH}_2$)"
      }
    ],
    "correct_option_id": "D",
    "explanation": "Polyethylene (PE) is synthesized by the addition polymerization of ethylene ($\\text{CH}_2=\\text{CH}_2$) under suitable temperature, pressure, and catalyst conditions."
  },
  {
    "order_index": 4,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 1: Mercury Orbit • Polymer Concepts, Monomers & Repeating Units",
    "content_markdown": "A planetary drone thruster housing is fabricated from polypropylene (PP). Which row correctly identifies the **monomer** and the **repeating unit** of polypropylene?",
    "options": [
      {
        "id": "A",
        "text": "Monomer: $\\text{CH}_2=\\text{CH}-\\text{CH}_3$; Repeating unit: $-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-$"
      },
      {
        "id": "B",
        "text": "Monomer: $\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$; Repeating unit: $-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-$"
      },
      {
        "id": "C",
        "text": "Monomer: $\\text{CH}\\equiv\\text{C}-\\text{CH}_3$; Repeating unit: $-\\text{CH}=\\text{C}(\\text{CH}_3)-$"
      },
      {
        "id": "D",
        "text": "Monomer: $\\text{CH}_3-\\text{CH}=\\text{CH}-\\text{CH}_3$; Repeating unit: $-\\text{CH}(\\text{CH}_3)-\\text{CH}(\\text{CH}_3)-$"
      }
    ],
    "correct_option_id": "A",
    "explanation": "Polypropylene is synthesized from propylene ($\\text{CH}_2=\\text{CH}-\\text{CH}_3$). Opening the $\\text{C}=\\text{C}$ double bond yields the repeating unit $-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-$, which joins sequentially into the macromolecular chain."
  },
  {
    "order_index": 5,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 2: Venus Base • Chain Structures & Classification",
    "content_markdown": "Venus Base material science telemetry classifies polymer chains into three primary structural architectures. Which group correctly matches each structural type with a representative polymer?",
    "options": [
      {
        "id": "A",
        "text": "Unbranched: vulcanized rubber; Branched: polyethylene; 3D network: amylose"
      },
      {
        "id": "B",
        "text": "Unbranched: amylose; Branched: amylopectin; 3D network: vulcanized rubber"
      },
      {
        "id": "C",
        "text": "Unbranched: bakelite; Branched: cellulose fiber; 3D network: polypropylene"
      },
      {
        "id": "D",
        "text": "Unbranched: amylopectin; Branched: glycogen starch; 3D network: polystyrene"
      }
    ],
    "correct_option_id": "B",
    "explanation": "Amylose possesses an unbranched (linear) chain structure; amylopectin has a branched chain structure; and vulcanized rubber features a three-dimensional (3D) cross-linked network structure."
  },
  {
    "order_index": 6,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 2: Venus Base • Chain Structures & Classification",
    "content_markdown": "Space probe engineers on Venus require a polymer that will not soften or melt when exposed to extreme planetary heat because its chains are linked into a rigid **3D network structure**. Which polymer should they select?",
    "options": [
      {
        "id": "A",
        "text": "Polyethylene (PE)"
      },
      {
        "id": "B",
        "text": "Amylose starch (linear polymer)"
      },
      {
        "id": "C",
        "text": "Bakelite (cross-linked resin)"
      },
      {
        "id": "D",
        "text": "Polypropylene (PP filament)"
      }
    ],
    "correct_option_id": "C",
    "explanation": "Bakelite and vulcanized rubber have a cross-linked three-dimensional network structure, making them thermosetting materials that do not melt upon heating. Polyethylene and polypropylene are linear or lightly branched thermoplastics."
  },
  {
    "order_index": 7,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 2: Venus Base • Chain Structures & Classification",
    "content_markdown": "During an inventory audit at Venus Base, Cadet Keithley sorts materials into **natural** and **synthetic** polymers. Which of the following is classified as a **synthetic polymer**?",
    "options": [
      {
        "id": "A",
        "text": "Cellulose"
      },
      {
        "id": "B",
        "text": "Natural rubber"
      },
      {
        "id": "C",
        "text": "Natural silk protein"
      },
      {
        "id": "D",
        "text": "Polyethylene (PE)"
      }
    ],
    "correct_option_id": "D",
    "explanation": "Polyethylene (PE) is a synthetic polymer prepared by chemical synthesis from ethylene monomer. Cellulose, natural rubber, and silk are natural polymers synthesized by living organisms."
  },
  {
    "order_index": 8,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 2: Venus Base • Chain Structures & Classification",
    "content_markdown": "Which of the following lists consists **entirely** of natural polymers harvested from biological systems?",
    "options": [
      {
        "id": "A",
        "text": "Polyvinyl chloride (PVC), cellulose, and nylon-6,6"
      },
      {
        "id": "B",
        "text": "Starch, cellulose, protein, and natural rubber"
      },
      {
        "id": "C",
        "text": "Polyethylene, teflon, amylose, and polystyrene"
      },
      {
        "id": "D",
        "text": "Polypropylene, wool protein, bakelite, and synthetic polyester"
      }
    ],
    "correct_option_id": "B",
    "explanation": "Starch, cellulose, proteins (such as silk and wool), and natural rubber are all natural polymers formed in nature. Materials like PVC, PE, Teflon, and nylon are man-made synthetic polymers."
  },
  {
    "order_index": 9,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 3: Earth Mission Control • Physical Properties & Thermoplastics",
    "content_markdown": "Earth Mission Control runs physical diagnostic scans on polymeric aerospace insulation. Which statement accurately describes the general **physical properties** of most polymers?",
    "options": [
      {
        "id": "A",
        "text": "Most polymers are volatile liquids at standard temperature with low boiling points."
      },
      {
        "id": "B",
        "text": "Most polymers are soluble in water and conduct electricity as strong electrolytes."
      },
      {
        "id": "C",
        "text": "Most polymers are solids, non-volatile, have no sharp melting point, and are insoluble in water."
      },
      {
        "id": "D",
        "text": "Most polymers are gaseous substances at room conditions that sublimate under intense cosmic radiation."
      }
    ],
    "correct_option_id": "C",
    "explanation": "Most polymers are solids at room temperature, non-volatile, have no sharply defined melting point (melting over a temperature range), and are insoluble in water and ordinary polar solvents."
  },
  {
    "order_index": 10,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 3: Earth Mission Control • Physical Properties & Thermoplastics",
    "content_markdown": "Thermoplastics (such as PE, PP, and PVC) are extensively deployed in the spacecraft 3D fabrication bay. What characteristic makes **thermoplastic polymers** uniquely reusable for molding components?",
    "options": [
      {
        "id": "A",
        "text": "They soften and melt upon heating, can be molded into shapes, and solidify when cooled."
      },
      {
        "id": "B",
        "text": "They permanently decompose into toxic carbon monoxide gas whenever heated above $50^\\circ\\text{C}$."
      },
      {
        "id": "C",
        "text": "They form irreversible covalent cross-linked network lattices that permanently resist thermal reforming."
      },
      {
        "id": "D",
        "text": "They spontaneously dissolve into planetary atmospheric nitrogen without any external thermal input."
      }
    ],
    "correct_option_id": "A",
    "explanation": "Thermoplastic polymers soften into viscous liquids upon heating, allowing them to be poured or injected into molds, and harden when cooled to retain their shape. This reversible cycle enables repeated remolding and recycling."
  },
  {
    "order_index": 11,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 3: Earth Mission Control • Physical Properties & Thermoplastics",
    "content_markdown": "Space cadets investigate the solubility and thermal behavior of structural polymers. Which statement regarding polymer solubility and thermal properties is **CORRECT**?",
    "options": [
      {
        "id": "A",
        "text": "All polymers dissolve rapidly in pure water to form strongly acidic electrolytic solutions."
      },
      {
        "id": "B",
        "text": "Every known polymer exhibits an identical, sharp crystal melting point at exactly $100^\\circ\\text{C}$."
      },
      {
        "id": "C",
        "text": "Thermosetting network polymers melt smoothly into clear liquids repeatedly without scorching."
      },
      {
        "id": "D",
        "text": "While insoluble in water, some polymers dissolve or swell in suitable organic solvents."
      }
    ],
    "correct_option_id": "D",
    "explanation": "Although polymers are practically insoluble in water, certain polymers can swell or dissolve in specific organic solvents (for example, natural rubber dissolves in gasoline or benzene). Furthermore, thermosetting polymers do not melt upon heating."
  },
  {
    "order_index": 12,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 4: Mars Outpost • Polymerization Reactions",
    "content_markdown": "Mars Outpost synthesizer needs a hydrocarbon monomer capable of undergoing **addition polymerization** to produce plastic casing. Among the following organic compounds, which one can undergo addition polymerization?",
    "options": [
      {
        "id": "A",
        "text": "Propane ($\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$)"
      },
      {
        "id": "B",
        "text": "Propylene ($\\text{CH}_2=\\text{CH}-\\text{CH}_3$)"
      },
      {
        "id": "C",
        "text": "Ethanol ($\\text{CH}_3-\\text{CH}_2-\\text{OH}$)"
      },
      {
        "id": "D",
        "text": "Acetic acid ($\\text{CH}_3-\\text{COOH}$)"
      }
    ],
    "correct_option_id": "B",
    "explanation": "Addition polymerization requires monomer molecules with unsaturated bonds (such as $\\text{C}=\\text{C}$ double bonds). Propylene ($\\text{CH}_2=\\text{CH}-\\text{CH}_3$) contains a carbon-carbon double bond, enabling it to polymerize into polypropylene."
  },
  {
    "order_index": 13,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 4: Mars Outpost • Polymerization Reactions",
    "content_markdown": "Cadet Keithley configures the automated synthesis reactor on Mars to produce polyethylene. Which chemical equation correctly represents the **addition polymerization of ethylene**?",
    "options": [
      {
        "id": "A",
        "text": "$n\\,\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ,\\,p,\\,\\text{cat}} (-\\text{CH}_2-\\text{CH}_2-)_n$"
      },
      {
        "id": "B",
        "text": "$n\\,\\text{CH}_3-\\text{CH}_3 \\xrightarrow{t^\\circ,\\,p,\\,\\text{cat}} (-\\text{CH}_3-\\text{CH}_3-)_n$"
      },
      {
        "id": "C",
        "text": "$\\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O} \\xrightarrow{t^\\circ,\\,\\text{H}^+} \\text{C}_2\\text{H}_5\\text{OH}$"
      },
      {
        "id": "D",
        "text": "$\\text{C}_2\\text{H}_4 + 3\\,\\text{O}_2 \\xrightarrow{t^\\circ} 2\\,\\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$"
      }
    ],
    "correct_option_id": "A",
    "explanation": "The addition polymerization of ethylene involves $n$ ethylene molecules reacting under temperature ($t^\\circ$), pressure ($p$), and catalyst ($\\text{cat}$) to form polyethylene: $n\\,\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ,\\,p,\\,\\text{cat}} (-\\text{CH}_2-\\text{CH}_2-)_n$."
  },
  {
    "order_index": 14,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 4: Mars Outpost • Polymerization Reactions",
    "content_markdown": "Lightweight shock-absorbing foam on the Mars lander is composed of polystyrene (PS), having the general formula $(-\\text{CH}_2-\\text{CH}(\\text{C}_6\\text{H}_5)-)_n$. What is the name and chemical formula of the **monomer** used to synthesize polystyrene?",
    "options": [
      {
        "id": "A",
        "text": "Benzene ($\\text{C}_6\\text{H}_6$)"
      },
      {
        "id": "B",
        "text": "Toluene ($\\text{C}_6\\text{H}_5-\\text{CH}_3$)"
      },
      {
        "id": "C",
        "text": "Styrene ($\\text{CH}_2=\\text{CH}-\\text{C}_6\\text{H}_5$)"
      },
      {
        "id": "D",
        "text": "Ethylbenzene ($\\text{C}_6\\text{H}_5-\\text{CH}_2-\\text{CH}_3$)"
      }
    ],
    "correct_option_id": "C",
    "explanation": "Polystyrene is produced by polymerizing styrene (vinylbenzene, $\\text{CH}_2=\\text{CH}-\\text{C}_6\\text{H}_5$). The vinyl double bond opens to form repeating $-\\text{CH}_2-\\text{CH}(\\text{C}_6\\text{H}_5)-$ units in the polymer chain."
  },
  {
    "order_index": 15,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 4: Mars Outpost • Polymerization Reactions",
    "content_markdown": "Mars exploration suits utilize Polyvinyl chloride (PVC) for electrical cable insulation and Teflon (PTFE) for frictionless, chemically inert mechanical seals. Which pair shows the correct **monomers** for PVC and Teflon?",
    "options": [
      {
        "id": "A",
        "text": "PVC: $\\text{CH}_3-\\text{CH}_2\\text{Cl}$; Teflon: $\\text{CHF}=\\text{CHF}$"
      },
      {
        "id": "B",
        "text": "PVC: $\\text{CH}_2=\\text{CH}_2$; Teflon: $\\text{CH}_2=\\text{CF}_2$"
      },
      {
        "id": "C",
        "text": "PVC: $\\text{CH}\\equiv\\text{CCl}$; Teflon: $\\text{CF}_3-\\text{CF}_3$"
      },
      {
        "id": "D",
        "text": "PVC: $\\text{CH}_2=\\text{CHCl}$; Teflon: $\\text{CF}_2=\\text{CF}_2$"
      }
    ],
    "correct_option_id": "D",
    "explanation": "Polyvinyl chloride (PVC) is produced by the polymerization of vinyl chloride ($\\text{CH}_2=\\text{CHCl}$), and Teflon (PTFE) is formed by polymerizing tetrafluoroethylene ($\\text{CF}_2=\\text{CF}_2$)."
  },
  {
    "order_index": 16,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 5: Jupiter Station • Plastics, Safety Symbols & Fibers",
    "content_markdown": "At Jupiter Station's materials testing laboratory, Cadet Keithley evaluates structural polymer casing samples. According to polymer physics (SBT 32.7), which statement correctly defines the characteristic property known as **plasticity** in plastics?",
    "options": [
      {
        "id": "A",
        "text": "Dissolves rapidly in liquid water and vaporizes into gas when gently heated."
      },
      {
        "id": "B",
        "text": "Deforms under heat or external force and retains that deformed shape."
      },
      {
        "id": "C",
        "text": "Stretches under mechanical stress and instantly returns to its original shape."
      },
      {
        "id": "D",
        "text": "Resists mechanical deformation completely under high temperature and pressure."
      }
    ],
    "correct_option_id": "B",
    "explanation": "**Plasticity** is the characteristic property of plastics whereby the material is easily deformed under the influence of heat or external mechanical force and **retains that deformed shape** after the force is removed (SBT 32.7). Option C describes elasticity (characteristic of rubber), not plasticity."
  },
  {
    "order_index": 17,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 5: Jupiter Station • Plastics, Safety Symbols & Fibers",
    "content_markdown": "While organizing rations aboard the orbital shuttle, Cadet Keithley inspects the safety symbols molded onto polymer containers (SGK Figure 32.3). What does the international safety symbol featuring a **wine glass and fork** represent?",
    "options": [
      {
        "id": "A",
        "text": "The container is safe for direct open-flame cooking."
      },
      {
        "id": "B",
        "text": "The material can only store frozen space rations."
      },
      {
        "id": "C",
        "text": "The container is certified food-contact safe."
      },
      {
        "id": "D",
        "text": "The plastic must be discarded after a single use."
      }
    ],
    "correct_option_id": "C",
    "explanation": "The international **cup and fork** (wine glass and fork) symbol certifies that the plastic material is **food-contact safe** (safe for holding and storing food/beverages). It does not mean the container can withstand direct flame (Option A) or is restricted to freezing (Option B)."
  },
  {
    "order_index": 18,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 5: Jupiter Station • Plastics, Safety Symbols & Fibers",
    "content_markdown": "Jupiter Station manufactures protective textile fabrics for spacesuit undergarments. According to textbook classification (SBT 32.6), which structural characteristic defines polymer **fibers**?",
    "options": [
      {
        "id": "A",
        "text": "Unbranched polymer chains that can be drawn into long thin threads."
      },
      {
        "id": "B",
        "text": "Branched polymer networks compacted into rigid spherical granules."
      },
      {
        "id": "C",
        "text": "Cross-linked spatial networks that melt and expand when heated."
      },
      {
        "id": "D",
        "text": "Highly branched macro-chains that form brittle non-flexible films."
      }
    ],
    "correct_option_id": "A",
    "explanation": "**Fibers** are polymer materials possessing an **unbranched (linear) chain structure** that can be drawn out into long, thin, flexible threads (SBT 32.6). Branched or cross-linked network polymers cannot align into continuous thread fibers."
  },
  {
    "order_index": 19,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 5: Jupiter Station • Plastics, Safety Symbols & Fibers",
    "content_markdown": "Cadet Keithley reviews the fabric inventory log of orbital space suits (adapted from SBT 32.8). Which of the following groups consists exclusively of **synthetic fibers** produced through chemical synthesis?",
    "options": [
      {
        "id": "A",
        "text": "Cotton, sheep wool, and natural silk."
      },
      {
        "id": "B",
        "text": "Nylon, polyester, and acrylic."
      },
      {
        "id": "C",
        "text": "Natural silk, cotton, and polyester."
      },
      {
        "id": "D",
        "text": "Sheep wool, nylon, and cellulose."
      }
    ],
    "correct_option_id": "B",
    "explanation": "**Nylon, polyester, and acrylic** are synthetic fibers manufactured entirely from chemical monomers via synthesis reactions. In contrast, cotton, sheep wool, and natural silk are natural fibers harvested directly from plants and animals (SBT 32.8)."
  },
  {
    "order_index": 20,
    "type": "MULTIPLE_CHOICE",
    "points": 0.33,
    "sectionName": "Sector 6: Saturn Rings • Rubber Elasticity & Composite Materials",
    "content_markdown": "Docking clamps around the icy rings of Saturn utilize specialized rubber sealing rings. Which statement accurately defines the defining physical property of **rubber** known as **elasticity** (SBT 32.5)?",
    "options": [
      {
        "id": "A",
        "text": "Maintains a permanently altered shape once external pressure ceases."
      },
      {
        "id": "B",
        "text": "Dissolves readily in pure water and conducts electricity efficiently."
      },
      {
        "id": "C",
        "text": "Remains completely rigid and brittle under strong external forces."
      },
      {
        "id": "D",
        "text": "Deforms under an external force and returns to its original shape."
      }
    ],
    "correct_option_id": "D",
    "explanation": "**Elasticity** is the characteristic property of rubber: it deforms under the action of an external mechanical force and **returns to its original shape** when that external force ceases (SBT 32.5). Option A defines plasticity, while Option C describes rigidity/brittleness."
  },
  {
    "order_index": 21,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 6: Saturn Rings • Rubber Elasticity & Composite Materials",
    "content_markdown": "To prevent premature aging and structural failure of orbital airlock rubber seals, which environmental storage guideline must Cadet Keithley enforce (SGK p. 144)?",
    "options": [
      {
        "id": "A",
        "text": "Clean the gaskets with mineral motor oil and store them near active thermal thrusters."
      },
      {
        "id": "B",
        "text": "Expose the gaskets continuously to intense direct sunlight and high radiant heat."
      },
      {
        "id": "C",
        "text": "Store the gaskets away from high heat, intense sunlight, and petroleum solvents."
      },
      {
        "id": "D",
        "text": "Freeze the gaskets in liquid nitrogen to permanently reinforce structural flexibility."
      }
    ],
    "correct_option_id": "C",
    "explanation": "Proper care of rubber articles requires storing them **away from high heat** (which causes melting/softening), **extreme cold** (which causes brittleness), **intense sunlight/UV radiation** (which accelerates aging and cracking), and **petroleum oils, gasoline, and grease** (which swell and dissolve rubber)."
  },
  {
    "order_index": 22,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 6: Saturn Rings • Rubber Elasticity & Composite Materials",
    "content_markdown": "The orbital shuttle's micrometeorite shield is fabricated from high-performance **composite materials**. Which statement correctly identifies the two essential components of any composite material and their primary roles (SGK p. 144)?",
    "options": [
      {
        "id": "A",
        "text": "A reinforcement material to boost strength, and a matrix material to bind the structure."
      },
      {
        "id": "B",
        "text": "A liquid organic solvent to dissolve impurities, and a gas propellant to maintain pressure."
      },
      {
        "id": "C",
        "text": "Two identical thermoplastic layers melted together without any structural fibrous additives."
      },
      {
        "id": "D",
        "text": "A dense radioactive core surrounded entirely by protective layers of natural plant-based wax."
      }
    ],
    "correct_option_id": "A",
    "explanation": "A composite material is composed of two primary components: (1) **Reinforcement material** (e.g., carbon fiber, glass fiber, wood powder) which enhances mechanical strength, rigidity, and impact resistance; and (2) **Matrix material** (e.g., PE or epoxy polymer resin) which acts as a ductile binder holding the reinforcement fibers together."
  },
  {
    "order_index": 23,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 6: Saturn Rings • Rubber Elasticity & Composite Materials",
    "content_markdown": "Cadet Keithley categorizes four maintenance supplies recovered from the Saturn Ring depot (adapted from SBT 32.13):\n1. Medical examination gloves\n2. Food storage container made of polypropylene (PP)\n3. Cotton sewing thread\n4. Wood-plastic composite panel (wood flour combined with PE resin)\n\nWhich sequence correctly identifies the polymer material class for items 1, 2, 3, and 4?",
    "options": [
      {
        "id": "A",
        "text": "1 - Fiber; 2 - Composite; 3 - Rubber; 4 - Plastic"
      },
      {
        "id": "B",
        "text": "1 - Rubber; 2 - Plastic; 3 - Fiber; 4 - Composite"
      },
      {
        "id": "C",
        "text": "1 - Plastic; 2 - Rubber; 3 - Composite; 4 - Fiber"
      },
      {
        "id": "D",
        "text": "1 - Rubber; 2 - Composite; 3 - Plastic; 4 - Fiber"
      }
    ],
    "correct_option_id": "B",
    "explanation": "According to SBT 32.13:\n• Item 1 (Medical examination gloves) $\\rightarrow$ **Rubber** (elastomer).\n• Item 2 (Polypropylene container) $\\rightarrow$ **Plastic** (thermoplastic).\n• Item 3 (Cotton sewing thread) $\\rightarrow$ **Fiber** (natural cellulose fiber).\n• Item 4 (Wood-plastic panel) $\\rightarrow$ **Composite material** (wood powder reinforcement + PE polymer matrix)."
  },
  {
    "order_index": 24,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 7: Uranus Deep Space • PE Applications & The 5R Principle",
    "content_markdown": "Deep Space outpost Uranus utilizes various polymers for equipment maintenance. Which group consists entirely of common, real-world applications of **polyethylene (PE)** (SGK p. 144)?",
    "options": [
      {
        "id": "A",
        "text": "Car engine combustion pistons, quartz viewing windows, and ceramic thermal tiles."
      },
      {
        "id": "B",
        "text": "High-temperature smelting crucibles, structural steel beams, and graphite fuel rods."
      },
      {
        "id": "C",
        "text": "Fireproof aircraft combustion turbines, titanium hull rivets, and optical quartz lenses."
      },
      {
        "id": "D",
        "text": "Storage bags, food packaging wrap, plastic bottles, and electrical wire insulation."
      }
    ],
    "correct_option_id": "D",
    "explanation": "Polyethylene (PE) is an extensively used thermoplastic with low electrical conductivity, flexibility, and chemical inertness. Common applications include **packaging bags, food wrap film, chemical/beverage bottles, drainage pipes, and insulation jacketing for electrical cables** (SGK Figure 32.7)."
  },
  {
    "order_index": 25,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 7: Uranus Deep Space • PE Applications & The 5R Principle",
    "content_markdown": "Why does the uncontrolled disposal of single-use polyethylene (PE) packaging pose a persistent, long-term hazard to planetary ecosystems?",
    "options": [
      {
        "id": "A",
        "text": "PE decomposes instantly into highly radioactive heavy metal isotopes."
      },
      {
        "id": "B",
        "text": "PE is non-biodegradable and persists in nature for hundreds of years."
      },
      {
        "id": "C",
        "text": "PE reacts violently with atmospheric oxygen to deplete ozone layers."
      },
      {
        "id": "D",
        "text": "PE dissolves rapidly in rainwater and turns ocean water strongly acidic."
      }
    ],
    "correct_option_id": "B",
    "explanation": "Polyethylene is a synthetic polymer composed of durable saturated carbon-carbon single bonds ($\\text{C}-\\text{C}$). It is **non-biodegradable** under normal environmental conditions, persisting in soil and oceans for hundreds of years, causing severe pollution, choking wildlife, and breaking down into hazardous microplastics."
  },
  {
    "order_index": 26,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 7: Uranus Deep Space • PE Applications & The 5R Principle",
    "content_markdown": "To eliminate plastic waste accumulation, Uranus Station adopts the **5R Principle** (Renew, Refuse, Reduce, Reuse, Recycle) as outlined in SGK Figure 32.8. Which action is correctly matched with its specific **5R** category?",
    "options": [
      {
        "id": "A",
        "text": "Declining disposable plastic straws and single-use cutlery $\\rightarrow$ **Refuse**"
      },
      {
        "id": "B",
        "text": "Incinerating discarded plastic bottles to generate steam $\\rightarrow$ **Renew**"
      },
      {
        "id": "C",
        "text": "Shredding and melting sorted polymer scrap into raw pellets $\\rightarrow$ **Reuse**"
      },
      {
        "id": "D",
        "text": "Switching from petroleum plastics to bio-based polymers $\\rightarrow$ **Reduce**"
      }
    ],
    "correct_option_id": "A",
    "explanation": "According to the 5R Principle (SGK Figure 32.8):\n• **Refuse**: Saying no to non-biodegradable single-use items (e.g., declining disposable plastic straws/bags).\n• **Renew**: Adopting renewable or biodegradable raw materials (e.g., bioplastics).\n• **Reduce**: Minimizing the consumption of disposable plastic items.\n• **Reuse**: Using existing items multiple times without reprocessing (e.g., turning a bottle into a planter).\n• **Recycle**: Collecting, sorting, and reprocessing plastic waste into new materials."
  },
  {
    "order_index": 27,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 8: Neptune Frontier • Stoichiometric Yield & Multi-Statement Mastery",
    "content_markdown": "At Neptune Frontier's synthesis bay, ethylene gas is converted into polyethylene (PE) via addition polymerization:\n$$n\\text{CH}_2=\\text{CH}_2 \\xrightarrow{t^\\circ, p, \\text{catalyst}} (-\\text{CH}_2-\\text{CH}_2-)_n$$\nIf the reactor charges $500\\text{ kg}$ of pure ethylene and the polymerization reaction achieves a yield of $90\\%$ (adapted from SBT 32.11), what mass of polyethylene is produced?",
    "options": [
      {
        "id": "A",
        "text": "$400\\text{ kg}$"
      },
      {
        "id": "B",
        "text": "$500\\text{ kg}$"
      },
      {
        "id": "C",
        "text": "$450\\text{ kg}$"
      },
      {
        "id": "D",
        "text": "$555.6\\text{ kg}$"
      }
    ],
    "correct_option_id": "C",
    "explanation": "According to the law of conservation of mass, the theoretical mass of polyethylene at $100\\%$ yield equals the mass of starting monomer:\n$$m_{\\text{PE, theoretical}} = m_{\\text{ethylene}} = 500\\text{ kg}$$\nWith a reaction yield of $H = 90\\%$, the actual mass obtained is:\n$$m_{\\text{PE, actual}} = m_{\\text{PE, theoretical}} \\times \\frac{H}{100} = 500\\text{ kg} \\times \\frac{90}{100} = 450\\text{ kg}$$\nHence, $450\\text{ kg}$ of polyethylene is produced."
  },
  {
    "order_index": 28,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 8: Neptune Frontier • Stoichiometric Yield & Multi-Statement Mastery",
    "content_markdown": "Neptune Frontier's industrial module requires $800\\text{ kg}$ of polypropylene (PP) plastic to manufacture hydroponic fluid pipes. The polymerization of propylene monomer achieves an overall yield of $80\\%$:\n$$n\\text{CH}_2=\\text{CH}-\\text{CH}_3 \\xrightarrow{t^\\circ, p, \\text{catalyst}} (-\\text{CH}_2-\\text{CH}(\\text{CH}_3)-)_n$$\nWhat minimum mass of propylene monomer must be fed into the reactor?",
    "options": [
      {
        "id": "A",
        "text": "$640\\text{ kg}$"
      },
      {
        "id": "B",
        "text": "$800\\text{ kg}$"
      },
      {
        "id": "C",
        "text": "$880\\text{ kg}$"
      },
      {
        "id": "D",
        "text": "$1000\\text{ kg}$"
      }
    ],
    "correct_option_id": "D",
    "explanation": "Let $m_{\\text{monomer}}$ be the starting mass of propylene. Because the reaction yield is $H = 80\\%$, the actual mass of polymer produced is:\n$$m_{\\text{polymer}} = m_{\\text{monomer}} \\times \\frac{H}{100}$$\nSubstituting the target mass of $800\\text{ kg}$:\n$$800\\text{ kg} = m_{\\text{monomer}} \\times \\frac{80}{100} \\implies m_{\\text{monomer}} = \\frac{800}{0.80} = 1000\\text{ kg}$$\n*(Note: Multiplying $800 \\times 0.80 = 640\\text{ kg}$ is an incorrect common trap; because yield is $<100\\%$, more starting monomer is required).*"
  },
  {
    "order_index": 29,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 8: Neptune Frontier • Stoichiometric Yield & Multi-Statement Mastery",
    "content_markdown": "Cadet Keithley evaluates four fundamental statements regarding monomers and polymers (adapted from SBT 32.10):\n(1) Monomers are small molecules with reactive structures capable of linking together to form polymers.\n(2) Polymers are low-molecular-weight volatile compounds characterized by sharp boiling points.\n(3) Most polymers are solid materials at room temperature, non-volatile, and insoluble in water.\n(4) Polymers are macromolecules with very large molecular masses formed by numerous repeating units.\n\nHow many of these four statements are **correct**?",
    "options": [
      {
        "id": "A",
        "text": "1"
      },
      {
        "id": "B",
        "text": "2"
      },
      {
        "id": "C",
        "text": "3"
      },
      {
        "id": "D",
        "text": "4"
      }
    ],
    "correct_option_id": "C",
    "explanation": "Analyzing the statements (SBT 32.10):\n• Statement (1) is **CORRECT**: Monomers are small reactive units that undergo polymerization.\n• Statement (2) is **INCORRECT**: Polymers have very large molecular weights, are non-volatile, and do not possess sharp boiling/melting points.\n• Statement (3) is **CORRECT**: Most polymers are non-volatile solids insoluble in common water.\n• Statement (4) is **CORRECT**: Polymers consist of high molecular mass chains built from repeating units.\nTherefore, exactly **3** statements are correct ((1), (3), and (4))."
  },
  {
    "order_index": 30,
    "type": "MULTIPLE_CHOICE",
    "points": 0.34,
    "sectionName": "Sector 8: Neptune Frontier • Stoichiometric Yield & Multi-Statement Mastery",
    "content_markdown": "In the final qualification review at Neptune Frontier, Cadet Keithley analyzes four statements regarding polymer materials (adapted from SBT 32.12 & SGK pp. 143–145):\n(1) Plastic bottles made of polyethylene (PE) deform under heat or external force and retain that deformed shape.\n(2) Polymers used to manufacture textile fibers feature an unbranched chain structure that can be drawn into threads.\n(3) Articles fabricated from rubber deform when subjected to an external force and recover their initial shape once the force ceases.\n(4) Composite materials consist of two essential functional components: a reinforcement material and a matrix material.\n\nHow many of these four statements are **correct**?",
    "options": [
      {
        "id": "A",
        "text": "1"
      },
      {
        "id": "B",
        "text": "2"
      },
      {
        "id": "C",
        "text": "3"
      },
      {
        "id": "D",
        "text": "4"
      }
    ],
    "correct_option_id": "D",
    "explanation": "Analyzing all four statements (SBT 32.12 & SGK pp. 143–145):\n• Statement (1) is **CORRECT**: Polyethylene (PE) is a thermoplastic exhibiting plasticity—it deforms under heat/force and retains that deformation.\n• Statement (2) is **CORRECT**: Textile fibers must possess an unbranched, linear macromolecular structure to be spun and drawn into long thin threads.\n• Statement (3) is **CORRECT**: Rubber is characterized by elasticity—it deforms under stress and returns to its original shape upon release.\n• Statement (4) is **CORRECT**: Composite materials combine a reinforcement material (providing strength) with a matrix material (binding the structure).\nTherefore, all **4** statements are correct."
  }
];

async function seed() {
  const targetDate = new Date(`${CONSTANTS.ASSIGNED_DATE}T00:00:00.000Z`);

  console.log('===============================================================');
  console.log('🚀 [Keithley Chemistry Seed] Lesson 32: Polymer');
  console.log(`👨‍🚀 Astronaut Cadet: Keithley Lake | Date: ${CONSTANTS.ASSIGNED_DATE}`);
  console.log(`🎯 Total Cosmic Problems: ${QUESTIONS_DATA.length} | Session: 90m`);
  console.log('===============================================================');

  // 1. Clean up any existing CHEM_9 assignments on targetDate
  const existingAsgns = await prisma.daily_student_assignments.findMany({
    where: {
      student_id: CONSTANTS.STUDENT_ID,
      assigned_date: targetDate,
      learning_units: {
        subject_id: CONSTANTS.SUBJECT_ID
      }
    },
    include: {
      assessment_attempts: true
    }
  });

  if (existingAsgns.length > 0) {
    console.log(`⚠️ Found ${existingAsgns.length} previous CHEM_9 assignment(s) on ${CONSTANTS.ASSIGNED_DATE}. Cleaning up...`);
    for (const asgn of existingAsgns) {
      for (const att of asgn.assessment_attempts) {
        await prisma.student_answers.deleteMany({ where: { attempt_id: att.id } });
        await prisma.assessment_attempts.delete({ where: { id: att.id } });
      }
      await prisma.daily_student_assignments.delete({ where: { id: asgn.id } });
    }
    console.log('✓ Cleaned previous mission records.');
  }

  // 2. Create Learning Unit (Flight Briefing)
  const unit = await prisma.learning_units.create({
    data: {
      subject_id: CONSTANTS.SUBJECT_ID,
      created_by: CONSTANTS.TEACHER_ID,
      title: 'Lesson 32: Polymer',
      description: 'Ultra-concise KHTN 9 Flight Briefing & Interactive 3D Polymer Lab: Monomers, repeating units, chain structures, polymerization reactions, plastics/fibers/rubber/composites, and the 5R environmental protocol.',
      lecture_content_markdown: LECTURE_MARKDOWN,
      lecture_attachments: [],
      is_template: true
    }
  });
  console.log(`✅ Created Learning Unit: ${unit.id} ("${unit.title}")`);

  // 3. Create Daily Student Assignment Card
  const assignment = await prisma.daily_student_assignments.create({
    data: {
      student_id: CONSTANTS.STUDENT_ID,
      learning_unit_id: unit.id,
      assigned_by: CONSTANTS.TEACHER_ID,
      assigned_date: targetDate,
      custom_session_minutes: 90,
      teacher_daily_note: '🚀 Flight Telemetry Engaged! Welcome to Lesson 32: Polymer (30/11/2026), Astronaut Cadet Keithley! Review the concise Flight Briefing & Interactive 3D Polymer Lab first, then complete all 30 cosmic problems across 8 planetary sectors.',
      is_published: true
    }
  });
  console.log(`✅ Created Daily Assignment Card: ${assignment.id}`);

  // 4. Create In-Session Assessment
  const assessment = await prisma.assessments.create({
    data: {
      learning_unit_id: unit.id,
      type: 'IN_SESSION_90M',
      title: 'Cosmic Chemistry In-Session Mission: Polymer (90m)',
      instructions: 'Timed celestial chemistry assessment with per-question chronometer controls. 30 problems covering polymer concepts, monomers, chain structures, polymerization reactions, plastics, fibers, rubber, composites, 5R principle, and yield calculations across 8 planetary sectors. 100% English telemetry.',
      time_limit_minutes: 90,
      max_score: 10.0
    }
  });
  console.log(`✅ Created In-Session Assessment: ${assessment.id}`);

  // 5. Bulk Create Questions
  for (const q of QUESTIONS_DATA) {
    const questionPayload = {
      content_markdown: q.content_markdown,
      sectionName: q.sectionName,
      options: q.options.map((opt) => ({ id: opt.id, text: opt.text })),
      correct_option_id: q.correct_option_id
    };

    const gradingPayload = {
      correct_option_id: q.correct_option_id,
      explanation_markdown: q.explanation,
      explanation: q.explanation
    };

    await prisma.questions.create({
      data: {
        assessment_id: assessment.id,
        order_index: q.order_index,
        points: q.points,
        type: q.type,
        question_payload: questionPayload,
        grading_key_payload: gradingPayload
      }
    });
  }
  console.log(`✅ Loaded ${QUESTIONS_DATA.length} problems into Assessment questions.`);

  // 6. Initialize Assessment Attempt (NOT_STARTED)
  const attempt = await prisma.assessment_attempts.create({
    data: {
      daily_assignment_id: assignment.id,
      assessment_id: assessment.id,
      student_id: CONSTANTS.STUDENT_ID,
      status: 'NOT_STARTED'
    }
  });
  console.log(`✅ Initialized Mission Attempt: ${attempt.id} (Status: NOT_STARTED)`);
  console.log('\n🎉 ALL SYSTEMS GO: Lesson 32 Polymer Mission deployed successfully!');
}

seed()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
