window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 7 PHYSICS · KEITHLEY LAKE',
    title: 'Speed of Motion & Measuring Speed',
    subtitle: 'Formula Triangle, Units, Lab Experiments & Speed Cameras',
    badge: 'PHYSICS 7'
  },
  stations: [
    {
      title: 'Concept of Speed',
      badge: 'Core Idea',
      steps: [
        {
          title: 'Two Ways to Compare Motion',
          html: `
            <p class="intro">Speed tells us <strong>how fast or slow</strong> an object moves. There are two simple ways to compare two moving objects:</p>
            <img src="/images/physics/phys7_speed_comparison.svg" alt="Two ways to compare speed" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <ul class="clean-list">
              <li><strong>Method 1 (Same time):</strong> The object that covers a <em>longer distance</em> moves faster.</li>
              <li><strong>Method 2 (Same distance):</strong> The object that takes a <em>shorter time</em> moves faster.</li>
            </ul>
          `
        },
        {
          title: 'The Speed Formula',
          html: `
            <p class="intro">In physics, we usually compare the distance traveled in <strong>one unit of time</strong>. That ratio is called <strong>speed</strong> ($v$):</p>
            <img src="/images/physics/phys7_speed_triangle.svg" alt="Speed formula triangle" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <div class="callout">
              <strong>Remember:</strong> In real life, a bicycle or car often speeds up and slows down. So $v = \\frac{s}{t}$ gives its <strong>average speed</strong> over the whole trip.
            </div>
          `
        },
        {
          title: 'Quick Check: Comparing Speed',
          html: `
            <div class="quiz-box" id="d1">
              <p><strong>Check 1:</strong> Runner A covers $120\\text{ m}$ in $35\\text{ s}$. Runner B covers $140\\text{ m}$ in $40\\text{ s}$. Who is faster?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d1','A',false,'Runner A: $120/35 \\approx 3.43\\text{ m/s}$, Runner B: $140/40 = 3.50\\text{ m/s}$.')">A. Runner A</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d1','B',true,'Runner B: $140/40 = 3.50\\text{ m/s} > 3.43\\text{ m/s}$.')">B. Runner B</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d1','C',false,'They have different ratios of distance to time.')">C. Same speed</button>
              </div>
              <div class="quiz-feedback" id="d1-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Units & Conversions',
      badge: 'm/s ↔ km/h',
      steps: [
        {
          title: 'Official Units & Conversions',
          html: `
            <p class="intro">Because $v = \\frac{s}{t}$, the unit of speed depends on the units of <strong>distance</strong> and <strong>time</strong>.</p>
            <div class="formula-grid">
              <div class="formula-card"><strong>m/s</strong><br>Distance in meters ($\text{m}$)<br>Time in seconds ($\text{s}$)</div>
              <div class="formula-card"><strong>km/h</strong><br>Distance in kilometers ($\text{km}$)<br>Time in hours ($\text{h}$)</div>
            </div>
            <div class="callout">
              $$1\\text{ km/h} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{1}{3.6}\\text{ m/s} \\qquad 1\\text{ m/s} = 3.6\\text{ km/h}$$
              To convert <strong>m/s → km/h</strong>, multiply by <strong>3.6</strong>. To convert <strong>km/h → m/s</strong>, divide by <strong>3.6</strong>.
            </div>
          `
        },
        {
          title: 'Interactive Speed Calculator',
          html: `
            <p class="intro">Drag the sliders to explore how distance $s$ and time $t$ affect speed $v$ in both $\\text{m/s}$ and $\\text{km/h}$.</p>
            <div style="background:#FFFFFF;border:1px solid #CBD5E1;border-radius:10px;padding:16px;margin:12px 0;">
              <label style="display:block;font-weight:600;margin-bottom:4px;">Distance $s$: <span id="simDistVal">100</span> m</label>
              <input type="range" id="simDist" min="10" max="500" step="10" value="100" style="width:100%;margin-bottom:12px;">
              <label style="display:block;font-weight:600;margin-bottom:4px;">Time $t$: <span id="simTimeVal">20</span> s</label>
              <input type="range" id="simTime" min="2" max="100" step="1" value="20" style="width:100%;margin-bottom:14px;">
              <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;padding:12px;background:#EFF6FF;border-radius:8px;border:1px solid #BFDBFE;">
                <div style="text-align:center;min-width:140px;"><div style="font-size:12px;color:#475569;">Speed in m/s</div><div id="simMs" style="font-size:24px;font-weight:700;color:#2563EB;">5.00 m/s</div></div>
                <div style="text-align:center;min-width:140px;"><div style="font-size:12px;color:#475569;">Speed in km/h</div><div id="simKmh" style="font-size:24px;font-weight:700;color:#16A34A;">18.0 km/h</div></div>
              </div>
              <p id="simCompare" style="text-align:center;color:#475569;margin:10px 0 0;font-size:13px;">Similar to a cyclist riding steadily!</p>
            </div>
          `,
          onMount: () => {
            const dEl = document.getElementById('simDist');
            const tEl = document.getElementById('simTime');
            const update = () => {
              const s = Number(dEl.value), t = Number(tEl.value);
              const ms = s / t, kmh = ms * 3.6;
              document.getElementById('simDistVal').textContent = s;
              document.getElementById('simTimeVal').textContent = t;
              document.getElementById('simMs').textContent = `${ms.toFixed(2)} m/s`;
              document.getElementById('simKmh').textContent = `${kmh.toFixed(1)} km/h`;
              const cmp = ms < 0.5 ? 'Very slow — like a tortoise or snail.'
                : ms < 2.2 ? 'About a walking person (1.5 m/s).'
                : ms < 5.5 ? 'Similar to a cyclist (4 m/s).'
                : ms < 10 ? 'Like an electric motorbike (7 m/s).'
                : ms < 35 ? 'Like a car on a city/highway road!'
                : 'Super fast — faster than a race car!';
              document.getElementById('simCompare').textContent = cmp;
            };
            dEl.addEventListener('input', update);
            tEl.addEventListener('input', update);
            update();
          }
        },
        {
          title: 'Typical Speeds Around Us',
          html: `
            <p class="intro">Knowing typical speeds helps you check whether your answer makes sense in real life.</p>
            <img src="/images/physics/phys7_typical_speeds.svg" alt="Typical speeds bar chart" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <div class="quiz-box" id="d2">
              <p><strong>Check 2:</strong> Convert $15\\text{ m/s}$ into $\\text{km/h}$.</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d2','A',false,'Multiply by 3.6, do not divide.')">A. $4.2\\text{ km/h}$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d2','B',true,'$15 \\times 3.6 = 54\\text{ km/h}$.')">B. $54\\text{ km/h}$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d2','C',false,'Check: $15 \\times 3.6 = 54$, not 45.')">C. $45\\text{ km/h}$</button>
              </div>
              <div class="quiz-feedback" id="d2-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Solving Speed Problems',
      badge: 'Worked Steps',
      steps: [
        {
          title: 'Example 1: Finding Speed',
          html: `
            <div class="callout">
              <strong>Problem:</strong> A student cycles $5\\text{ km}$ from home to school. She leaves at 6:45 AM and arrives at 7:15 AM. Find her speed in $\\text{km/h}$ and $\\text{m/s}$.
            </div>
            <ul class="clean-list">
              <li><strong>Step 1 (Time):</strong> $t = 7\\text{ h }15\\text{ min} - 6\\text{ h }45\\text{ min} = 30\\text{ min} = 0.5\\text{ h}$.</li>
              <li><strong>Step 2 (Speed in km/h):</strong> $v = \\frac{s}{t} = \\frac{5}{0.5} = 10\\text{ km/h}$.</li>
              <li><strong>Step 3 (Convert to m/s):</strong> $v = \\frac{10}{3.6} \\approx 2.8\\text{ m/s}$.</li>
            </ul>
          `
        },
        {
          title: 'Example 2: Finding Arrival Time',
          html: `
            <div class="callout">
              <strong>Problem:</strong> At 8:30 AM, a boy walks $2.4\\text{ km}$ to a supermarket at a steady speed of $4.8\\text{ km/h}$. When does he arrive?
            </div>
            <ul class="clean-list">
              <li><strong>Step 1 (Formula):</strong> $t = \\frac{s}{v} = \\frac{2.4}{4.8} = 0.5\\text{ h} = 30\\text{ min}$.</li>
              <li><strong>Step 2 (Arrival time):</strong> $8:30 + 0:30 = 9:00\\text{ AM}$.</li>
            </ul>
            <div class="quiz-box" id="d3">
              <p><strong>Check 3:</strong> A cyclist rides at $12\\text{ km/h}$ for $20\\text{ min}$. How far does she travel?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d3','A',false,'Convert $20\\text{ min} = \\frac{1}{3}\\text{ h}$ first!')">A. $240\\text{ km}$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d3','B',true,'$t = \\frac{20}{60} = \\frac{1}{3}\\text{ h}$, so $s = 12 \\times \\frac{1}{3} = 4\\text{ km}$.')">B. $4\\text{ km}$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d3','C',false,'$12 \\times \\frac{1}{3} = 4\\text{ km}$, not $6\\text{ km}$.')">C. $6\\text{ km}$</button>
              </div>
              <div class="quiz-feedback" id="d3-fb"></div>
            </div>
          `
        },
        {
          title: 'Example 3: Two-Segment Average Speed',
          html: `
            <div class="callout">
              <strong>Problem:</strong> A cyclist rides $6\\text{ km}$ in $20\\text{ min}$, then rides another $8\\text{ km}$ at $12\\text{ km/h}$. Find the average speed for the entire trip.
            </div>
            <ul class="clean-list">
              <li><strong>Step 1 (Total distance):</strong> $s_{\\text{total}} = 6 + 8 = 14\\text{ km}$.</li>
              <li><strong>Step 2 (Time for part 2):</strong> $t_2 = \\frac{8}{12} = \\frac{2}{3}\\text{ h} = 40\\text{ min}$.</li>
              <li><strong>Step 3 (Total time):</strong> $t_{\\text{total}} = 20 + 40 = 60\\text{ min} = 1\\text{ h}$.</li>
              <li><strong>Step 4 (Average speed):</strong> $v_{\\text{avg}} = \\frac{14}{1} = 14\\text{ km/h}$.</li>
            </ul>
          `
        }
      ]
    },
    {
      title: 'Measuring Speed in the Lab',
      badge: 'Experiments',
      steps: [
        {
          title: 'Ruler & Stopwatch Method',
          html: `
            <p class="intro">Measuring speed with a ruler and stopwatch is an <strong>indirect measurement</strong> because we measure $s$ and $t$ separately and then calculate $v = \\frac{s}{t}$.</p>
            <img src="/images/physics/phys7_ramp_experiment.svg" alt="Toy car on inclined ramp experiment" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <ul class="clean-list">
              <li>Mark a <strong>Start Line</strong> and a <strong>Finish Line</strong> a known distance $s$ apart (e.g., $60\\text{ cm}$).</li>
              <li>Release the toy car and time its run with a stopwatch.</li>
              <li>Repeat <strong>3 trials</strong> and take the average time to reduce human error.</li>
            </ul>
          `
        },
        {
          title: 'Digital Timer & Photogates',
          html: `
            <p class="intro">To remove human reaction-time error, school labs use <strong>two photogates</strong> connected to a digital timer in <strong>Mode A ↔ B</strong>:</p>
            <img src="/images/physics/phys7_photogate_setup.svg" alt="Photogate and digital timer setup" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <ul class="clean-list">
              <li>When the steel ball crosses <strong>Photogate A</strong>, the timer starts automatically.</li>
              <li>When the ball crosses <strong>Photogate B</strong>, the timer stops automatically.</li>
            </ul>
          `
        },
        {
          title: 'Quick Check: 3-Trial Ramp Lab',
          html: `
            <p class="intro">A toy car rolls down a $60\\text{ cm}$ ($0.60\\text{ m}$) ramp. Three trials give times: $t_1 = 1.65\\text{ s}$, $t_2 = 1.68\\text{ s}$, $t_3 = 1.70\\text{ s}$.</p>
            <div class="quiz-box" id="d4">
              <p><strong>Check 4:</strong> What is the average time $t_{\\text{avg}}$ (rounded to 2 decimal places)?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('d4','A',false,'Sum is $1.65 + 1.68 + 1.70 = 5.03$. Divide by 3.')">A. $1.65\\text{ s}$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('d4','B',true,'$(1.65 + 1.68 + 1.70) / 3 = 5.03 / 3 \\approx 1.68\\text{ s}$.')">B. $1.68\\text{ s}$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('d4','C',false,'That is the largest single trial, not the average.')">C. $1.70\\text{ s}$</button>
              </div>
              <div class="quiz-feedback" id="d4-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Speed Cameras & GPS',
      badge: 'Real World',
      steps: [
        {
          title: 'How a Road Speed Camera Works',
          html: `
            <p class="intro">Traffic cameras help prevent accidents by checking if vehicles obey the road speed limit.</p>
            <img src="/images/physics/phys7_speed_camera.svg" alt="Roadway speed trap camera diagram" style="width:100%;max-width:680px;display:block;margin:14px auto;border-radius:10px;">
            <ul class="clean-list">
              <li>Two markers are painted on the road, usually <strong>$5\\text{ m}$ to $10\\text{ m}$</strong> apart.</li>
              <li>The camera records the time $t$ between Marker 1 and Marker 2, and calculates $v = \\frac{s}{t}$.</li>
              <li>If $v$ exceeds the speed limit, it snaps a photo of the speed and license plate.</li>
            </ul>
          `
        },
        {
          title: 'Interactive Speed Limit Checker',
          html: `
            <p class="intro">A car passes two markers <strong>$10\\text{ m}$ apart</strong> on a road with a <strong>$60\\text{ km/h}$</strong> speed limit. Adjust the recorded time $t$:</p>
            <div style="background:#FFFFFF;border:1px solid #CBD5E1;border-radius:10px;padding:16px;margin:12px 0;">
              <label style="display:block;font-weight:600;margin-bottom:4px;">Recorded time $t$: <span id="camTimeVal">0.50</span> s</label>
              <input type="range" id="camTime" min="0.30" max="1.20" step="0.05" value="0.50" style="width:100%;margin-bottom:14px;">
              <div id="camResultBox" style="text-align:center;padding:14px;border-radius:8px;border:1.5px solid #DC2626;background:#FEF2F2;">
                <div style="font-size:22px;font-weight:700;" id="camSpeed">72.0 km/h (20.0 m/s)</div>
                <div id="camStatus" style="margin-top:4px;font-weight:600;">SPEEDING — Photo snapped!</div>
              </div>
            </div>
            <div class="callout">
              <strong>Smartwatches &amp; Phones (GPS):</strong> Devices with GPS use satellite signals to track how your position changes over time, automatically computing your speed.
            </div>
          `,
          onMount: () => {
            const tEl = document.getElementById('camTime');
            const update = () => {
              const t = Number(tEl.value);
              const ms = 10 / t;
              const kmh = ms * 3.6;
              document.getElementById('camTimeVal').textContent = t.toFixed(2);
              document.getElementById('camSpeed').textContent = `${kmh.toFixed(1)} km/h (${ms.toFixed(1)} m/s)`;
              const box = document.getElementById('camResultBox');
              const status = document.getElementById('camStatus');
              if (kmh > 60) {
                box.style.borderColor = '#DC2626'; box.style.background = '#FEF2F2';
                status.style.color = '#DC2626'; status.textContent = 'SPEEDING (over 60 km/h) — Photo snapped!';
              } else {
                box.style.borderColor = '#16A34A'; box.style.background = '#F0FDF4';
                status.style.color = '#16A34A'; status.textContent = 'SAFE (within 60 km/h limit).';
              }
            };
            tEl.addEventListener('input', update);
            update();
          }
        }
      ]
    }
  ]
};
