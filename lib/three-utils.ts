import * as THREE from 'three';

// Camera positions for different scroll sections
const CAMERA_STATES = {
  hero: { position: { x: 0, y: 15, z: 30 }, lookAt: { x: 0, y: 10, z: 0 } },
  about: { position: { x: 0, y: 50, z: 15 }, lookAt: { x: 0, y: 5, z: 0 } },
  scope: { position: { x: 0, y: 150, z: 1 }, lookAt: { x: 0, y: 0, z: 0 } }, // Top-down view
  values: { position: { x: 0, y: 180, z: 1 }, lookAt: { x: 0, y: 0, z: 0 } },
  contact: { position: { x: 0, y: 200, z: 1 }, lookAt: { x: 0, y: 0, z: 0 } },
};

// Lerp helper
function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

// Get camera state based on scroll progress (0-1)
function getCameraStateForProgress(progress: number) {
  const sections = ['hero', 'about', 'scope', 'values', 'contact'] as const;
  const sectionCount = sections.length - 1;
  const sectionProgress = progress * sectionCount;
  const currentSection = Math.min(Math.floor(sectionProgress), sectionCount - 1);
  const nextSection = Math.min(currentSection + 1, sectionCount);
  const t = sectionProgress - currentSection;

  const current = CAMERA_STATES[sections[currentSection]];
  const next = CAMERA_STATES[sections[nextSection]];

  return {
    position: {
      x: lerp(current.position.x, next.position.x, t),
      y: lerp(current.position.y, next.position.y, t),
      z: lerp(current.position.z, next.position.z, t),
    },
    lookAt: {
      x: lerp(current.lookAt.x, next.lookAt.x, t),
      y: lerp(current.lookAt.y, next.lookAt.y, t),
      z: lerp(current.lookAt.z, next.lookAt.z, t),
    },
  };
}

export interface ForestSceneControls {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  setScrollProgress: (progress: number) => void;
  cleanup: () => void;
}

// Forest scene initialization with Three.js
export const createForestScene = (canvas: HTMLCanvasElement): ForestSceneControls => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5f5f0);
  scene.fog = new THREE.Fog(0xf5f5f0, 150, 400);

  const camera = new THREE.PerspectiveCamera(
    75,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 15, 30);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(100, 150, 50);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 2048;
  directionalLight.shadow.mapSize.height = 2048;
  directionalLight.shadow.camera.left = -150;
  directionalLight.shadow.camera.right = 150;
  directionalLight.shadow.camera.top = 150;
  directionalLight.shadow.camera.bottom = -150;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 500;
  scene.add(directionalLight);

  // Terrain - larger for top-down view
  const terrainGeometry = new THREE.PlaneGeometry(500, 500, 100, 100);
  const terrainPositions = terrainGeometry.attributes.position;
  const posArray = terrainPositions.array as Float32Array;

  for (let i = 0; i < posArray.length; i += 3) {
    const x = posArray[i];
    const z = posArray[i + 2];
    const distance = Math.sqrt(x * x + z * z);
    posArray[i + 1] = Math.sin(distance * 0.008) * 4 + Math.random() * 2;
  }
  terrainPositions.needsUpdate = true;
  terrainGeometry.computeVertexNormals();

  const terrainMaterial = new THREE.MeshStandardMaterial({
    color: 0x5a8c42,
    roughness: 0.7,
    metalness: 0,
  });

  const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
  terrain.rotation.x = -Math.PI / 2;
  terrain.castShadow = true;
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Create trees - more trees for better coverage in top-down view
  const trees: THREE.Group[] = [];
  const treePositions = generateTreePositions(200);

  treePositions.forEach((pos) => {
    const tree = createTree(pos.x, pos.z, pos.scale);
    trees.push(tree);
    scene.add(tree);
  });

  // Add region markers for Indonesia map (visible in top-down view)
  const regionMarkers = createRegionMarkers();
  regionMarkers.forEach(marker => scene.add(marker));

  // Particles (floating leaves/dust)
  const particlesGeometry = new THREE.BufferGeometry();
  const particleCount = 800;
  const positionsArray = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positionsArray[i] = (Math.random() - 0.5) * 400;
    positionsArray[i + 1] = Math.random() * 150;
    positionsArray[i + 2] = (Math.random() - 0.5) * 400;
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positionsArray, 3));

  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.4,
    color: 0x7cb342,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.6,
  });

  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);

  // Animation state
  let animationId: number;
  let mouseX = 0;
  let mouseY = 0;
  let scrollProgress = 0;
  let targetScrollProgress = 0;
  let lastInteractionTime = Date.now();

  // Handle window resize
  const handleResize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  };

  // Handle mouse movement for subtle parallax (only when not scrolling much)
  const handleMouseMove = (e: MouseEvent) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    lastInteractionTime = Date.now();
  };

  const handleTouchMove = (e: TouchEvent) => {
    mouseX = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
    lastInteractionTime = Date.now();
  };

  window.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('touchmove', handleTouchMove);
  window.addEventListener('resize', handleResize);

  // Animation loop
  const animate = () => {
    animationId = requestAnimationFrame(animate);

    // Smooth scroll interpolation
    scrollProgress += (targetScrollProgress - scrollProgress) * 0.08;

    // Get camera state based on scroll
    const cameraState = getCameraStateForProgress(scrollProgress);

    // Apply camera position with subtle mouse parallax
    const parallaxStrength = Math.max(0, 1 - scrollProgress * 2); // Reduce parallax as we scroll up
    const parallaxX = mouseX * 5 * parallaxStrength;
    const parallaxZ = mouseY * 3 * parallaxStrength;

    camera.position.x = cameraState.position.x + parallaxX;
    camera.position.y = cameraState.position.y;
    camera.position.z = cameraState.position.z + parallaxZ;

    camera.lookAt(
      cameraState.lookAt.x,
      cameraState.lookAt.y,
      cameraState.lookAt.z
    );

    // Animate particles
    if (particles.geometry.attributes.position) {
      const positions = particles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] -= 0.08;
        if (positions[i + 1] < 0) {
          positions[i + 1] = 150;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;
    }

    // Animate trees (subtle sway) - reduce sway when viewing from top
    const swayAmount = Math.max(0.005, 0.02 * (1 - scrollProgress));
    trees.forEach((tree, index) => {
      tree.rotation.z = Math.sin(Date.now() * 0.0005 + index) * swayAmount;
    });

    // Show/hide region markers based on scroll progress
    const showMarkers = scrollProgress > 0.3;
    regionMarkers.forEach(marker => {
      marker.visible = showMarkers;
      if (showMarkers && marker.material instanceof THREE.MeshBasicMaterial) {
        marker.material.opacity = Math.min(1, (scrollProgress - 0.3) * 3);
      }
    });

    renderer.render(scene, camera);
  };

  animate();

  // Set scroll progress function (called from component)
  const setScrollProgress = (progress: number) => {
    targetScrollProgress = Math.max(0, Math.min(1, progress));
  };

  return {
    scene,
    camera,
    renderer,
    setScrollProgress,
    cleanup: () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      terrainGeometry.dispose();
      terrainMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      trees.forEach((tree) => {
        tree.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach((m) => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        });
      });
    },
  };
};

