/* ============================================
   RANE VALUERS — Main JavaScript
   Three.js 3D | GSAP Animations | Particles
   ============================================ */

// ──────────────────────────────────────────────
// 1. LOADING SCREEN
// ──────────────────────────────────────────────
(function initLoader() {
  const bar = document.getElementById('loaderBar');
  const loader = document.getElementById('loader');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
        initAllAnimations();
      }, 400);
    }
    bar.style.width = progress + '%';
  }, 150);
})();

// ──────────────────────────────────────────────
// 2. CURSOR GLOW EFFECT
// ──────────────────────────────────────────────
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  if (cursorGlow) {
    cursorGlow.style.left = mouseX + 'px';
    cursorGlow.style.top = mouseY + 'px';
  }
  requestAnimationFrame(animateCursor);
}
animateCursor();

// ──────────────────────────────────────────────
// 3. FLOATING PARTICLES BACKGROUND
// ──────────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const count = 70;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5 ? '212, 168, 67' : '45, 125, 210'
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[j].x - p.x;
        const dy = particles[j].y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${p.color}, ${0.05 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

// ──────────────────────────────────────────────
// 4. THREE.JS — HERO 3D SCENE (Floating City)
// ──────────────────────────────────────────────
function initHero3D() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(0, 5, 20);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Ambient light
  const ambientLight = new THREE.AmbientLight(0x404060, 0.5);
  scene.add(ambientLight);

  // Gold point light
  const goldLight = new THREE.PointLight(0xd4a843, 1.5, 100);
  goldLight.position.set(10, 15, 10);
  scene.add(goldLight);

  // Blue point light
  const blueLight = new THREE.PointLight(0x2d7dd2, 1.2, 100);
  blueLight.position.set(-10, 10, -10);
  scene.add(blueLight);

  // Buildings group
  const buildings = new THREE.Group();
  const buildingMaterial = new THREE.MeshPhongMaterial({
    color: 0x1a2040,
    emissive: 0x0a1020,
    specular: 0x4488cc,
    shininess: 80,
    transparent: true,
    opacity: 0.85
  });

  const goldEdgeMaterial = new THREE.MeshPhongMaterial({
    color: 0xd4a843,
    emissive: 0x806020,
    transparent: true,
    opacity: 0.6
  });

  // Create variety of buildings
  const buildingData = [
    { x: -8, z: -5, w: 1.5, h: 8, d: 1.5 },
    { x: -6, z: -3, w: 1, h: 12, d: 1 },
    { x: -4, z: -6, w: 2, h: 6, d: 2 },
    { x: -2, z: -4, w: 1.2, h: 15, d: 1.2 },
    { x: 0, z: -5, w: 1.5, h: 10, d: 1.5 },
    { x: 2, z: -3, w: 1, h: 18, d: 1 },
    { x: 4, z: -6, w: 2, h: 7, d: 2 },
    { x: 6, z: -4, w: 1.3, h: 13, d: 1.3 },
    { x: 8, z: -5, w: 1.8, h: 9, d: 1.8 },
    { x: -5, z: -8, w: 1, h: 11, d: 1 },
    { x: 1, z: -8, w: 1.5, h: 14, d: 1.5 },
    { x: 5, z: -8, w: 1.2, h: 8, d: 1.2 },
    { x: -3, z: -10, w: 2, h: 6, d: 2 },
    { x: 3, z: -10, w: 1.5, h: 10, d: 1.5 },
    { x: 7, z: -9, w: 1, h: 16, d: 1 },
  ];

  buildingData.forEach(b => {
    const geo = new THREE.BoxGeometry(b.w, b.h, b.d);
    const mesh = new THREE.Mesh(geo, buildingMaterial.clone());
    mesh.position.set(b.x, b.h / 2 - 3, b.z);
    buildings.add(mesh);

    // Top glow
    const topGeo = new THREE.BoxGeometry(b.w + 0.1, 0.15, b.d + 0.1);
    const topMesh = new THREE.Mesh(topGeo, goldEdgeMaterial);
    topMesh.position.set(b.x, b.h - 3 + 0.075, b.z);
    buildings.add(topMesh);

    // Window lights
    const windowCount = Math.floor(b.h / 1.5);
    for (let i = 0; i < windowCount; i++) {
      if (Math.random() > 0.4) {
        const windowGeo = new THREE.PlaneGeometry(0.2, 0.3);
        const windowMat = new THREE.MeshBasicMaterial({
          color: Math.random() > 0.5 ? 0xd4a843 : 0x5ba4f0,
          transparent: true,
          opacity: Math.random() * 0.5 + 0.3,
          side: THREE.DoubleSide
        });
        const windowMesh = new THREE.Mesh(windowGeo, windowMat);
        const side = Math.random() > 0.5 ? 1 : -1;
        windowMesh.position.set(
          b.x + (b.w / 2 + 0.01) * side,
          (i * 1.5) - 2.5,
          b.z + (Math.random() - 0.5) * b.d * 0.6
        );
        windowMesh.rotation.y = Math.PI / 2;
        buildings.add(windowMesh);
      }
    }
  });

  scene.add(buildings);

  // Ground grid
  const gridHelper = new THREE.GridHelper(40, 40, 0x1a3a6a, 0x0a1530);
  gridHelper.position.y = -3;
  gridHelper.material.opacity = 0.3;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  // Floating documents (valuation reports)
  const docGroup = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const docGeo = new THREE.PlaneGeometry(1.2, 1.6);
    const docMat = new THREE.MeshPhongMaterial({
      color: 0xf0e8d0,
      emissive: 0x302810,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide
    });
    const doc = new THREE.Mesh(docGeo, docMat);
    doc.position.set(
      (Math.random() - 0.5) * 20,
      Math.random() * 8 + 2,
      (Math.random() - 0.5) * 10
    );
    doc.rotation.set(
      Math.random() * 0.3,
      Math.random() * Math.PI,
      Math.random() * 0.2
    );
    doc.userData = { floatSpeed: Math.random() * 0.5 + 0.3, floatOffset: Math.random() * Math.PI * 2 };
    docGroup.add(doc);
  }
  scene.add(docGroup);

  // Compass ring
  const compassGeo = new THREE.TorusGeometry(2, 0.05, 8, 64);
  const compassMat = new THREE.MeshPhongMaterial({
    color: 0xd4a843,
    emissive: 0x604010,
    transparent: true,
    opacity: 0.4
  });
  const compass = new THREE.Mesh(compassGeo, compassMat);
  compass.position.set(-12, 6, -2);
  compass.rotation.x = Math.PI / 4;
  scene.add(compass);

  // Inner compass
  const compassInnerGeo = new THREE.TorusGeometry(1.3, 0.03, 8, 64);
  const compassInner = new THREE.Mesh(compassInnerGeo, compassMat.clone());
  compassInner.position.copy(compass.position);
  compassInner.rotation.x = Math.PI / 3;
  scene.add(compassInner);

  // Animate
  let time = 0;
  function animateHero() {
    requestAnimationFrame(animateHero);
    time += 0.005;

    buildings.rotation.y = Math.sin(time * 0.3) * 0.05;
    camera.position.y = 5 + Math.sin(time) * 0.5;

    goldLight.position.x = Math.sin(time * 0.7) * 15;
    blueLight.position.x = Math.cos(time * 0.5) * 12;

    compass.rotation.z += 0.005;
    compassInner.rotation.z -= 0.008;

    docGroup.children.forEach(doc => {
      doc.position.y += Math.sin(time * doc.userData.floatSpeed + doc.userData.floatOffset) * 0.002;
      doc.rotation.y += 0.002;
    });

    renderer.render(scene, camera);
  }
  animateHero();

  window.addEventListener('resize', () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}

