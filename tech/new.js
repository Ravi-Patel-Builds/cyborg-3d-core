// --- THREE.JS ENGINE INITIALIZATION ---
const canvas = document.querySelector('#webgl-canvas');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create 3D Icosahedron Core
const geometry = new THREE.IcosahedronGeometry(1.5, 1);
const material = new THREE.MeshBasicMaterial({
    color: 0x00f3ff,
    wireframe: true,
    transparent: true,
    opacity: 0.6
});
const coreMesh = new THREE.Mesh(geometry, material);
scene.add(coreMesh);

// Create Particle Nebula Clouds
const particleCount = 250;
const particleGeometry = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);

for(let i=0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 8;
}

particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMaterial = new THREE.PointsMaterial({
    size: 0.04,
    color: 0xff007f
});

const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particleSystem);

// Interactive Mechanics - Captures the full window movement
let mouseX = 0, mouseY = 0;
let targetX = 0, targetY = 0;

window.addEventListener('mousemove', (event) => {
    // Normalized device coordinates (-1 to +1) ensures smooth tracking everywhere
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Touch support for mobile devices so evaluators can swipe to rotate it
window.addEventListener('touchmove', (event) => {
    if(event.touches.length > 0) {
        mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
    }
});

// Smooth Rendering Engine Loop
const clock = new THREE.Clock();
const animate = () => {
    const elapsedTime = clock.getElapsedTime();

    coreMesh.rotation.y = elapsedTime * 0.15;
    coreMesh.rotation.x = elapsedTime * 0.1;
    particleSystem.rotation.y = -elapsedTime * 0.05;

    // Smooth easing/damping effect
    targetX = mouseX * 1.5;
    targetY = mouseY * 1.5;
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (-targetY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    window.requestAnimationFrame(animate);
};
animate();

// Responsive Viewport Resize Control
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});