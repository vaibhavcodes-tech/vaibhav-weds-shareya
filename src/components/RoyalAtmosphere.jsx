import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lightweight GPU-accelerated Three.js 3D atmosphere layer:
 * - Floating 24k golden dust motes & warm diya embers
 * - Drifting soft marigold & rose petals in true 3D perspective
 * - Smoothly intensifies during the Ganpati Darshan reveal
 */
export default function RoyalAtmosphere({ mode = 'gate' }) {
  const mountRef = useRef(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return; // Gracefully degrade if WebGL is unavailable on older devices
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 12;

    // Soft circular gold bokeh texture
    const makeGlowTexture = (inner, mid, outer) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      g.addColorStop(0, inner);
      g.addColorStop(0.42, mid);
      g.addColorStop(1, outer);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    };

    // Soft curved petal texture
    const makePetalTexture = (colorA, colorB) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(30, 26, 4, 32, 34, 28);
      g.addColorStop(0, colorA);
      g.addColorStop(1, colorB);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(32, 8);
      ctx.bezierCurveTo(54, 16, 56, 46, 32, 56);
      ctx.bezierCurveTo(8, 46, 10, 16, 32, 8);
      ctx.fill();
      return new THREE.CanvasTexture(c);
    };

    const goldTex = makeGlowTexture(
      'rgba(255,248,215,1)',
      'rgba(235,190,88,0.68)',
      'rgba(235,190,88,0)'
    );
    const marigoldTex = makePetalTexture('#FFB838', '#C8560D');
    const roseTex = makePetalTexture('#E0566C', '#6E1123');

    // 1. Rising golden embers & dust
    const sparkCount = 95;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkSpeed = new Float32Array(sparkCount);
    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = (Math.random() - 0.5) * 20;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      sparkPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      sparkSpeed[i] = 0.008 + Math.random() * 0.022;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({
      map: goldTex,
      size: 0.42,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparks);

    // 2. Drifting 3D flower petals (marigold + rose)
    const createPetalLayer = (count, tex, size) => {
      const group = [];
      const geo = new THREE.PlaneGeometry(size, size);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 7
        );
        mesh.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );
        mesh.userData = {
          vy: 0.014 + Math.random() * 0.022,
          vx: (Math.random() - 0.5) * 0.012,
          sway: Math.random() * Math.PI * 2,
          rx: (Math.random() - 0.5) * 0.025,
          ry: (Math.random() - 0.5) * 0.028,
          rz: (Math.random() - 0.5) * 0.018,
        };
        scene.add(mesh);
        group.push(mesh);
      }
      return { group, geo, mat };
    };

    const marigoldLayer = createPetalLayer(18, marigoldTex, 0.36);
    const roseLayer = createPetalLayer(14, roseTex, 0.32);

    const onResize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    let time = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      time += 0.016;
      const isDarshan = modeRef.current === 'darshan';
      const isEntering = modeRef.current === 'entering';

      // Target glow intensity rises gracefully during Darshan
      sparkMat.opacity += ((isDarshan ? 0.92 : isEntering ? 1.0 : 0.68) - sparkMat.opacity) * 0.04;
      sparkMat.size += ((isDarshan ? 0.5 : isEntering ? 0.6 : 0.4) - sparkMat.size) * 0.04;

      // Update rising golden embers
      const arr = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        arr[i * 3 + 1] += sparkSpeed[i] * (isEntering ? 1.9 : 1);
        arr[i * 3] += Math.sin(time + i * 0.7) * 0.004;
        if (arr[i * 3 + 1] > 8.5) {
          arr[i * 3 + 1] = -8.5;
          arr[i * 3] = (Math.random() - 0.5) * 20;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;

      // Update falling petals
      const speedMul = isDarshan ? 1.35 : isEntering ? 1.75 : 0.72;
      [...marigoldLayer.group, ...roseLayer.group].forEach((m) => {
        const d = m.userData;
        m.position.y -= d.vy * speedMul;
        m.position.x += Math.sin(time * 0.9 + d.sway) * 0.012 + d.vx;
        m.rotation.x += d.rx;
        m.rotation.y += d.ry;
        m.rotation.z += d.rz;
        if (m.position.y < -9) {
          m.position.y = 9.2 + Math.random() * 2;
          m.position.x = (Math.random() - 0.5) * 20;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      sparkGeo.dispose();
      sparkMat.dispose();
      goldTex.dispose();
      marigoldTex.dispose();
      roseTex.dispose();
      marigoldLayer.geo.dispose();
      marigoldLayer.mat.dispose();
      roseLayer.geo.dispose();
      roseLayer.mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