// ──────────────────────────────────────────────
// 5. THREE.JS — ABOUT 3D SCENE (Blueprint Building)
// ──────────────────────────────────────────────
function initAbout3D() {
  const canvas = document.getElementById('aboutCanvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(6, 5, 8);
  camera.lookAt(0, 1, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambient = new THREE.AmbientLight(0x404060, 0.6);
  scene.add(ambient);

  const dirLight = new THREE.DirectionalLight(0xd4a843, 0.8);
  dirLight.position.set(5, 10, 5);
  scene.add(dirLight);

  const blueLight = new THREE.PointLight(0x2d7dd2, 1, 50);
  blueLight.position.set(-5, 5, 5);
  scene.add(blueLight);

  // Wireframe building
  const buildingGroup = new THREE.Group();

  // Main structure
  const mainGeo = new THREE.BoxGeometry(3, 5, 3);
  const wireMat = new THREE.MeshPhongMaterial({
    color: 0x2d7dd2,
    wireframe: true,
    transparent: true,
    opacity: 0.4
  });
  const solidMat = new THREE.MeshPhongMaterial({
    color: 0x1a2a50,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide
  });

  const wireBuilding = new THREE.Mesh(mainGeo, wireMat);
  wireBuilding.position.y = 2.5;
  buildingGroup.add(wireBuilding);

  const solidBuilding = new THREE.Mesh(mainGeo, solidMat);
  solidBuilding.position.y = 2.5;
  buildingGroup.add(solidBuilding);

  // Floor plates
  for (let i = 0; i < 5; i++) {
    const floorGeo = new THREE.BoxGeometry(3.2, 0.05, 3.2);
    const floorMat = new THREE.MeshPhongMaterial({
      color: 0xd4a843,
      transparent: true,
      opacity: 0.2,
      emissive: 0x604010
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = i + 0.5;
    buildingGroup.add(floor);
  }

  // Base plate
  const baseGeo = new THREE.BoxGeometry(5, 0.1, 5);
  const baseMat = new THREE.MeshPhongMaterial({
    color: 0xd4a843,
    transparent: true,
    opacity: 0.3,
    emissive: 0x302010
  });
  const base = new THREE.Mesh(baseGeo, baseMat);
  buildingGroup.add(base);

  // Grid plane
  const gridGeo = new THREE.PlaneGeometry(8, 8);
  const gridMat = new THREE.MeshBasicMaterial({
    color: 0x1a3a6a,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide
  });
  const gridPlane = new THREE.Mesh(gridGeo, gridMat);
  gridPlane.rotation.x = -Math.PI / 2;
  gridPlane.position.y = -0.05;
  buildingGroup.add(gridPlane);

  scene.add(buildingGroup);

  // Floating measurement points
  const pointsGroup = new THREE.Group();
  const pointPositions = [
    { x: 1.5, y: 5.2, z: 1.5 },
    { x: -1.5, y: 3, z: 1.5 },
    { x: 0, y: 0.5, z: 2 },
    { x: 2, y: 2, z: -1 },
  ];

  pointPositions.forEach(pos => {
    const dotGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xd4a843, transparent: true, opacity: 0.8 });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.set(pos.x, pos.y, pos.z);
    pointsGroup.add(dot);

    const ringGeo = new THREE.TorusGeometry(0.15, 0.02, 8, 32);
    const ring = new THREE.Mesh(ringGeo, dotMat.clone());
    ring.position.copy(dot.position);
    ring.material.opacity = 0.4;
    pointsGroup.add(ring);
  });
  scene.add(pointsGroup);

  // Animate
  let time = 0;
  function animateAbout() {
    requestAnimationFrame(animateAbout);
    time += 0.008;

    buildingGroup.rotation.y += 0.003;
    
    pointsGroup.children.forEach((child, i) => {
      if (child.geometry.type === 'TorusGeometry') {
        child.rotation.x = Math.sin(time + i) * 0.5;
        child.rotation.z = Math.cos(time + i) * 0.5;
        child.scale.setScalar(1 + Math.sin(time * 2 + i) * 0.2);
      }
    });

    renderer.render(scene, camera);
  }
  animateAbout();

  window.addEventListener('resize', () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w > 0 && h > 0) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
  });
}

