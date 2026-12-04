window.PRINCESS_LESSON = {
  i18n: {
    questionWord: 'Chest',
    correctPrefix: '🎉 UNLOCKED, PRINCESS AN!',
    wrongMsg: 'Hmm, that key didn\'t fit the lock! Check your steps and try again! 🔍💖',
    nextBtn: '➡️ Next Treasure Chest',
    finishBtn: '👑 Claim Grand Detective Crown!',
    playAgainBtn: '🔄 Play Again'
  },
  meta: {
    title: '🔍 Princess Detective & The Crystal Treasure Chest',
    dateBadge: '💎 Royal Winter Vault • 04/12/2026',
    subtitleHtml: 'Special Detective Mission for <strong>an_lake</strong> • Master <strong>Finding the Unknown (?)</strong> in Multiplication, Division &amp; 2-Step Expressions!',
    storyTabLabel: '📖 1. Detective Handbook',
    simTabLabel: '🪄 2. Key-Cracking Wand',
    quizTabLabel: '👑 3. 20 Treasure Chests',
    parentsTabLabel: '💌 4. Parents\' Guide',
    footerHtml: '👑 Princess Math Academy • Detective <strong>An Lake</strong> • 04/12/2026'
  },
  story: {
    emoji: '👸🔍💎✨',
    html: `
      <p>Welcome to the <strong>Royal Winter Vault</strong>, Detective Princess <strong>An Lake</strong>! 🔍</p>
      <p style="margin-top:8px;">Twenty sparkling <strong>Crystal Treasure Chests</strong> are locked with secret number codes (<strong>?</strong>). To open every chest, use the <strong>4 Golden Detective Keys</strong> for 1-step locks and the <strong>"Peel the Onion" Strategy</strong> for 2-step locks! Always remember to <strong>CHECK</strong> your answer by plugging it back in!</p>
    `,
    imgSrc: '/images/lop1/princess_detective_0412/lecture_detective_rules_0412.svg',
    imgAlt: '4 Golden Detective Keys to Unlock Unknown (?)',
    stepsTitle: '🗝️ Complete Detective Reference Guide (1-Step & 2-Step Locks)',
    steps: [
      {
        badge: 'Key 1: Unknown Factor',
        color: '#EC4899',
        html: 'In <strong>? &times; b = c</strong> or <strong>a &times; ? = c</strong>, multiplication reverses to division: <strong>? = Product &divide; Known Factor</strong>. <em>Example:</em> ? &times; 5 = 625 &rarr; ? = 625 &divide; 5 = <strong>125</strong>.'
      },
      {
        badge: 'Key 2: Exact Dividend',
        color: '#3B82F6',
        html: 'In <strong>? &divide; b = q</strong> (exact division), division reverses to multiplication: <strong>? = Quotient &times; Divisor</strong>. <em>Example:</em> ? &divide; 6 = 105 &rarr; ? = 105 &times; 6 = <strong>630</strong>.'
      },
      {
        badge: 'Key 3: With Remainder',
        color: '#F59E0B',
        html: 'In <strong>? &divide; b = q (R r)</strong>, multiply first, THEN add the remainder: <strong>? = (q &times; b) + r</strong>. Golden rule: <strong>r &lt; b</strong> (largest possible remainder when dividing by b is <strong>b &minus; 1</strong>!).'
      },
      {
        badge: 'Key 4: Unknown Divisor',
        color: '#8B5CF6',
        html: '<strong>WATCH OUT FOR THIS TRAP!</strong> In <strong>a &divide; ? = q</strong>, ? is the DIVISOR (not the dividend!). So <strong>? = Dividend &divide; Quotient</strong>. <em>Example:</em> 840 &divide; ? = 4 &rarr; ? = 840 &divide; 4 = <strong>210</strong> (NEVER multiply!).'
      }
    ],
    examplesTitle: '🧅 2-Step Locks: "Peel the Outer Layer First!" + Worked Examples',
    examples: [
      {
        title: '🔍 Worked Example 1: Remainder Lock (? ÷ 5 = 124, R 3)',
        titleColor: '#B45309',
        html: 'Multiply Quotient &times; Divisor first (124 &times; 5 = 620), then add Remainder (+ 3). <strong>Check:</strong> 623 &divide; 5 = 124 (R 3) &check;',
        formula: '? = (124 × 5) + 3 = 620 + 3 = 623'
      },
      {
        title: '⚠️ Worked Example 2: Divisor Trap (840 ÷ ? = 4)',
        titleColor: '#6B21A8',
        html: '? is the Divisor, so divide Dividend by Quotient! <strong>Check:</strong> 840 &divide; 210 = 4 &check;',
        formula: '? = 840 ÷ 4 = 210'
      },
      {
        title: '🧅 Worked Example 3: Parentheses Lock ((? + 25) × 3 = 300)',
        titleColor: '#BE185D',
        html: 'Step 1: Treat (? + 25) as ONE big box &rarr; ? + 25 = 300 &divide; 3 = 100. Step 2: ? = 100 &minus; 25 = 75. <strong>Check:</strong> (75 + 25) &times; 3 = 300 &check;',
        formula: '(? + 25) = 100 ➔ ? = 75'
      },
      {
        title: '🧅 Worked Example 4: No-Bracket 2-Step (? × 4 + 12 = 132)',
        titleColor: '#047857',
        html: 'Step 1: Treat (? &times; 4) as ONE big box &rarr; ? &times; 4 = 132 &minus; 12 = 120. Step 2: ? = 120 &divide; 4 = 30. <strong>Check:</strong> 30 &times; 4 + 12 = 132 &check;',
        formula: '? × 4 = 120 ➔ ? = 30'
      }
    ]
  },
  sim: {
    title: '🪄 Detective Wand: Crack Any Lock Step-by-Step',
    subtitle: 'Pick a lock type and click "Next Step" to watch how Princess Detective An unlocks (?)!',
    cases: [
      {
        label: '🗝️ ? ÷ 5 = 124 (R 3)',
        dividend: '? ÷ 5 = 124 (R 3)',
        divisor: 'Key 3',
        steps: [
          { rows: [], q: '?', msg: 'Unknown Dividend with remainder! Use <strong>Key 3: ? = (Quotient × Divisor) + Remainder</strong>.' },
          { rows: ['? = 124 × 5 + 3', '? = 620 + 3'], q: 'Step 1', msg: 'Step 1: Multiply first! <strong>124 × 5 = 620</strong>.' },
          { rows: ['? = 620 + 3', '? = 623'], q: '623', msg: 'Step 2: Add the remainder: <strong>620 + 3 = 623</strong>! Check: 623 ÷ 5 = 124 (R 3) ✓' }
        ]
      },
      {
        label: '⚠️ 840 ÷ ? = 4',
        dividend: '840 ÷ ? = 4',
        divisor: 'Key 4',
        steps: [
          { rows: [], q: '?', msg: 'Trap Alert! ? is the <strong>DIVISOR</strong>. Use <strong>Key 4: ? = Dividend ÷ Quotient</strong>.' },
          { rows: ['? = 840 ÷ 4'], q: 'Step 1', msg: 'Divide 840 by 4 from left to right: 8 ÷ 4 = 2, 4 ÷ 4 = 1, 0 ÷ 4 = 0.' },
          { rows: ['? = 840 ÷ 4', '? = 210'], q: '210', msg: 'Unlocked! <strong>? = 210</strong>. Check: 840 ÷ 210 = 4 ✓' }
        ]
      },
      {
        label: '🧅 (? + 25) × 3 = 300',
        dividend: '(? + 25) × 3 = 300',
        divisor: '2-Step',
        steps: [
          { rows: [], q: '?', msg: '2-Step Lock! Peel the outer layer (× 3) first by treating <strong>(? + 25)</strong> as one box.' },
          { rows: ['? + 25 = 300 ÷ 3', '? + 25 = 100'], q: 'Step 1', msg: 'Step 1: <strong>? + 25 = 300 ÷ 3 = 100</strong>.' },
          { rows: ['? = 100 - 25', '? = 75'], q: '75', msg: 'Step 2: Subtract 25 from 100: <strong>? = 75</strong>! Check: (75 + 25) × 3 = 300 ✓' }
        ]
      },
      {
        label: '👑 ? × 4 + 12 = 132',
        dividend: '? × 4 + 12 = 132',
        divisor: '2-Step',
        steps: [
          { rows: [], q: '?', msg: 'Peel the outer layer (+ 12) first by treating <strong>(? × 4)</strong> as one box!' },
          { rows: ['? × 4 = 132 - 12', '? × 4 = 120'], q: 'Step 1', msg: 'Step 1: <strong>? × 4 = 132 - 12 = 120</strong>.' },
          { rows: ['? = 120 ÷ 4', '? = 30'], q: '30', msg: 'Step 2: Divide 120 by 4: <strong>? = 30</strong>! Check: 30 × 4 + 12 = 132 ✓' }
        ]
      }
    ]
  },
  quiz: {
    title: '👑 20 Crystal Treasure Chests',
    winTitle: 'CONGRATULATIONS DETECTIVE PRINCESS AN!',
    winSummaryHtml: 'You unlocked all <strong>20/20 Crystal Treasure Chests</strong> and mastered Finding the Unknown (?)! 🔍💎👑',
    questions: [
      { prompt: '🔍 <strong>Chest #1:</strong> Unlock <strong>?</strong> in: <strong>? &times; 5 = 625</strong>', img: '/images/lop1/princess_detective_0412/q01.svg', options: [{ id: 'A', text: '115' }, { id: 'B', text: '125' }, { id: 'C', text: '135' }, { id: 'D', text: '120' }], correct: 'B', explain: 'Use Key 1 (Unknown Factor): ? = 625 ÷ 5 = 125. Check: 125 × 5 = 625!' },
      { prompt: '🔍 <strong>Chest #2:</strong> Unlock <strong>?</strong> in: <strong>4 &times; ? = 848</strong>', img: '/images/lop1/princess_detective_0412/q02.svg', options: [{ id: 'A', text: '202' }, { id: 'B', text: '222' }, { id: 'C', text: '214' }, { id: 'D', text: '212' }], correct: 'D', explain: 'Use Key 1: ? = 848 ÷ 4 = 212. Check: 4 × 212 = 848!' },
      { prompt: '🔍 <strong>Chest #3:</strong> Unlock <strong>?</strong> in: <strong>? &divide; 6 = 105</strong>', img: '/images/lop1/princess_detective_0412/q03.svg', options: [{ id: 'A', text: '630' }, { id: 'B', text: '600' }, { id: 'C', text: '650' }, { id: 'D', text: '615' }], correct: 'A', explain: 'Use Key 2 (Unknown Dividend): ? = 105 × 6 = 630. Check: 630 ÷ 6 = 105!' },
      { prompt: '🔍 <strong>Chest #4:</strong> Unlock <strong>?</strong> in: <strong>? &divide; 5 = 124 (Remainder 3)</strong>', img: '/images/lop1/princess_detective_0412/q04.svg', options: [{ id: 'A', text: '620' }, { id: 'B', text: '625' }, { id: 'C', text: '623' }, { id: 'D', text: '617' }], correct: 'C', explain: 'Use Key 3: ? = (124 × 5) + 3 = 620 + 3 = 623!' },
      { prompt: '⚠️ <strong>Chest #5:</strong> Watch out for the Divisor Trap! Unlock <strong>?</strong> in: <strong>840 &divide; ? = 4</strong>', img: '/images/lop1/princess_detective_0412/q05.svg', options: [{ id: 'A', text: '201' }, { id: 'B', text: '210' }, { id: 'C', text: '220' }, { id: 'D', text: '3,360' }], correct: 'B', explain: 'Use Key 4 (Unknown Divisor): ? = 840 ÷ 4 = 210 (never multiply here!).' },
      { prompt: '🔍 <strong>Chest #6:</strong> Unlock <strong>?</strong> in: <strong>? &times; 7 = 742</strong>', img: '/images/lop1/princess_detective_0412/q06.svg', options: [{ id: 'A', text: '106' }, { id: 'B', text: '16' }, { id: 'C', text: '116' }, { id: 'D', text: '104' }], correct: 'A', explain: 'Use Key 1: ? = 742 ÷ 7 = 106 (remember the 0 in the tens place!).' },
      { prompt: '🔍 <strong>Chest #7:</strong> Unlock <strong>?</strong> in: <strong>? &divide; 8 = 102 (Remainder 5)</strong>', img: '/images/lop1/princess_detective_0412/q07.svg', options: [{ id: 'A', text: '816' }, { id: 'B', text: '811' }, { id: 'C', text: '826' }, { id: 'D', text: '821' }], correct: 'D', explain: 'Use Key 3: ? = (102 × 8) + 5 = 816 + 5 = 821!' },
      { prompt: '🔍 <strong>Chest #8:</strong> Unlock <strong>?</strong> in: <strong>936 &divide; ? = 3</strong>', img: '/images/lop1/princess_detective_0412/q08.svg', options: [{ id: 'A', text: '302' }, { id: 'B', text: '322' }, { id: 'C', text: '312' }, { id: 'D', text: '313' }], correct: 'C', explain: 'Use Key 4: ? = 936 ÷ 3 = 312!' },
      { prompt: '💎 <strong>Chest #9:</strong> In any division by <strong>7</strong>, what is the <strong>LARGEST</strong> possible remainder?', img: '/images/lop1/princess_detective_0412/q09.svg', options: [{ id: 'A', text: '6' }, { id: 'B', text: '7' }, { id: 'C', text: '5' }, { id: 'D', text: '8' }], correct: 'A', explain: 'Remainder must ALWAYS be smaller than Divisor (r < 7). So the largest possible remainder is 7 - 1 = 6!' },
      { prompt: '💎 <strong>Chest #10:</strong> Find <strong>?</strong> in: <strong>? &divide; 6 = 115</strong> with the <strong>LARGEST possible remainder</strong>.', img: '/images/lop1/princess_detective_0412/q10.svg', options: [{ id: 'A', text: '690' }, { id: 'B', text: '696' }, { id: 'C', text: '691' }, { id: 'D', text: '695' }], correct: 'D', explain: 'Largest remainder when dividing by 6 is 5! So ? = (115 × 6) + 5 = 690 + 5 = 695!' },
      { prompt: '🧅 <strong>Chest #11:</strong> Two-Step Lock! Find <strong>?</strong> in: <strong>? &times; 4 + 12 = 132</strong>', img: '/images/lop1/princess_detective_0412/q11.svg', options: [{ id: 'A', text: '36' }, { id: 'B', text: '30' }, { id: 'C', text: '28' }, { id: 'D', text: '32' }], correct: 'B', explain: 'Step 1: ? × 4 = 132 - 12 = 120. Step 2: ? = 120 ÷ 4 = 30!' },
      { prompt: '🧅 <strong>Chest #12:</strong> Parentheses Lock! Find <strong>?</strong> in: <strong>(? &minus; 40) &divide; 5 = 120</strong>', img: '/images/lop1/princess_detective_0412/q12.svg', options: [{ id: 'A', text: '560' }, { id: 'B', text: '600' }, { id: 'C', text: '640' }, { id: 'D', text: '620' }], correct: 'C', explain: 'Step 1: ? - 40 = 120 × 5 = 600. Step 2: ? = 600 + 40 = 640!' },
      { prompt: '🧅 <strong>Chest #13:</strong> Parentheses Lock! Find <strong>?</strong> in: <strong>(? + 25) &times; 3 = 300</strong>', img: '/images/lop1/princess_detective_0412/q13.svg', options: [{ id: 'A', text: '75' }, { id: 'B', text: '100' }, { id: 'C', text: '125' }, { id: 'D', text: '85' }], correct: 'A', explain: 'Step 1: ? + 25 = 300 ÷ 3 = 100. Step 2: ? = 100 - 25 = 75!' },
      { prompt: '🧅 <strong>Chest #14:</strong> Peel carefully! Find <strong>?</strong> in: <strong>500 &minus; ? &times; 3 = 140</strong>', img: '/images/lop1/princess_detective_0412/q14.svg', options: [{ id: 'A', text: '100' }, { id: 'B', text: '130' }, { id: 'C', text: '110' }, { id: 'D', text: '120' }], correct: 'D', explain: 'Step 1: ? × 3 = 500 - 140 = 360. Step 2: ? = 360 ÷ 3 = 120!' },
      { prompt: '🧅 <strong>Chest #15:</strong> Bracket Lock! Find <strong>?</strong> in: <strong>(640 &minus; ?) &divide; 4 = 110</strong>', img: '/images/lop1/princess_detective_0412/q15.svg', options: [{ id: 'A', text: '440' }, { id: 'B', text: '200' }, { id: 'C', text: '180' }, { id: 'D', text: '220' }], correct: 'B', explain: 'Step 1: 640 - ? = 110 × 4 = 440. Step 2: ? = 640 - 440 = 200!' },
      { prompt: '👑 <strong>Chest #16 (Word Riddle):</strong> Princess An shares some pearls equally into <strong>5</strong> velvet boxes. Each box gets <strong>118</strong> pearls, and <strong>4</strong> pearls are left over. How many pearls did she have at first?', img: '/images/lop1/princess_detective_0412/q16.svg', options: [{ id: 'A', text: '590 pearls' }, { id: 'B', text: '586 pearls' }, { id: 'C', text: '594 pearls' }, { id: 'D', text: '598 pearls' }], correct: 'C', explain: '? ÷ 5 = 118 (R 4) ➔ ? = (118 × 5) + 4 = 590 + 4 = 594 pearls!' },
      { prompt: '🍪 <strong>Chest #17 (Word Riddle):</strong> The royal baker packs <strong>728</strong> cookies equally into some gift boxes, with <strong>7</strong> cookies in each box. How many gift boxes are there?', img: '/images/lop1/princess_detective_0412/q17.svg', options: [{ id: 'A', text: '104 boxes' }, { id: 'B', text: '14 boxes' }, { id: 'C', text: '105 boxes' }, { id: 'D', text: '103 boxes' }], correct: 'A', explain: '728 ÷ ? = 7 ➔ ? = 728 ÷ 7 = 104 gift boxes!' },
      { prompt: '🔮 <strong>Chest #18 (Secret Number):</strong> An thinks of a secret number. She multiplies it by <strong>4</strong>, then adds <strong>35</strong> to get <strong>435</strong>. What is her secret number?', img: '/images/lop1/princess_detective_0412/q18.svg', options: [{ id: 'A', text: '110' }, { id: 'B', text: '100' }, { id: 'C', text: '90' }, { id: 'D', text: '105' }], correct: 'B', explain: '? × 4 + 35 = 435 ➔ ? × 4 = 400 ➔ ? = 400 ÷ 4 = 100!' },
      { prompt: '💎 <strong>Chest #19:</strong> Unlock <strong>?</strong> in: <strong>? &divide; 9 = 108 (Remainder 7)</strong>', img: '/images/lop1/princess_detective_0412/q19.svg', options: [{ id: 'A', text: '972' }, { id: 'B', text: '965' }, { id: 'C', text: '981' }, { id: 'D', text: '979' }], correct: 'D', explain: 'Use Key 3: ? = (108 × 9) + 7 = 972 + 7 = 979!' },
      { prompt: '👑 <strong>Final Chest #20 (Master Lock):</strong> Unlock <strong>?</strong> in: <strong>8 &times; (? &minus; 125) + 40 = 840</strong>', img: '/images/lop1/princess_detective_0412/q20.svg', options: [{ id: 'A', text: '225' }, { id: 'B', text: '100' }, { id: 'C', text: '200' }, { id: 'D', text: '215' }], correct: 'A', explain: 'Step 1: 8 × (? - 125) = 840 - 40 = 800. Step 2: ? - 125 = 800 ÷ 8 = 100. Step 3: ? = 100 + 125 = 225!' }
    ]
  },
  parents: {
    title: '💌 Parents\' Companion Guide',
    tips: [
      '<strong>Core Learning Goal:</strong> Princess An learns how to find the unknown (?) in multiplication, exact division, division with remainder, and 2-step expressions.',
      '<strong>Key Habit — Always Check:</strong> Once she finds a number for <code>?</code>, encourage her to plug it back into the original equation to verify that both sides match!',
      '<strong>Watch the Divisor Trap:</strong> Kids often confuse <code>? ÷ 4 = 210</code> (multiply!) with <code>840 ÷ ? = 4</code> (divide!). Ask her: <em>"Is ? the big total before sharing, or the number of groups?"</em>'
    ]
  }
};
