window.PRINCESS_LESSON = {
  i18n: {
    questionWord: 'Quest',
    correctPrefix: '🎉 AMAZING PRINCESS AN!',
    wrongMsg: 'Oops, check the Magic Triangle! Is x on top or at the bottom? Try again! 🔺💖',
    nextBtn: '➡️ Next Quest',
    finishBtn: '👑 Claim Magic Triangle Crown!',
    playAgainBtn: '🔄 Play Again'
  },
  meta: {
    title: '🔺 Magic Triangle Lab: Finding x with × and ÷',
    dateBadge: '✨ Princess Math Lab • 05/12/2026',
    subtitleHtml: 'Special Interactive Lab for <strong>an_lake</strong> • Cover <strong>x</strong> in the Magic Triangle to solve any × or ÷ equation in seconds!',
    storyTabLabel: '📖 1. Magic Triangle Guide',
    simTabLabel: '🧪 2. Interactive x Lab',
    quizTabLabel: '👑 3. 20 Find-x Quests',
    parentsTabLabel: '💌 4. Parents\' Guide',
    footerHtml: '👑 Princess Math Academy • <strong>An Lake</strong> • 05/12/2026'
  },
  story: {
    emoji: '👸🔺✨💎',
    html: `
      <p>Hello Princess <strong>An Lake</strong>! Today you will learn the easiest secret in math for <strong>Finding x with Multiplication (×) &amp; Division (÷)</strong>: the <strong>Magic Triangle</strong>! 🔺</p>
      <p style="margin-top:8px;">Just put the <strong>BIG total</strong> on TOP and the two smaller numbers at the BOTTOM. Then <strong>cover x with your finger</strong>: if the remaining two numbers are <strong>side-by-side</strong>, MULTIPLY (×)! If one is <strong>over the other</strong>, DIVIDE (÷)!</p>
    `,
    imgSrc: '/images/lop1/find_x_0512/lecture_find_x_0512.svg',
    imgAlt: 'The Magic Triangle: Cover x to See the Rule',
    stepsTitle: '🔺 4 Crystal-Clear Rules for Finding x',
    steps: [
      {
        badge: 'Type 1: x × a = BIG',
        color: '#EC4899',
        html: 'In multiplication, the <strong>Product (BIG)</strong> goes on TOP. Since <strong>x</strong> is at the BOTTOM, cover x &rarr; <strong>x = BIG &divide; a</strong>.'
      },
      {
        badge: 'Type 2: x ÷ a = b',
        color: '#3B82F6',
        html: 'In division, the <strong>Dividend (first number)</strong> is the BIG total on TOP! Since <strong>x</strong> is on TOP, cover x &rarr; <strong>x = b &times; a</strong>.'
      },
      {
        badge: 'Type 3: BIG ÷ x = b',
        color: '#8B5CF6',
        html: '<strong>TRAP ALERT!</strong> Here <strong>x</strong> is the <strong>Divisor</strong> (at the BOTTOM)! Cover x &rarr; <strong>x = BIG &divide; b</strong> (NEVER multiply!).'
      },
      {
        badge: 'Bonus: Remainder & 2-Step',
        color: '#F59E0B',
        html: 'If there is a remainder: <strong>x = (Quotient &times; Divisor) + Remainder</strong>. If the right side has a sum/difference (like <code>240 + 110</code>), <strong>simplify it first</strong>!'
      }
    ],
    examplesTitle: '✨ 4 Worked Examples with Auto-Check',
    examples: [
      {
        title: '✖️ Type 1: Unknown Factor (x × 4 = 84)',
        titleColor: '#BE185D',
        html: '84 is on top, x is at the bottom ➔ Divide! <strong>Check:</strong> 21 &times; 4 = 84 &check;',
        formula: 'x = 84 ÷ 4 = 21'
      },
      {
        title: '➗ Type 2: Unknown Dividend (x ÷ 4 = 125)',
        titleColor: '#1D4ED8',
        html: 'x is on top (BIG total) ➔ Multiply! <strong>Check:</strong> 500 &divide; 4 = 125 &check;',
        formula: 'x = 125 × 4 = 500'
      },
      {
        title: '⚠️ Type 3: Divisor Trap (824 ÷ x = 4)',
        titleColor: '#6B21A8',
        html: '824 is on top, x is at the bottom ➔ Divide! <strong>Check:</strong> 824 &divide; 206 = 4 &check;',
        formula: 'x = 824 ÷ 4 = 206'
      },
      {
        title: '💎 Bonus: Remainder (x ÷ 4 = 115, R 3)',
        titleColor: '#B45309',
        html: 'Multiply first (115 &times; 4 = 460), then add remainder (+ 3)! <strong>Check:</strong> 463 &divide; 4 = 115 (R 3) &check;',
        formula: 'x = 115 × 4 + 3 = 463'
      }
    ]
  },
  sim: { title: '', subtitle: '', cases: [] },
  quiz: {
    title: '👑 20 Magic Triangle Find-x Quests',
    winTitle: 'CONGRATULATIONS PRINCESS AN LAKE!',
    winSummaryHtml: 'You mastered all <strong>20/20 Find-x Quests</strong> using the Magic Triangle! 🔺✨👑',
    questions: [
      { prompt: '🔺 <strong>Quest #1:</strong> Find <strong>x</strong> in: <strong>x &times; 4 = 84</strong>', img: '/images/lop1/find_x_0512/q01.svg', options: [{ id: 'A', text: '20' }, { id: 'B', text: '22' }, { id: 'C', text: '21' }, { id: 'D', text: '24' }], correct: 'C', explain: 'x is at the bottom ➔ x = 84 ÷ 4 = 21!' },
      { prompt: '🔺 <strong>Quest #2:</strong> Find <strong>x</strong> in: <strong>x &divide; 5 = 18</strong>', img: '/images/lop1/find_x_0512/q02.svg', options: [{ id: 'A', text: '90' }, { id: 'B', text: '85' }, { id: 'C', text: '95' }, { id: 'D', text: '80' }], correct: 'A', explain: 'x is on top (BIG) ➔ x = 18 × 5 = 90!' },
      { prompt: '⚠️ <strong>Quest #3:</strong> Find <strong>x</strong> in: <strong>96 &divide; x = 3</strong>', img: '/images/lop1/find_x_0512/q03.svg', options: [{ id: 'A', text: '288' }, { id: 'B', text: '33' }, { id: 'C', text: '31' }, { id: 'D', text: '32' }], correct: 'D', explain: 'x is at the bottom (Divisor) ➔ x = 96 ÷ 3 = 32!' },
      { prompt: '🔺 <strong>Quest #4:</strong> Find <strong>x</strong> in: <strong>6 &times; x = 138</strong>', img: '/images/lop1/find_x_0512/q04.svg', options: [{ id: 'A', text: '22' }, { id: 'B', text: '23' }, { id: 'C', text: '24' }, { id: 'D', text: '21' }], correct: 'B', explain: 'x is at the bottom ➔ x = 138 ÷ 6 = 23!' },
      { prompt: '🔺 <strong>Quest #5:</strong> Find <strong>x</strong> in: <strong>x &divide; 4 = 125</strong>', img: '/images/lop1/find_x_0512/q05.svg', options: [{ id: 'A', text: '480' }, { id: 'B', text: '520' }, { id: 'C', text: '500' }, { id: 'D', text: '490' }], correct: 'C', explain: 'x is on top (BIG) ➔ x = 125 × 4 = 500!' },
      { prompt: '⚠️ <strong>Quest #6:</strong> Find <strong>x</strong> in: <strong>648 &divide; x = 6</strong>', img: '/images/lop1/find_x_0512/q06.svg', options: [{ id: 'A', text: '18' }, { id: 'B', text: '108' }, { id: 'C', text: '118' }, { id: 'D', text: '106' }], correct: 'B', explain: 'x is at the bottom ➔ x = 648 ÷ 6 = 108 (watch the 0 in the tens place!).' },
      { prompt: '🔺 <strong>Quest #7:</strong> Find <strong>x</strong> in: <strong>x &times; 3 = 618</strong>', img: '/images/lop1/find_x_0512/q07.svg', options: [{ id: 'A', text: '206' }, { id: 'B', text: '26' }, { id: 'C', text: '216' }, { id: 'D', text: '204' }], correct: 'A', explain: 'x is at the bottom ➔ x = 618 ÷ 3 = 206!' },
      { prompt: '🔺 <strong>Quest #8:</strong> Find <strong>x</strong> in: <strong>x &divide; 7 = 109</strong>', img: '/images/lop1/find_x_0512/q08.svg', options: [{ id: 'A', text: '753' }, { id: 'B', text: '773' }, { id: 'C', text: '703' }, { id: 'D', text: '763' }], correct: 'D', explain: 'x is on top (BIG) ➔ x = 109 × 7 = 763!' },
      { prompt: '⚠️ <strong>Quest #9:</strong> Find <strong>x</strong> in: <strong>824 &divide; x = 4</strong>', img: '/images/lop1/find_x_0512/q09.svg', options: [{ id: 'A', text: '26' }, { id: 'B', text: '216' }, { id: 'C', text: '206' }, { id: 'D', text: '204' }], correct: 'C', explain: 'x is at the bottom ➔ x = 824 ÷ 4 = 206!' },
      { prompt: '🔺 <strong>Quest #10:</strong> Find <strong>x</strong> in: <strong>5 &times; x = 545</strong>', img: '/images/lop1/find_x_0512/q10.svg', options: [{ id: 'A', text: '109' }, { id: 'B', text: '19' }, { id: 'C', text: '119' }, { id: 'D', text: '108' }], correct: 'A', explain: 'x is at the bottom ➔ x = 545 ÷ 5 = 109!' },
      { prompt: '💎 <strong>Quest #11:</strong> Find <strong>x</strong> in: <strong>x &divide; 4 = 115 (Remainder 3)</strong>', img: '/images/lop1/find_x_0512/q11.svg', options: [{ id: 'A', text: '460' }, { id: 'B', text: '457' }, { id: 'C', text: '464' }, { id: 'D', text: '463' }], correct: 'D', explain: 'x = (115 × 4) + 3 = 460 + 3 = 463!' },
      { prompt: '⚠️ <strong>Quest #12:</strong> Find <strong>x</strong> in: <strong>735 &divide; x = 7</strong>', img: '/images/lop1/find_x_0512/q12.svg', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct: 'B', explain: 'x is at the bottom ➔ x = 735 ÷ 7 = 105!' },
      { prompt: '🔺 <strong>Quest #13:</strong> Find <strong>x</strong> in: <strong>x &times; 8 = 864</strong>', img: '/images/lop1/find_x_0512/q13.svg', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '106' }], correct: 'A', explain: 'x is at the bottom ➔ x = 864 ÷ 8 = 108!' },
      { prompt: '💎 <strong>Quest #14:</strong> Find <strong>x</strong> in: <strong>x &divide; 6 = 132 (Remainder 5)</strong>', img: '/images/lop1/find_x_0512/q14.svg', options: [{ id: 'A', text: '792' }, { id: 'B', text: '798' }, { id: 'C', text: '797' }, { id: 'D', text: '787' }], correct: 'C', explain: 'x = (132 × 6) + 5 = 792 + 5 = 797!' },
      { prompt: '⚠️ <strong>Quest #15:</strong> Find <strong>x</strong> in: <strong>954 &divide; x = 9</strong>', img: '/images/lop1/find_x_0512/q15.svg', options: [{ id: 'A', text: '16' }, { id: 'B', text: '116' }, { id: 'C', text: '104' }, { id: 'D', text: '106' }], correct: 'D', explain: 'x is at the bottom ➔ x = 954 ÷ 9 = 106!' },
      { prompt: '⭐ <strong>Quest #16:</strong> Simplify the right side first! Find <strong>x</strong> in: <strong>x &times; 5 = 240 + 110</strong>', img: '/images/lop1/find_x_0512/q16.svg', options: [{ id: 'A', text: '60' }, { id: 'B', text: '70' }, { id: 'C', text: '80' }, { id: 'D', text: '75' }], correct: 'B', explain: 'Step 1: 240 + 110 = 350. Step 2: x × 5 = 350 ➔ x = 350 ÷ 5 = 70!' },
      { prompt: '⭐ <strong>Quest #17:</strong> Simplify the right side first! Find <strong>x</strong> in: <strong>x &divide; 4 = 200 &minus; 85</strong>', img: '/images/lop1/find_x_0512/q17.svg', options: [{ id: 'A', text: '440' }, { id: 'B', text: '480' }, { id: 'C', text: '460' }, { id: 'D', text: '450' }], correct: 'C', explain: 'Step 1: 200 - 85 = 115. Step 2: x ÷ 4 = 115 ➔ x = 115 × 4 = 460!' },
      { prompt: '⭐ <strong>Quest #18:</strong> Simplify the right side first! Find <strong>x</strong> in: <strong>840 &divide; x = 12 &minus; 4</strong>', img: '/images/lop1/find_x_0512/q18.svg', options: [{ id: 'A', text: '105' }, { id: 'B', text: '15' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct: 'A', explain: 'Step 1: 12 - 4 = 8. Step 2: 840 ÷ x = 8 ➔ x = 840 ÷ 8 = 105!' },
      { prompt: '🧅 <strong>Quest #19:</strong> Two-Step Lock! Find <strong>x</strong> in: <strong>x &times; 6 + 24 = 648</strong>', img: '/images/lop1/find_x_0512/q19.svg', options: [{ id: 'A', text: '108' }, { id: 'B', text: '14' }, { id: 'C', text: '106' }, { id: 'D', text: '104' }], correct: 'D', explain: 'Step 1: x × 6 = 648 - 24 = 624. Step 2: x = 624 ÷ 6 = 104!' },
      { prompt: '👑 <strong>Final Quest #20:</strong> Find <strong>x</strong> in: <strong>x &divide; 8 = 112</strong> with the <strong>LARGEST possible remainder</strong>.', img: '/images/lop1/find_x_0512/q20.svg', options: [{ id: 'A', text: '896' }, { id: 'B', text: '903' }, { id: 'C', text: '904' }, { id: 'D', text: '902' }], correct: 'B', explain: 'Largest remainder when dividing by 8 is 7! So x = (112 × 8) + 7 = 896 + 7 = 903!' }
    ]
  },
  parents: {
    title: '💌 Parents\' Companion Guide',
    tips: [
      '<strong>Why the Magic Triangle works:</strong> Instead of memorizing 3 separate algebra rules, Princess An only needs to remember one picture: <strong>BIG total goes on TOP</strong> (Product in ×, Dividend in ÷). Cover <code>x</code> with a finger to immediately see × or ÷!',
      '<strong>Use Tab 2 (Interactive Lab) first:</strong> Let her tap <code>x</code> inside the triangle, pick Multiply or Divide, and type her own answer before doing the 20-quest quiz.',
      '<strong>Always plug back in:</strong> After finding <code>x</code>, have her check it in the original equation (e.g., <code>824 ÷ 206 = 4 ✓</code>).'
    ]
  }
};
