/* =================================================
   THE MARATHON CHRONICLE — script.js
   ================================================= */

/* ----------- DATA ----------- */

// Selected men's marathon world records — year, time-string, seconds, name, location
const WORLD_RECORDS = [
  { year: 1908, time: '2:55:18', sec: 10518, name: 'Johnny Hayes',        loc: 'London Olympics' },
  { year: 1909, time: '2:46:53', sec: 10013, name: 'Robert Fowler',       loc: 'Yonkers, NY' },
  { year: 1925, time: '2:29:02', sec:  8942, name: 'Albert Michelsen',    loc: 'Port Chester, NY' },
  { year: 1935, time: '2:26:42', sec:  8802, name: 'Yasuo Ikenaka',       loc: 'Tokyo' },
  { year: 1947, time: '2:25:39', sec:  8739, name: 'Suh Yun-bok',         loc: 'Boston' },
  { year: 1952, time: '2:20:42', sec:  8442, name: 'Jim Peters',          loc: 'Chiswick, UK' },
  { year: 1953, time: '2:18:40', sec:  8320, name: 'Jim Peters',          loc: 'Chiswick, UK' },
  { year: 1958, time: '2:15:17', sec:  8117, name: 'Sergei Popov',        loc: 'Stockholm' },
  { year: 1960, time: '2:15:16', sec:  8116, name: 'Abebe Bikila',        loc: 'Rome (barefoot)' },
  { year: 1963, time: '2:14:28', sec:  8068, name: 'Buddy Edelen',        loc: 'Chiswick, UK' },
  { year: 1965, time: '2:12:00', sec:  7920, name: 'Morio Shigematsu',    loc: 'Chiswick, UK' },
  { year: 1967, time: '2:09:36', sec:  7776, name: 'Derek Clayton',       loc: 'Fukuoka' },
  { year: 1969, time: '2:08:33', sec:  7713, name: 'Derek Clayton',       loc: 'Antwerp' },
  { year: 1981, time: '2:08:18', sec:  7698, name: 'Rob de Castella',     loc: 'Fukuoka' },
  { year: 1984, time: '2:08:05', sec:  7685, name: 'Steve Jones',         loc: 'Chicago' },
  { year: 1985, time: '2:07:12', sec:  7632, name: 'Carlos Lopes',        loc: 'Rotterdam' },
  { year: 1988, time: '2:06:50', sec:  7610, name: 'Belayneh Densamo',    loc: 'Rotterdam' },
  { year: 1998, time: '2:06:05', sec:  7565, name: 'Ronaldo da Costa',    loc: 'Berlin' },
  { year: 1999, time: '2:05:42', sec:  7542, name: 'Khalid Khannouchi',   loc: 'Chicago' },
  { year: 2002, time: '2:05:38', sec:  7538, name: 'Khalid Khannouchi',   loc: 'London' },
  { year: 2003, time: '2:04:55', sec:  7495, name: 'Paul Tergat',         loc: 'Berlin' },
  { year: 2007, time: '2:04:26', sec:  7466, name: 'Haile Gebrselassie',  loc: 'Berlin' },
  { year: 2008, time: '2:03:59', sec:  7439, name: 'Haile Gebrselassie',  loc: 'Berlin' },
  { year: 2011, time: '2:03:38', sec:  7418, name: 'Patrick Makau',       loc: 'Berlin' },
  { year: 2013, time: '2:03:23', sec:  7403, name: 'Wilson Kipsang',      loc: 'Berlin' },
  { year: 2014, time: '2:02:57', sec:  7377, name: 'Dennis Kimetto',      loc: 'Berlin' },
  { year: 2018, time: '2:01:39', sec:  7299, name: 'Eliud Kipchoge',      loc: 'Berlin' },
  { year: 2022, time: '2:01:09', sec:  7269, name: 'Eliud Kipchoge',      loc: 'Berlin' },
  { year: 2023, time: '2:00:35', sec:  7235, name: 'Kelvin Kiptum',       loc: 'Chicago' }
];