// ──────────────────────────────────────────────
// 6. NAVIGATION
// ──────────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top
  const btn = document.getElementById('backToTop');
  if (btn) {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }
});

function toggleNav() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
}

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.remove('active');
  });
});

// ──────────────────────────────────────────────
// 7. SCROLL REVEAL ANIMATIONS
// ──────────────────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('active');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────────
// 8. ANIMATED COUNTERS
// ──────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target'));
        const isDecimal = el.getAttribute('data-decimal') === 'true';
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          const current = eased * target;

          if (isDecimal) {
            el.textContent = current.toFixed(1) + suffix;
          } else {
            el.textContent = Math.floor(current) + suffix;
          }

          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────────
// 9. GSAP SCROLL ANIMATIONS
// ──────────────────────────────────────────────
function initGSAPAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero content fade in
  gsap.from('.hero-badge', {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 1.8,
    ease: 'power3.out'
  });

  gsap.from('.hero-title', {
    opacity: 0,
    y: 50,
    duration: 1.2,
    delay: 2,
    ease: 'power3.out'
  });

  gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 40,
    duration: 1,
    delay: 2.3,
    ease: 'power3.out'
  });

  gsap.from('.hero-buttons', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 2.6,
    ease: 'power3.out'
  });

  gsap.from('.hero-stats', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 2.9,
    ease: 'power3.out'
  });

  // Service cards stagger
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 60,
      rotationX: 10,
      duration: 0.8,
      delay: i * 0.1,
      ease: 'power3.out'
    });
  });

  // Trust cards stagger
  gsap.utils.toArray('.trust-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      scale: 0.85,
      y: 40,
      duration: 0.7,
      delay: i * 0.15,
      ease: 'back.out(1.7)'
    });
  });

  // Review cards
  gsap.utils.toArray('.review-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: 60,
      rotateY: 5,
      duration: 0.8,
      delay: i * 0.1,
      ease: 'power3.out'
    });
  });

  // Location cards
  gsap.utils.toArray('.location-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: 40,
      duration: 0.6,
      delay: i * 0.12,
      ease: 'power3.out'
    });
  });

  // Parallax on hero background
  gsap.to('.hero-bg img', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    },
    y: 100,
    scale: 1.1,
    ease: 'none'
  });

  // About features
  gsap.utils.toArray('.about-feature').forEach((feat, i) => {
    gsap.from(feat, {
      scrollTrigger: {
        trigger: feat,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      duration: 0.5,
      delay: i * 0.1,
      ease: 'power2.out'
    });
  });

  // Contact info cards
  gsap.utils.toArray('.contact-info-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: 40,
      duration: 0.6,
      delay: i * 0.1,
      ease: 'power3.out'
    });
  });
}

