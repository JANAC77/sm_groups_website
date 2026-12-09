import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D Division Previewer on a bright studio canvas.
 */
export default function Division3DViewer({ activeDivision = 'construction' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(5.8, 4.4, 6.4);
    camera.lookAt(0, 0.8, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.15));
    const key = new THREE.DirectionalLight(0xffe189, 2.0);
    key.position.set(6, 9, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x93c5fd, 1.1);
    rim.position.set(-6, 5, -6);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    const grid = new THREE.GridHelper(8, 12, 0xc89b2b, 0xcbd5e1);
    grid.material.transparent = true;
    grid.material.opacity = 0.65;
    group.add(grid);

    const navyMat = new THREE.MeshStandardMaterial({ color: 0x0d2252, metalness: 0.45, roughness: 0.3 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.82, roughness: 0.22 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.55, metalness: 0.75, roughness: 0.12 });
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, metalness: 0.35, roughness: 0.45 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.75, roughness: 0.25 });
    const glowMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xd97706, emissiveIntensity: 0.8 });

    const addBox = (w, h, d, x, y, z, mat, withWire = true) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y + h / 2, z);
      group.add(mesh);
      if (withWire) {
        const line = new THREE.LineSegments(
          new THREE.EdgesGeometry(geo),
          new THREE.LineBasicMaterial({ color: 0x947010, transparent: true, opacity: 0.35 })
        );
        line.position.copy(mesh.position);
        group.add(line);
      }
      return mesh;
    };

    if (activeDivision === 'construction') {
      addBox(3.8, 0.2, 3.2, 0, 0, 0, navyMat);
      addBox(1.5, 2.9, 1.4, -0.75, 0.2, -0.35, navyMat);
      addBox(1.6, 0.14, 1.5, -0.75, 3.1, -0.35, goldMat);
      addBox(1.4, 1.4, 1.6, 0.9, 0.2, 0.4, glassMat);
      addBox(1.55, 0.12, 1.75, 0.9, 1.6, 0.4, goldMat);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.7, 4), goldMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.set(0.9, 2.05, 0.4);
      group.add(roof);
    } else if (activeDivision === 'interior') {
      addBox(3.8, 0.14, 3.4, 0, 0, 0, navyMat);
      addBox(3.8, 2.1, 0.14, 0, 0.14, -1.63, navyMat);
      addBox(0.14, 2.1, 3.4, -1.83, 0.14, 0, navyMat);
      addBox(0.55, 1.85, 2.1, -1.45, 0.14, -0.3, goldMat);
      addBox(2.4, 0.75, 0.65, 0.2, 0.14, -1.2, steelMat);
      addBox(1.8, 0.72, 0.75, 0.35, 0.14, 0.45, navyMat);
      addBox(1.9, 0.08, 0.85, 0.35, 0.86, 0.45, goldMat);
      addBox(3.4, 0.12, 3.0, 0.05, 2.12, 0, navyMat);
      addBox(2.6, 0.06, 2.2, 0.05, 2.06, 0, glowMat, false);
    } else if (activeDivision === 'agro') {
      addBox(4.4, 0.18, 3.6, 0, 0, 0, greenMat);
      const postPositions = [
        [-1.8, -1.4],
        [0, -1.4],
        [1.8, -1.4],
        [1.8, 0.2],
        [1.8, 1.4],
        [-1.8, 1.4],
        [0, 1.4],
      ];
      postPositions.forEach(([px, pz]) => {
        addBox(0.16, 1.75, 0.16, px, 0.18, pz, steelMat);
      });
      addBox(3.6, 1.25, 0.04, 0, 0.25, -1.4, glassMat);
      addBox(3.6, 1.25, 0.04, 0, 0.25, 1.4, glassMat);
      addBox(0.04, 1.25, 2.8, 1.8, 0.25, 0, glassMat);
      [1.6, 1.78].forEach((hy) => {
        addBox(3.64, 0.03, 0.03, 0, hy, -1.4, goldMat, false);
        addBox(3.64, 0.03, 0.03, 0, hy, 1.4, goldMat, false);
      });
    } else {
      addBox(4.0, 0.16, 3.2, 0, 0, 0, navyMat);
      addBox(0.55, 2.4, 0.55, -1.2, 0.16, -0.8, goldMat);
      addBox(0.55, 2.1, 0.55, 1.2, 0.16, -0.8, goldMat);
      [0.6, 1.25, 1.9].forEach((cy) => {
        addBox(0.68, 0.07, 0.68, -1.2, cy, -0.8, steelMat);
        addBox(0.68, 0.07, 0.68, 1.2, cy, -0.8, steelMat);
      });
      addBox(3.2, 0.12, 1.8, 0, 2.0, 0.45, steelMat);
      [-1.0, 0, 1.0].forEach((jx) => {
        addBox(0.1, 1.84, 0.1, jx, 0.16, 0.1, goldMat);
        addBox(0.1, 1.84, 0.1, jx, 0.16, 0.9, goldMat);
      });
      addBox(3.0, 0.14, 0.14, 0, 1.86, 0.5, navyMat);
    }

    let isDragging = false;
    let prevX = 0;
    let rotY = -0.5;
    let targetRotY = -0.5;

    const el = renderer.domElement;
    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.012;
      prevX = e.clientX;
    };
    const onUp = () => {
      isDragging = false;
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isDragging) targetRotY += 0.0045;
      rotY += (targetRotY - rotY) * 0.08;
      group.rotation.y = rotY;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (el.parentNode === container) container.removeChild(el);
    };
  }, [activeDivision]);

  return (
    <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#C89B2B]/35 bg-gradient-to-br from-[#F8FAFC] to-[#EEF3FB]">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/90 shadow-sm px-3 py-1 border border-[#C89B2B]/35 text-[11px] font-mono-tech text-[#0A193B]">
        <span className="h-2 w-2 rounded-full bg-[#C89B2B] animate-pulse" />
        LIVE 3D MODEL • DRAG TO ORBIT
      </div>
    </div>
  );
}
