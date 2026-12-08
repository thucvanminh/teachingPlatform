window.PRINCESS_LESSON = {
  i18n: {
    questionWord: 'Quest',
    correctPrefix: '🎉 GREAT JOB, PRINCESS AN!',
    wrongMsg: 'Almost! Think of the Candy Jar or Equal Bags story and try again! 🍬💖',
    nextBtn: '➡️ Next Quest',
    finishBtn: '👑 Claim Candy Star Crown!',
    playAgainBtn: '🔄 Play Again'
  },
  meta: {
    title: '🍬 Princess An\'s Easy Guide to Finding x (+ , - , × , ÷)',
    dateBadge: '✨ Candy Jar Math • 08/12/2026',
    subtitleHtml: 'Super Easy &amp; Clear Guide for <strong>an_lake</strong> • Understand <strong>x</strong> with Candy Jars &amp; Equal Bags!',
    storyTabLabel: '📖 1. Easy Picture Guide',
    simTabLabel: '🪄 2. Step-by-Step Wand',
    quizTabLabel: '👑 3. 20 Fun Quests',
    parentsTabLabel: '💌 4. Parents\' Guide',
    footerHtml: '👑 Princess Math Academy • <strong>An Lake</strong> • 08/12/2026'
  },
  story: {
    emoji: '👸🍬✨💎',
    html: `
      <p>Hello Princess <strong>An Lake</strong>! Finding <strong>x</strong> is super easy when you picture a <strong>Mystery Candy Jar (x)</strong>! 🍬</p>
      <p style="margin-top:8px;">You never have to guess — just ask one simple question: <strong>"Is x the BIG total, or is x one of the SMALLER pieces?"</strong> Then plug your answer back in to check!</p>
    `,
    imgSrc: '/images/lop1/find_x_pro_0812/lecture_find_x_pro_0812.svg',
    imgAlt: 'Easy Picture Guide: How to Find x (+, -, ×, ÷)',
    stepsTitle: '🍬 4 Super-Easy Rules Anyone Can Remember',
    steps: [
      {
        badge: 'Rule 1: Addition (+)',
        color: '#EC4899',
        html: 'In <strong>x + 15 = 40</strong>, 40 is the total! Take away 15 to see what was in the jar: <strong>x = 40 &minus; 15 = 25</strong>.'
      },
      {
        badge: 'Rule 2: Subtraction (-)',
        color: '#F59E0B',
        html: 'In <strong>x &minus; 12 = 30</strong>, x is the BIG start &rarr; put 12 back: <strong>x = 30 + 12 = 42</strong>. In <strong>50 &minus; x = 18</strong>, 50 is the BIG start &rarr; <strong>x = 50 &minus; 18 = 32</strong>!'
      },
      {
        badge: 'Rule 3: Multiplication (×)',
        color: '#3B82F6',
        html: 'In <strong>x &times; 4 = 36</strong>, 4 equal bags hold 36 stars! Share 36 into 4 bags: <strong>x = 36 &divide; 4 = 9</strong>.'
      },
      {
        badge: 'Rule 4: Division (÷)',
        color: '#10B981',
        html: 'In <strong>x &divide; 5 = 12</strong>, x is the BIG total &rarr; put 5 bags together: <strong>x = 12 &times; 5 = 60</strong>. In <strong>48 &divide; x = 6</strong>, 48 is the BIG total &rarr; <strong>x = 48 &divide; 6 = 8</strong>!'
      }
    ],
    examplesTitle: '✨ 4 Friendly Examples (Always Plug Back In to Check!)',
    examples: [
      {
        title: '🍬 Example 1: x + 15 = 40',
        titleColor: '#BE185D',
        html: 'Take away 15 from 40 &rarr; x = 25. <strong>Check:</strong> 25 + 15 = 40 &check;',
        formula: 'x = 40 - 15 = 25'
      },
      {
        title: '🍭 Example 2: 50 - x = 18',
        titleColor: '#6B21A8',
        html: '50 is the BIG start! Subtract 18 from 50 &rarr; x = 32. <strong>Check:</strong> 50 - 32 = 18 &check;',
        formula: 'x = 50 - 18 = 32'
      },
      {
        title: '⭐ Example 3: x × 4 = 36',
        titleColor: '#1D4ED8',
        html: 'Share 36 stars into 4 equal bags &rarr; x = 9. <strong>Check:</strong> 9 &times; 4 = 36 &check;',
        formula: 'x = 36 ÷ 4 = 9'
      },
      {
        title: '💎 Example 4: x ÷ 5 = 12',
        titleColor: '#047857',
        html: 'Put 5 bags of 12 stars together &rarr; x = 60. <strong>Check:</strong> 60 &divide; 5 = 12 &check;',
        formula: 'x = 12 × 5 = 60'
      }
    ]
  },
  sim: {
    title: '🪄 Magic Wand: Watch How Easy Finding x Is!',
    subtitle: 'Pick any equation below and click "Next Step" to see the Candy Jar / Equal Bags story!',
    cases: [
      {
        label: '🍬 x + 15 = 40',
        dividend: 'x + 15 = 40',
        divisor: 'Add (+)',
        steps: [
          { rows: [], q: '?', msg: 'You had <strong>x</strong> candies, got <strong>15</strong> more, and now have <strong>40</strong>!' },
          { rows: ['x = 40 - 15'], q: 'Step 1', msg: 'Take away the 15 new candies: <strong>x = 40 - 15</strong>.' },
          { rows: ['x = 40 - 15', 'x = 25'], q: '25', msg: '<strong>x = 25</strong>! Check: 25 + 15 = 40 ✓ Super easy!' }
        ]
      },
      {
        label: '🍭 x - 12 = 30',
        dividend: 'x - 12 = 30',
        divisor: 'Sub (-)',
        steps: [
          { rows: [], q: '?', msg: 'You started with <strong>x</strong> candies, ate <strong>12</strong>, and have <strong>30</strong> left!' },
          { rows: ['x = 30 + 12'], q: 'Step 1', msg: 'Put the 12 candies back to find the BIG start: <strong>x = 30 + 12</strong>.' },
          { rows: ['x = 30 + 12', 'x = 42'], q: '42', msg: '<strong>x = 42</strong>! Check: 42 - 12 = 30 ✓ Awesome!' }
        ]
      },
      {
        label: '⭐ x × 4 = 36',
        dividend: 'x × 4 = 36',
        divisor: 'Mul (×)',
        steps: [
          { rows: [], q: '?', msg: '<strong>4</strong> equal bags hold <strong>36</strong> stars in total. How many in 1 bag?' },
          { rows: ['x = 36 ÷ 4'], q: 'Step 1', msg: 'Share 36 equally into 4 bags: <strong>x = 36 ÷ 4</strong>.' },
          { rows: ['x = 36 ÷ 4', 'x = 9'], q: '9', msg: '<strong>x = 9</strong>! Check: 9 × 4 = 36 ✓ Brilliant!' }
        ]
      },
      {
        label: '💎 x ÷ 5 = 12',
        dividend: 'x ÷ 5 = 12',
        divisor: 'Div (÷)',
        steps: [
          { rows: [], q: '?', msg: 'You shared <strong>x</strong> stars into <strong>5</strong> bags, and each bag got <strong>12</strong>!' },
          { rows: ['x = 12 × 5'], q: 'Step 1', msg: 'Put all 5 bags of 12 back together: <strong>x = 12 × 5</strong>.' },
          { rows: ['x = 12 × 5', 'x = 60'], q: '60', msg: '<strong>x = 60</strong>! Check: 60 ÷ 5 = 12 ✓ Yay!' }
        ]
      }
    ]
  },
  quiz: {
    title: '👑 20 Easy & Fun Find-x Quests',
    winTitle: 'CONGRATULATIONS PRINCESS AN LAKE!',
    winSummaryHtml: 'You solved all <strong>20/20 Find-x Quests</strong> like a true Math Princess! 🍬✨👑',
    questions: [
      { prompt: '🍬 <strong>Quest #1:</strong> Find <strong>x</strong> in: <strong>x + 15 = 40</strong>', img: '/images/lop1/find_x_pro_0812/q01.svg', options: [{ id: 'A', text: '55' }, { id: 'B', text: '25' }, { id: 'C', text: '35' }, { id: 'D', text: '20' }], correct: 'B', explain: 'x = 40 - 15 = 25. Check: 25 + 15 = 40 ✓' },
      { prompt: '🍬 <strong>Quest #2:</strong> Find <strong>x</strong> in: <strong>24 + x = 60</strong>', img: '/images/lop1/find_x_pro_0812/q02.svg', options: [{ id: 'A', text: '84' }, { id: 'B', text: '46' }, { id: 'C', text: '34' }, { id: 'D', text: '36' }], correct: 'D', explain: 'x = 60 - 24 = 36. Check: 24 + 36 = 60 ✓' },
      { prompt: '🍭 <strong>Quest #3:</strong> Find <strong>x</strong> in: <strong>x &minus; 12 = 30</strong>', img: '/images/lop1/find_x_pro_0812/q03.svg', options: [{ id: 'A', text: '42' }, { id: 'B', text: '18' }, { id: 'C', text: '40' }, { id: 'D', text: '32' }], correct: 'A', explain: 'x is the BIG start ➔ x = 30 + 12 = 42. Check: 42 - 12 = 30 ✓' },
      { prompt: '🍭 <strong>Quest #4:</strong> Find <strong>x</strong> in: <strong>50 &minus; x = 18</strong>', img: '/images/lop1/find_x_pro_0812/q04.svg', options: [{ id: 'A', text: '68' }, { id: 'B', text: '42' }, { id: 'C', text: '32' }, { id: 'D', text: '22' }], correct: 'C', explain: '50 is the BIG start ➔ x = 50 - 18 = 32. Check: 50 - 32 = 18 ✓' },
      { prompt: '⭐ <strong>Quest #5:</strong> Find <strong>x</strong> in: <strong>x &times; 4 = 36</strong>', img: '/images/lop1/find_x_pro_0812/q05.svg', options: [{ id: 'A', text: '8' }, { id: 'B', text: '9' }, { id: 'C', text: '7' }, { id: 'D', text: '10' }], correct: 'B', explain: 'Share 36 into 4 bags ➔ x = 36 ÷ 4 = 9. Check: 9 × 4 = 36 ✓' },
      { prompt: '⭐ <strong>Quest #6:</strong> Find <strong>x</strong> in: <strong>5 &times; x = 45</strong>', img: '/images/lop1/find_x_pro_0812/q06.svg', options: [{ id: 'A', text: '9' }, { id: 'B', text: '8' }, { id: 'C', text: '7' }, { id: 'D', text: '10' }], correct: 'A', explain: 'Share 45 into 5 bags ➔ x = 45 ÷ 5 = 9. Check: 5 × 9 = 45 ✓' },
      { prompt: '💎 <strong>Quest #7:</strong> Find <strong>x</strong> in: <strong>x &divide; 3 = 12</strong>', img: '/images/lop1/find_x_pro_0812/q07.svg', options: [{ id: 'A', text: '4' }, { id: 'B', text: '24' }, { id: 'C', text: '30' }, { id: 'D', text: '36' }], correct: 'D', explain: 'x is the BIG total ➔ x = 12 × 3 = 36. Check: 36 ÷ 3 = 12 ✓' },
      { prompt: '💎 <strong>Quest #8:</strong> Find <strong>x</strong> in: <strong>48 &divide; x = 6</strong>', img: '/images/lop1/find_x_pro_0812/q08.svg', options: [{ id: 'A', text: '7' }, { id: 'B', text: '9' }, { id: 'C', text: '8' }, { id: 'D', text: '6' }], correct: 'C', explain: '48 is the BIG total ➔ x = 48 ÷ 6 = 8. Check: 48 ÷ 8 = 6 ✓' },
      { prompt: '🍬 <strong>Quest #9:</strong> Find <strong>x</strong> in: <strong>x + 35 = 100</strong>', img: '/images/lop1/find_x_pro_0812/q09.svg', options: [{ id: 'A', text: '65' }, { id: 'B', text: '75' }, { id: 'C', text: '55' }, { id: 'D', text: '135' }], correct: 'A', explain: 'x = 100 - 35 = 65. Check: 65 + 35 = 100 ✓' },
      { prompt: '🍭 <strong>Quest #10:</strong> Find <strong>x</strong> in: <strong>x &minus; 28 = 52</strong>', img: '/images/lop1/find_x_pro_0812/q10.svg', options: [{ id: 'A', text: '24' }, { id: 'B', text: '70' }, { id: 'C', text: '90' }, { id: 'D', text: '80' }], correct: 'D', explain: 'x is the BIG start ➔ x = 52 + 28 = 80. Check: 80 - 28 = 52 ✓' },
      { prompt: '🍭 <strong>Quest #11:</strong> Find <strong>x</strong> in: <strong>90 &minus; x = 35</strong>', img: '/images/lop1/find_x_pro_0812/q11.svg', options: [{ id: 'A', text: '65' }, { id: 'B', text: '55' }, { id: 'C', text: '45' }, { id: 'D', text: '125' }], correct: 'B', explain: '90 is the BIG start ➔ x = 90 - 35 = 55. Check: 90 - 55 = 35 ✓' },
      { prompt: '⭐ <strong>Quest #12:</strong> Find <strong>x</strong> in: <strong>x &times; 6 = 72</strong>', img: '/images/lop1/find_x_pro_0812/q12.svg', options: [{ id: 'A', text: '11' }, { id: 'B', text: '13' }, { id: 'C', text: '12' }, { id: 'D', text: '14' }], correct: 'C', explain: 'Share 72 into 6 bags ➔ x = 72 ÷ 6 = 12. Check: 12 × 6 = 72 ✓' },
      { prompt: '💎 <strong>Quest #13:</strong> Find <strong>x</strong> in: <strong>x &divide; 4 = 25</strong>', img: '/images/lop1/find_x_pro_0812/q13.svg', options: [{ id: 'A', text: '100' }, { id: 'B', text: '80' }, { id: 'C', text: '90' }, { id: 'D', text: '120' }], correct: 'A', explain: 'x is the BIG total ➔ x = 25 × 4 = 100. Check: 100 ÷ 4 = 25 ✓' },
      { prompt: '💎 <strong>Quest #14:</strong> Find <strong>x</strong> in: <strong>84 &divide; x = 4</strong>', img: '/images/lop1/find_x_pro_0812/q14.svg', options: [{ id: 'A', text: '20' }, { id: 'B', text: '22' }, { id: 'C', text: '24' }, { id: 'D', text: '21' }], correct: 'D', explain: '84 is the BIG total ➔ x = 84 ÷ 4 = 21. Check: 84 ÷ 21 = 4 ✓' },
      { prompt: '⭐ <strong>Quest #15:</strong> Find <strong>x</strong> in: <strong>7 &times; x = 140</strong>', img: '/images/lop1/find_x_pro_0812/q15.svg', options: [{ id: 'A', text: '2' }, { id: 'B', text: '20' }, { id: 'C', text: '30' }, { id: 'D', text: '14' }], correct: 'B', explain: 'Share 140 into 7 boxes ➔ x = 140 ÷ 7 = 20. Check: 7 × 20 = 140 ✓' },
      { prompt: '💎 <strong>Quest #16:</strong> Find <strong>x</strong> in: <strong>x &divide; 5 = 30</strong>', img: '/images/lop1/find_x_pro_0812/q16.svg', options: [{ id: 'A', text: '6' }, { id: 'B', text: '120' }, { id: 'C', text: '150' }, { id: 'D', text: '130' }], correct: 'C', explain: 'x is the BIG total ➔ x = 30 × 5 = 150. Check: 150 ÷ 5 = 30 ✓' },
      { prompt: '💎 <strong>Quest #17:</strong> Find <strong>x</strong> in: <strong>120 &divide; x = 6</strong>', img: '/images/lop1/find_x_pro_0812/q17.svg', options: [{ id: 'A', text: '20' }, { id: 'B', text: '30' }, { id: 'C', text: '15' }, { id: 'D', text: '25' }], correct: 'A', explain: '120 is the BIG total ➔ x = 120 ÷ 6 = 20. Check: 120 ÷ 20 = 6 ✓' },
      { prompt: '🌟 <strong>Quest #18:</strong> Add the right side first! Find <strong>x</strong> in: <strong>x + 20 = 35 + 25</strong>', img: '/images/lop1/find_x_pro_0812/q18.svg', options: [{ id: 'A', text: '60' }, { id: 'B', text: '30' }, { id: 'C', text: '50' }, { id: 'D', text: '40' }], correct: 'D', explain: 'Step 1: 35 + 25 = 60. Step 2: x + 20 = 60 ➔ x = 60 - 20 = 40!' },
      { prompt: '🌟 <strong>Quest #19:</strong> Add the right side first! Find <strong>x</strong> in: <strong>x &times; 3 = 40 + 20</strong>', img: '/images/lop1/find_x_pro_0812/q19.svg', options: [{ id: 'A', text: '30' }, { id: 'B', text: '20' }, { id: 'C', text: '15' }, { id: 'D', text: '60' }], correct: 'B', explain: 'Step 1: 40 + 20 = 60. Step 2: x × 3 = 60 ➔ x = 60 ÷ 3 = 20!' },
      { prompt: '👑 <strong>Final Quest #20:</strong> Subtract the right side first! Find <strong>x</strong> in: <strong>x &divide; 4 = 50 &minus; 20</strong>', img: '/images/lop1/find_x_pro_0812/q20.svg', options: [{ id: 'A', text: '30' }, { id: 'B', text: '100' }, { id: 'C', text: '120' }, { id: 'D', text: '140' }], correct: 'C', explain: 'Step 1: 50 - 20 = 30. Step 2: x ÷ 4 = 30 ➔ x = 30 × 4 = 120!' }
    ]
  },
  parents: {
    title: '💌 Parents\' Companion Guide',
    tips: [
      '<strong>Super-Easy Core Idea:</strong> Always ask Princess An one simple question: <em>"Is x the BIG total/start, or is x a smaller piece?"</em> That single question solves all 4 operations (+, -, ×, ÷)!',
      '<strong>Use Real Stories:</strong> Use the Candy Jar story for + and -, and the Equal Bags story for × and ÷. Avoid heavy math terms!',
      '<strong>Always Plug Back In:</strong> Have her read the equation aloud with her answer inside (e.g., <code>25 + 15 = 40</code>) — she will hear right away if it makes sense!'
    ]
  }
};
