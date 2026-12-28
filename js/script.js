
import * as THREE from 'three';

// 1. Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color('#FFFFFF');

// 2. Camera
const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 0, 12);
camera.lookAt(0, 0, 0);

// 3. Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#wave-canvas'),
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

// 4. Lighting
scene.add(new THREE.AmbientLight('#FFFFFF', 0.80));

const directionalLight = new THREE.DirectionalLight('#FFFFFF', 2.9);
directionalLight.position.set(-4, 6, 8);
scene.add(directionalLight);

// 5. Wave material
const material = new THREE.MeshPhongMaterial({
    color: '#ffffff',
    specular: '#FFFFFF',
    shininess: 65,
    side: THREE.DoubleSide,
    flatShading: false
});

// 6. Create subdivided surface
let geometry;
let wave;

function createWave() {
    if (geometry) geometry.dispose();

    const height = 10.5;
    const width = height * camera.aspect;

    geometry = new THREE.PlaneGeometry(
        width,
        height,
        220,
        140
    );

    if (!wave) {
        wave = new THREE.Mesh(geometry, material);
        scene.add(wave);
    } else {
        wave.geometry = geometry;
    }
}

createWave();

// 7. Animate the actual 3D surface
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();
    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);

        const wave1 = Math.sin(
            x * 0.38 + time * 0.45
        ) * 0.32;

        const wave2 = Math.sin(
            y * 0.48 - time * 0.35
        ) * 0.24;

        const wave3 = Math.sin(
            (x + y) * 0.28 + time * 0.25
        ) * 0.20;

        const wave4 = Math.cos(
            (x - y) * 0.22 - time * 0.20
        ) * 0.15;

        const height = wave1 + wave2 + wave3 + wave4;

        positions.setZ(i, height);
    }

    positions.needsUpdate = true;

    // Recalculate surface lighting and shadows
    geometry.computeVertexNormals();

    renderer.render(scene, camera);
}

animate();

// 8. Responsive screen
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    createWave();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

// 8. Press Button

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

// 9. Moving Cards - 3D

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

// 10. 3D Section Scroll Transition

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