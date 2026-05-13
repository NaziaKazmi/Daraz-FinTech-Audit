/* ============================================================
   DARAZ FINTECH AUDIT — Chart & Animation Engine
   Chart.js + Three.js 3D sphere background
   ============================================================ */

// ─── THEME COLORS ───────────────────────────────────────────
function getThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    primary:  isDark ? '#ff7033' : '#f85606',
    chart2:   '#0066cc',
    chart3:   '#00a86b',
    chart4:   '#f5a623',
    chart5:   '#9b59b6',
    chart6:   '#e74c3c',
    text:     isDark ? '#e8e5e0' : '#1a1814',
    textMuted:isDark ? '#8a8880' : '#6b6860',
    surface:  isDark ? '#161513' : '#ffffff',
    border:   isDark ? '#333230' : '#dedad3',
    gridLine: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
  };
}

Chart.defaults.font.family = "'Inter', sans-serif";

// ─── 1. PAYMENT METHOD SHARE (3D-look Doughnut) ─────────────
function renderPaymentShare() {
  const c = getThemeColors();
  const ctx = document.getElementById('chartPaymentShare');
  if (!ctx) return;
  if (ctx._chartInst) ctx._chartInst.destroy();
  ctx._chartInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Cash on Delivery', 'Daraz Wallet', 'JazzCash', 'Easypaisa', 'Cards', 'RAAST/IBFT'],
      datasets: [{
        data: [52, 15, 13, 10, 8, 2],
        backgroundColor: [c.chart6, c.primary, c.chart2, c.chart3, c.chart4, c.chart5],
        borderWidth: 4,
        borderColor: c.surface,
        hoverBorderWidth: 2,
        hoverOffset: 12,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: c.textMuted, font: { size: 11 },
            padding: 12,
            usePointStyle: true,
            pointStyleWidth: 8,
          }
        },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text,
          bodyColor: c.textMuted,
          borderColor: c.border,
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed}%`
          }
        }
      },
      animation: { animateRotate: true, duration: 1000, easing: 'easeOutCubic' }
    }
  });
}

// ─── 2. TECH SCORING BAR CHART ───────────────────────────────
function renderTechScoring() {
  const c = getThemeColors();
  const ctx = document.getElementById('chartTechScoring');
  if (!ctx) return;
  if (ctx._chartInst) ctx._chartInst.destroy();
  const labels = ['JazzCash', 'RAAST', 'Daraz Wallet', 'Easypaisa', 'Cards', 'BNPL', 'COD'];
  const scores = [4.40, 4.40, 4.15, 3.90, 3.15, 3.00, 1.95];
  const colors = scores.map((s, i) =>
    i < 2 ? c.chart3 : i >= 5 ? c.chart6 : c.primary
  );
  ctx._chartInst = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Weighted Score /5',
        data: scores,
        backgroundColor: colors,
        borderRadius: 8,
        borderSkipped: false,
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text,
          bodyColor: c.textMuted,
          borderColor: c.border,
          borderWidth: 1,
          padding: 12,
          callbacks: { label: ctx => ` Score: ${ctx.parsed.x}/5` }
        }
      },
      scales: {
        x: {
          min: 0, max: 5,
          grid: { color: c.gridLine },
          ticks: { color: c.textMuted, font: { size: 11 } },
          border: { display: false },
        },
        y: {
          grid: { display: false },
          ticks: { color: c.text, font: { size: 11, weight: '600' } },
          border: { display: false },
        }
      },
      animation: { delay: (ctx) => ctx.dataIndex * 100, duration: 700, easing: 'easeOutCubic' }
    }
  });
}

// ─── 3. COD vs DIGITAL TREND (Area) ─────────────────────────
function renderCodTrend() {
  const c = getThemeColors();
  const ctx = document.getElementById('chartCodTrend');
  if (!ctx) return;
  if (ctx._chartInst) ctx._chartInst.destroy();
  ctx._chartInst = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2021', '2022', '2023', '2024', '2025', '2026F'],
      datasets: [
        {
          label: 'COD %',
          data: [72, 68, 64, 60, 52, 44],
          borderColor: c.chart6,
          backgroundColor: 'rgba(231,76,60,0.10)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 7,
          borderWidth: 2.5,
        },
        {
          label: 'Digital %',
          data: [28, 32, 36, 40, 48, 56],
          borderColor: c.chart3,
          backgroundColor: 'rgba(0,168,107,0.10)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 7,
          borderWidth: 2.5,
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { color: c.textMuted, font: { size: 11 }, usePointStyle: true, padding: 16 }
        },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text,
          bodyColor: c.textMuted,
          borderColor: c.border,
          borderWidth: 1,
          padding: 12,
          mode: 'index',
          intersect: false,
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: c.textMuted, font: { size: 11 } },
          border: { display: false },
        },
        y: {
          min: 0, max: 100,
          grid: { color: c.gridLine },
          ticks: { color: c.textMuted, font: { size: 11 }, callback: v => v + '%' },
          border: { display: false },
        }
      },
      animation: { duration: 900, easing: 'easeOutCubic' }
    }
  });
}

// ─── 4. CRITERIA WEIGHTS RADAR ──────────────────────────────
function renderRadar() {
  const c = getThemeColors();
  const ctx = document.getElementById('chartRadar');
  if (!ctx) return;
  if (ctx._chartInst) ctx._chartInst.destroy();
  ctx._chartInst = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Cost', 'Speed', 'Security', 'Scalability', 'UX'],
      datasets: [
        {
          label: 'RAAST',
          data: [5, 5, 5, 5, 3],
          borderColor: c.chart3,
          backgroundColor: 'rgba(0,168,107,0.15)',
          borderWidth: 2,
          pointRadius: 4,
        },
        {
          label: 'JazzCash',
          data: [3, 4, 4, 5, 5],
          borderColor: c.primary,
          backgroundColor: 'rgba(248,86,6,0.12)',
          borderWidth: 2,
          pointRadius: 4,
        },
        {
          label: 'COD',
          data: [1, 2, 1, 2, 3],
          borderColor: c.chart6,
          backgroundColor: 'rgba(231,76,60,0.10)',
          borderWidth: 2,
          pointRadius: 4,
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { color: c.textMuted, font: { size: 11 }, usePointStyle: true, padding: 14 }
        },
        tooltip: {
          backgroundColor: c.surface,
          titleColor: c.text,
          bodyColor: c.textMuted,
          borderColor: c.border,
          borderWidth: 1,
          padding: 12,
        }
      },
      scales: {
        r: {
          min: 0, max: 5,
          ticks: { stepSize: 1, color: c.textMuted, font: { size: 10 }, backdropColor: 'transparent' },
          grid: { color: c.gridLine },
          angleLines: { color: c.gridLine },
          pointLabels: { color: c.text, font: { size: 12, weight: '600' } }
        }
      },
      animation: { duration: 800, easing: 'easeOutCubic' }
    }
  });
}

// ─── 5. KPI COUNTER ANIMATION ───────────────────────────────
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
  const duration = 1400;
  const start = performance.now();
  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = target * ease;
    el.textContent = prefix + value.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target._counted) {
        entry.target._counted = true;
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs.observe(el));
}

// ─── 6. THREE.JS 3D SPHERE BACKGROUND ───────────────────────
function initThreeBackground() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
  camera.position.z = 4;

  function resize() {
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  // Particle sphere
  const N = 800;
  const positions = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = 2 * Math.PI * Math.random();
    const r = 1.8 + (Math.random() - 0.5) * 0.4;
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.025,
    color: isDark() ? 0xff7033 : 0xf85606,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geo, mat);
  scene.add(points);

  // Inner glow sphere
  const sphereGeo = new THREE.SphereGeometry(1.6, 32, 32);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: isDark() ? 0xff7033 : 0xf85606,
    transparent: true,
    opacity: 0.04,
    wireframe: false,
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(sphere);

  // Wireframe ring
  const ringGeo = new THREE.TorusGeometry(1.9, 0.004, 8, 100);
  const ringMat = new THREE.MeshBasicMaterial({
    color: isDark() ? 0xff7033 : 0xf85606,
    transparent: true, opacity: 0.3
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2.5;
  scene.add(ring);

  // Update colors on theme change
  const observer = new MutationObserver(() => {
    const d = isDark();
    mat.color.set(d ? 0xff7033 : 0xf85606);
    ringMat.color.set(d ? 0xff7033 : 0xf85606);
    sphereMat.color.set(d ? 0xff7033 : 0xf85606);
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    points.rotation.y = t * 0.08 + mx * 0.3;
    points.rotation.x = t * 0.04 + my * 0.15;
    ring.rotation.z = t * 0.06;
    renderer.render(scene, camera);
  }
  animate();
}

// ─── 7. SCORE BAR ANIMATION ─────────────────────────────────
function initScoreBars() {
  const bars = document.querySelectorAll('.score-bar[data-width]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width;
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  bars.forEach(b => { b.style.width = "0"; obs.observe(b); });
}

// ─── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // theme toggle
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-theme', theme);

  function setThemeIcon() {
    if (!toggle) return;
    toggle.innerHTML = theme === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }
  setThemeIcon();

  if (toggle) {
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      setThemeIcon();
      // Re-render charts with new colors
      setTimeout(() => {
        renderPaymentShare();
        renderTechScoring();
        renderCodTrend();
        renderRadar();
      }, 150);
    });
  }

  // Init everything
  renderPaymentShare();
  renderTechScoring();
  renderCodTrend();
  renderRadar();
  initCounters();
  initScoreBars();

  // Three.js after short delay (let layout settle)
  setTimeout(initThreeBackground, 100);

  // Active nav dots
  const sections = document.querySelectorAll('section[id]');
  const dots = document.querySelectorAll('.nav-dot-item');
  const navLinks = document.querySelectorAll('.nav-links a');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        dots.forEach(d => d.classList.toggle('active', d.dataset.section === id));
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => obs.observe(s));
});
