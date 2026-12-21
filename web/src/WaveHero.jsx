import { useEffect, useRef } from "react";
import * as THREE from "three";

// A field of points that moves like a sound wave: the background of the landing page.
export default function WaveHero() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
    catch { return; }                                   // no 3D on this computer: the page still works
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 3.2, 9);
    camera.lookAt(0, 0, 0);
    const NX = 140, NZ = 46, W = 22, D = 9;
    const pos = new Float32Array(NX * NZ * 3), col = new Float32Array(NX * NZ * 3);
    for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
      const k = (i * NZ + j) * 3;
      pos[k] = (i / (NX - 1) - 0.5) * W; pos[k + 2] = (j / (NZ - 1) - 0.5) * D;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.95 }));
    pts.position.x = 3.5;
    scene.add(pts);
    const teal = new THREE.Color("#2dd4bf"), red = new THREE.Color("#ef4444"), dark = new THREE.Color("#0b1215");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize(); addEventListener("resize", resize);
    let raf, t0 = performance.now();
    const c = new THREE.Color();
    const frame = () => {
      const t = still ? 2 : (performance.now() - t0) / 1000;
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
        const k = (i * NZ + j) * 3, x = pos[k], z = pos[k + 2];
        // steady hum + one "fault" burst that travels across: what the app listens for
        const hum = 0.35 * Math.sin(x * 0.9 + t * 1.6) * Math.cos(z * 0.7 + t * 0.6);
        const burst = Math.exp(-((x - 6 * Math.sin(t * 0.35)) ** 2) / 1.6) * 0.9 * Math.sin(x * 4 - t * 7);
        pos[k + 1] = hum + burst * Math.exp(-(z * z) / 6);
        const fade = 1 - Math.abs(z) / (D / 2);
        c.copy(teal).lerp(red, Math.min(Math.abs(burst), 1) * 0.85).lerp(dark, 1 - fade * 0.9);
        col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b;
      }
      geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true;
      const side = document.documentElement.dir === "rtl" ? -1 : 1;     // keep the wave away from the text
      pts.position.x = canvas.clientWidth < 700 ? 0 : 3.5 * side;
      pts.rotation.y = still ? 0 : Math.sin(t * 0.08) * 0.12;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    frame();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); renderer.dispose(); geo.dispose(); };
  }, []);
  return <canvas className="wave" ref={ref} aria-hidden="true" />;
}
