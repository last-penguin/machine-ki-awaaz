import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { machineName, T } from "./i18n.js";
import { COLOR } from "./Floor.jsx";

const BODY = new THREE.MeshStandardMaterial({ color: "#4f636d", roughness: 0.5, metalness: 0.35 });
const DARK = new THREE.MeshStandardMaterial({ color: "#222d33", roughness: 0.7, metalness: 0.3 });
const STEEL = new THREE.MeshStandardMaterial({ color: "#8a9aa1", roughness: 0.35, metalness: 0.8 });

// Text drawn on a canvas, shown as a flat label that always faces the camera.
function label(text, sub, color, lang) {
  const c = document.createElement("canvas"), s = 2;
  c.width = 360 * s; c.height = 120 * s;
  const g = c.getContext("2d");
  g.scale(s, s);
  g.fillStyle = "rgba(13,21,25,0.88)";
  g.strokeStyle = color; g.lineWidth = 3;
  g.beginPath(); g.roundRect(6, 6, 348, 108, 22); g.fill(); g.stroke();
  const font = lang === "ur" ? "'Noto Nastaliq Urdu'" : "Inter";
  g.fillStyle = "#e9f1f0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `700 ${lang === "ur" ? 34 : 40}px ${font}, sans-serif`;
  g.fillText(text, 180, lang === "ur" ? 46 : 44);
  g.fillStyle = color; g.font = `600 30px Inter, sans-serif`;
  g.fillText(sub, 180, 88);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  sp.scale.set(2.1, 0.7, 1);
  sp.renderOrder = 10;
  return sp;
}

function hallLabel(text, lang) {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 160;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(147,167,170,0.55)"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `700 ${lang === "ur" ? 78 : 92}px ${lang === "ur" ? "'Noto Nastaliq Urdu'" : "Inter"}, sans-serif`;
  g.fillText(text, 512, 80);
  const tex = new THREE.CanvasTexture(c);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.94), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  return m;
}

// Simple shapes for each kind of machine.
function machineMesh(kind) {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, rx = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; m.rotation.z = rz;
    m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
  };
  if (kind === "Loom") {
    add(new THREE.BoxGeometry(1.7, 0.5, 1.0), DARK, 0, 0.25, 0);
    add(new THREE.BoxGeometry(1.5, 0.55, 0.85), BODY, 0, 0.75, 0);
    add(new THREE.CylinderGeometry(0.13, 0.13, 1.7, 20), STEEL, 0, 1.12, -0.25, 0, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.1, 0.1, 1.7, 20), STEEL, 0, 1.08, 0.3, 0, Math.PI / 2);
    for (const x of [-0.82, 0.82]) add(new THREE.BoxGeometry(0.08, 0.6, 0.9), DARK, x, 1.0, 0);
  } else if (kind === "Pump") {
    add(new THREE.BoxGeometry(1.4, 0.18, 0.7), DARK, 0, 0.09, 0);
    add(new THREE.CylinderGeometry(0.3, 0.3, 0.7, 24), BODY, -0.3, 0.5, 0, 0, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.38, 0.38, 0.25, 28), STEEL, 0.32, 0.5, 0, 0, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.6, 16), STEEL, 0.32, 1.0, 0);
  } else if (kind === "Compressor") {
    add(new THREE.CylinderGeometry(0.42, 0.42, 1.6, 28), BODY, 0, 0.55, 0, 0, Math.PI / 2);
    for (const x of [-0.8, 0.8]) add(new THREE.SphereGeometry(0.42, 24, 16), BODY, x, 0.55, 0);
    add(new THREE.BoxGeometry(0.6, 0.45, 0.5), DARK, 0, 1.15, 0);
  } else {
    add(new THREE.CylinderGeometry(0.08, 0.12, 1.1, 12), DARK, 0, 0.55, 0);
    add(new THREE.TorusGeometry(0.6, 0.05, 10, 40), STEEL, 0, 1.25, 0);
    const blades = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.02), BODY);
      b.position.x = 0.26; const p = new THREE.Group(); p.add(b); p.rotation.z = (i * Math.PI) / 2; blades.add(p);
    }
    blades.position.set(0, 1.25, 0.02);
    g.add(blades);
    g.userData.spin = blades;
  }
  return g;
}

function layout(machines) {
  // halls side by side, machines in rows inside each hall
  const halls = [...new Set(machines.map((m) => m.hall))];
  const zones = [], spots = {};
  let x0 = 0;
  for (const h of halls) {
    const ms = machines.filter((m) => m.hall === h);
    const cols = Math.max(2, Math.ceil(Math.sqrt(ms.length * 1.4)));
    const rows = Math.ceil(ms.length / cols);
    const w = cols * 2.4 + 0.8, d = rows * 2.4 + 1.6;
    ms.forEach((m, i) => { spots[m.code] = [x0 + 1.6 + (i % cols) * 2.4, 0, 1.6 + Math.floor(i / cols) * 2.4]; });
    zones.push({ hall: h, x: x0, w, d });
    x0 += w + 1.2;
  }
  return { zones, spots, width: x0 - 1.2, depth: Math.max(...zones.map((z) => z.d), 4) };
}

