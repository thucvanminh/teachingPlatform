window.PRINCESS_LESSON = {
  i18n: {
    questionWord: 'Question',
    correctPrefix: '🎉 AWESOME PRINCESS AN!',
    wrongMsg: 'Oops, not quite! Try calculating one more time, Princess! 💖',
    nextBtn: '➡️ Next Station',
    finishBtn: '👑 Claim Victory Crown!',
    playAgainBtn: '🔄 Play Again'
  },
  meta: {
    title: '🚂 Winter Magic Express: Order of Operations',
    dateBadge: '❄️ Crystal Snow Station • 02/12/2026',
    subtitleHtml: 'Special gift for smart Princess <strong>an_lake</strong> • Master <strong>Expressions with &amp; without Parentheses</strong>!',
    storyTabLabel: '📖 1. Magic Train Guide',
    simTabLabel: '🪄 2. Step-by-Step Wand',
    quizTabLabel: '👑 3. 20-Station Arena',
    parentsTabLabel: '💌 4. Parents\' Guide',
    footerHtml: '👑 Princess Math Academy • <strong>An Lake</strong> • 02/12/2026'
  },
  story: {
    emoji: '👸🚂❄️✨',
    html: `
      <p>Today Princess <strong>An Lake</strong> boards the <strong>Winter Magic Express</strong> across 20 sparkling stations! ❄️</p>
      <p style="margin-top:8px;">Each train car carries a <strong>math expression</strong> with multiple operations (+, &minus;, &times;, &divide;). To keep the train smoothly on track, remember these <strong>3 Golden Rules</strong>!</p>
    `,
    imgSrc: '/images/lop1/magic_train_0212/lecture_magic_train_0212.svg',
    imgAlt: '3 Golden Rules of the Winter Magic Express',
    stepsTitle: '🪄 3 Golden Rules for Order of Operations',
    steps: [
      {
        badge: 'Rule 1: Same Level',
        color: '#3B82F6',
        html: 'If an expression has ONLY <strong>+ , &minus;</strong> OR ONLY <strong>&times; , &divide;</strong>, calculate straight from <strong>LEFT to RIGHT</strong>!'
      },
      {
        badge: 'Rule 2: × , ÷ First',
        color: '#EC4899',
        html: 'When mixed with <strong>+, &minus;, &times;, &divide;</strong> (no brackets), always do <strong>MULTIPLY &amp; DIVIDE first</strong>, then <strong>ADD &amp; SUBTRACT</strong>!'
      },
      {
        badge: 'Rule 3: Parentheses ( )',
        color: '#F59E0B',
        html: 'Spot a VIP car with parentheses <strong>( ... )</strong>? Always calculate <strong>INSIDE ( ) FIRST</strong>, then outside!'
      },
      {
        badge: 'Quick Check Tip',
        color: '#10B981',
        html: 'Underline the operation you do in <strong>Step 1</strong> and bring down the other numbers in their exact spots!'
      }
    ],
    examplesTitle: '✨ 2 Quick Examples on the Snow Track',
    examples: [
      {
        title: '🚂 Example 1: No Brackets (125 + 24 × 3)',
        titleColor: '#BE185D',
        html: 'Has addition and multiplication ➔ Do <strong>24 &times; 3</strong> first, then add <strong>125</strong>!',
        formula: '125 + 24 × 3 = 125 + 72 = 197'
      },
      {
        title: '🌟 Example 2: With Parentheses ((148 + 32) ÷ 5)',
        titleColor: '#B45309',
        html: 'Has parentheses ( ) ➔ Calculate <strong>148 + 32</strong> inside first, then divide by <strong>5</strong>!',
        formula: '(148 + 32) ÷ 5 = 180 ÷ 5 = 36'
      }
    ]
  },
  sim: {
    title: '🪄 Magic Wand Step-by-Step Expression Solver',
    subtitle: 'Pick an expression and click "Next Step" to watch the train solve it step by step!',
    cases: [
      {
        label: '🚂 120 ÷ 4 × 3',
        dividend: '120 ÷ 4 × 3',
        divisor: 'Same Level',
        steps: [
          { rows: [], q: '?', msg: 'Only division and multiplication ➔ Go <strong>LEFT to RIGHT</strong>!' },
          { rows: ['= 30 × 3'], q: 'Step 1', msg: 'Step 1: Calculate <strong>120 ÷ 4 = 30</strong>. Bring down <strong>× 3</strong>.' },
          { rows: ['= 30 × 3', '= 90'], q: '90', msg: 'Step 2: Calculate <strong>30 × 3 = 90</strong>. All done!' }
        ]
      },
      {
        label: '💖 125 + 24 × 3',
        dividend: '125 + 24 × 3',
        divisor: '× First',
        steps: [
          { rows: [], q: '?', msg: 'Has addition and multiplication ➔ <strong>MULTIPLY first, ADD last</strong>!' },
          { rows: ['= 125 + 72'], q: 'Step 1', msg: 'Step 1: Keep <strong>125 +</strong>, calculate <strong>24 × 3 = 72</strong>.' },
          { rows: ['= 125 + 72', '= 197'], q: '197', msg: 'Step 2: Calculate <strong>125 + 72 = 197</strong>. Awesome!' }
        ]
      },
      {
        label: '⭐ (148 + 32) ÷ 5',
        dividend: '(148 + 32) ÷ 5',
        divisor: 'Brackets ( )',
        steps: [
          { rows: [], q: '?', msg: 'Has parentheses ( ) ➔ Calculate <strong>INSIDE ( ) first</strong>!' },
          { rows: ['= 180 ÷ 5'], q: 'Step 1', msg: 'Step 1: Calculate <strong>148 + 32 = 180</strong>. Bring down <strong>÷ 5</strong>.' },
          { rows: ['= 180 ÷ 5', '= 36'], q: '36', msg: 'Step 2: Calculate <strong>180 ÷ 5 = 36</strong>. Brilliant!' }
        ]
      }
    ]
  },
  quiz: {
    title: '👑 20-Station Magic Express Arena',
    winTitle: 'CONGRATULATIONS PRINCESS AN LAKE!',
    winSummaryHtml: 'You brilliantly conquered all <strong>20/20 stations</strong> and mastered the Order of Operations! 🚂❄️👑',
    questions: [
      {
        prompt: '🚂 <strong>Station 1:</strong> Evaluate the expression: <strong>245 &minus; 80 + 35</strong>',
        img: '/images/lop1/magic_train_0212/q01.svg',
        options: [
          { id: 'A', text: '130' },
          { id: 'B', text: '200' },
          { id: 'C', text: '190' },
          { id: 'D', text: '210' }
        ],
        correct: 'B',
        explain: 'Only subtraction and addition, so go left to right: 245 - 80 = 165, then 165 + 35 = 200!'
      },
      {
        prompt: '🚂 <strong>Station 2:</strong> Evaluate the expression: <strong>120 &divide; 4 &times; 3</strong>',
        img: '/images/lop1/magic_train_0212/q02.svg',
        options: [
          { id: 'A', text: '10' },
          { id: 'B', text: '60' },
          { id: 'C', text: '80' },
          { id: 'D', text: '90' }
        ],
        correct: 'D',
        explain: 'Only division and multiplication, so go left to right: 120 ÷ 4 = 30, then 30 × 3 = 90!'
      },
      {
        prompt: '🚂 <strong>Station 3:</strong> Evaluate the expression: <strong>125 + 24 &times; 3</strong>',
        img: '/images/lop1/magic_train_0212/q03.svg',
        options: [
          { id: 'A', text: '197' },
          { id: 'B', text: '447' },
          { id: 'C', text: '187' },
          { id: 'D', text: '207' }
        ],
        correct: 'A',
        explain: 'Multiply first, add second: 24 × 3 = 72, then 125 + 72 = 197!'
      },
      {
        prompt: '🚂 <strong>Station 4:</strong> Evaluate the expression: <strong>350 &minus; 240 &divide; 4</strong>',
        img: '/images/lop1/magic_train_0212/q04.svg',
        options: [
          { id: 'A', text: '280' },
          { id: 'B', text: '300' },
          { id: 'C', text: '290' },
          { id: 'D', text: '270' }
        ],
        correct: 'C',
        explain: 'Divide first, subtract second: 240 ÷ 4 = 60, then 350 - 60 = 290!'
      },
      {
        prompt: '🚂 <strong>Station 5:</strong> Evaluate the expression: <strong>(148 + 32) &divide; 5</strong>',
        img: '/images/lop1/magic_train_0212/q05.svg',
        options: [
          { id: 'A', text: '35' },
          { id: 'B', text: '36' },
          { id: 'C', text: '38' },
          { id: 'D', text: '34' }
        ],
        correct: 'B',
        explain: 'Inside parentheses first: 148 + 32 = 180, then 180 ÷ 5 = 36!'
      },
      {
        prompt: '🚂 <strong>Station 6:</strong> Evaluate the expression: <strong>4 &times; (215 &minus; 125)</strong>',
        img: '/images/lop1/magic_train_0212/q06.svg',
        options: [
          { id: 'A', text: '360' },
          { id: 'B', text: '320' },
          { id: 'C', text: '380' },
          { id: 'D', text: '340' }
        ],
        correct: 'A',
        explain: 'Inside parentheses first: 215 - 125 = 90, then 4 × 90 = 360!'
      },
      {
        prompt: '🚂 <strong>Station 7:</strong> Evaluate the expression: <strong>315 &divide; 3 + 145</strong>',
        img: '/images/lop1/magic_train_0212/q07.svg',
        options: [
          { id: 'A', text: '160' },
          { id: 'B', text: '240' },
          { id: 'C', text: '260' },
          { id: 'D', text: '250' }
        ],
        correct: 'D',
        explain: 'Divide first, add second: 315 ÷ 3 = 105 (remember the 0 in the quotient!), then 105 + 145 = 250!'
      },
      {
        prompt: '🚂 <strong>Station 8:</strong> Evaluate the expression: <strong>500 &minus; 115 &times; 4</strong>',
        img: '/images/lop1/magic_train_0212/q08.svg',
        options: [
          { id: 'A', text: '50' },
          { id: 'B', text: '60' },
          { id: 'C', text: '40' },
          { id: 'D', text: '30' }
        ],
        correct: 'C',
        explain: 'Multiply first, subtract second: 115 × 4 = 460, then 500 - 460 = 40!'
      },
      {
        prompt: '🚂 <strong>Station 9:</strong> Evaluate the expression: <strong>(462 &minus; 142) &divide; 4</strong>',
        img: '/images/lop1/magic_train_0212/q09.svg',
        options: [
          { id: 'A', text: '80' },
          { id: 'B', text: '70' },
          { id: 'C', text: '90' },
          { id: 'D', text: '85' }
        ],
        correct: 'A',
        explain: 'Inside parentheses first: 462 - 142 = 320, then 320 ÷ 4 = 80!'
      },
      {
        prompt: '🚂 <strong>Station 10:</strong> Evaluate the expression: <strong>216 &divide; 3 &times; 2</strong>',
        img: '/images/lop1/magic_train_0212/q10.svg',
        options: [
          { id: 'A', text: '36' },
          { id: 'B', text: '124' },
          { id: 'C', text: '134' },
          { id: 'D', text: '144' }
        ],
        correct: 'D',
        explain: 'Only division and multiplication, so go left to right: 216 ÷ 3 = 72, then 72 × 2 = 144!'
      },
      {
        prompt: '🚂 <strong>Station 11:</strong> Evaluate the expression: <strong>(108 + 112) &times; 3</strong>',
        img: '/images/lop1/magic_train_0212/q11.svg',
        options: [
          { id: 'A', text: '630' },
          { id: 'B', text: '660' },
          { id: 'C', text: '690' },
          { id: 'D', text: '640' }
        ],
        correct: 'B',
        explain: 'Inside parentheses first: 108 + 112 = 220, then 220 × 3 = 660!'
      },
      {
        prompt: '🚂 <strong>Station 12:</strong> Evaluate the expression: <strong>185 + 615 &divide; 3</strong>',
        img: '/images/lop1/magic_train_0212/q12.svg',
        options: [
          { id: 'A', text: '210' },
          { id: 'B', text: '380' },
          { id: 'C', text: '390' },
          { id: 'D', text: '400' }
        ],
        correct: 'C',
        explain: 'Divide first, add second: 615 ÷ 3 = 205, then 185 + 205 = 390!'
      },
      {
        prompt: '🚂 <strong>Station 13:</strong> Evaluate the expression: <strong>(525 + 105) &divide; 6</strong>',
        img: '/images/lop1/magic_train_0212/q13.svg',
        options: [
          { id: 'A', text: '105' },
          { id: 'B', text: '15' },
          { id: 'C', text: '115' },
          { id: 'D', text: '106' }
        ],
        correct: 'A',
        explain: 'Inside parentheses first: 525 + 105 = 630, then 630 ÷ 6 = 105!'
      },
      {
        prompt: '🚂 <strong>Station 14:</strong> Evaluate the expression: <strong>750 &minus; 824 &divide; 4</strong>',
        img: '/images/lop1/magic_train_0212/q14.svg',
        options: [
          { id: 'A', text: '524' },
          { id: 'B', text: '534' },
          { id: 'C', text: '554' },
          { id: 'D', text: '544' }
        ],
        correct: 'D',
        explain: 'Divide first, subtract second: 824 ÷ 4 = 206, then 750 - 206 = 544!'
      },
      {
        prompt: '🚂 <strong>Station 15:</strong> Evaluate the expression: <strong>124 &times; 2 + 306 &divide; 3</strong>',
        img: '/images/lop1/magic_train_0212/q15.svg',
        options: [
          { id: 'A', text: '340' },
          { id: 'B', text: '350' },
          { id: 'C', text: '360' },
          { id: 'D', text: '330' }
        ],
        correct: 'B',
        explain: 'Do multiply and divide first: 124 × 2 = 248 and 306 ÷ 3 = 102, then 248 + 102 = 350!'
      },
      {
        prompt: '🚂 <strong>Station 16:</strong> Evaluate the expression: <strong>640 &divide; (12 &minus; 4)</strong>',
        img: '/images/lop1/magic_train_0212/q16.svg',
        options: [
          { id: 'A', text: '60' },
          { id: 'B', text: '70' },
          { id: 'C', text: '80' },
          { id: 'D', text: '90' }
        ],
        correct: 'C',
        explain: 'Inside parentheses first: 12 - 4 = 8, then 640 ÷ 8 = 80!'
      },
      {
        prompt: '🚂 <strong>Station 17:</strong> Evaluate the expression: <strong>3 &times; (145 + 55) &minus; 100</strong>',
        img: '/images/lop1/magic_train_0212/q17.svg',
        options: [
          { id: 'A', text: '500' },
          { id: 'B', text: '400' },
          { id: 'C', text: '600' },
          { id: 'D', text: '450' }
        ],
        correct: 'A',
        explain: 'Parentheses first: 145 + 55 = 200. Next multiply: 3 × 200 = 600. Finally subtract: 600 - 100 = 500!'
      },
      {
        prompt: '🚂 <strong>Station 18:</strong> A train has <strong>4</strong> cars, each carrying <strong>115</strong> passengers. At White Snow Station, <strong>60</strong> passengers get off. How many passengers remain on the train? <em>(115 &times; 4 &minus; 60)</em>',
        img: '/images/lop1/magic_train_0212/q18.svg',
        options: [
          { id: 'A', text: '380 passengers' },
          { id: 'B', text: '400 passengers' },
          { id: 'C', text: '420 passengers' },
          { id: 'D', text: '390 passengers' }
        ],
        correct: 'B',
        explain: 'Find total passengers first: 115 × 4 = 460. After 60 get off: 460 - 60 = 400 passengers!'
      },
      {
        prompt: '🚂 <strong>Station 19:</strong> Car 1 has <strong>136</strong> gift boxes and Car 2 has <strong>184</strong> gift boxes. All gifts are packed equally into <strong>4</strong> large chests. How many gift boxes are in each chest? <em>((136 + 184) &divide; 4)</em>',
        img: '/images/lop1/magic_train_0212/q19.svg',
        options: [
          { id: 'A', text: '70 gift boxes' },
          { id: 'B', text: '90 gift boxes' },
          { id: 'C', text: '75 gift boxes' },
          { id: 'D', text: '80 gift boxes' }
        ],
        correct: 'D',
        explain: 'Add total gift boxes inside parentheses first: 136 + 184 = 320. Divide by 4 chests: 320 ÷ 4 = 80 gift boxes!'
      },
      {
        prompt: '👑 <strong>Final Station:</strong> Evaluate the expression: <strong>(936 &minus; 306) &divide; 3 + 190</strong>',
        img: '/images/lop1/magic_train_0212/q20.svg',
        options: [
          { id: 'A', text: '400' },
          { id: 'B', text: '390' },
          { id: 'C', text: '410' },
          { id: 'D', text: '300' }
        ],
        correct: 'A',
        explain: 'Parentheses first: 936 - 306 = 630. Divide next: 630 ÷ 3 = 210. Finally add: 210 + 190 = 400!'
      }
    ]
  },
  parents: {
    title: '💌 Parents\' Companion Guide',
    tips: [
      '<strong>Core Learning Goal:</strong> Princess An practices the 3 Golden Rules of Order of Operations: (1) Same-level operations go Left to Right; (2) Multiply &amp; Divide before Add &amp; Subtract; (3) Parentheses first.',
      '<strong>Most Common Pitfall:</strong> In expressions like <code>125 + 24 × 3</code>, students often add <code>125 + 24</code> first out of reading habit. Remind her: <em>"Spot any parentheses or × / ÷ signs to do Step 1 first!"</em>',
      '<strong>Notebook Habit:</strong> Encourage her to align <code>=</code> signs vertically and bring down untouched numbers in their exact positions.'
    ]
  }
};