// ──────────────────────────────────────────────
// 10. SERVICE CARD 3D TILT ON HOVER
// ──────────────────────────────────────────────
function initCardTilt() {
  document.querySelectorAll('.service-card, .trust-card, .review-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

// ──────────────────────────────────────────────
// 11. FORM HANDLING
// ──────────────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const originalText = btn.innerHTML;

  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>&nbsp;&nbsp;Sending...';
  btn.style.opacity = '0.7';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i>&nbsp;&nbsp;Sent Successfully!';
    btn.style.background = 'linear-gradient(135deg, #25d366, #128c7e)';
    btn.style.opacity = '1';

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
      document.getElementById('contactForm').reset();
    }, 3000);
  }, 2000);
}

// ──────────────────────────────────────────────
// 12. SMOOTH SCROLL FOR ANCHOR LINKS
// ──────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ──────────────────────────────────────────────
// 13. INITIALIZE EVERYTHING
// ──────────────────────────────────────────────
function initAllAnimations() {
  initHero3D();
  initAbout3D();
  initScrollReveal();
  initCounters();
  initGSAPAnimations();
  initCardTilt();
}

// ──────────────────────────────────────────────
// 14. FORM INPUT GLOW EFFECTS
// ──────────────────────────────────────────────
document.querySelectorAll('.form-input, .form-textarea').forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.01)';
    this.parentElement.style.transition = 'transform 0.3s ease';
  });
  input.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
  });
});

// ──────────────────────────────────────────────
// 15. ACTIVE NAV LINK ON SCROLL
// ──────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + sectionId) {
          link.style.color = '#d4a843';
        }
      });
    }
  });
});
