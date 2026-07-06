// ══════════════════════════════════════
//   GOMATHI D — Portfolio JavaScript
// ══════════════════════════════════════

// ── THREE.JS 3D ROBOT ──
const canvas = document.getElementById('hero-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene  = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.5, 7);

// ── MATERIALS ──
const skinMat  = new THREE.MeshPhongMaterial({ color: 0xDDDDDD, shininess: 90, specular: 0x444444 });
const hairMat  = new THREE.MeshPhongMaterial({ color: 0x0D0D1A, shininess: 40 });
const eyeWhite = new THREE.MeshPhongMaterial({ color: 0xFFFFFF, shininess: 120 });
const eyeDark  = new THREE.MeshPhongMaterial({ color: 0x111133, shininess: 200 });

// ── HEAD GROUP ──
const headG = new THREE.Group();

// Head sphere
const headMesh = new THREE.Mesh(new THREE.SphereGeometry(1.2, 64, 64), skinMat);
headG.add(headMesh);

// Hair cap
const hairCap = new THREE.Mesh(
  new THREE.SphereGeometry(1.26, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.46),
  hairMat
);
hairCap.position.y = 0.12;
headG.add(hairCap);

// Hair side panels
[-1, 1].forEach(side => {
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.6, 32, 32), hairMat);
  s.scale.set(0.28, 0.85, 0.45);
  s.position.set(side * 1.2, 0.35, 0);
  headG.add(s);
});

// Ears
[-1, 1].forEach(side => {
  const e = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 32), skinMat);
  e.scale.set(0.32, 0.52, 0.42);
  e.position.set(side * 1.28, -0.05, 0);
  headG.add(e);
});

// Eyes
const leftEyeGroup  = new THREE.Group();
const rightEyeGroup = new THREE.Group();

[[leftEyeGroup, -0.38], [rightEyeGroup, 0.38]].forEach(([g, x]) => {
  const white = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 32), eyeWhite);
  white.position.set(x, 0.1, 1.06);
  const dark = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 32), eyeDark);
  dark.position.set(x, 0.1, 1.18);
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16),
    new THREE.MeshPhongMaterial({ color: 0x222244, shininess: 300 })
  );
  pupil.position.set(x, 0.1, 1.24);
  g.add(white, dark, pupil);
  headG.add(g);
});

// Eyebrows
[-0.38, 0.38].forEach((x, i) => {
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.06), hairMat);
  brow.position.set(x, 0.45, 1.1);
  brow.rotation.z = i === 0 ? 0.08 : -0.08;
  headG.add(brow);
});

// Nose
const nose = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), skinMat);
nose.scale.set(0.9, 0.75, 1);
nose.position.set(0, -0.12, 1.18);
headG.add(nose);

// ── NECK & BODY ──
const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.55, 32), skinMat);
neck.position.y = -1.45;

const bodyMesh = new THREE.Mesh(
  new THREE.SphereGeometry(1.7, 64, 32, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.42),
  skinMat
);
bodyMesh.position.y = -2.25;

// ── PURPLE GLOW ──
const glowMat  = new THREE.MeshBasicMaterial({ color: 0x7C3AED, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
const glowMesh = new THREE.Mesh(new THREE.CircleGeometry(2.2, 64), glowMat);
glowMesh.position.set(0, -0.5, -1.2);
scene.add(glowMesh);

const outerGlow = new THREE.Mesh(
  new THREE.RingGeometry(2.0, 3.2, 64),
  new THREE.MeshBasicMaterial({ color: 0x4C1D95, transparent: true, opacity: 0.08, side: THREE.DoubleSide })
);
outerGlow.position.set(0, -0.5, -1.3);
scene.add(outerGlow);

// ── CHARACTER GROUP ──
const charG = new THREE.Group();
charG.add(headG, neck, bodyMesh);
charG.position.y = 0.4;
scene.add(charG);

// ── LIGHTING ──
scene.add(new THREE.AmbientLight(0x303050, 1.2));

const mainLight = new THREE.DirectionalLight(0xffffff, 1.8);
mainLight.position.set(2, 4, 6);
scene.add(mainLight);

const purpleBack = new THREE.PointLight(0x8B5CF6, 6, 12);
purpleBack.position.set(0, -1.5, -2.5);
scene.add(purpleBack);

const rimLeft = new THREE.DirectionalLight(0x9333EA, 0.6);
rimLeft.position.set(-4, 0, -2);
scene.add(rimLeft);

const fillLight = new THREE.PointLight(0x818CF8, 1.5, 8);
fillLight.position.set(-2, 2, 4);
scene.add(fillLight);

// ── BACKGROUND PARTICLES ──
const ptCount = 80;
const ptGeo   = new THREE.BufferGeometry();
const ptPos   = new Float32Array(ptCount * 3);
for (let i = 0; i < ptCount * 3; i++) ptPos[i] = (Math.random() - 0.5) * 20;
ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPos, 3));
scene.add(new THREE.Points(ptGeo, new THREE.PointsMaterial({ color: 0x7C3AED, size: 0.04, transparent: true, opacity: 0.6 })));

