window.PRINCESS_LESSON = {
  i18n: {
    questionWord: 'Quest',
    correctPrefix: '🎉 AWESOME PRINCESS AN!',
    wrongMsg: 'Almost! Simplify the right side first, then check the Magic Triangle! 🔺💖',
    nextBtn: '➡️ Next Quest',
    finishBtn: '👑 Claim LV 1 Master Crown!',
    playAgainBtn: '🔄 Play Again'
  },
  meta: {
    title: '🔹 LV 1 Mastery: Simplify Right Side First! (20 Quests)',
    dateBadge: '✨ Magic Triangle LV 1 • 10/12/2026',
    subtitleHtml: '20 Practice Quests for <strong>an_lake</strong> • Master <strong>Simplifying the Right Side First</strong> with 100% Exact Division!',
    storyTabLabel: '📖 1. Step-by-Step Guide',
    quizTabLabel: '👑 2. 20 Magic Quests',
    footerHtml: '👑 Princess Math Academy • <strong>An Lake</strong> • 10/12/2026'
  },
  story: {
    emoji: '👸🔺✨💎',
    html: `
      <p>Hello Princess <strong>An Lake</strong>! Today's mission is all about mastering <strong>LV 1: Simplify the Right Side First!</strong> 🔹</p>
      <p style="margin-top:8px;">All 20 quests follow the same super-clean rhythm: <strong>calculate the right side into ONE number</strong>, then cover <strong>x</strong> in your Magic Triangle to solve! Every division is <strong>100% exact (no remainders!)</strong>.</p>
    `,
    imgSrc: '/images/lop1/find_x_lv1_1012/lecture_find_x_lv1_1012.svg',
    imgAlt: 'LV 1 Master Rule: Simplify the Right Side First!'
  },
  quiz: {
    title: '👑 20 LV 1 Magic Quests',
    winTitle: 'CONGRATULATIONS LV 1 MASTER AN LAKE!',
    winSummaryHtml: 'You solved all <strong>20/20 Simplify-Right-Side Quests</strong> with 100% precision! 🔹🔺👑',
    questions: [
      { prompt: '🔹 <strong>Quest #1:</strong> Find <strong>x</strong> in: <strong>x &times; 4 = 128 + 152</strong>', img: '/images/lop1/find_x_lv1_1012/q01.svg', options: [{ id: 'A', text: '60' }, { id: 'B', text: '80' }, { id: 'C', text: '70' }, { id: 'D', text: '75' }], correct: 'C', explain: 'Step 1: 128 + 152 = 280. Step 2: x = 280 ÷ 4 = 70!' },
      { prompt: '🔹 <strong>Quest #2:</strong> Find <strong>x</strong> in: <strong>x &divide; 3 = 64 + 56</strong>', img: '/images/lop1/find_x_lv1_1012/q02.svg', options: [{ id: 'A', text: '360' }, { id: 'B', text: '340' }, { id: 'C', text: '380' }, { id: 'D', text: '120' }], correct: 'A', explain: 'Step 1: 64 + 56 = 120. Step 2: x = 120 × 3 = 360!' },
      { prompt: '⚠️ <strong>Quest #3:</strong> Find <strong>x</strong> in: <strong>840 &divide; x = 25 &minus; 18</strong>', img: '/images/lop1/find_x_lv1_1012/q03.svg', options: [{ id: 'A', text: '110' }, { id: 'B', text: '130' }, { id: 'C', text: '12' }, { id: 'D', text: '120' }], correct: 'D', explain: 'Step 1: 25 - 18 = 7. Step 2: x = 840 ÷ 7 = 120!' },
      { prompt: '🔹 <strong>Quest #4:</strong> Find <strong>x</strong> in: <strong>5 &times; x = 135 &times; 2</strong>', img: '/images/lop1/find_x_lv1_1012/q04.svg', options: [{ id: 'A', text: '52' }, { id: 'B', text: '54' }, { id: 'C', text: '56' }, { id: 'D', text: '58' }], correct: 'B', explain: 'Step 1: 135 × 2 = 270. Step 2: x = 270 ÷ 5 = 54!' },
      { prompt: '🔹 <strong>Quest #5:</strong> Find <strong>x</strong> in: <strong>x &times; 6 = 500 &minus; 140</strong>', img: '/images/lop1/find_x_lv1_1012/q05.svg', options: [{ id: 'A', text: '50' }, { id: 'B', text: '70' }, { id: 'C', text: '60' }, { id: 'D', text: '65' }], correct: 'C', explain: 'Step 1: 500 - 140 = 360. Step 2: x = 360 ÷ 6 = 60!' },
      { prompt: '🔹 <strong>Quest #6:</strong> Find <strong>x</strong> in: <strong>x &divide; 4 = 360 &divide; 3</strong>', img: '/images/lop1/find_x_lv1_1012/q06.svg', options: [{ id: 'A', text: '460' }, { id: 'B', text: '480' }, { id: 'C', text: '500' }, { id: 'D', text: '120' }], correct: 'B', explain: 'Step 1: 360 ÷ 3 = 120. Step 2: x = 120 × 4 = 480!' },
      { prompt: '⚠️ <strong>Quest #7:</strong> Find <strong>x</strong> in: <strong>630 &divide; x = 27 &divide; 3</strong>', img: '/images/lop1/find_x_lv1_1012/q07.svg', options: [{ id: 'A', text: '70' }, { id: 'B', text: '60' }, { id: 'C', text: '80' }, { id: 'D', text: '75' }], correct: 'A', explain: 'Step 1: 27 ÷ 3 = 9. Step 2: x = 630 ÷ 9 = 70!' },
      { prompt: '🔹 <strong>Quest #8:</strong> Find <strong>x</strong> in: <strong>3 &times; x = 185 + 142</strong>', img: '/images/lop1/find_x_lv1_1012/q08.svg', options: [{ id: 'A', text: '19' }, { id: 'B', text: '119' }, { id: 'C', text: '108' }, { id: 'D', text: '109' }], correct: 'D', explain: 'Step 1: 185 + 142 = 327. Step 2: x = 327 ÷ 3 = 109!' },
      { prompt: '🔹 <strong>Quest #9:</strong> Find <strong>x</strong> in: <strong>x &times; 7 = 850 &minus; 122</strong>', img: '/images/lop1/find_x_lv1_1012/q09.svg', options: [{ id: 'A', text: '14' }, { id: 'B', text: '114' }, { id: 'C', text: '104' }, { id: 'D', text: '106' }], correct: 'C', explain: 'Step 1: 850 - 122 = 728. Step 2: x = 728 ÷ 7 = 104!' },
      { prompt: '🔹 <strong>Quest #10:</strong> Find <strong>x</strong> in: <strong>x &divide; 6 = 210 &minus; 95</strong>', img: '/images/lop1/find_x_lv1_1012/q10.svg', options: [{ id: 'A', text: '690' }, { id: 'B', text: '660' }, { id: 'C', text: '680' }, { id: 'D', text: '700' }], correct: 'A', explain: 'Step 1: 210 - 95 = 115. Step 2: x = 115 × 6 = 690!' },
      { prompt: '⚠️ <strong>Quest #11:</strong> Find <strong>x</strong> in: <strong>920 &divide; x = 40 &minus; 32</strong>', img: '/images/lop1/find_x_lv1_1012/q11.svg', options: [{ id: 'A', text: '105' }, { id: 'B', text: '125' }, { id: 'C', text: '110' }, { id: 'D', text: '115' }], correct: 'D', explain: 'Step 1: 40 - 32 = 8. Step 2: x = 920 ÷ 8 = 115!' },
      { prompt: '🔹 <strong>Quest #12:</strong> Find <strong>x</strong> in: <strong>4 &times; x = 208 &times; 2</strong>', img: '/images/lop1/find_x_lv1_1012/q12.svg', options: [{ id: 'A', text: '14' }, { id: 'B', text: '104' }, { id: 'C', text: '114' }, { id: 'D', text: '102' }], correct: 'B', explain: 'Step 1: 208 × 2 = 416. Step 2: x = 416 ÷ 4 = 104!' },
      { prompt: '🔹 <strong>Quest #13:</strong> Find <strong>x</strong> in: <strong>x &times; 5 = 265 + 270</strong>', img: '/images/lop1/find_x_lv1_1012/q13.svg', options: [{ id: 'A', text: '107' }, { id: 'B', text: '17' }, { id: 'C', text: '117' }, { id: 'D', text: '105' }], correct: 'A', explain: 'Step 1: 265 + 270 = 535. Step 2: x = 535 ÷ 5 = 107!' },
      { prompt: '🔹 <strong>Quest #14:</strong> Find <strong>x</strong> in: <strong>x &divide; 5 = 540 &divide; 4</strong>', img: '/images/lop1/find_x_lv1_1012/q14.svg', options: [{ id: 'A', text: '650' }, { id: 'B', text: '665' }, { id: 'C', text: '675' }, { id: 'D', text: '685' }], correct: 'C', explain: 'Step 1: 540 ÷ 4 = 135. Step 2: x = 135 × 5 = 675!' },
      { prompt: '⚠️ <strong>Quest #15:</strong> Find <strong>x</strong> in: <strong>756 &divide; x = 42 &divide; 6</strong>', img: '/images/lop1/find_x_lv1_1012/q15.svg', options: [{ id: 'A', text: '18' }, { id: 'B', text: '118' }, { id: 'C', text: '106' }, { id: 'D', text: '108' }], correct: 'D', explain: 'Step 1: 42 ÷ 6 = 7. Step 2: x = 756 ÷ 7 = 108!' },
      { prompt: '🔹 <strong>Quest #16:</strong> Find <strong>x</strong> in: <strong>8 &times; x = 950 &minus; 110</strong>', img: '/images/lop1/find_x_lv1_1012/q16.svg', options: [{ id: 'A', text: '15' }, { id: 'B', text: '105' }, { id: 'C', text: '115' }, { id: 'D', text: '104' }], correct: 'B', explain: 'Step 1: 950 - 110 = 840. Step 2: x = 840 ÷ 8 = 105!' },
      { prompt: '🔹 <strong>Quest #17:</strong> Find <strong>x</strong> in: <strong>x &divide; 7 = 48 + 64</strong>', img: '/images/lop1/find_x_lv1_1012/q17.svg', options: [{ id: 'A', text: '774' }, { id: 'B', text: '794' }, { id: 'C', text: '784' }, { id: 'D', text: '764' }], correct: 'C', explain: 'Step 1: 48 + 64 = 112. Step 2: x = 112 × 7 = 784!' },
      { prompt: '⚠️ <strong>Quest #18:</strong> Find <strong>x</strong> in: <strong>648 &divide; x = 15 &minus; 9</strong>', img: '/images/lop1/find_x_lv1_1012/q18.svg', options: [{ id: 'A', text: '108' }, { id: 'B', text: '18' }, { id: 'C', text: '118' }, { id: 'D', text: '106' }], correct: 'A', explain: 'Step 1: 15 - 9 = 6. Step 2: x = 648 ÷ 6 = 108!' },
      { prompt: '🔹 <strong>Quest #19:</strong> Find <strong>x</strong> in: <strong>x &times; 9 = 315 &times; 3</strong>', img: '/images/lop1/find_x_lv1_1012/q19.svg', options: [{ id: 'A', text: '15' }, { id: 'B', text: '115' }, { id: 'C', text: '106' }, { id: 'D', text: '105' }], correct: 'D', explain: 'Step 1: 315 × 3 = 945. Step 2: x = 945 ÷ 9 = 105!' },
      { prompt: '👑 <strong>Final Quest #20:</strong> Find <strong>x</strong> in: <strong>960 &divide; x = 48 &divide; 6</strong>', img: '/images/lop1/find_x_lv1_1012/q20.svg', options: [{ id: 'A', text: '12' }, { id: 'B', text: '120' }, { id: 'C', text: '110' }, { id: 'D', text: '130' }], correct: 'B', explain: 'Step 1: 48 ÷ 6 = 8. Step 2: x = 960 ÷ 8 = 120! LV 1 Master Crown unlocked!' }
    ]
  }
};