// Modern legends
const LEGENDS = [
  {
    flag: '🇰🇪',
    color: '#ff3c2f',
    name: 'Eliud Kipchoge',
    country: 'Kenya',
    pr: '2:01:09',
    sub2: '1:59:40*',
    majors: 11,
    olympic: 2,
    bio: 'The philosopher-king of the marathon. Two-time Olympic gold (2016, 2020) and the first human to ever cover 26.2 miles under two hours (Vienna, 2019 — unofficial). Famous mantra: "No human is limited."'
  },
  {
    flag: '🇰🇪',
    color: '#ffb800',
    name: 'Kelvin Kiptum',
    country: 'Kenya · 1999–2024',
    pr: '2:00:35',
    sub2: 'WR holder',
    majors: 3,
    olympic: 0,
    bio: 'Shattered the world record at Chicago 2023 at age 23 in only his third marathon. Tragically killed in a car accident in February 2024. Considered the most explosive talent the event had ever seen.'
  },
  {
    flag: '🇪🇹',
    color: '#a8b545',
    name: 'Haile Gebrselassie',
    country: 'Ethiopia',
    pr: '2:03:59',
    sub2: '—',
    majors: 4,
    olympic: 2,
    bio: 'Two Olympic 10,000 m golds, 27 world records on the track, and the man who broke 2:04 first (Berlin 2008). The smile that ruled distance running for two decades.'
  },
  {
    flag: '🇪🇹',
    color: '#00d4ff',
    name: 'Kenenisa Bekele',
    country: 'Ethiopia',
    pr: '2:01:41',
    sub2: '—',
    majors: 2,
    olympic: 3,
    bio: 'Three Olympic golds on the track, and at 37 came within 2 seconds of Kipchoge\'s world record (Berlin 2019). Probably the greatest distance runner of all time across surfaces.'
  },
  {
    flag: '🇰🇪',
    color: '#ff66cc',
    name: 'Brigid Kosgei',
    country: 'Kenya',
    pr: '2:14:04',
    sub2: '—',
    majors: 4,
    olympic: 1,
    bio: 'Smashed Paula Radcliffe\'s 16-year-old world record at Chicago 2019. Olympic silver in Tokyo. Won London twice and Chicago three times.'
  },
  {
    flag: '🇰🇪',
    color: '#9f6cff',
    name: 'Ruth Chepngetich',
    country: 'Kenya',
    pr: '2:09:56',
    sub2: '—',
    majors: 3,
    olympic: 0,
    bio: 'Became the first woman to run under 2:10 with a stunning 2:09:56 at Chicago 2024 — slicing nearly two minutes off the world record in a single race.'
  },
  {
    flag: '🇪🇹',
    color: '#7afcb1',
    name: 'Tigist Assefa',
    country: 'Ethiopia',
    pr: '2:11:53',
    sub2: '—',
    majors: 2,
    olympic: 1,
    bio: 'A former 800 m runner who rebuilt herself into the most efficient marathoner on Earth. Held the women\'s WR (2:11:53) and took Olympic silver in Paris by 3 seconds.'
  },
  {
    flag: '🇬🇧',
    color: '#ff7ac6',
    name: 'Paula Radcliffe',
    country: 'United Kingdom',
    pr: '2:15:25',
    sub2: '—',
    majors: 7,
    olympic: 0,
    bio: 'Held the women\'s world record for 16 years (2003 London). Her unmistakable head-nodding stride and ferocious front-running redefined what was possible.'
  }
];

// Origin timeline (chronological narrative)
const TIMELINE_ITEMS = [
  { year: '490 BC', time: '~40 km', name: 'Pheidippides',     loc: 'Marathon → Athens',  side: 'left'  },
  { year: '1896',   time: '2:58:50', name: 'Spyridon Louis',  loc: 'Athens Olympics',    side: 'right' },
  { year: '1908',   time: '2:55:18', name: 'Johnny Hayes',     loc: 'London — 26.2 mi born', side: 'left' },
  { year: '1947',   time: '2:25:39', name: 'Suh Yun-bok',      loc: 'Boston',             side: 'right' },
  { year: '1960',   time: '2:15:16', name: 'Abebe Bikila',     loc: 'Rome — barefoot',    side: 'left'  },
  { year: '1967',   time: 'Pinned 261', name: 'Kathrine Switzer', loc: 'Boston — women break in', side: 'right' },
  { year: '1981',   time: 'First WMM', name: 'London Marathon born', loc: 'WMM era begins', side: 'left' },
  { year: '2003',   time: '2:15:25', name: 'Paula Radcliffe',  loc: 'London — Women\'s WR for 16 yrs', side: 'right' },
  { year: '2014',   time: '2:02:57', name: 'Dennis Kimetto',   loc: 'Berlin — first sub-2:03', side: 'left' },
  { year: '2019',   time: '1:59:40', name: 'Eliud Kipchoge',   loc: 'Vienna — Sub-2 (unofficial)', side: 'right' },
  { year: '2023',   time: '2:00:35', name: 'Kelvin Kiptum',    loc: 'Chicago — Current WR', side: 'left' },
  { year: '2024',   time: '2:09:56', name: 'Ruth Chepngetich', loc: 'Chicago — Women\'s WR', side: 'right' }
];

/* ----------- BUILD: TIMELINE ----------- */
function buildTimeline() {
  const el = document.getElementById('timeline');
  el.innerHTML = TIMELINE_ITEMS.map(item => `
    <div class="t-item ${item.side}">
      <div class="t-year">${item.year}</div>
      <div class="t-time">${item.time}</div>
      <div class="t-name">${item.name}</div>
      <div class="t-loc">${item.loc}</div>
    </div>
  `).join('');
}