// ── MOUSE TRACKING ──
let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
document.addEventListener('mousemove', e => {
  mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
  mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
});

// ── BLINK STATE ──
let blinkT    = 0;
let nextBlink = 3;
const leftIris  = leftEyeGroup.children[1];
const rightIris = rightEyeGroup.children[1];

// ── ROLE CYCLING ──
const roles = [
  { top: 'DATA',       bot: 'ENGINEER'   },
  { top: 'SOFTWARE',   bot: 'DEVELOPER'  },
  { top: 'AZURE',      bot: 'DATABRICKS' },
  { top: 'FULL-STACK', bot: 'DEVELOPER'  },
];
let ri = 0;
const roleTop = document.getElementById('role-top');
const roleBot = document.getElementById('role-bottom');

setInterval(() => {
  ri = (ri + 1) % roles.length;
  roleTop.style.opacity = 0;
  roleBot.style.opacity = 0;
  setTimeout(() => {
    roleTop.textContent = roles[ri].top;
    roleBot.textContent = roles[ri].bot;
    roleTop.style.transition = roleBot.style.transition = 'opacity .5s';
    roleTop.style.opacity = 1;
    roleBot.style.opacity = 1;
  }, 400);
}, 2800);

// ── RENDER LOOP ──
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  // Mouse follow
  targetX += (mouseX - targetX) * 0.05;
  targetY += (mouseY - targetY) * 0.05;
  headG.rotation.y = targetX * 0.3;
  headG.rotation.x = targetY * 0.2;

  // Idle float
  charG.position.y = 0.4 + Math.sin(t * 0.8) * 0.08;

  // Blink
  blinkT += 0.016;
  if (blinkT > nextBlink) {
    const phase = blinkT - nextBlink;
    const scale = phase < 0.07
      ? 1 - phase / 0.07
      : phase < 0.14
        ? (phase - 0.07) / 0.07
        : 1;
    leftIris.scale.y  = Math.max(0.05, scale);
    rightIris.scale.y = Math.max(0.05, scale);
    if (phase > 0.2) { blinkT = 0; nextBlink = 2.5 + Math.random() * 3; }
  }

  // Purple glow pulse
  glowMesh.material.opacity = 0.14 + Math.sin(t * 1.5) * 0.04;
  purpleBack.intensity = 5 + Math.sin(t * 1.2) * 1.5;

  renderer.render(scene, camera);
}
animate();

// ── RESIZE ──
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ── SCROLL REVEAL ──
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── STAT COUNTERS ──
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.stat-num').forEach(num => {
      const target  = parseFloat(num.dataset.target);
      const suffix  = num.dataset.suffix || '';
      const decimal = num.dataset.decimal === 'true';
      let current = 0;
      const steps = 60;
      const inc   = target / steps;
      const box   = num.closest('.stat-box');
      let step = 0;
      const timer = setInterval(() => {
        step++;
        current = Math.min(current + inc, target);
        num.textContent = decimal
          ? (current / 10).toFixed(1) + suffix
          : Math.floor(current) + suffix;
        if (step >= steps) {
          clearInterval(timer);
          num.textContent = decimal ? (target / 10).toFixed(1) + suffix : target + suffix;
          box.classList.add('popped');
          setTimeout(() => box.classList.remove('popped'), 400);
        }
      }, 1800 / steps);
    });
    counterObs.unobserve(entry.target);
  });
}, { threshold: 0.4 });

const counterSection = document.querySelector('.stat-counters');
if (counterSection) counterObs.observe(counterSection);
