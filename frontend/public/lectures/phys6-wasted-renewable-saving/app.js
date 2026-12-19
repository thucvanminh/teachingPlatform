window.MATH7_LESSON = {
  meta: {
    cadet: 'GRADE 6 PHYSICS · KEITHLEY LAKE',
    title: 'Wasted Energy, Renewable Sources & Saving Energy',
    subtitle: 'Visual Guide & Interactive Energy Simulators',
    badge: 'PHYSICS 6'
  },
  stations: [
    {
      title: 'Part 1: Useful vs. Wasted Energy',
      badge: 'Core Concepts',
      steps: [
        {
          title: 'Energy Is Never 100% Useful',
          html: `
            <p class="intro">Whenever energy changes from one form to another or transfers between objects, <strong>some energy is useful</strong> and the rest is <strong>wasted energy</strong>.</p>
            <img src="/images/physics/phys6_boiling_water_methods.svg" alt="Three ways to boil water" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <div class="rule-box">
              <strong>Core Rule:</strong>
              <ul>
                <li><strong>Useful energy</strong> does the job you want (heating water inside a kettle).</li>
                <li><strong>Wasted energy</strong> usually appears as unwanted <strong>thermal energy (heat)</strong>, and sometimes as sound or unwanted light.</li>
                <li>An <strong>electric kettle</strong> wastes the least heat because the heating element sits inside the water.</li>
              </ul>
            </div>
          `
        },
        {
          title: 'Interactive Lab: Sankey Bulb Efficiency Explorer',
          html: `
            <p class="intro">Pick a bulb type and adjust input electrical energy to see how much becomes useful light vs. wasted heat.</p>
            <img src="/images/physics/phys6_bulb_sankey_compare.svg" alt="Bulb Sankey energy flow comparison" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <div class="sim-box" style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <button type="button" class="focus-btn" id="bulbIncBtn">Incandescent (5%)</button>
                <button type="button" class="focus-btn" id="bulbCflBtn">Compact CFL (20%)</button>
                <button type="button" class="focus-btn" id="bulbLedBtn">LED (80%)</button>
              </div>
              <label style="display:block;font-weight:600;margin-bottom:6px;">Input Electrical Energy: <span id="sankeyInVal">100</span> J</label>
              <input id="sankeyInSlider" type="range" min="50" max="500" step="50" value="100" style="width:100%;">
              <div id="sankeyBars" style="margin-top:12px;">
                <div style="font-size:0.9rem;font-weight:700;color:#15803D;margin-bottom:4px;">Useful Light: <span id="sankeyLightVal">80</span> J (<span id="sankeyEffVal">80</span>%)</div>
                <div style="height:18px;background:#E2E8F0;border-radius:9px;overflow:hidden;margin-bottom:10px;">
                  <div id="sankeyLightBar" style="height:100%;width:80%;background:#22C55E;"></div>
                </div>
                <div style="font-size:0.9rem;font-weight:700;color:#B91C1C;margin-bottom:4px;">Wasted Heat: <span id="sankeyHeatVal">20</span> J (<span id="sankeyLossVal">20</span>%)</div>
                <div style="height:18px;background:#E2E8F0;border-radius:9px;overflow:hidden;">
                  <div id="sankeyHeatBar" style="height:100%;width:20%;background:#EF4444;"></div>
                </div>
              </div>
            </div>
          `,
          onMount: () => {
            let eff = 80;
            const slider = document.getElementById('sankeyInSlider');
            const btns = [
              ['bulbIncBtn', 5],
              ['bulbCflBtn', 20],
              ['bulbLedBtn', 80]
            ];
            const render = () => {
              const inp = Number(slider.value);
              const light = (inp * eff) / 100;
              const heat = inp - light;
              document.getElementById('sankeyInVal').textContent = inp;
              document.getElementById('sankeyLightVal').textContent = light.toFixed(1).replace(/\.0$/, '');
              document.getElementById('sankeyHeatVal').textContent = heat.toFixed(1).replace(/\.0$/, '');
              document.getElementById('sankeyEffVal').textContent = eff;
              document.getElementById('sankeyLossVal').textContent = 100 - eff;
              document.getElementById('sankeyLightBar').style.width = `${eff}%`;
              document.getElementById('sankeyHeatBar').style.width = `${100 - eff}%`;
            };
            btns.forEach(([id, val]) => {
              const b = document.getElementById(id);
              b.addEventListener('click', () => { eff = val; render(); });
            });
            slider.addEventListener('input', render);
            render();
          }
        },
        {
          title: 'Quick Check 1: Sankey Calculation',
          html: `
            <div class="quiz-box" id="q1">
              <p><strong>Quick Check 1:</strong> A compact (CFL) bulb receives $250\\text{ J}$ of electrical energy. How much energy is wasted as heat?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q1','A',false,'50 J is the useful light energy (20% of 250 J).')">A. $50\\text{ J}$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q1','B',true,'Compact bulbs waste 80% as heat: $0.80 \\\\times 250\\\\text{ J} = 200\\\\text{ J}$.')">B. $200\\text{ J}$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q1','C',false,'237.5 J would be 95% wasted (incandescent bulb).')">C. $237.5\\text{ J}$</button>
              </div>
              <div class="quiz-feedback" id="q1-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Part 2: Everyday Wasted Energy',
      badge: 'Applications',
      steps: [
        {
          title: 'Where Energy Is Lost in Machines',
          html: `
            <div class="rule-box">
              <strong>Common Sources of Wasted Energy:</strong>
              <ul>
                <li><strong>Bicycle:</strong> Friction in wheel bearings, chain, and tires produces wasted heat. Lubricating bearings cuts friction.</li>
                <li><strong>Moving Car:</strong> Engine heat, loud sound, exhaust gases, and tire/air friction waste chemical fuel energy.</li>
                <li><strong>Refrigerator:</strong> Useful energy keeps the inside cool. Wasted energy warms the motor, creates noise, or cools food that was put in too hot.</li>
                <li><strong>Laptop / Computer:</strong> Heat released on the outer case is wasted. Overheating damages parts and slows performance.</li>
              </ul>
            </div>
            <div class="formula-card">
              <strong>Reducing Wasted Energy in Vehicles</strong>
              <p>Engineers design <strong>streamlined</strong> cars and high-speed trains to cut air resistance, save fuel, and move faster.</p>
            </div>
          `
        },
        {
          title: 'Quick Check 2: Refrigerator Energy',
          html: `
            <div class="quiz-box" id="q2">
              <p><strong>Quick Check 2:</strong> When a refrigerator runs normally, which effect represents <strong>useful energy</strong>?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q2','A',false,'Motor heating is wasted thermal energy.')">A. Heating the back motor</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q2','B',false,'Buzzing noise is wasted sound energy.')">B. Producing humming sound</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q2','C',true,'Keeping a stable cool temperature inside preserves food — the intended job.')">C. Keeping food at a stable cool temperature</button>
              </div>
              <div class="quiz-feedback" id="q2-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Part 3: Renewable Energy Sources',
      badge: 'Resources',
      steps: [
        {
          title: 'Renewable vs. Non-renewable Sources',
          html: `
            <p class="intro">Natural energy sources fall into two groups based on how fast nature replaces them.</p>
            <img src="/images/physics/phys6_renewable_vs_nonrenewable.svg" alt="Renewable vs non-renewable sources" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <div class="rule-box">
              <strong>Key Advantages of Renewable Energy:</strong>
              <ul>
                <li>Continuously replenished and available in nature.</li>
                <li>Can generate both <strong>electricity</strong> and <strong>heat</strong>.</li>
                <li>Causes far less pollution than coal, oil, and natural gas.</li>
              </ul>
            </div>
          `
        },
        {
          title: 'Electricity Mix & Harnessing Solar Energy',
          html: `
            <img src="/images/physics/phys6_electricity_mix_2015.svg" alt="2015 electricity generation mix" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <img src="/images/physics/phys6_solar_energy_flows.svg" alt="Solar energy flow diagrams" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <div class="rule-box">
              <strong>Solar Notes:</strong>
              <ul>
                <li>Solar water heaters can heat water directly above $60^\\circ\\text{C}$.</li>
                <li><strong>Caution:</strong> Old discarded solar panels contain toxic chemicals and require recycling to avoid e-waste in about 20 years.</li>
              </ul>
            </div>
            <div class="quiz-box" id="q3">
              <p><strong>Quick Check 3:</strong> Based on the 2015 electricity mix chart, what percent came from <strong>non-renewable</strong> sources?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q3','A',false,'45.9% is the renewable share.')">A. $45.9\\%$</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q3','B',true,'Coal (28.9%) + Gas (21.8%) + Oil (3.4%) = 54.1%.')">B. $54.1\\%$</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q3','C',false,'28.9% is coal alone.')">C. $28.9\\%$</button>
              </div>
              <div class="quiz-feedback" id="q3-fb"></div>
            </div>
          `
        }
      ]
    },
    {
      title: 'Part 4: Saving Energy & Bulb Costs',
      badge: 'Conservation',
      steps: [
        {
          title: 'Why and How We Save Energy',
          html: `
            <div class="rule-box">
              <strong>Three Reasons to Save Energy:</strong>
              <ul>
                <li><strong>Save money</strong> on electricity and fuel bills.</li>
                <li><strong>Conserve non-renewable resources</strong> (coal, oil, gas) for the future.</li>
                <li><strong>Reduce waste and pollution</strong> (respiratory illness, extreme weather, droughts, floods, global warming).</li>
              </ul>
            </div>
            <div class="formula-card">
              <strong>Smart Daily Habits:</strong>
              <p>Dry clothes in sunlight &bull; Use natural daylight &bull; Switch off lights when leaving &gt;10 min &bull; Unplug idle devices &bull; Cover cooking pots &bull; Turn off tap while brushing teeth &bull; Reuse &amp; recycle cardboard, paper, and bottles</p>
            </div>
          `
        },
        {
          title: 'Interactive Lab: Annual Bulb Cost Calculator',
          html: `
            <img src="/images/physics/phys6_bulb_cost_table.svg" alt="Equal-brightness bulb comparison table" style="width:100%;border-radius:10px;margin-bottom:12px;">
            <div class="sim-box" style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
              <label style="display:block;font-weight:600;margin-bottom:4px;">Hours used per day: <span id="costHrsVal">8</span> h/day</label>
              <input id="costHrsSlider" type="range" min="2" max="16" step="1" value="8" style="width:100%;margin-bottom:10px;">
              <label style="display:block;font-weight:600;margin-bottom:4px;">Number of bulbs: <span id="costQtyVal">150</span> bulbs</label>
              <input id="costQtySlider" type="range" min="1" max="150" step="1" value="150" style="width:100%;margin-bottom:12px;">
              <div id="costSummary" style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:12px;font-size:0.92rem;line-height:1.6;"></div>
            </div>
          `,
          onMount: () => {
            const hrsS = document.getElementById('costHrsSlider');
            const qtyS = document.getElementById('costQtySlider');
            const fmt = (n) => Math.round(n).toLocaleString('en-US');
            const update = () => {
              const h = Number(hrsS.value);
              const q = Number(qtyS.value);
              const yrHrs = h * 365;
              const incBulbs = Math.ceil(yrHrs / 1000) * q;
              const cflBulbs = Math.ceil(yrHrs / 5000) * q;
              const incCost = incBulbs * 5000 + yrHrs * 0.075 * 1500 * q;
              const cflCost = cflBulbs * 40000 + yrHrs * 0.020 * 1500 * q;
              const save = incCost - cflCost;
              document.getElementById('costHrsVal').textContent = h;
              document.getElementById('costQtyVal').textContent = q;
              document.getElementById('costSummary').innerHTML = `
                <div><strong>Annual hours per bulb:</strong> ${fmt(yrHrs)} h/year</div>
                <div style="color:#991B1B;"><strong>Incandescent (${incBulbs} bulbs):</strong> ${fmt(incCost)} VND/year</div>
                <div style="color:#166534;"><strong>Compact CFL (${cflBulbs} bulbs):</strong> ${fmt(cflCost)} VND/year</div>
                <div style="margin-top:6px;font-weight:700;color:#1D4ED8;">Annual Savings with CFL: ${fmt(save)} VND</div>
              `;
            };
            hrsS.addEventListener('input', update);
            qtyS.addEventListener('input', update);
            update();
          }
        },
        {
          title: 'Quick Check 4: Cooking & Energy Saving',
          html: `
            <div class="quiz-box" id="q4">
              <p><strong>Quick Check 4:</strong> Which cooking habit does <strong>NOT</strong> help save energy at home?</p>
              <div class="quiz-options">
                <button class="quiz-btn" data-option="A" onclick="checkDrill('q4','A',true,'Leaving the lid off lets hot steam and heat escape continuously, wasting fuel or electricity.')">A. Cooking with the pot lid off</button>
                <button class="quiz-btn" data-option="B" onclick="checkDrill('q4','B',false,'Turning the stove off slightly early uses remaining heat to finish cooking.')">B. Turning off the stove slightly early</button>
                <button class="quiz-btn" data-option="C" onclick="checkDrill('q4','C',false,'Using just enough water avoids wasting heat boiling extra water.')">C. Using just enough water to boil food</button>
              </div>
              <div class="quiz-feedback" id="q4-fb"></div>
            </div>
          `
        }
      ]
    }
  ]
};