/* ----------- BUILD: CHART ----------- */
function buildChart() {
  const el = document.getElementById('chart');
  const maxSec = Math.max(...WORLD_RECORDS.map(r => r.sec));
  const minSec = Math.min(...WORLD_RECORDS.map(r => r.sec));
  // Bars shorter = faster time. Invert: faster = taller bar.
  const range = maxSec - minSec;

  el.innerHTML = WORLD_RECORDS.map(r => {
    const heightPct = 25 + 75 * (1 - (r.sec - minSec) / range); // 25–100%
    return `
      <div class="bar" data-h="${heightPct}">
        <div class="bar-tip">${r.year} · ${r.time} · ${r.name}</div>
      </div>
    `;
  }).join('');

  // Animate bars growing in when the chart enters viewport
  const bars = el.querySelectorAll('.bar');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        bars.forEach((b, i) => {
          setTimeout(() => { b.style.height = b.dataset.h + '%'; }, i * 40);
        });
        io.disconnect();
      }
    });
  }, { threshold: 0.2 });
  io.observe(el);
}

/* ----------- BUILD: LEGENDS ----------- */
function buildLegends() {
  const el = document.getElementById('legendsGrid');
  el.innerHTML = LEGENDS.map(l => `
    <div class="legend" style="--lc:${l.color}">
      <div class="legend-flag">${l.flag}</div>
      <div class="legend-name">${l.name}</div>
      <div class="legend-country">${l.country}</div>
      <div class="legend-stats">
        <div>
          <div class="legend-stat-num">${l.pr}</div>
          <div class="legend-stat-label">Personal Best</div>
        </div>
        <div>
          <div class="legend-stat-num">${l.sub2}</div>
          <div class="legend-stat-label">Sub-2 / Notable</div>
        </div>
        <div>
          <div class="legend-stat-num">${l.majors}</div>
          <div class="legend-stat-label">Major Wins</div>
        </div>
        <div>
          <div class="legend-stat-num">${l.olympic}</div>
          <div class="legend-stat-label">Olympic Medals</div>
        </div>
      </div>
      <p class="legend-bio">${l.bio}</p>
    </div>
  `).join('');
}

/* ----------- COUNTERS ----------- */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals, 10);
      const duration = 1800;
      const start = performance.now();
      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = val.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        });
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        });
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => io.observe(c));
}

/* ----------- SCROLL: timeline reveal + nav bar ----------- */
function initScrollEffects() {
  // reveal timeline items
  const items = document.querySelectorAll('.t-item');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.2 });
  items.forEach(i => io.observe(i));

  // nav scroll progress
  const bar = document.getElementById('navProgress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = pct + '%';
  });
}

/* ----------- PACE CALCULATOR ----------- */
const WR_SECONDS = 7235; // 2:00:35
const MARATHON_MILES = 26.2188;
const MARATHON_KM    = 42.195;

function pad(n) { return n.toString().padStart(2, '0'); }
function fmt(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${pad(s)}`;
}

function updatePace() {
  const h = parseInt(document.getElementById('hours').value, 10) || 0;
  const m = parseInt(document.getElementById('minutes').value, 10) || 0;
  const s = parseInt(document.getElementById('seconds').value, 10) || 0;
  const total = h * 3600 + m * 60 + s;
  if (total <= 0) return;

  const perMile = total / MARATHON_MILES;
  const perKm   = total / MARATHON_KM;
  const mph     = MARATHON_MILES / (total / 3600);
  const vsWR    = (WR_SECONDS / total) * 100;

  document.getElementById('paceMile').textContent = fmt(perMile);
  document.getElementById('paceKm').textContent   = fmt(perKm);
  document.getElementById('paceMph').textContent  = mph.toFixed(2) + ' mph';
  document.getElementById('vsWR').textContent     = vsWR.toFixed(1) + '%';

  // benchmark slider: position user along 1:55 (fastest) -> 6:00 (slowest)
  const fastest = 6900;   // 1:55:00
  const slowest = 21600;  // 6:00:00
  let p = (total - fastest) / (slowest - fastest);
  p = Math.max(0, Math.min(1, p));
  const you = document.getElementById('benchmarkYou');
  you.style.left = (p * 100) + '%';
  you.textContent = `YOU · ${h}:${pad(m)}:${pad(s)}`;
}

function initPaceCalc() {
  ['hours','minutes','seconds'].forEach(id => {
    document.getElementById(id).addEventListener('input', updatePace);
  });
  updatePace();
}

/* ----------- INIT ALL ----------- */
document.addEventListener('DOMContentLoaded', () => {
  buildTimeline();
  buildChart();
  buildLegends();
  animateCounters();
  initScrollEffects();
  initPaceCalc();
});
