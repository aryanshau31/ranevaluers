/* ============================================
   RANE VALUERS — Enhancement JS
   Additional 3D, animations & interactions
   ============================================ */

// ── Scroll Progress Bar ──
window.addEventListener('scroll', () => {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (scrollTop / docHeight * 100) + '%';
});

// ── Typing Effect on Hero ──
function initTypingEffect() {
  const el = document.querySelector('.hero-subtitle');
  if (!el) return;
  const original = el.innerHTML;
  const text = el.textContent;
  el.innerHTML = '';
  el.style.visibility = 'visible';

  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  el.appendChild(cursor);

  function type() {
    if (i < text.length) {
      el.insertBefore(document.createTextNode(text.charAt(i)), cursor);
      i++;
      setTimeout(type, 20);
    } else {
      setTimeout(() => { el.innerHTML = original; }, 500);
    }
  }
  setTimeout(type, 3000);
}

// ── 3D Dashboard Scene ──
function initDashboard3D() {
  const canvas = document.getElementById('dashboardCanvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
  camera.position.set(8, 6, 10);
  camera.lookAt(0, 2, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  scene.add(new THREE.AmbientLight(0x404060, 0.6));
  const gLight = new THREE.PointLight(0xd4a843, 1.2, 80);
  gLight.position.set(8, 12, 8);
  scene.add(gLight);
  const bLight = new THREE.PointLight(0x2d7dd2, 0.8, 80);
  bLight.position.set(-6, 8, -4);
  scene.add(bLight);

  // Grid floor
  const grid = new THREE.GridHelper(16, 16, 0x1a3a6a, 0x0a1530);
  grid.material.opacity = 0.25;
  grid.material.transparent = true;
  scene.add(grid);

  // Bar chart data
  const barData = [
    { h: 3, color: 0xd4a843, x: -4 },
    { h: 5, color: 0x2d7dd2, x: -2.5 },
    { h: 4, color: 0xd4a843, x: -1 },
    { h: 7, color: 0x5ba4f0, x: 0.5 },
    { h: 3.5, color: 0xd4a843, x: 2 },
    { h: 6, color: 0x2d7dd2, x: 3.5 },
    { h: 4.5, color: 0xd4a843, x: 5 },
  ];

  const bars = [];
  barData.forEach((d, i) => {
    const geo = new THREE.BoxGeometry(0.8, 0.01, 0.8);
    const mat = new THREE.MeshPhongMaterial({
      color: d.color, transparent: true, opacity: 0.85,
      emissive: d.color, emissiveIntensity: 0.15
    });
    const bar = new THREE.Mesh(geo, mat);
    bar.position.set(d.x, 0, 0);
    bar.userData = { targetH: d.h, currentH: 0.01 };
    scene.add(bar);
    bars.push(bar);

    // Top glow plane
    const topGeo = new THREE.PlaneGeometry(0.8, 0.8);
    const topMat = new THREE.MeshBasicMaterial({
      color: d.color, transparent: true, opacity: 0.3, side: THREE.DoubleSide
    });
    const top = new THREE.Mesh(topGeo, topMat);
    top.rotation.x = -Math.PI / 2;
    top.position.set(d.x, 0.01, 0);
    top.userData = { bar: bar, targetH: d.h };
    scene.add(top);
    bars.push(top);
  });

  // Line graph
  const linePoints = [];
  const lineData = [2, 3.5, 2.8, 5, 4.2, 6.5, 5.8];
  lineData.forEach((y, i) => {
    linePoints.push(new THREE.Vector3(-4 + i * 1.5, y, 2.5));
  });
  const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
  const lineMat = new THREE.LineBasicMaterial({ color: 0xd4a843, transparent: true, opacity: 0.7 });
  const line = new THREE.Line(lineGeo, lineMat);
  scene.add(line);

  // Line dots
  linePoints.forEach(p => {
    const dotGeo = new THREE.SphereGeometry(0.1, 12, 12);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xd4a843 });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.copy(p);
    scene.add(dot);
  });

  // Pie chart ring
  const pieGeo = new THREE.TorusGeometry(1.5, 0.2, 8, 32, Math.PI * 1.4);
  const pieMat = new THREE.MeshPhongMaterial({
    color: 0xd4a843, emissive: 0x604010, transparent: true, opacity: 0.6
  });
  const pie = new THREE.Mesh(pieGeo, pieMat);
  pie.position.set(-4, 5, -3);
  pie.rotation.x = Math.PI / 6;
  scene.add(pie);

  const pieGeo2 = new THREE.TorusGeometry(1.5, 0.2, 8, 32, Math.PI * 0.6);
  const pieMat2 = new THREE.MeshPhongMaterial({
    color: 0x2d7dd2, emissive: 0x102040, transparent: true, opacity: 0.6
  });
  const pie2 = new THREE.Mesh(pieGeo2, pieMat2);
  pie2.position.copy(pie.position);
  pie2.rotation.x = Math.PI / 6;
  pie2.rotation.z = Math.PI * 1.4;
  scene.add(pie2);

  let time = 0;
  let barsAnimated = false;

  function animateDash() {
    requestAnimationFrame(animateDash);
    time += 0.008;

    // Animate bars growing
    if (!barsAnimated) {
      const rect = canvas.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        barsAnimated = true;
      }
    }

    bars.forEach(b => {
      if (b.userData.targetH !== undefined && b.geometry.type === 'BoxGeometry') {
        if (barsAnimated && b.userData.currentH < b.userData.targetH) {
          b.userData.currentH += (b.userData.targetH - b.userData.currentH) * 0.03;
          b.scale.y = b.userData.currentH / 0.01;
          b.position.y = b.userData.currentH / 2;
        }
      }
      if (b.userData.bar) {
        b.position.y = b.userData.bar.position.y + b.userData.bar.userData.currentH / 2 + 0.01;
      }
    });

    pie.rotation.z += 0.003;
    pie2.rotation.z = pie.rotation.z + Math.PI * 1.4;

    gLight.position.x = Math.sin(time * 0.5) * 10;
    renderer.render(scene, camera);
  }
  animateDash();

  window.addEventListener('resize', () => {
    const nw = canvas.clientWidth, nh = canvas.clientHeight;
    if (nw > 0 && nh > 0) {
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    }
  });
}

