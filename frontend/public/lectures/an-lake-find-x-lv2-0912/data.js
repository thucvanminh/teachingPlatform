window.PRINCESS_LESSON = {
  i18n: {
    questionWord: 'Floor',
    correctPrefix: '🎉 FLOOR CLEARED, PRINCESS AN!',
    wrongMsg: 'Oops! Remember: put a box around [× or ÷] first, peel the outer layer, and try again! 🏰💖',
    nextBtn: '➡️ Climb Next Floor',
    finishBtn: '👑 Claim Crystal Tower Crown!',
    playAgainBtn: '🔄 Climb Again'
  },
  meta: {
    title: '🏰 Crystal Tower: Level 1 & Level 2 Find-x (Exact Division)',
    dateBadge: '💎 Crystal Tower LV 1–2 • 09/12/2026',
    subtitleHtml: 'Level-Up Mission for <strong>an_lake</strong> • Master <strong>Simplify Right Side (LV 1)</strong> &amp; <strong>Peel Outer Layer / Subtraction &amp; Divisor Traps (LV 2)</strong>!',
    storyTabLabel: '📖 1. LV 1 & LV 2 Guide',
    simTabLabel: '🪄 2. Layer-Peeling Wand',
    quizTabLabel: '👑 3. 20 Tower Floors',
    parentsTabLabel: '💌 4. Parents\' Guide',
    footerHtml: '👑 Princess Math Academy • <strong>An Lake</strong> • 09/12/2026'
  },
  story: {
    emoji: '👸🏰💎✨',
    html: `
      <p>Ready to climb the <strong>Crystal Tower (LV 1 &amp; LV 2)</strong>, Princess <strong>An Lake</strong>? 🏰</p>
      <p style="margin-top:8px;">Today every equation uses <strong>2 clean steps</strong> and <strong>100% exact division (zero remainders!)</strong>. Use your <strong>2 Magic Triangles</strong> from yesterday — just simplify the right side (LV 1) or put a box around <code>[× / ÷]</code> first (LV 2)!</p>
    `,
    imgSrc: '/images/lop1/find_x_lv2_0912/lecture_find_x_lv2_0912.svg',
    imgAlt: 'Crystal Tower Guide: Level 1 & Level 2 Find-x',
    stepsTitle: '🗝️ 4 Clear Steps to Conquer LV 1 & LV 2',
    steps: [
      {
        badge: 'LV 1: Simplify Right Side',
        color: '#3B82F6',
        html: 'In <code>x × 6 = 145 + 215</code> or <code>960 ÷ x = 32 - 24</code>, <strong>always compute the right side first</strong> so it becomes a simple 1-step Magic Triangle!'
      },
      {
        badge: 'LV 2: Put a Box Around [× / ÷]',
        color: '#EC4899',
        html: 'In <code>x × 4 + 135 = 555</code>, put a mystery box around <code>[x × 4]</code>. Find the box first: <code>[x × 4] = 555 - 135 = 420</code>, then <code>x = 420 ÷ 4 = 105</code>!'
      },
      {
        badge: 'LV 2 Trap: Big - [Box] = Left',
        color: '#F59E0B',
        html: 'In <code>800 - [x × 5] = 275</code> or <code>640 - [x ÷ 4] = 515</code>, 800 and 640 are the <strong>BIG starts</strong>! So <code>[Box] = BIG - Left</code>!'
      },
      {
        badge: 'LV 2 Trap: Hidden Divisor',
        color: '#8B5CF6',
        html: 'In <code>900 - [720 ÷ x] = 810</code>, first find <code>[720 ÷ x] = 900 - 810 = 90</code>. Then <code>x</code> is the Divisor: <code>x = 720 ÷ 90 = 8</code>!'
      }
    ],
    examplesTitle: '✨ 4 Worked Examples (Check Every Answer!)',
    examples: [
      {
        title: '🔹 LV 1: x ÷ 5 = 420 ÷ 3',
        titleColor: '#1D4ED8',
        html: 'Step 1: 420 &divide; 3 = 140. Step 2: x &divide; 5 = 140 &rarr; x = 140 &times; 5 = 700. <strong>Check:</strong> 700 &divide; 5 = 140 &check;',
        formula: 'x ÷ 5 = 140 ➔ x = 700'
      },
      {
        title: '💖 LV 2: x × 4 + 135 = 555',
        titleColor: '#BE185D',
        html: 'Step 1: [x &times; 4] = 555 &minus; 135 = 420. Step 2: x = 420 &divide; 4 = 105. <strong>Check:</strong> 105 &times; 4 + 135 = 555 &check;',
        formula: '[x × 4] = 420 ➔ x = 105'
      },
      {
        title: '⚠️ LV 2 Trap: 640 - x ÷ 4 = 515',
        titleColor: '#B45309',
        html: 'Step 1: [x &divide; 4] = 640 &minus; 515 = 125. Step 2: x = 125 &times; 4 = 500. <strong>Check:</strong> 640 &minus; 125 = 515 &check;',
        formula: '[x ÷ 4] = 125 ➔ x = 500'
      },
      {
        title: '👑 LV 2 Trap: 900 - 720 ÷ x = 810',
        titleColor: '#6B21A8',
        html: 'Step 1: [720 &divide; x] = 900 &minus; 810 = 90. Step 2: x = 720 &divide; 90 = 8. <strong>Check:</strong> 900 &minus; 90 = 810 &check;',
        formula: '[720 ÷ x] = 90 ➔ x = 8'
      }
    ]
  },
  sim: {
    title: '🪄 Layer-Peeling Wand: Solve LV 1 & LV 2 Step-by-Step',
    subtitle: 'Pick an equation and click "Next Step" to watch each layer peel away!',
    cases: [
      {
        label: '🔹 x × 6 = 145 + 215',
        dividend: 'x × 6 = 145 + 215',
        divisor: 'LV 1',
        steps: [
          { rows: [], q: '?', msg: 'LV 1: Always simplify the right side (<strong>145 + 215</strong>) first!' },
          { rows: ['x × 6 = 360'], q: 'Step 1', msg: 'Step 1: <strong>145 + 215 = 360</strong>. Now we have <strong>x × 6 = 360</strong>.' },
          { rows: ['x × 6 = 360', 'x = 360 ÷ 6 = 60'], q: '60', msg: 'Step 2: <strong>x = 360 ÷ 6 = 60</strong>! Check: 60 × 6 = 360 ✓' }
        ]
      },
      {
        label: '💖 x × 4 + 135 = 555',
        dividend: 'x × 4 + 135 = 555',
        divisor: 'LV 2',
        steps: [
          { rows: [], q: '?', msg: 'LV 2: Put a box around <strong>[x × 4]</strong> and peel off <strong>+ 135</strong>!' },
          { rows: ['[x × 4] = 555 - 135', '[x × 4] = 420'], q: 'Step 1', msg: 'Step 1: <strong>x × 4 = 555 - 135 = 420</strong>.' },
          { rows: ['x = 420 ÷ 4', 'x = 105'], q: '105', msg: 'Step 2: <strong>x = 420 ÷ 4 = 105</strong>! Check: 105 × 4 + 135 = 555 ✓' }
        ]
      },
      {
        label: '⚠️ 800 - x × 5 = 275',
        dividend: '800 - x × 5 = 275',
        divisor: 'Trap',
        steps: [
          { rows: [], q: '?', msg: 'Subtraction Trap! 800 is the BIG start, and <strong>[x × 5]</strong> is taken away!' },
          { rows: ['[x × 5] = 800 - 275', '[x × 5] = 525'], q: 'Step 1', msg: 'Step 1: <strong>x × 5 = 800 - 275 = 525</strong>.' },
          { rows: ['x = 525 ÷ 5', 'x = 105'], q: '105', msg: 'Step 2: <strong>x = 525 ÷ 5 = 105</strong>! Check: 800 - 525 = 275 ✓' }
        ]
      },
      {
        label: '👑 900 - 720 ÷ x = 810',
        dividend: '900 - 720 ÷ x = 810',
        divisor: 'Boss',
        steps: [
          { rows: [], q: '?', msg: 'Hidden Divisor Trap! Put a box around <strong>[720 ÷ x]</strong> first!' },
          { rows: ['[720 ÷ x] = 900 - 810', '[720 ÷ x] = 90'], q: 'Step 1', msg: 'Step 1: <strong>720 ÷ x = 900 - 810 = 90</strong>.' },
          { rows: ['x = 720 ÷ 90', 'x = 8'], q: '8', msg: 'Step 2: <strong>x = 720 ÷ 90 = 8</strong>! Check: 900 - 90 = 810 ✓' }
        ]
      }
    ]
  },
  quiz: {
    title: '👑 20-Floor Crystal Tower (LV 1 & LV 2)',
    winTitle: 'CONGRATULATIONS PRINCESS AN LAKE!',
    winSummaryHtml: 'You conquered all <strong>20/20 floors (LV 1 &amp; LV 2)</strong> of the Crystal Tower! 🏰💎👑',
    questions: [
      { prompt: '🔹 <strong>Floor 1:</strong> Find <strong>x</strong> in: <strong>x &times; 6 = 145 + 215</strong>', img: '/images/lop1/find_x_lv2_0912/q01.svg', options: [{ id: 'A', text: '50' }, { id: 'B', text: '60' }, { id: 'C', text: '70' }, { id: 'D', text: '65' }], correct: 'B', explain: 'Step 1: 145 + 215 = 360. Step 2: x = 360 ÷ 6 = 60!' },
      { prompt: '🔹 <strong>Floor 2:</strong> Find <strong>x</strong> in: <strong>x &divide; 5 = 420 &divide; 3</strong>', img: '/images/lop1/find_x_lv2_0912/q02.svg', options: [{ id: 'A', text: '600' }, { id: 'B', text: '650' }, { id: 'C', text: '750' }, { id: 'D', text: '700' }], correct: 'D', explain: 'Step 1: 420 ÷ 3 = 140. Step 2: x = 140 × 5 = 700!' },
      { prompt: '🔹 <strong>Floor 3:</strong> Find <strong>x</strong> in: <strong>960 &divide; x = 32 &minus; 24</strong>', img: '/images/lop1/find_x_lv2_0912/q03.svg', options: [{ id: 'A', text: '120' }, { id: 'B', text: '110' }, { id: 'C', text: '130' }, { id: 'D', text: '12' }], correct: 'A', explain: 'Step 1: 32 - 24 = 8. Step 2: x = 960 ÷ 8 = 120!' },
      { prompt: '🔹 <strong>Floor 4:</strong> Find <strong>x</strong> in: <strong>4 &times; x = 156 &times; 2</strong>', img: '/images/lop1/find_x_lv2_0912/q04.svg', options: [{ id: 'A', text: '74' }, { id: 'B', text: '82' }, { id: 'C', text: '78' }, { id: 'D', text: '76' }], correct: 'C', explain: 'Step 1: 156 × 2 = 312. Step 2: x = 312 ÷ 4 = 78!' },
      { prompt: '🔹 <strong>Floor 5:</strong> Find <strong>x</strong> in: <strong>x &times; 5 = 650 &minus; 125</strong>', img: '/images/lop1/find_x_lv2_0912/q05.svg', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '100' }], correct: 'B', explain: 'Step 1: 650 - 125 = 525. Step 2: x = 525 ÷ 5 = 105!' },
      { prompt: '🔹 <strong>Floor 6:</strong> Find <strong>x</strong> in: <strong>x &divide; 4 = 85 + 40</strong>', img: '/images/lop1/find_x_lv2_0912/q06.svg', options: [{ id: 'A', text: '500' }, { id: 'B', text: '480' }, { id: 'C', text: '520' }, { id: 'D', text: '125' }], correct: 'A', explain: 'Step 1: 85 + 40 = 125. Step 2: x = 125 × 4 = 500!' },
      { prompt: '🔹 <strong>Floor 7:</strong> Find <strong>x</strong> in: <strong>720 &divide; x = 18 &divide; 3</strong>', img: '/images/lop1/find_x_lv2_0912/q07.svg', options: [{ id: 'A', text: '12' }, { id: 'B', text: '110' }, { id: 'C', text: '130' }, { id: 'D', text: '120' }], correct: 'D', explain: 'Step 1: 18 ÷ 3 = 6. Step 2: x = 720 ÷ 6 = 120!' },
      { prompt: '🔹 <strong>Floor 8:</strong> Find <strong>x</strong> in: <strong>3 &times; x = 124 + 194</strong>', img: '/images/lop1/find_x_lv2_0912/q08.svg', options: [{ id: 'A', text: '16' }, { id: 'B', text: '116' }, { id: 'C', text: '106' }, { id: 'D', text: '104' }], correct: 'C', explain: 'Step 1: 124 + 194 = 318. Step 2: x = 318 ÷ 3 = 106!' },
      { prompt: '💖 <strong>Floor 9:</strong> Find <strong>x</strong> in: <strong>x &times; 4 + 135 = 555</strong>', img: '/images/lop1/find_x_lv2_0912/q09.svg', options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct: 'A', explain: 'Step 1: [x × 4] = 555 - 135 = 420. Step 2: x = 420 ÷ 4 = 105!' },
      { prompt: '💖 <strong>Floor 10:</strong> Find <strong>x</strong> in: <strong>x &divide; 3 &minus; 45 = 115</strong>', img: '/images/lop1/find_x_lv2_0912/q10.svg', options: [{ id: 'A', text: '210' }, { id: 'B', text: '450' }, { id: 'C', text: '460' }, { id: 'D', text: '480' }], correct: 'D', explain: 'Step 1: [x ÷ 3] = 115 + 45 = 160. Step 2: x = 160 × 3 = 480!' },
      { prompt: '⚠️ <strong>Floor 11:</strong> Subtraction Trap! Find <strong>x</strong> in: <strong>800 &minus; x &times; 5 = 275</strong>', img: '/images/lop1/find_x_lv2_0912/q11.svg', options: [{ id: 'A', text: '115' }, { id: 'B', text: '105' }, { id: 'C', text: '95' }, { id: 'D', text: '100' }], correct: 'B', explain: 'Step 1: [x × 5] = 800 - 275 = 525. Step 2: x = 525 ÷ 5 = 105!' },
      { prompt: '⚠️ <strong>Floor 12:</strong> Find <strong>x</strong> in: <strong>640 &minus; x &divide; 4 = 515</strong>', img: '/images/lop1/find_x_lv2_0912/q12.svg', options: [{ id: 'A', text: '480' }, { id: 'B', text: '520' }, { id: 'C', text: '500' }, { id: 'D', text: '125' }], correct: 'C', explain: 'Step 1: [x ÷ 4] = 640 - 515 = 125. Step 2: x = 125 × 4 = 500!' },
      { prompt: '💖 <strong>Floor 13:</strong> Find <strong>x</strong> in: <strong>325 + 630 &divide; x = 430</strong>', img: '/images/lop1/find_x_lv2_0912/q13.svg', options: [{ id: 'A', text: '6' }, { id: 'B', text: '5' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct: 'A', explain: 'Step 1: [630 ÷ x] = 430 - 325 = 105. Step 2: x = 630 ÷ 105 = 6!' },
      { prompt: '⚠️ <strong>Floor 14:</strong> Hidden Divisor Trap! Find <strong>x</strong> in: <strong>900 &minus; 720 &divide; x = 810</strong>', img: '/images/lop1/find_x_lv2_0912/q14.svg', options: [{ id: 'A', text: '6' }, { id: 'B', text: '9' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct: 'D', explain: 'Step 1: [720 ÷ x] = 900 - 810 = 90. Step 2: x = 720 ÷ 90 = 8!' },
      { prompt: '💖 <strong>Floor 15:</strong> Find <strong>x</strong> in: <strong>x &times; 6 &minus; 120 = 540</strong>', img: '/images/lop1/find_x_lv2_0912/q15.svg', options: [{ id: 'A', text: '70' }, { id: 'B', text: '110' }, { id: 'C', text: '100' }, { id: 'D', text: '120' }], correct: 'B', explain: 'Step 1: [x × 6] = 540 + 120 = 660. Step 2: x = 660 ÷ 6 = 110!' },
      { prompt: '💖 <strong>Floor 16:</strong> Find <strong>x</strong> in: <strong>240 + x &divide; 5 = 360</strong>', img: '/images/lop1/find_x_lv2_0912/q16.svg', options: [{ id: 'A', text: '500' }, { id: 'B', text: '550' }, { id: 'C', text: '600' }, { id: 'D', text: '120' }], correct: 'C', explain: 'Step 1: [x ÷ 5] = 360 - 240 = 120. Step 2: x = 120 × 5 = 600!' },
      { prompt: '⚠️ <strong>Floor 17:</strong> Subtraction Trap! Find <strong>x</strong> in: <strong>750 &minus; x &times; 3 = 426</strong>', img: '/images/lop1/find_x_lv2_0912/q17.svg', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '104' }], correct: 'A', explain: 'Step 1: [x × 3] = 750 - 426 = 324. Step 2: x = 324 ÷ 3 = 108!' },
      { prompt: '⚠️ <strong>Floor 18:</strong> Find <strong>x</strong> in: <strong>500 &minus; x &divide; 6 = 415</strong>', img: '/images/lop1/find_x_lv2_0912/q18.svg', options: [{ id: 'A', text: '480' }, { id: 'B', text: '510' }, { id: 'C', text: '540' }, { id: 'D', text: '85' }], correct: 'B', explain: 'Step 1: [x ÷ 6] = 500 - 415 = 85. Step 2: x = 85 × 6 = 510!' },
      { prompt: '💖 <strong>Floor 19:</strong> Find <strong>x</strong> in: <strong>180 + 840 &divide; x = 300</strong>', img: '/images/lop1/find_x_lv2_0912/q19.svg', options: [{ id: 'A', text: '6' }, { id: 'B', text: '8' }, { id: 'C', text: '9' }, { id: 'D', text: '7' }], correct: 'D', explain: 'Step 1: [840 ÷ x] = 300 - 180 = 120. Step 2: x = 840 ÷ 120 = 7!' },
      { prompt: '👑 <strong>Final Floor #20:</strong> Find <strong>x</strong> in: <strong>950 &minus; 936 &divide; x = 638</strong>', img: '/images/lop1/find_x_lv2_0912/q20.svg', options: [{ id: 'A', text: '3' }, { id: 'B', text: '4' }, { id: 'C', text: '2' }, { id: 'D', text: '6' }], correct: 'A', explain: 'Step 1: [936 ÷ x] = 950 - 638 = 312. Step 2: x = 936 ÷ 312 = 3! Grand Crown unlocked!' }
    ]
  },
  parents: {
    title: '💌 Parents\' Companion Guide',
    tips: [
      '<strong>Focused 2-Level Progression:</strong> Floors 1–8 build fluency in simplifying the right side first (LV 1). Floors 9–20 introduce peeling one outer layer (+ or -) around a multiplication/division box (LV 2).',
      '<strong>The Box Trick:</strong> Have Princess An draw a rectangle around <code>[x × 5]</code> or <code>[720 ÷ x]</code> on scrap paper so she treats it as ONE mystery number first!',
      '<strong>Zero Remainders:</strong> Every division divides evenly, so if she gets a remainder, she knows immediately to re-check Step 1.'
    ]
  }
};
