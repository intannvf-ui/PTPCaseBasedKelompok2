/* ═══════════════════════════════════════════════════════════
   Visualisasi Valuasi Massal Tanah — Kecamatan Gresik
   main.js
   ═══════════════════════════════════════════════════════════ */

/* ─── COUNTER ANIMATION ──────────────────────────────────── */
function animateCount(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

function animateSpearman(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toFixed(3);
      clearInterval(timer);
    } else {
      el.textContent = start.toFixed(3);
    }
  }, 16);
}

/* ─── SCROLL REVEAL ──────────────────────────────────────── */
const reveals = document.querySelectorAll('.reveal');
let heroStatsCounted = false;
let dashboardCounted = false;

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(r => revealObs.observe(r));

/* ─── HERO STATS COUNTER ─────────────────────────────────── */
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const heroObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !heroStatsCounted) {
      heroStatsCounted = true;
      heroStats.querySelectorAll('[data-target]').forEach(el => {
        animateCount(el, parseInt(el.dataset.target));
      });
      const heroSpearman = document.getElementById('spearman');
      if (heroSpearman) animateSpearman(heroSpearman, 0.641);
      heroObs.disconnect();
    }
  }, { threshold: 0.4 });
  heroObs.observe(heroStats);
}

/* ─── DASHBOARD STATS COUNTER ────────────────────────────── */
const statsRow = document.querySelector('.stats-row');
if (statsRow) {
  const statsObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !dashboardCounted) {
      dashboardCounted = true;
      statsRow.querySelectorAll('[data-target]').forEach(el => {
        animateCount(el, parseInt(el.dataset.target));
      });
      statsObs.disconnect();
    }
  }, { threshold: 0.3 });
  statsObs.observe(statsRow);
}

/* ─── NAV ACTIVE HIGHLIGHT ───────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (active) active.style.color = 'var(--mauve)';
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObs.observe(s));

/* ═══════════════════════════════════════════════════
   STORY MAPPING — SCROLLYTELLING CHARTS
   Data real dari HASILOLS.xls & HASILGWRPTP.xls
   Survei lapangan 2025 · 74 titik · 18 kelurahan
   ═══════════════════════════════════════════════════ */
const storyCanvas = document.getElementById('storyChart');

