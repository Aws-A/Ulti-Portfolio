
import * as THREE from 'three';

// 1. Navigation Links Active State
const navLinks = document.querySelectorAll(".nav-links a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

// 2. Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color('#ffffff');
scene.fog = new THREE.Fog('#f4fcff', 1, 2);

// 3. Camera: above the surface, looking across it
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(-5, -5, -5);
camera.lookAt(-2, -2, -2);

// 4. Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#wave-canvas'),
    antialias: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

// 5. Lighting: soft fill plus a low side light to carve out the shapes
scene.add(new THREE.HemisphereLight('#ffffff', 'F7F7F7', 1.7));

const sun = new THREE.DirectionalLight('#ffffff', 1.7);
sun.position.set(-8, 4, 1);
scene.add(sun);

// 6. Material
const material = new THREE.MeshPhongMaterial({
    color: '#F7F7F7',
    specular: '#EEEEEE',
    shininess: 40
});

// 7. Surface, laid flat (width on X, depth on Z)
const geometry = new THREE.PlaneGeometry(70, 44, 300, 220);
geometry.rotateX(-Math.PI / 2);
geometry.translate(0, 0, -10);
scene.add(new THREE.Mesh(geometry, material));

const positions = geometry.attributes.position;
const base = positions.array.slice(); // original flat grid

// 8. Each wave: direction (x, z), wavelength, height, speed
const waves = [
    { dx: 0.35, dz: 1.00, length: 6.5, amp: 0.48, speed: 0.90 },
    { dx: -0.55, dz: 1.00, length: 4.3, amp: 0.22, speed: 1.10 },
    { dx: 1.00, dz: 0.45, length: 3.1, amp: 0.10, speed: 1.30 },
    { dx: -1.00, dz: 0.20, length: 1.9, amp: 0.04, speed: 1.70 }
].map(w => {
    const len = Math.hypot(w.dx, w.dz);
    const k = (Math.PI * 2) / w.length;
    return { ...w, dx: w.dx / len, dz: w.dz / len, k };
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();

    for (let i = 0; i < positions.count; i++) {
        const x0 = base[i * 3];
        const z0 = base[i * 3 + 2];
        let x = x0, y = 0, z = z0;

        for (const w of waves) {
            const phase = w.k * (w.dx * x0 + w.dz * z0) - w.speed * time;
            // Gerstner wave: points bunch toward the peaks, so crests are sharp
            const pull = w.amp * 0.8 * Math.cos(phase);
            x += w.dx * pull;
            z += w.dz * pull;
            y += w.amp * Math.sin(phase);
        }

        positions.setXYZ(i, x, y, z);
    }

    positions.needsUpdate = true;
    geometry.computeVertexNormals();
    renderer.render(scene, camera);
}

// 9. Responsive sizing (also run once at start)
function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', resize);

resize();
animate(); 

// 10. Press Button

const workButton = document.querySelector('#work-button');
const glassOverlay = document.querySelector('#glass-overlay');
const buttonText = workButton.querySelector('span');

workButton.addEventListener('click', () => {

    glassOverlay.classList.toggle('active');

    if (glassOverlay.classList.contains('active')) {
        buttonText.textContent = 'Exit Projects';
    } else {
        buttonText.textContent = 'Explore My Work';
    }

});

// 11. Moving Cards - 3D

const cards = document.querySelectorAll('.glass-card');
let scrollPosition = 0;

window.addEventListener('wheel', (event) => {

    if (!glassOverlay.classList.contains('active')) return;

    event.preventDefault();

    scrollPosition += event.deltaY * 1.0;

    cards.forEach((card, index) => {

        const angle = scrollPosition * 0.005
            + index * (Math.PI * 2 / cards.length);

        const radius = 350;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.5;
        const z = Math.sin(angle) * 200;

        const scale = 1 + z / 600;

        card.style.transform = `
            translate3d(${x}px, ${y}px, ${z}px)
            scale(${scale})
        `;

        card.style.zIndex = Math.round(z + 300);

    });

}, { passive: false });

// 12. 3D Section Scroll Transition

const heroSection = document.querySelector('.hero');
const aboutSection = document.querySelector('.about');
const footerSection = document.querySelector('.footer');

window.addEventListener('scroll', () => {

    const progress = Math.min(
        window.scrollY / window.innerHeight,
        1
    );

    // Hero disappears
    heroSection.style.transform =
        `scale(${1 - progress * 0.5})`;

    heroSection.style.opacity = 1 - progress;

    // About appears
    aboutSection.style.transform =
        `scale(${0.5 + progress * 0.5})`;

    aboutSection.style.opacity = progress;

    // Footer appears
    const footerTop = footerSection.getBoundingClientRect().top;

    const footerProgress = Math.min(
        Math.max(
            (window.innerHeight - footerTop) / footerSection.offsetHeight,
            0
        ),
        1
    );

    footerSection.style.transform =
        `scale(${0.8 + footerProgress * 0.2})`;

    footerSection.style.opacity = footerProgress;

});

document.addEventListener('DOMContentLoaded', () => {
  const linkedin = document.querySelector('.linkedin');
  const instagram = document.querySelector('.instagram');
  const innovi = document.querySelector('.innovi');

  if (linkedin) {
    linkedin.addEventListener('mouseover', () => {
      linkedin.src = 'images/linkedin-hover.svg';
    });
    linkedin.addEventListener('mouseout', () => {
      linkedin.src = 'images/linkedin.svg';
    });
  }

  if (instagram) {
    instagram.addEventListener('mouseover', () => {
      instagram.src = 'images/instagram-hover.svg';
    });
    instagram.addEventListener('mouseout', () => {
      instagram.src = 'images/instagram.svg';
    });
  }

  if (innovi) {
    innovi.addEventListener('mouseover', () => {
      innovi.src = 'images/innovi-hover.svg';
    });
    innovi.addEventListener('mouseout', () => {
      innovi.src = 'images/innovi.svg';
    });
  }
});

// 13. Wrapped in a function so its names can't clash with your other code.
(() => {
  const groups = document.querySelectorAll('.skills');

  // Draw each line from one star's center to the next.
  function starCenter(item, index) {
    const x = [item.offsetWidth - 3, 3, item.offsetWidth / 2][index];
    return [item.offsetLeft + x, item.offsetTop + 7];
  }

  function drawLines(group) {
    const items = group.querySelectorAll('h4');
    items.forEach((item, i) => {
      if (!items[i + 1]) return;
      const [x1, y1] = starCenter(item, i);
      const [x2, y2] = starCenter(items[i + 1], i + 1);
      item.style.setProperty('--len', Math.hypot(x2 - x1, y2 - y1) + 'px');
      item.style.setProperty('--angle', Math.atan2(y2 - y1, x2 - x1) + 'rad');
    });
  }

  const redraw = () => groups.forEach(drawLines);
  window.addEventListener('resize', redraw);
  document.fonts.ready.then(redraw);
  redraw();

  // Each group starts when you scroll to it.
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('play', isIntersecting);
      target.classList.toggle('waiting', !isIntersecting);
    });
  }, { threshold: 0.3 });

  groups.forEach(group => {
    group.classList.add('waiting');
    watcher.observe(group);
  });
})();