// ── Metric Bar Animations ──
function initMetricBars() {
  const fills = document.querySelectorAll('.metric-bar-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = e.target.getAttribute('data-width');
        setTimeout(() => { e.target.style.width = target; }, 300);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  fills.forEach(f => observer.observe(f));
}

// ── Enhanced Parallax on Orbs ──
function initParallaxOrbs() {
  const orbs = document.querySelectorAll('.floating-orb');
  window.addEventListener('mousemove', e => {
    const mx = (e.clientX / window.innerWidth - 0.5) * 2;
    const my = (e.clientY / window.innerHeight - 0.5) * 2;
    orbs.forEach((orb, i) => {
      const speed = (i + 1) * 8;
      orb.style.transform = `translate(${mx * speed}px, ${my * speed}px)`;
    });
  });
}

// ── Magnetic Buttons ──
function initMagneticButtons() {
  document.querySelectorAll('.btn-primary, .btn-secondary, .btn-submit').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ── Initialize Enhancements ──
function initEnhancements() {
  initTypingEffect();
  initDashboard3D();
  initMetricBars();
  initParallaxOrbs();
  initMagneticButtons();
}

// Wait for main loader to finish, then init
const checkLoader = setInterval(() => {
  const loader = document.getElementById('loader');
  if (loader && loader.classList.contains('hidden')) {
    clearInterval(checkLoader);
    setTimeout(initEnhancements, 200);
  }
}, 100);