if (storyCanvas && typeof Chart !== 'undefined') {

  const C = {
    mauve:   '#c2637a',
    rose400: '#fb7185',
    rose300: '#fda4af',
    rose200: '#fecdd3',
    rose100: '#ffe4e6',
    deep:    '#7c2d42',
    petal:   '#fce7eb',
    mist:    '#6b4a52',
    blush:   '#fdf2f4',
    teal:    '#0d9488',
    sky:     '#0ea5e9',
    amber:   '#f59e0b',
    emerald: '#10b981',
    coral:   '#f97316',
    crimson: '#dc2626',
  };

  const font = "'Plus Jakarta Sans', sans-serif";
  const serif = "'Lora', Georgia, serif";

  const base = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 500, easing: 'easeOutQuart' },
    plugins: {
      legend: {
        labels: { font: { family: font, size: 11 }, color: C.mist, padding: 16, boxWidth: 12, usePointStyle: true }
      },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: C.deep,
        bodyColor: C.mist,
        borderColor: C.rose200,
        borderWidth: 1,
        padding: 10,
        titleFont: { family: serif, size: 12 },
        bodyFont:  { family: font,  size: 11 },
        callbacks: {}
      }
    },
    scales: {
      x: {
        ticks:  { font: { size: 10, family: font }, color: C.mist, maxRotation: 0 },
        grid:   { color: 'rgba(194,99,122,.07)', drawBorder: false }
      },
      y: {
        ticks:  { font: { size: 10, family: font }, color: C.mist },
        grid:   { color: 'rgba(194,99,122,.07)', drawBorder: false }
      }
    }
  };

  /* ─────────────────────────────────────────────────────────
     DATA REAL dari HASILOLS.xls & HASILGWRPTP.xls
  ───────────────────────────────────────────────────────── */

  // OLS: 15 kelurahan yang punya data
  const olsData = [
    { kel:'Bedilan',         njop:8940990,  nilaiPasar:11719580, est:9874311,  resid:1540436,  stdResid:0.416  },
    { kel:'Gapuro Sukolilo', njop:18401333, nilaiPasar:12598819, est:11300362, resid:1298457,  stdResid:0.351  },
    { kel:'Karang Poh',      njop:21962769, nilaiPasar:15253840, est:11310017, resid:-1188405, stdResid:-0.321 },
    { kel:'Karang Turi',     njop:14552500, nilaiPasar:9679949,  est:12522642, resid:-2842693, stdResid:-0.768 },
    { kel:'Kemuteran',       njop:22924590, nilaiPasar:12886250, est:14526994, resid:4664959,  stdResid:1.261  },
    { kel:'Kramatinggil',    njop:1797966,  nilaiPasar:1797859,  est:3019424,  resid:-1221565, stdResid:-0.330 },
    { kel:'Lumpur',          njop:11300000, nilaiPasar:10172324, est:12643981, resid:-2970098, stdResid:-0.803 },
    { kel:'Pekauman',        njop:15150000, nilaiPasar:12475802, est:12775607, resid:-2985280, stdResid:-0.807 },
    { kel:'Sido Kumpul',     njop:13818182, nilaiPasar:9596329,  est:8460291,  resid:927632,   stdResid:0.251  },
    { kel:'Sidorukun',       njop:3623680,  nilaiPasar:5503151,  est:3327916,  resid:2175236,  stdResid:0.588  },
    { kel:'Sukorame',        njop:3866667,  nilaiPasar:9207686,  est:10972591, resid:-1764905, stdResid:-0.477 },
    { kel:'Tlogo Patut',     njop:17899221, nilaiPasar:17102425, est:11969256, resid:5133169,  stdResid:1.387  },
    { kel:'Tlogo Pojok',     njop:9411111,  nilaiPasar:9411111,  est:12264045, resid:-2852934, stdResid:-0.771 },
    { kel:'Tlogobendung',    njop:10784762, nilaiPasar:10784762, est:11727178, resid:-942416,  stdResid:-0.255 },
    { kel:'Trate',           njop:11392650, nilaiPasar:8649534,  est:12408906, resid:-52660,   stdResid:-0.014 },
  ];

  // GWR: 21 kelurahan
  const gwrData = [
    { kel:'Bedilan',         localR2:0.700, stdResid: 0.323  },
    { kel:'Gapuro Sukolilo', localR2:0.726, stdResid: 0.343  },
    { kel:'Karang Poh',      localR2:0.693, stdResid: 1.143  },
    { kel:'Karang Turi',     localR2:0.678, stdResid:-0.802  },
    { kel:'Kebungson',       localR2:0.697, stdResid: 1.582  },
    { kel:'Kemuteran',       localR2:0.706, stdResid: 1.260  },
    { kel:'Kramatinggil',    localR2:0.700, stdResid:-0.754  },
    { kel:'Kroman',          localR2:0.698, stdResid: 1.425  },
    { kel:'Lumpur',          localR2:0.662, stdResid: 1.005  },
    { kel:'Ngipik',          localR2:0.373, stdResid:-0.728  },
    { kel:'Pekauman',        localR2:0.692, stdResid:-0.476  },
    { kel:'Pekelingan',      localR2:0.706, stdResid: 1.260  },
    { kel:'Pulopancikan',    localR2:0.726, stdResid: 0.343  },
    { kel:'Sido Kumpul',     localR2:0.652, stdResid: 0.999  },
    { kel:'Sidorukun',       localR2:0.728, stdResid:-0.265  },
    { kel:'Sukodono',        localR2:0.690, stdResid: 0.285  },
    { kel:'Sukorame',        localR2:0.483, stdResid:-1.213  },
    { kel:'Tlogo Patut',     localR2:0.396, stdResid: 1.491  },
    { kel:'Tlogo Pojok',     localR2:0.647, stdResid: 0.473  },
    { kel:'Tlogobendung',    localR2:0.689, stdResid: 0.250  },
    { kel:'Trate',           localR2:0.706, stdResid: 1.371  },
  ].sort((a,b)=>b.localR2-a.localR2);

  // Selisih persen per kelurahan dari tabel HTML (18 kelurahan survei)
  const selisihData = [
    { kel:'Bedilan',         pct:305.9 },
    { kel:'Kemuteran',       pct:281.8 },
    { kel:'Gapuro Sukolilo', pct:192.9 },
    { kel:'Karang Poh',      pct:190.1 },
    { kel:'Sidokumpul',      pct:186.4 },
    { kel:'Sidorukun',       pct:167.5 },
    { kel:'Sukorame',        pct:111.2 },
    { kel:'Tlogopatut',      pct:87.7  },
    { kel:'Pekauman',        pct:86.5  },
    { kel:'Trate',           pct:82.4  },
    { kel:'Pulopancikan',    pct:79.0  },
    { kel:'Karangturi',      pct:93.5  },
    { kel:'Tlogobendung',    pct:58.5  },
    { kel:'Lumpur',          pct:31.3  },
    { kel:'Tlogopojok',      pct:26.2  },
    { kel:'Sukodono',        pct:6.5   },
    { kel:'Ngipik',          pct:5.0   },
    { kel:'Kramatinggil',    pct:4.4   },
  ].sort((a,b)=>b.pct-a.pct);

  /* ── helper: color by selisih ── */
  function colorByPct(pct){
    if(pct>200)  return C.crimson;
    if(pct>150)  return C.coral;
    if(pct>100)  return C.amber;
    if(pct>50)   return C.rose400;
    return C.rose200;
  }

  /* ── helper: color by local R² ── */
  function colorByR2(v){
    if(v>=0.71)  return C.crimson;
    if(v>=0.69)  return C.coral;
    if(v>=0.65)  return C.amber;
    if(v>=0.50)  return C.rose400;
    return C.rose200;
  }

  /* ─────────────────────────────────────────────────────────
     CHART CONFIGS PER BABAK
  ───────────────────────────────────────────────────────── */
  const storySteps = {

    /* ── BABAK 1: grouped bar NJOP vs Nilai Pasar per kelurahan (OLS data) ── */
    1: {
      tag:   'Babak 1 · Latar Belakang',
      title: 'NJOP vs Nilai Pasar per Kelurahan (OLS)',
      note:  'Rata-rata NJOP ≈ Rp 5,01 jt/m² vs nilai pasar ≈ Rp 9,94 jt/m². Hampir semua kelurahan menunjukkan nilai pasar yang lebih tinggi dari NJOP yang tercatat.',
      tall: false,
      build: (ctx) => new Chart(ctx, {
        type: 'bar',
        data: {
          labels: olsData.map(d => d.kel.replace('Sido Kumpul','Sidokumpul')),
          datasets: [
            {
              label: 'NJOP',
              data: olsData.map(d => d.njop),
              backgroundColor: C.rose200,
              borderRadius: 5, maxBarThickness: 18
            },
            {
              label: 'Nilai Pasar',
              data: olsData.map(d => d.nilaiPasar),
              backgroundColor: C.mauve,
              borderRadius: 5, maxBarThickness: 18
            }
          ]
        },
        options: {
          ...base,
          plugins: {
            ...base.plugins,
            tooltip: {
              ...base.plugins.tooltip,
              callbacks: { label: c => c.dataset.label + ': Rp ' + (c.parsed.y/1e6).toFixed(2) + ' jt' }
            }
          },
          scales: {
            x: { ...base.scales.x, ticks: { ...base.scales.x.ticks, maxRotation: 45, minRotation: 45 } },
            y: {
              ...base.scales.y,
              ticks: { ...base.scales.y.ticks, callback: v => (v/1e6).toFixed(0)+' jt' }
            }
          }
        }
      })
    },

    /* ── BABAK 2: horizontal bar sampel per kelurahan ── */
    2: {
      tag:   'Babak 2 · Profil Wilayah',
      title: 'Titik Sampel per Kelurahan (74 titik)',
      note:  'Sidokumpul mendominasi dengan 20 titik (27%). Distribusi yang tidak merata ini mencerminkan intensitas aktivitas ekonomi yang berbeda antar kelurahan.',
      tall: false,
      build: (ctx) => {
        const kels  = ['Sidokumpul','Karangturi','Bedilan','Sidorukun','Sukorame','Karangpoh','Tlogopojok','Trate','Gapurosukolilo','Pekauman','Kramatinggil','Lumpur','Ngipik','Kemuteran','Pulopancikan','Sukodono','Tlogopatut','Tlogobendung'];
        const cnts  = [20,10,6,6,5,4,3,3,3,3,2,2,2,1,1,1,1,1];
        const bgs   = cnts.map(n => n>=10 ? C.mauve : n>=5 ? C.rose400 : n>=3 ? C.rose300 : C.rose200);
        return new Chart(ctx, {
          type: 'bar',
          data: {
            labels: kels,
            datasets: [{ label:'Jumlah Sampel', data:cnts, backgroundColor:bgs, borderRadius:5, maxBarThickness:22 }]
          },
          options: {
            ...base,
            indexAxis: 'y',
            plugins: { ...base.plugins, legend:{ display:false } },
            scales: {
              x: { ...base.scales.x },
              y: { ...base.scales.y, ticks:{ font:{ size:9, family:font }, color:C.mist } }
            }
          }
        });
      }
    },

    /* ── BABAK 3: histogram selisih % per kelurahan (horizontal, sorted) ── */
    3: {
      tag:   'Babak 3 · Sumber Data',
      title: 'Selisih NJOP vs Nilai Pasar per Kelurahan (%)',
      note:  'Data dari survei lapangan 2025. Bedilan mencatat selisih tertinggi (305,9%), sementara Kramatinggil hampir seimbang (4,4%). Gradasi warna merepresentasikan tingkat ketimpangan.',
      tall: true,
      build: (ctx) => new Chart(ctx, {
        type: 'bar',
        data: {
          labels: selisihData.map(d=>d.kel),
          datasets: [{
            label: 'Selisih (%)',
            data:  selisihData.map(d=>d.pct),
            backgroundColor: selisihData.map(d=>colorByPct(d.pct)),
            borderRadius: 5,
            maxBarThickness: 22
          }]
        },
        options: {
          ...base,
          indexAxis: 'y',
          plugins: {
            ...base.plugins,
            legend: { display:false },
            tooltip: { ...base.plugins.tooltip, callbacks:{ label:c=>'+'+c.parsed.x.toFixed(1)+'%' }}
          },
          scales: {
            x: { ...base.scales.x, ticks:{ ...base.scales.x.ticks, callback:v=>v+'%' }},
            y: { ...base.scales.y, ticks:{ font:{ size:9, family:font }, color:C.mist }}
          }
        }
      })
    },

    /* ── BABAK 4: side-by-side histogram std residual OLS vs GWR ── */
    4: {
      tag:   'Babak 4 · OLS vs GWR',
      title: 'Distribusi Standardized Residual: OLS vs GWR',
      note:  'OLS (15 kel.): residual terkonsentrasi di -1..0, menandakan model cenderung overestimate. GWR (21 kel.): distribusi lebih seimbang — model lebih akurat secara spasial.',
      tall: false,
      build: (ctx) => {
        const bins = ['<-2', '-2 s/d -1', '-1 s/d 0', '0 s/d 1', '1 s/d 2', '>2'];
        // count from real data
        const olsBins = [0,0,0,0,0,0];
        olsData.forEach(d=>{
          const v = d.stdResid;
          if(v < -2)      olsBins[0]++;
          else if(v < -1) olsBins[1]++;
          else if(v < 0)  olsBins[2]++;
          else if(v < 1)  olsBins[3]++;
          else if(v < 2)  olsBins[4]++;
          else            olsBins[5]++;
        });
        const gwrBins = [0,0,0,0,0,0];
        gwrData.forEach(d=>{
          const v = d.stdResid;
          if(v < -2)      gwrBins[0]++;
          else if(v < -1) gwrBins[1]++;
          else if(v < 0)  gwrBins[2]++;
          else if(v < 1)  gwrBins[3]++;
          else if(v < 2)  gwrBins[4]++;
          else            gwrBins[5]++;
        });
        return new Chart(ctx, {
          type: 'bar',
          data: {
            labels: bins,
            datasets: [
              { label:'OLS',  data:olsBins, backgroundColor: C.rose200, borderRadius:5, maxBarThickness:28 },
              { label:'GWR',  data:gwrBins, backgroundColor: C.mauve,   borderRadius:5, maxBarThickness:28 }
            ]
          },
          options: {
            ...base,
            plugins: { ...base.plugins, tooltip:{ ...base.plugins.tooltip, callbacks:{ label:c=>c.dataset.label+': '+c.parsed.y+' kel.' }}}
          }
        });
      }
    },

    /* ── BABAK 5: AHP doughnut + bar bobot ── */
    5: {
      tag:   'Babak 5 · AHP',
      title: 'Bobot Kriteria AHP (CR = 0,0066 ✓)',
      note:  'Pasar/Perdagangan dan Jalan Utama masing-masing berbobot 25% — kriteria paling berpengaruh. CR = 0,0066 jauh di bawah 0,10 → matriks konsisten.',
      tall: false,
      build: (ctx) => new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Pasar / Perdagangan','Jalan Utama','Fasilitas Pendidikan','Fasilitas Kesehatan','Rumah Ibadah','Kepadatan Bangunan'],
          datasets: [{
            data: [25, 25, 20, 15, 10, 5],
            backgroundColor: [C.crimson, C.coral, C.amber, C.rose400, C.rose300, C.rose200],
            borderColor: '#fff',
            borderWidth: 3,
            hoverOffset: 8
          }]
        },
        options: {
          ...base,
          cutout: '62%',
          scales: {},
          plugins: {
            ...base.plugins,
            legend: {
              position: 'bottom',
              labels: { font:{ family:font, size:10 }, color:C.mist, padding:10, boxWidth:12, usePointStyle:true }
            },
            tooltip: {
              ...base.plugins.tooltip,
              callbacks: { label: c => ' ' + c.label + ': ' + c.parsed + '%' }
            }
          }
        }
      })
    },

    /* ── BABAK 6: Local R² GWR per kelurahan, sorted ── */
    6: {
      tag:   'Babak 6 · Kesimpulan',
      title: 'Local R² GWR per Kelurahan (21 Kelurahan)',
      note:  'Rentang Local R²: 0,373 (Ngipik) — 0,728 (Sidorukun). Rata-rata 0,655, jauh di atas R² OLS global (0,43). Warna merah = fit sangat baik, merah muda = perlu perhatian lebih.',
      tall: true,
      build: (ctx) => new Chart(ctx, {
        type: 'bar',
        data: {
          labels: gwrData.map(d=>d.kel),
          datasets: [{
            label: 'Local R²',
            data:  gwrData.map(d=>d.localR2),
            backgroundColor: gwrData.map(d=>colorByR2(d.localR2)),
            borderRadius: 5,
            maxBarThickness: 22
          }]
        },
        options: {
          ...base,
          indexAxis: 'y',
          plugins: {
            ...base.plugins,
            legend: { display:false },
            tooltip: { ...base.plugins.tooltip, callbacks:{ label:c=>c.dataset.label+': '+c.parsed.x.toFixed(3) }}
          },
          scales: {
            x: { ...base.scales.x, min:0.3, max:0.8, ticks:{ ...base.scales.x.ticks, callback:v=>v.toFixed(1) }},
            y: { ...base.scales.y, ticks:{ font:{ size:9, family:font }, color:C.mist }}
          }
        }
      })
    }
  };

  /* ─────────────────────────────────────────────────────────
     RENDER ENGINE
  ───────────────────────────────────────────────────────── */
  let activeChart = null;
  let currentStep = null;

  function renderStep(step) {
    if (step === currentStep) return;
    currentStep = step;
    const cfg = storySteps[step];
    if (!cfg) return;

    const card = document.querySelector('.story-chart-card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(6px)';

    setTimeout(() => {
      if (activeChart) { activeChart.destroy(); activeChart = null; }

      document.getElementById('storyChartTag').textContent   = cfg.tag;
      document.getElementById('storyChartTitle').textContent = cfg.title;
      document.getElementById('storyChartNote').textContent  = cfg.note;

      const wrap = document.getElementById('storyChartWrap');
      wrap.classList.toggle('tall', !!cfg.tall);

      // must re-grab canvas after potential DOM swap
      const canvas = document.getElementById('storyChart');
      activeChart = cfg.build(canvas.getContext('2d'));

      card.style.opacity   = '1';
      card.style.transform = 'translateY(0)';
    }, 200);

    // highlight active step + dot
    document.querySelectorAll('.story-step').forEach(el =>
      el.classList.toggle('active', el.dataset.step === String(step))
    );
    document.querySelectorAll('.story-dot').forEach(el =>
      el.classList.toggle('active', el.dataset.dot === String(step))
    );
  }

  /* scroll observer */
  const stepObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) renderStep(parseInt(e.target.dataset.step));
    });
  }, { root: null, threshold: 0, rootMargin: '-42% 0px -42% 0px' });

  document.querySelectorAll('.story-step').forEach(el => stepObs.observe(el));

  /* dot click nav */
  document.querySelectorAll('.story-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const target = parseInt(dot.dataset.dot);
      const el = document.querySelector(`.story-step[data-step="${target}"]`);
      if (el) el.scrollIntoView({ behavior:'smooth', block:'center' });
    });
  });

  /* add CSS transition to card */
  const card0 = document.querySelector('.story-chart-card');
  if (card0) {
    card0.style.transition = 'opacity .25s ease, transform .25s ease';
  }

  /* render babak 1 immediately */
  const init = storySteps[1];
  document.getElementById('storyChartTag').textContent   = init.tag;
  document.getElementById('storyChartTitle').textContent = init.title;
  document.getElementById('storyChartNote').textContent  = init.note;
  activeChart = init.build(storyCanvas.getContext('2d'));
  currentStep = 1;
}
