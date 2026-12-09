import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const CAMERA_PRESETS = {
  iso: { pos: [10.6, 6.8, 12.2], target: [0, 1.9, 0] },
  front: { pos: [0.2, 3.6, 14.5], target: [0, 2.0, 0] },
  aerial: { pos: [0.1, 14.8, 6.2], target: [0, 0.5, 0] },
};

/**
 * Advanced Interactive 3D Architectural Studio Canvas (Three.js).
 * Supports:
 * - sceneType: 'campus' | 'construction' | 'interior' | 'agro' | 'shuttering'
 * - viewMode: 'render' | 'wireframe' | 'structure'
 * - explodeAmount: 0..1 continuous structural layer separation
 * - cameraPreset: 'iso' | 'front' | 'aerial'
 * - lightingMode: 'day' | 'golden'
 */
export default function Hero3DCanvas({
  sceneType = 'campus',
  viewMode = 'render',
  explodeAmount = 0,
  cameraPreset = 'iso',
  lightingMode = 'day',
}) {
  const containerRef = useRef(null);
  const stateRef = useRef({ viewMode, explodeAmount, cameraPreset, lightingMode });

  useEffect(() => {
    stateRef.current = { viewMode, explodeAmount, cameraPreset, lightingMode };
  }, [viewMode, explodeAmount, cameraPreset, lightingMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8fafd, 0.015);

    const initialCam = CAMERA_PRESETS[stateRef.current.cameraPreset] || CAMERA_PRESETS.iso;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 120);
    camera.position.set(...initialCam.pos);
    camera.lookAt(...initialCam.target);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Studio & Architectural Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.05);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.2);
    keyLight.position.set(11, 17, 9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 45;
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.15);
    rimLight.position.set(-12, 9, -10);
    scene.add(rimLight);

    const warmPoint = new THREE.PointLight(0xd4af37, 1.8, 22);
    warmPoint.position.set(1.5, 4.2, 3.5);
    scene.add(warmPoint);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Shadow-receiving architectural ground plane + drafting grid
    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 32),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -0.01;
    shadowFloor.receiveShadow = true;
    rootGroup.add(shadowFloor);

    const gridHelper = new THREE.GridHelper(22, 22, 0xc89b2b, 0xdbe3ef);
    gridHelper.position.y = 0;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.65;
    rootGroup.add(gridHelper);

    const ringGeo = new THREE.RingGeometry(6.4, 6.47, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc89b2b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.01;
    rootGroup.add(ringMesh);

    // Shared Architectural Materials
    const navyMat = new THREE.MeshStandardMaterial({ color: 0x0c214d, metalness: 0.42, roughness: 0.3 });
    const slateMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.15, roughness: 0.55 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.22 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1e40af,
      emissiveIntensity: 0.2,
      metalness: 0.8,
      roughness: 0.1,
      transparent: true,
      opacity: 0.8,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xd97706,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, metalness: 0.2, roughness: 0.65 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.26 });

    const cadWireMat = new THREE.LineBasicMaterial({ color: 0x1d4ed8, transparent: true, opacity: 0.78 });
    const goldWireMat = new THREE.LineBasicMaterial({ color: 0xb4860b, transparent: true, opacity: 0.9 });

    const solidMeshes = [];
    const wireOverlays = [];
    const structuralElements = [];
    const explodableParts = [];

    const addBlock = (
      w,
      h,
      d,
      x,
      y,
      z,
      mat = navyMat,
      wireMat = cadWireMat,
      explodeDelta = [0, 0, 0],
      isStructural = false
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, mat);
      const baseY = y + h / 2;
      mesh.position.set(x, baseY, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      rootGroup.add(mesh);
      solidMeshes.push(mesh);
      if (isStructural) structuralElements.push(mesh);

      const line = new THREE.LineSegments(new THREE.EdgesGeometry(geo), wireMat);
      line.position.copy(mesh.position);
      rootGroup.add(line);
      wireOverlays.push(line);

      explodableParts.push({
        mesh,
        line,
        basePos: new THREE.Vector3(x, baseY, z),
        explodeDelta: new THREE.Vector3(...explodeDelta),
      });
      return mesh;
    };

    const addTree = (x, z, scale = 1) => {
      const trunk = addBlock(0.14 * scale, 0.55 * scale, 0.14 * scale, x, 0.3, z, steelMat, goldWireMat, [0, 0.2, 0]);
      const crownGeo = new THREE.ConeGeometry(0.55 * scale, 1.15 * scale, 7);
      const crown = new THREE.Mesh(crownGeo, greenMat);
      crown.position.set(x, 0.3 + 0.55 * scale + 0.45 * scale, z);
      crown.castShadow = true;
      rootGroup.add(crown);
      solidMeshes.push(crown);
      const line = new THREE.LineSegments(new THREE.EdgesGeometry(crownGeo), goldWireMat);
      line.position.copy(crown.position);
      rootGroup.add(line);
      wireOverlays.push(line);
      explodableParts.push({
        mesh: crown,
        line,
        basePos: crown.position.clone(),
        explodeDelta: new THREE.Vector3(0, 0.5, 0),
      });
      return trunk;
    };

    // Build Scene Based on Active SM Group's Focus
    if (sceneType === 'interior') {
      // 3D Architectural Luxury Room Cutaway
      addBlock(6.6, 0.28, 5.6, 0, 0, 0, slateMat, goldWireMat, [0, -0.4, 0], true);
      // Back & Side Walls
      addBlock(6.6, 3.2, 0.22, 0, 0.28, -2.69, navyMat, cadWireMat, [0, 0.4, -1.2], true);
      addBlock(0.22, 3.2, 5.6, -3.19, 0.28, 0, navyMat, cadWireMat, [-1.2, 0.4, 0], true);
      // Custom Floor-to-Ceiling Wardrobe with gold trim
      addBlock(0.85, 2.85, 3.4, -2.62, 0.28, -0.6, goldMat, goldWireMat, [-0.5, 0.8, 0]);
      addBlock(0.06, 2.75, 3.2, -2.18, 0.33, -0.6, glowMat, goldWireMat, [-0.4, 0.8, 0]);
      // Modular Kitchen Counters & Island
      addBlock(4.2, 1.05, 0.9, 0.3, 0.28, -2.1, slateMat, cadWireMat, [0, 0.6, -0.4]);
      addBlock(4.3, 0.1, 0.98, 0.3, 1.33, -2.1, goldMat, goldWireMat, [0, 0.9, -0.4]);
      addBlock(2.8, 1.0, 1.15, 0.6, 0.28, 0.65, navyMat, cadWireMat, [0.4, 0.5, 0.6]);
      addBlock(2.95, 0.12, 1.28, 0.6, 1.28, 0.65, goldMat, goldWireMat, [0.4, 0.9, 0.6]);
      // TV Wall Decor & Fluted Panel
      addBlock(0.18, 2.2, 2.4, -3.02, 0.55, 1.65, glassMat, cadWireMat, [-0.7, 0.9, 0.3]);
      // Stepped False Ceiling + Profile LED Ring
      addBlock(6.1, 0.2, 5.1, 0.1, 3.48, 0.1, slateMat, goldWireMat, [0, 2.2, 0], true);
      addBlock(4.6, 0.08, 3.6, 0.1, 3.38, 0.1, glowMat, goldWireMat, [0, 1.85, 0]);
    } else if (sceneType === 'agro') {
      // Green Agricultural Estate + Chain Link + Barbed Wire + Weld Mesh
      addBlock(8.2, 0.3, 6.8, 0, 0, 0, greenMat, goldWireMat, [0, -0.4, 0], true);
      addBlock(7.6, 0.06, 6.2, 0, 0.3, 0, slateMat, goldWireMat, [0, -0.2, 0]);
      const posts = [
        [-3.4, -2.7], [-1.7, -2.7], [0, -2.7], [1.7, -2.7], [3.4, -2.7],
        [3.4, -0.9], [3.4, 0.9], [3.4, 2.7],
        [1.7, 2.7], [0, 2.7], [-1.7, 2.7], [-3.4, 2.7],
        [-3.4, 0.9], [-3.4, -0.9],
      ];
      posts.forEach(([px, pz]) => {
        addBlock(0.2, 2.5, 0.2, px, 0.3, pz, steelMat, cadWireMat, [px * 0.15, 0.8, pz * 0.15], true);
      });
      // Chain Link & Weld Mesh Panels
      addBlock(6.8, 1.75, 0.06, 0, 0.42, -2.7, glassMat, cadWireMat, [0, 0.9, -0.6]);
      addBlock(6.8, 1.75, 0.06, 0, 0.42, 2.7, glassMat, cadWireMat, [0, 0.9, 0.6]);
      addBlock(0.06, 1.75, 5.4, 3.4, 0.42, 0, glassMat, cadWireMat, [0.6, 0.9, 0]);
      addBlock(0.06, 1.75, 5.4, -3.4, 0.42, 0, glassMat, cadWireMat, [-0.6, 0.9, 0]);
      // Barbed wire top strands
      [2.32, 2.58, 2.78].forEach((wy) => {
        addBlock(6.9, 0.04, 0.04, 0, wy, -2.7, goldMat, goldWireMat, [0, 1.6, -0.6]);
        addBlock(6.9, 0.04, 0.04, 0, wy, 2.7, goldMat, goldWireMat, [0, 1.6, 0.6]);
      });
      // Farm pavilion inside estate
      addBlock(2.4, 1.4, 2.0, 0, 0.32, 0, navyMat, cadWireMat, [0, 0.3, 0]);
      addBlock(2.7, 0.16, 2.3, 0, 1.72, 0, goldMat, goldWireMat, [0, 1.4, 0]);
      addTree(-1.8, -1.1, 1.1);
      addTree(1.9, 1.1, 0.95);
    } else if (sceneType === 'shuttering') {
      // SM Shuttering: 4ft / 7ft / 8ft Column Boxes + Roof Centering + Span Jacks + Scaffolding
      addBlock(7.6, 0.28, 6.2, 0, 0, 0, slateMat, goldWireMat, [0, -0.4, 0], true);
      // 8ft, 7ft, and 4ft Steel Column Shuttering Boxes
      const cols = [
        { x: -2.2, z: -1.4, h: 3.4, ex: [-0.6, 0.8, -0.4] }, // 8ft
        { x: 0, z: -1.4, h: 2.95, ex: [0, 0.8, -0.4] },     // 7ft
        { x: 2.2, z: -1.4, h: 1.75, ex: [0.6, 0.8, -0.4] },  // 4ft
      ];
      cols.forEach((c) => {
        addBlock(0.72, c.h, 0.72, c.x, 0.28, c.z, goldMat, goldWireMat, c.ex, true);
        [0.7, 1.4, 2.1, 2.8].forEach((cy) => {
          if (cy < c.h) addBlock(0.88, 0.09, 0.88, c.x, cy, c.z, steelMat, cadWireMat, c.ex, true);
        });
      });
      // Roof Shuttering Slab Deck + Telescopic Span Jacks
      addBlock(5.4, 0.16, 2.6, 0, 2.65, 1.15, steelMat, cadWireMat, [0, 1.9, 0.4], true);
      addBlock(5.2, 0.2, 0.2, 0, 2.45, 0.6, navyMat, goldWireMat, [0, 1.4, 0.4], true);
      addBlock(5.2, 0.2, 0.2, 0, 2.45, 1.7, navyMat, goldWireMat, [0, 1.4, 0.4], true);
      [-2.0, -0.7, 0.7, 2.0].forEach((jx) => {
        addBlock(0.12, 2.17, 0.12, jx, 0.28, 0.6, goldMat, goldWireMat, [0, 0.5, 0.4], true);
        addBlock(0.12, 2.17, 0.12, jx, 0.28, 1.7, goldMat, goldWireMat, [0, 0.5, 0.4], true);
      });
    } else {
      // 'campus' or 'construction': Flagship Architectural Complex + Luxury Villa + PEB Wing + Landscaping
      addBlock(9.8, 0.34, 7.8, 0, 0, 0, slateMat, goldWireMat, [0, -0.45, 0], true);

      // Commercial Twin Tower
      addBlock(2.45, 5.9, 2.25, -2.05, 0.34, -1.15, navyMat, cadWireMat, [-0.65, 0.45, -0.5], true);
      addBlock(2.65, 0.24, 2.45, -2.05, 6.24, -1.15, goldMat, goldWireMat, [-0.65, 2.5, -0.5]);

      for (let i = 0; i < 4; i++) {
        addBlock(0.1, 5.6, 2.38, -2.95 + i * 0.6, 0.5, -1.15, goldMat, goldWireMat, [-0.65, 1.1, -0.5], true);
      }

      for (let floor = 1; floor <= 7; floor++) {
        addBlock(
          2.52,
          0.14,
          1.72,
          -2.05,
          0.45 + floor * 0.7,
          -1.15,
          glowMat,
          goldWireMat,
          [-0.65, 0.45 + floor * 0.24, -0.5]
        );
      }

      // Secondary Curtain Glass Wing
      addBlock(2.15, 4.5, 2.15, 0.6, 0.34, -1.5, glassMat, cadWireMat, [0.45, 0.95, -0.75]);
      addBlock(2.3, 0.18, 2.3, 0.6, 4.84, -1.5, goldMat, goldWireMat, [0.45, 2.25, -0.75]);

      // Modern Luxury Duplex Villa
      addBlock(3.2, 1.45, 2.6, 2.15, 0.34, 1.35, navyMat, cadWireMat, [0.7, 0.2, 0.65], true);
      addBlock(2.35, 1.3, 2.1, 2.45, 1.79, 1.15, glassMat, goldWireMat, [0.7, 1.35, 0.65]);
      addBlock(3.45, 0.18, 2.85, 2.15, 3.09, 1.3, goldMat, goldWireMat, [0.7, 2.3, 0.65]);
      addBlock(1.4, 0.8, 0.12, 2.15, 0.62, 2.66, glowMat, goldWireMat, [0.7, 0.2, 0.65]);

      const roofShape = new THREE.ConeGeometry(1.65, 1.1, 4);
      const roofMesh = new THREE.Mesh(roofShape, goldMat);
      roofMesh.rotation.y = Math.PI / 4;
      roofMesh.position.set(2.45, 3.78, 1.15);
      roofMesh.castShadow = true;
      rootGroup.add(roofMesh);
      solidMeshes.push(roofMesh);
      const roofWire = new THREE.LineSegments(new THREE.EdgesGeometry(roofShape), goldWireMat);
      roofWire.rotation.copy(roofMesh.rotation);
      roofWire.position.copy(roofMesh.position);
      rootGroup.add(roofWire);
      wireOverlays.push(roofWire);
      explodableParts.push({
        mesh: roofMesh,
        line: roofWire,
        basePos: roofMesh.position.clone(),
        explodeDelta: new THREE.Vector3(0.7, 3.1, 0.65),
      });

      // PEB Structural Truss Wing
      for (let i = 0; i < 4; i++) {
        const zPos = 0.7 + i * 0.82;
        addBlock(0.18, 2.0, 0.18, -3.55, 0.34, zPos, goldMat, goldWireMat, [-0.8, 0.2, 0.5], true);
        addBlock(0.18, 2.0, 0.18, -1.35, 0.34, zPos, goldMat, goldWireMat, [-0.8, 0.2, 0.5], true);
        addBlock(2.4, 0.16, 0.18, -2.45, 2.34, zPos, navyMat, cadWireMat, [-0.8, 1.25, 0.5], true);
      }

      // Internal RCC slabs
      [1.75, 3.2, 4.65, 5.95].forEach((h, idx) => {
        addBlock(2.42, 0.12, 2.22, -2.05, h, -1.15, goldMat, goldWireMat, [-0.65, 0.55 + idx * 0.45, -0.5], true);
      });

      addTree(-4.1, 2.9, 1.0);
      addTree(4.1, -2.6, 0.9);
    }

    // Ambient floating gold telemetry particles
    const particleCount = 100;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 18;
      pPositions[i * 3 + 1] = Math.random() * 8.5 + 0.3;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0xc89b2b, size: 0.07, transparent: true, opacity: 0.55 });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let isDragging = false;
    let prevX = 0;
    let targetRotY = -0.5;
    let currentRotY = -0.5;
    let mouseTiltX = 0;
    let mouseTiltY = 0;
    let currentExplode = 0;
    const camTargetPos = new THREE.Vector3(...initialCam.pos);
    const lookAtPos = new THREE.Vector3(...initialCam.target);

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mouseTiltX = nx * 0.15;
      mouseTiltY = ny * 0.08;
      if (isDragging) {
        targetRotY += (e.clientX - prevX) * 0.0085;
        prevX = e.clientX;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { viewMode: mode, explodeAmount: targetExp, cameraPreset: presetKey, lightingMode: lMode } =
        stateRef.current;

      // Smooth camera transition
      const preset = CAMERA_PRESETS[presetKey] || CAMERA_PRESETS.iso;
      camTargetPos.set(...preset.pos);
      camera.position.lerp(camTargetPos, 0.06);
      lookAtPos.lerp(new THREE.Vector3(...preset.target), 0.06);
      camera.lookAt(lookAtPos);

      // Smooth lighting transition (Studio Daylight vs Golden Hour)
      const isGolden = lMode === 'golden';
      keyLight.intensity += ((isGolden ? 2.8 : 2.1) - keyLight.intensity) * 0.05;
      keyLight.color.lerp(new THREE.Color(isGolden ? 0xffb347 : 0xfff6dc), 0.05);
      warmPoint.intensity = (isGolden ? 2.8 : 1.7) + Math.sin(t * 1.8) * 0.25;

      // Continuous 3D explode lerp
      currentExplode += (targetExp - currentExplode) * 0.09;
      explodableParts.forEach(({ mesh, line, basePos, explodeDelta }) => {
        mesh.position.copy(basePos).addScaledVector(explodeDelta, currentExplode);
        line.position.copy(mesh.position);
      });

      solidMeshes.forEach((m) => {
        if (mode === 'wireframe') {
          m.visible = false;
        } else if (mode === 'structure') {
          m.visible = structuralElements.includes(m);
        } else {
          m.visible = true;
        }
      });

      wireOverlays.forEach((line) => {
        line.visible = true;
        line.material.opacity = mode === 'wireframe' ? 0.92 : mode === 'structure' ? 0.65 : currentExplode > 0.1 ? 0.45 : 0.2;
      });

      if (!isDragging) targetRotY += 0.0022;
      currentRotY += (targetRotY - currentRotY) * 0.07;

      rootGroup.rotation.y = currentRotY + mouseTiltX * 0.3;
      rootGroup.rotation.x = mouseTiltY * 0.14;
      rootGroup.position.y = Math.sin(t * 0.9) * 0.06;

      particles.rotation.y = t * 0.04;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (domEl.parentNode === container) container.removeChild(domEl);
    };
  }, [sceneType]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D architectural studio viewport"
    />
  );
}
