import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

const escena = new THREE.Scene();
const cámara = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Geometría 
const geometry = new THREE.IcosahedronGeometry(1);

//  Materiales
const material1 = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const material2 = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const material3 = new THREE.MeshStandardMaterial({ color: 0xff0000 });

//  Crear figuras
const figura1 = new THREE.Mesh(geometry, material1);
const figura2 = new THREE.Mesh(geometry, material2);
const figura3 = new THREE.Mesh(geometry, material3);

// Posiciones (izquierda, centro, derecha)
figura1.position.x = -3;
figura2.position.x = 0;
figura3.position.x = 3;

// Agregar a la escena
escena.add(figura1);
escena.add(figura2);
escena.add(figura3);

//  Luz
const luz = new THREE.DirectionalLight(0xffffff, 1);
luz.position.set(5, 5, 5);
escena.add(luz);

// Cámara
cámara.position.z = 6;

//  Animación
function animar() {

    //  Lento
    figura1.rotation.x += 0.005;
    figura1.rotation.y += 0.005;

    //  Medio
    figura2.rotation.x += 0.02;
    figura2.rotation.y += 0.02;

    //  Rápido
    figura3.rotation.x += 0.05;
    figura3.rotation.y += 0.05;

    renderer.render(escena, cámara);
}

renderer.setAnimationLoop(animar);