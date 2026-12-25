const $ = id => document.getElementById(id);

// Water use pattern: morning and evening peaks
const share = h =>
  h >= 5 && h < 9 ? 0.1 : h >= 17 && h < 21 ? 0.08 : h >= 9 && h < 17 ? 0.033 : 0.0145;

let total = 0;
for (let i = 0; i < 96; i++) total += share(i / 4) / 4;

// Solar power at a given hour (kW)
const sun = (h, kwp) =>
  h > 6 && h < 18 ? kwp * 0.72 * Math.sin(Math.PI * (h - 6) / 12) : 0;

function simulate(smart, v) {
  let level = v.tank * 0.5, on = false, grid, levels;

  // Run 5 days and keep the last day
  for (let day = 0; day < 5; day++) {
    grid = 0;
    levels = [];
    for (let i = 0; i < 96; i++) {
      const h = i / 4, p = level / v.tank, s = sun(h, v.solar);

      if (smart) {
        const sunny = s >= v.pump * 0.6;
        if (p < 0.3 || (sunny && p < 0.85)) on = true;
        if (p >= 0.95 || (!sunny && p >= 0.4)) on = false;
      } else {
        if (p < 0.4) on = true;
        if (p >= 0.9) on = false;
      }

      if (on) {
        const add = Math.min(v.flow / 4, v.tank - level);
        level += add;
        grid += Math.max(0, v.pump - s) * (add / v.flow);
      }

      level = Math.max(0, level - v.use * share(h) / 4 / total);
      levels.push(level / v.tank);
    }
  }
  return { grid, levels };
}

function draw(timer, smart) {
  const c = $('chart'), x = c.getContext('2d');
  x.clearRect(0, 0, 900, 300);
  x.font = '14px Poppins, sans-serif';

  // Grid lines and labels
  [0, 50, 100].forEach(p => {
    const y = 260 - p * 2.2;
    x.fillStyle = '#e3edf7';
    x.fillRect(50, y, 830, 1);
    x.fillStyle = '#5a6b7b';
    x.fillText(p + '%', 8, y + 5);
  });
  [0, 6, 12, 18, 24].forEach(h => x.fillText(h + ':00', 40 + h * 34, 285));

  const line = (data, color, name, pos) => {
    x.beginPath();
    x.strokeStyle = color;
    x.lineWidth = 4;
    data.forEach((d, i) => x.lineTo(50 + i * 830 / 95, 260 - d * 220));
    x.stroke();
    x.fillStyle = color;
    x.fillText('● ' + name, pos, 20);
  };

  line(timer.levels, '#ff3d77', 'Normal pumping', 60);
  line(smart.levels, '#0062ff', 'Smart pumping', 240);
}

function run() {
  const v = {};
  ['pump', 'flow', 'tank', 'use', 'solar', 'rate'].forEach(id => v[id] = Number($(id).value));

  if (Object.values(v).some(n => n < 0) || !v.tank || !v.flow) {
    alert('Please enter valid positive values.');
    return;
  }

  const timer = simulate(false, v), smart = simulate(true, v);
  const saved = timer.grid - smart.grid;

  $('kwh').textContent = saved.toFixed(1) + ' kWh';
  $('rs').textContent = '₹' + Math.round(saved * v.rate * 30).toLocaleString('en-IN');
  $('co2').textContent = Math.round(saved * 365 * 0.71).toLocaleString('en-IN') + ' kg';
  draw(timer, smart);
}

$('run').addEventListener('click', run);
run(); // show sample results when the page opens