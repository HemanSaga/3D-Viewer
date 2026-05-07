
// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB);

const camera = new THREE.PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight, 
    0.1, 
    1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 10, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0xffffff, 0.5);
pointLight.position.set(-10, 10, -10);
scene.add(pointLight);

// Ground
const groundGeometry = new THREE.CircleGeometry(20, 32);
const groundMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x333333,
    roughness: 0.8,
    metalness: 0.2
});
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = 0;
ground.receiveShadow = true;
scene.add(ground);

// Grid helper
const gridHelper = new THREE.GridHelper(20, 20, 0x888888, 0x444444);
scene.add(gridHelper);

// OrbitControls for mouse interaction
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 2;
controls.maxDistance = 20;
controls.maxPolarAngle = Math.PI / 2;

// Set camera position
camera.position.set(5, 3, 5);
controls.update();

// Load the car model
const loader = new THREE.GLTFLoader();
let carModel;

loader.load(
    'models/car.glb', // Path to your model
    
    // Success callback
    function (gltf) {
        carModel = gltf.scene;
        
        // Enable shadows
        carModel.traverse((node) => {
            if (node.isMesh) {
                node.castShadow = true;
                node.receiveShadow = true;
            }
        });
        
        // Scale and position the model (adjust as needed)
        carModel.scale.set(1, 1, 1);
        carModel.position.set(0, 0, 0);
        
        scene.add(carModel);
        
        // Hide loading, show info
        document.getElementById('loading').style.display = 'none';
        document.getElementById('info').style.display = 'block';
        
        console.log('Model loaded successfully!');
    },
    
    // Progress callback
    function (xhr) {
        const percent = (xhr.loaded / xhr.total * 100).toFixed(0);
        document.getElementById('loading').textContent = `Loading model... ${percent}%`;
    },
    
    // Error callback
    function (error) {
        console.error('Error loading model:', error);
        document.getElementById('loading').textContent = 'Error loading model. Check console.';
        document.getElementById('loading').style.color = '#ff0000';
    }
);

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Rotate model slowly (optional)
    if (carModel) {
        carModel.rotation.y += 0.002;
    }
    
    controls.update();
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
animate();