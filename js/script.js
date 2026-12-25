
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

workButton.addEventListener('click', () => {
    glassOverlay.classList.toggle('active');
});

// 9. Moving Cards

const cards = document.querySelectorAll('.glass-card');
let scrollPosition = 0;

window.addEventListener('wheel', (event) => {
    if (!glassOverlay.classList.contains('active')) return;

    event.preventDefault();

    scrollPosition += event.deltaY * 0.5;
    scrollPosition = Math.max(-300, Math.min(300, scrollPosition));

    cards.forEach((card, index) => {
        const t = scrollPosition;

        const x = t * (0.8 + index * 0.2);
        const y = t * t * (0.002 + index * 0.002);

        card.style.transform = `translate(${x}px, ${y}px)`;
    });

}, { passive: false });

renderer.setSize(window.innerWidth, window.innerHeight);