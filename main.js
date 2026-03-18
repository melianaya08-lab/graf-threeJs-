import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

const escena = new THREE.Scene();
const cámara = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(2, 2, 1);
const material = new THREE.MeshStandardMaterial({ color: 0xff000f });
const cubo = new THREE.Mesh(geometry, material);
escena.add(cubo);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
escena.add(directionalLight);

cámara.position.z = 5;

function animar() {
    cubo.rotation.x += 0.01;
    cubo.rotation.y += 0.01;
    renderer.render(escena, cámara);
}

renderer.setAnimationLoop(animar);