export default function Floor3D({ machines, selected, onSelect, lang }) {
  const box = useRef();
  const api = useRef({});
  const [tip, setTip] = useState(null);

  // the scene, camera and controls: made once
  useEffect(() => {
    const el = box.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog("#0b1215", 60, 120);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 300);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI / 2.25;
    controls.minDistance = 6; controls.maxDistance = 90;
    scene.add(new THREE.HemisphereLight("#d6ecff", "#24323a", 1.6));
    const sun = new THREE.DirectionalLight("#ffffff", 2.2);
    sun.position.set(10, 18, 12); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 });
    scene.add(sun);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: "#10191d", roughness: 0.95 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    scene.add(floor);
    const world = new THREE.Group();
    scene.add(world);
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();

    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    const hit = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, camera);
      const h = ray.intersectObjects(api.current.pickables || [], true)[0];
      let o = h?.object; while (o && !o.userData.code) o = o.parent;
      return o ? { code: o.userData.code, x: e.clientX - r.left, y: e.clientY - r.top } : null;
    };
    let down = null;
    const onMove = (e) => {
      const h = hit(e);
      renderer.domElement.style.cursor = h ? "pointer" : "grab";
      setTip(h ? { ...h, text: api.current.tips?.[h.code] } : null);
    };
    const onDown = (e) => { down = [e.clientX, e.clientY]; };
    const onUp = (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;   // it was a drag
      const h = hit(e); if (h) api.current.onSelect?.(h.code);
    };
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("pointerleave", () => setTip(null));

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      for (const a of api.current.animated || []) {
        if (a.spin) a.spin.rotation.z = still ? 0 : -t * (a.status === "Fault" ? 3 : 9);
        if (a.status !== "Healthy") {
          const speed = a.status === "Fault" ? 6 : 3.2;
          const k = still ? 1 : 0.5 + 0.5 * Math.sin(t * speed);
          a.beacon.material.emissiveIntensity = 0.6 + 2.4 * k;
          a.halo.material.opacity = 0.25 + 0.5 * k;
          a.halo.scale.setScalar(1 + (still ? 0 : 0.18 * k));
        }
      }
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();
    api.current = { ...api.current, scene, world, camera, controls };
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  api.current.onSelect = onSelect;

  // the machines: rebuilt when the data, the hall filter or the language changes
  const key = JSON.stringify([machines.map((m) => [m.code, m.status, m.health]), lang]);
  useEffect(() => {
    const { world, camera, controls } = api.current;
    let cancelled = false;
    const build = () => {
      if (cancelled) return;
      world.clear();
      const { zones, spots, width, depth } = layout(machines);
      const ox = -width / 2, oz = -depth / 2;
      for (const z of zones) {
        const pad = new THREE.Mesh(new THREE.PlaneGeometry(z.w, z.d), new THREE.MeshStandardMaterial({ color: "#1a2a30", roughness: 0.9 }));
        pad.rotation.x = -Math.PI / 2; pad.position.set(ox + z.x + z.w / 2, 0.005, oz + z.d / 2); pad.receiveShadow = true;
        world.add(pad);
        const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(z.w, z.d)), new THREE.LineBasicMaterial({ color: "#2b3c43" }));
        edge.rotation.x = -Math.PI / 2; edge.position.copy(pad.position).setY(0.01);
        world.add(edge);
        const hl = hallLabel(T[lang].hall(z.hall), lang);
        hl.position.set(ox + z.x + z.w / 2, 0.02, oz + z.d + 0.75);
        world.add(hl);
      }
      const pickables = [], animated = [], tips = {};
      for (const m of machines) {
        const [x, , zz] = spots[m.code];
        const col = new THREE.Color(COLOR[m.status]);
        const g = machineMesh(m.kind);
        g.position.set(ox + x, 0, oz + zz);
        g.userData.code = m.code;
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.2 }));
        beacon.position.y = m.kind === "Loom" ? 1.55 : m.kind === "Fan" ? 1.95 : 1.45;
        g.add(beacon);
        const halo = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.12, 48),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: m.status === "Healthy" ? 0.35 : 0.6, side: THREE.DoubleSide }));
        halo.rotation.x = -Math.PI / 2; halo.position.y = 0.02;
        g.add(halo);
        if (m.code === selected) {
          const s = new THREE.Mesh(new THREE.RingGeometry(1.22, 1.3, 48), new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide }));
          s.rotation.x = -Math.PI / 2; s.position.y = 0.025; g.add(s);
        }
        const lb = label(machineName(m, lang), `${m.health}/100`, COLOR[m.status], lang);
        lb.position.y = beacon.position.y + 0.6;
        g.add(lb);
        world.add(g);
        pickables.push(g);
        animated.push({ spin: g.userData.spin, beacon, halo, status: m.status });
        tips[m.code] = `${machineName(m, lang)} · ${T[lang].status[m.status]} · ${m.health}/100`;
      }
      Object.assign(api.current, { pickables, animated, tips });
      if (!api.current.placed || api.current.placed !== machines.length) {      // frame the view once per filter
        // distance at which the whole floor just fits the width of the screen
        const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const dist = Math.max((width / 2) / (half * camera.aspect), depth / half) * 1.1;
        camera.position.set(0, dist * 0.78, dist * 0.6 + 2.2);
        controls.target.set(0, 0, 2.2);
        api.current.placed = machines.length;
      }
    };
    // wait for the Urdu font, so labels are not drawn in a fallback font
    document.fonts.load(`700 34px 'Noto Nastaliq Urdu'`, "مشین").finally(build);
    return () => { cancelled = true; };
  }, [key, selected]);

  return (
    <div ref={box} style={{ position: "absolute", inset: 0 }}>
      {tip?.text && <div className="tip" style={{ left: tip.x, top: tip.y }}>{tip.text}</div>}
    </div>
  );
}
