window.PRINCESS_LESSON = {
  i18n: {
    questionWord: 'Floor',
    correctPrefix: '🎉 FLOOR CLEARED, PRINCESS AN!',
    wrongMsg: 'Oops! Try peeling one layer at a time and check your arithmetic! 🏰💖',
    nextBtn: '➡️ Climb Next Floor',
    finishBtn: '👑 Claim Crystal Tower Crown!',
    playAgainBtn: '🔄 Climb Again'
  },
  meta: {
    title: '🏰 Crystal Tower: Find-x Level Up! (Exact Division Edition)',
    dateBadge: '💎 Royal Crystal Tower • 08/12/2026',
    subtitleHtml: 'Level-Up Challenge for <strong>an_lake</strong> • Master <strong>2-Step, Parentheses &amp; Grouped-x Equations</strong> (Zero Remainders!)',
    storyTabLabel: '📖 1. 4 Pro Strategies',
    simTabLabel: '🪄 2. Layer-Peeling Wand',
    quizTabLabel: '👑 3. 20 Tower Floors',
    parentsTabLabel: '💌 4. Parents\' Guide',
    footerHtml: '👑 Princess Math Academy • <strong>An Lake</strong> • 08/12/2026'
  },
  story: {
    emoji: '👸🏰💎✨',
    html: `
      <p>Welcome to the <strong>20-Floor Crystal Tower</strong>, Princess <strong>An Lake</strong>! 🏰</p>
      <p style="margin-top:8px;">You already mastered basic Find-<strong>x</strong> equations! Today we <strong>level up</strong> to multi-step locks, hidden divisors, parentheses, and grouped-<strong>x</strong> boxes — and every single division is <strong>100% exact (no remainders!)</strong>.</p>
    `,
    imgSrc: '/images/lop1/find_x_pro_0812/lecture_find_x_pro_0812.svg',
    imgAlt: '4 Pro Strategies to Solve Harder Find-x Equations',
    stepsTitle: '🗝️ The 4 Pro Strategies for Climbing the Crystal Tower',
    steps: [
      {
        badge: 'Strategy 1: Simplify Right',
        color: '#3B82F6',
        html: 'Whenever the right side has a calculation (like <code>145 + 215</code> or <code>420 ÷ 3</code>), <strong>compute it first</strong> to turn the problem into a simple 1-step lock!'
      },
      {
        badge: 'Strategy 2: Peel Outer Layer',
        color: '#EC4899',
        html: 'In <code>800 - x × 5 = 275</code>, treat <code>(x × 5)</code> as ONE mystery box! Peel the subtraction first: <code>x × 5 = 800 - 275 = 525</code>, then divide by 5.'
      },
      {
        badge: 'Strategy 3: Parentheses Box',
        color: '#F59E0B',
        html: 'In <code>840 ÷ (x - 14) = 7</code>, treat <code>(x - 14)</code> as the Divisor! So <code>x - 14 = 840 ÷ 7 = 120</code>, then <code>x = 120 + 14 = 134</code>.'
      },
      {
        badge: 'Strategy 4: Group x Boxes!',
        color: '#8B5CF6',
        html: 'See <code>x × 3 + x × 2 = 625</code>? Think: <strong>3 boxes of x + 2 boxes of x = 5 boxes of x</strong>! So <code>x × 5 = 625</code> &rarr; <code>x = 125</code>!'
      }
    ],
    examplesTitle: '✨ 4 Worked Boss Examples (Always Check Your Answer!)',
    examples: [
      {
        title: '🔹 Level 1: Simplify Right (x ÷ 5 = 420 ÷ 3)',
        titleColor: '#1D4ED8',
        html: 'Step 1: 420 &divide; 3 = 140. Step 2: x &divide; 5 = 140 &rarr; x = 140 &times; 5 = 700. <strong>Check:</strong> 700 &divide; 5 = 140 &check;',
        formula: 'x ÷ 5 = 140 ➔ x = 700'
      },
      {
        title: '💖 Level 2: Subtraction Trap (640 - x ÷ 4 = 515)',
        titleColor: '#BE185D',
        html: 'Step 1: x &divide; 4 = 640 &minus; 515 = 125. Step 2: x = 125 &times; 4 = 500. <strong>Check:</strong> 640 &minus; 125 = 515 &check;',
        formula: 'x ÷ 4 = 125 ➔ x = 500'
      },
      {
        title: '⭐ Level 3: Parentheses Divisor (960 ÷ (x + 28) = 8)',
        titleColor: '#B45309',
        html: 'Step 1: x + 28 = 960 &divide; 8 = 120. Step 2: x = 120 &minus; 28 = 92. <strong>Check:</strong> 960 &divide; 120 = 8 &check;',
        formula: 'x + 28 = 120 ➔ x = 92'
      },
      {
        title: '👑 Level 4: Grouped x (x × 7 - x × 3 = 432)',
        titleColor: '#6B21A8',
        html: 'Step 1: 7 boxes &minus; 3 boxes = 4 boxes &rarr; x &times; 4 = 432. Step 2: x = 432 &divide; 4 = 108 &check;',
        formula: 'x × 4 = 432 ➔ x = 108'
      }
    ]
  },
  sim: {
    title: '🪄 Layer-Peeling Wand: Solve Multi-Step Locks',
    subtitle: 'Pick a Crystal Tower lock and click "Next Step" to peel each layer one by one!',
    cases: [
      {
        label: '💖 800 - x × 5 = 275',
        dividend: '800 - x × 5 = 275',
        divisor: 'Level 2',
        steps: [
          { rows: [], q: '?', msg: 'Treat <strong>(x × 5)</strong> as one box being subtracted from 800!' },
          { rows: ['x × 5 = 800 - 275', 'x × 5 = 525'], q: 'Step 1', msg: 'Step 1: <strong>x × 5 = 800 - 275 = 525</strong>.' },
          { rows: ['x = 525 ÷ 5', 'x = 105'], q: '105', msg: 'Step 2: <strong>x = 525 ÷ 5 = 105</strong>! Check: 800 - 105 × 5 = 275 ✓' }
        ]
      },
      {
        label: '⭐ 840 ÷ (x - 14) = 7',
        dividend: '840 ÷ (x - 14) = 7',
        divisor: 'Level 3',
        steps: [
          { rows: [], q: '?', msg: 'Treat <strong>(x - 14)</strong> as the Divisor! Use Divisor = Dividend ÷ Quotient.' },
          { rows: ['x - 14 = 840 ÷ 7', 'x - 14 = 120'], q: 'Step 1', msg: 'Step 1: <strong>x - 14 = 840 ÷ 7 = 120</strong>.' },
          { rows: ['x = 120 + 14', 'x = 134'], q: '134', msg: 'Step 2: <strong>x = 120 + 14 = 134</strong>! Check: 840 ÷ (134 - 14) = 7 ✓' }
        ]
      },
      {
        label: '💎 x × 3 + x × 2 = 625',
        dividend: 'x × 3 + x × 2 = 625',
        divisor: 'Pro',
        steps: [
          { rows: [], q: '?', msg: 'Group matching <strong>x</strong> boxes: 3 boxes + 2 boxes = 5 boxes!' },
          { rows: ['x × (3 + 2) = 625', 'x × 5 = 625'], q: 'Step 1', msg: 'Step 1: <strong>x × 5 = 625</strong>.' },
          { rows: ['x = 625 ÷ 5', 'x = 125'], q: '125', msg: 'Step 2: <strong>x = 625 ÷ 5 = 125</strong>! Check: 375 + 250 = 625 ✓' }
        ]
      },
      {
        label: '👑 (x × 4 + 80) ÷ 5 = 120',
        dividend: '(x × 4 + 80) ÷ 5 = 120',
        divisor: 'Boss',
        steps: [
          { rows: [], q: '?', msg: '3-Step Boss! Peel the outermost <strong>÷ 5</strong> first!' },
          { rows: ['x × 4 + 80 = 120 × 5', 'x × 4 + 80 = 600'], q: 'Step 1', msg: 'Step 1: <strong>x × 4 + 80 = 600</strong>.' },
          { rows: ['x × 4 = 600 - 80 = 520', 'x = 520 ÷ 4 = 130'], q: '130', msg: 'Step 2 & 3: <strong>x × 4 = 520 ➔ x = 130</strong>! Grand Crown unlocked! ✓' }
        ]
      }
    ]
  },
  quiz: {
    title: '👑 20-Floor Crystal Tower',
    winTitle: 'CONGRATULATIONS GRAND MASTER AN LAKE!',
    winSummaryHtml: 'You climbed all <strong>20/20 floors</strong> of the Crystal Tower and mastered advanced Find-x equations! 🏰💎👑',
    questions: [
      { prompt: '🔹 <strong>Floor 1:</strong> Find <strong>x</strong> in: <strong>x &times; 6 = 145 + 215</strong>', img: '/images/lop1/find_x_pro_0812/q01.svg', options: [{ id: 'A', text: '50' }, { id: 'B', text: '60' }, { id: 'C', text: '70' }, { id: 'D', text: '65' }], correct: 'B', explain: 'Step 1: 145 + 215 = 360. Step 2: x = 360 ÷ 6 = 60!' },
      { prompt: '🔹 <strong>Floor 2:</strong> Find <strong>x</strong> in: <strong>x &divide; 5 = 420 &divide; 3</strong>', img: '/images/lop1/find_x_pro_0812/q02.svg', options: [{ id: 'A', text: '600' }, { id: 'B', text: '650' }, { id: 'C', text: '750' }, { id: 'D', text: '700' }], correct: 'D', explain: 'Step 1: 420 ÷ 3 = 140. Step 2: x = 140 × 5 = 700!' },
      { prompt: '🔹 <strong>Floor 3:</strong> Find <strong>x</strong> in: <strong>960 &divide; x = 32 &minus; 24</strong>', img: '/images/lop1/find_x_pro_0812/q03.svg', options: [{ id: 'A', text: '120' }, { id: 'B', text: '110' }, { id: 'C', text: '130' }, { id: 'D', text: '12' }], correct: 'A', explain: 'Step 1: 32 - 24 = 8. Step 2: x = 960 ÷ 8 = 120!' },
      { prompt: '🔹 <strong>Floor 4:</strong> Find <strong>x</strong> in: <strong>4 &times; x = 156 &times; 2</strong>', img: '/images/lop1/find_x_pro_0812/q04.svg', options: [{ id: 'A', text: '74' }, { id: 'B', text: '82' }, { id: 'C', text: '78' }, { id: 'D', text: '76' }], correct: 'C', explain: 'Step 1: 156 × 2 = 312. Step 2: x = 312 ÷ 4 = 78!' },
      { prompt: '💖 <strong>Floor 5:</strong> Find <strong>x</strong> in: <strong>x &times; 4 + 135 = 555</strong>', img: '/images/lop1/find_x_pro_0812/q05.svg', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct: 'B', explain: 'Step 1: x × 4 = 555 - 135 = 420. Step 2: x = 420 ÷ 4 = 105!' },
      { prompt: '💖 <strong>Floor 6:</strong> Find <strong>x</strong> in: <strong>x &divide; 3 &minus; 45 = 115</strong>', img: '/images/lop1/find_x_pro_0812/q06.svg', options: [{ id: 'A', text: '480' }, { id: 'B', text: '210' }, { id: 'C', text: '450' }, { id: 'D', text: '460' }], correct: 'A', explain: 'Step 1: x ÷ 3 = 115 + 45 = 160. Step 2: x = 160 × 3 = 480!' },
      { prompt: '⚠️ <strong>Floor 7:</strong> Subtraction Trap! Find <strong>x</strong> in: <strong>800 &minus; x &times; 5 = 275</strong>', img: '/images/lop1/find_x_pro_0812/q07.svg', options: [{ id: 'A', text: '115' }, { id: 'B', text: '95' }, { id: 'C', text: '100' }, { id: 'D', text: '105' }], correct: 'D', explain: 'Step 1: x × 5 = 800 - 275 = 525. Step 2: x = 525 ÷ 5 = 105!' },
      { prompt: '⚠️ <strong>Floor 8:</strong> Find <strong>x</strong> in: <strong>640 &minus; x &divide; 4 = 515</strong>', img: '/images/lop1/find_x_pro_0812/q08.svg', options: [{ id: 'A', text: '480' }, { id: 'B', text: '520' }, { id: 'C', text: '500' }, { id: 'D', text: '125' }], correct: 'C', explain: 'Step 1: x ÷ 4 = 640 - 515 = 125. Step 2: x = 125 × 4 = 500!' },
      { prompt: '💖 <strong>Floor 9:</strong> Find <strong>x</strong> in: <strong>325 + 630 &divide; x = 430</strong>', img: '/images/lop1/find_x_pro_0812/q09.svg', options: [{ id: 'A', text: '6' }, { id: 'B', text: '5' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct: 'A', explain: 'Step 1: 630 ÷ x = 430 - 325 = 105. Step 2: x = 630 ÷ 105 = 6!' },
      { prompt: '⚠️ <strong>Floor 10:</strong> Find <strong>x</strong> in: <strong>900 &minus; 720 &divide; x = 810</strong>', img: '/images/lop1/find_x_pro_0812/q10.svg', options: [{ id: 'A', text: '6' }, { id: 'B', text: '9' }, { id: 'C', text: '7' }, { id: 'D', text: '8' }], correct: 'D', explain: 'Step 1: 720 ÷ x = 900 - 810 = 90. Step 2: x = 720 ÷ 90 = 8!' },
      { prompt: '⭐ <strong>Floor 11:</strong> Find <strong>x</strong> in: <strong>(x + 145) &times; 3 = 975</strong>', img: '/images/lop1/find_x_pro_0812/q11.svg', options: [{ id: 'A', text: '170' }, { id: 'B', text: '180' }, { id: 'C', text: '190' }, { id: 'D', text: '325' }], correct: 'B', explain: 'Step 1: x + 145 = 975 ÷ 3 = 325. Step 2: x = 325 - 145 = 180!' },
      { prompt: '⭐ <strong>Floor 12:</strong> Find <strong>x</strong> in: <strong>(x &minus; 86) &divide; 4 = 125</strong>', img: '/images/lop1/find_x_pro_0812/q12.svg', options: [{ id: 'A', text: '414' }, { id: 'B', text: '500' }, { id: 'C', text: '586' }, { id: 'D', text: '576' }], correct: 'C', explain: 'Step 1: x - 86 = 125 × 4 = 500. Step 2: x = 500 + 86 = 586!' },
      { prompt: '⭐ <strong>Floor 13:</strong> Find <strong>x</strong> in: <strong>(750 &minus; x) &times; 2 = 640</strong>', img: '/images/lop1/find_x_pro_0812/q13.svg', options: [{ id: 'A', text: '430' }, { id: 'B', text: '320' }, { id: 'C', text: '420' }, { id: 'D', text: '440' }], correct: 'A', explain: 'Step 1: 750 - x = 640 ÷ 2 = 320. Step 2: x = 750 - 320 = 430!' },
      { prompt: '⭐ <strong>Floor 14:</strong> Brackets as Divisor! Find <strong>x</strong> in: <strong>840 &divide; (x &minus; 14) = 7</strong>', img: '/images/lop1/find_x_pro_0812/q14.svg', options: [{ id: 'A', text: '106' }, { id: 'B', text: '120' }, { id: 'C', text: '144' }, { id: 'D', text: '134' }], correct: 'D', explain: 'Step 1: x - 14 = 840 ÷ 7 = 120. Step 2: x = 120 + 14 = 134!' },
      { prompt: '⭐ <strong>Floor 15:</strong> Brackets as Divisor! Find <strong>x</strong> in: <strong>960 &divide; (x + 28) = 8</strong>', img: '/images/lop1/find_x_pro_0812/q15.svg', options: [{ id: 'A', text: '148' }, { id: 'B', text: '92' }, { id: 'C', text: '120' }, { id: 'D', text: '82' }], correct: 'B', explain: 'Step 1: x + 28 = 960 ÷ 8 = 120. Step 2: x = 120 - 28 = 92!' },
      { prompt: '💎 <strong>Floor 16 (Pro Trick):</strong> Group matching x! Find <strong>x</strong> in: <strong>x &times; 3 + x &times; 2 = 625</strong>', img: '/images/lop1/find_x_pro_0812/q16.svg', options: [{ id: 'A', text: '115' }, { id: 'B', text: '135' }, { id: 'C', text: '125' }, { id: 'D', text: '120' }], correct: 'C', explain: '3 boxes + 2 boxes = 5 boxes ➔ x × 5 = 625 ➔ x = 625 ÷ 5 = 125!' },
      { prompt: '💎 <strong>Floor 17 (Pro Trick):</strong> Group matching x! Find <strong>x</strong> in: <strong>x &times; 7 &minus; x &times; 3 = 432</strong>', img: '/images/lop1/find_x_pro_0812/q17.svg', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '104' }], correct: 'A', explain: '7 boxes - 3 boxes = 4 boxes ➔ x × 4 = 432 ➔ x = 432 ÷ 4 = 108!' },
      { prompt: '👑 <strong>Floor 18 (3-Step Boss):</strong> Find <strong>x</strong> in: <strong>5 &times; (x + 35) &minus; 120 = 630</strong>', img: '/images/lop1/find_x_pro_0812/q18.svg', options: [{ id: 'A', text: '150' }, { id: 'B', text: '105' }, { id: 'C', text: '125' }, { id: 'D', text: '115' }], correct: 'D', explain: 'Step 1: 5 × (x + 35) = 630 + 120 = 750. Step 2: x + 35 = 750 ÷ 5 = 150. Step 3: x = 150 - 35 = 115!' },
      { prompt: '🔮 <strong>Floor 19 (Word Riddle):</strong> Princess An thinks of a secret number <strong>x</strong>. She subtracts <strong>45</strong> from it, then multiplies the result by <strong>6</strong> to get <strong>750</strong>. What is <strong>x</strong>?', img: '/images/lop1/find_x_pro_0812/q19.svg', options: [{ id: 'A', text: '125' }, { id: 'B', text: '170' }, { id: 'C', text: '160' }, { id: 'D', text: '180' }], correct: 'B', explain: '(x - 45) × 6 = 750 ➔ x - 45 = 750 ÷ 6 = 125 ➔ x = 125 + 45 = 170!' },
      { prompt: '👑 <strong>Grand Crown Floor #20:</strong> Find <strong>x</strong> in: <strong>(x &times; 4 + 80) &divide; 5 = 120</strong>', img: '/images/lop1/find_x_pro_0812/q20.svg', options: [{ id: 'A', text: '130' }, { id: 'B', text: '120' }, { id: 'C', text: '140' }, { id: 'D', text: '150' }], correct: 'A', explain: 'Step 1: x × 4 + 80 = 120 × 5 = 600. Step 2: x × 4 = 600 - 80 = 520. Step 3: x = 520 ÷ 4 = 130!' }
    ]
  },
  parents: {
    title: '💌 Parents\' Companion Guide',
    tips: [
      '<strong>Level-Up Focus (No Remainders):</strong> Every division today is 100% exact, so Princess An can focus purely on <strong>multi-step logic</strong>: simplifying the right side, peeling outer layers, parentheses, and grouping like terms (<code>x × 3 + x × 2 = x × 5</code>).',
      '<strong>Help with Subtraction Traps:</strong> For equations like <code>800 - x × 5 = 275</code>, remind her: <em>"800 is the big total; subtract 275 from 800 to find the missing piece (x × 5)!"</em>',
      '<strong>Encourage Vertical Steps:</strong> Writing one clean equation per line makes 3-step Boss questions super easy and error-free.'
    ]
  }
};