function createTree(x: number, z: number, scale: number = 1) {
  const tree = new THREE.Group();

  // Trunk
  const trunkGeometry = new THREE.CylinderGeometry(0.8 * scale, 1.2 * scale, 6 * scale, 8);
  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x6d4c41,
    roughness: 0.8,
    metalness: 0,
  });
  const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
  trunk.position.y = 3 * scale;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // Foliage (cone shape)
  const foliageGeometry = new THREE.ConeGeometry(5 * scale, 10 * scale, 8);
  const foliageMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setHSL(0.3 + Math.random() * 0.05, 0.6, 0.3 + Math.random() * 0.1),
    roughness: 0.6,
    metalness: 0,
  });
  const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
  foliage.position.y = 10 * scale;
  foliage.castShadow = true;
  foliage.receiveShadow = true;
  tree.add(foliage);

  tree.position.set(x, 0, z);
  return tree;
}

function generateTreePositions(count: number) {
  const positions: { x: number; z: number; scale: number }[] = [];
  
  // Create clusters of trees to simulate forest regions
  const clusters = [
    { cx: -80, cz: -60, radius: 60, density: 0.4 },  // Sumatra region
    { cx: 0, cz: 0, radius: 50, density: 0.5 },      // Kalimantan region
    { cx: 80, cz: -40, radius: 40, density: 0.3 },   // Sulawesi region
    { cx: 100, cz: 60, radius: 50, density: 0.35 },  // Papua region
    { cx: -20, cz: 80, radius: 30, density: 0.25 },  // Java region
  ];

  for (let i = 0; i < count; i++) {
    // Pick a random cluster
    const cluster = clusters[Math.floor(Math.random() * clusters.length)];
    
    // Generate position within cluster
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * cluster.radius;
    
    positions.push({
      x: cluster.cx + Math.cos(angle) * distance,
      z: cluster.cz + Math.sin(angle) * distance,
      scale: 0.6 + Math.random() * 0.8,
    });
  }

  // Add some scattered trees
  for (let i = 0; i < count * 0.3; i++) {
    positions.push({
      x: (Math.random() - 0.5) * 350,
      z: (Math.random() - 0.5) * 350,
      scale: 0.4 + Math.random() * 0.6,
    });
  }

  return positions;
}

function createRegionMarkers(): THREE.Mesh[] {
  const markers: THREE.Mesh[] = [];
  
  // Region data (simplified Indonesia regions)
  const regions = [
    { name: 'Sumatra', x: -80, z: -60, size: 25 },
    { name: 'Kalimantan', x: 0, z: 0, size: 30 },
    { name: 'Sulawesi', x: 80, z: -40, size: 18 },
    { name: 'Papua', x: 100, z: 60, size: 28 },
    { name: 'Java', x: -20, z: 80, size: 12 },
  ];

  regions.forEach(region => {
    // Create a subtle circular marker
    const geometry = new THREE.RingGeometry(region.size * 0.8, region.size, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0x2e7d32,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const marker = new THREE.Mesh(geometry, material);
    marker.rotation.x = -Math.PI / 2;
    marker.position.set(region.x, 0.5, region.z);
    markers.push(marker);
  });

  return markers;
}
