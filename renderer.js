import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js';

console.log("✅ KNEX Designer lancé !");
const partsContainer = document.getElementById("parts");
console.log("🎯 Élément #parts trouvé :", partsContainer);

if (!partsContainer) {
  alert("Erreur : la div #parts est manquante dans index.html !");
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x303030);

const camera = new THREE.PerspectiveCamera(60, (window.innerWidth - 250) / window.innerHeight, 0.1, 1000);
camera.position.set(40, 40, 40);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth - 250, window.innerHeight);
document.getElementById('viewport').appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.target.set(0, 5, 0);
controls.update();

scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const dirLight = new THREE.DirectionalLight(0xffffff, 0.5);
dirLight.position.set(50, 100, 50);
scene.add(dirLight);

scene.add(new THREE.GridHelper(200, 20));

const parts = [
  { name: 'Rod 20mm', type: 'rod', color: 0xff0000, length: 20 },
  { name: 'Rod 40mm', type: 'rod', color: 0x00ff00, length: 40 },
  { name: 'Connector 5', type: 'connector', color: 0xffff00 },
];

parts.forEach(part => {
  const div = document.createElement('div');
  div.className = 'part';
  div.textContent = part.name;
  div.onclick = () => {
    let mesh;

    if (part.type === 'rod') {
      const geo = new THREE.CylinderGeometry(1, 1, part.length, 12);
      const mat = new THREE.MeshStandardMaterial({ color: part.color });
      mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.z = Math.PI / 2;
    } else if (part.type === 'connector') {
      const geo = new THREE.SphereGeometry(4, 16, 16);
      const mat = new THREE.MeshStandardMaterial({ color: part.color });
      mesh = new THREE.Mesh(geo, mat);
    }

    if (mesh) {
      mesh.position.set(0, 5, 0);
      scene.add(mesh);
      console.log("✅ Pièce ajoutée :", mesh);
    }
  };
  partsContainer.appendChild(div);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
