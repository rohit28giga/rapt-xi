import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createGlassTextures, type TextureKey } from './glassTextures';
import {
  PANEL_VERT,
  PANEL_FRAG,
  BLOB_VERT,
  BLOB_FRAG,
  FRAG_VERT,
  FRAG_FRAG,
} from './glassShaders';
import { prefersReducedMotion } from '../../lib/anim';

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/* Hero glass objects (world units, camera at z = 10.6, fov 42)        */
/* ------------------------------------------------------------------ */

interface PanelDef {
  key: TextureKey;
  w: number;
  h: number;
  x: number;
  y: number;
  z: number;
  rz: number;
  rx: number;
  ry: number;
  accent?: number;
}

/* Desktop positions mirror the approved hero composition. */
const DESKTOP_PANELS: PanelDef[] = [
  { key: 'gst', w: 2.1, h: 1.739, x: -4.45, y: 1.25, z: 1.1, rz: 0.1, rx: 0.06, ry: 0.22, accent: 0.22 },
  { key: 'tds', w: 2.45, h: 0.766, x: -4.0, y: -1.25, z: 1.25, rz: -0.05, rx: -0.05, ry: 0.28, accent: 0.3 },
  { key: 'schedule', w: 2.0, h: 1.66, x: -0.75, y: 2.05, z: 0.3, rz: 0.14, rx: 0.1, ry: -0.22, accent: 0.22 },
  { key: 'chart', w: 1.95, h: 1.619, x: 4.45, y: 1.62, z: 0.8, rz: -0.11, rx: 0.04, ry: -0.28, accent: 0.26 },
  { key: 'form3cd', w: 1.95, h: 1.619, x: 4.75, y: -0.6, z: 1.0, rz: 0.06, rx: -0.06, ry: -0.25, accent: 0.16 },
  { key: 'figures', w: 1.95, h: 1.661, x: 3.15, y: -2.15, z: 1.4, rz: 0.05, rx: -0.08, ry: -0.18, accent: 0.34 },
  { key: 'ledger', w: 1.5, h: 1.242, x: -2.35, y: -2.75, z: 0.6, rz: -0.15, rx: 0.08, ry: 0.24, accent: 0.1 },
];

/* Compact layout: fewer objects, closer to the wordmark. */
const COMPACT_PANELS: PanelDef[] = [
  { key: 'gst', w: 1.5, h: 1.243, x: -1.25, y: 1.75, z: 0.6, rz: 0.08, rx: 0.05, ry: 0.2, accent: 0.22 },
  { key: 'chart', w: 1.35, h: 1.12, x: 1.35, y: 2.55, z: 0.35, rz: -0.1, rx: 0.04, ry: -0.22, accent: 0.26 },
  { key: 'form3cd', w: 1.3, h: 1.08, x: -0.55, y: 3.05, z: 0.1, rz: 0.05, rx: 0.04, ry: 0.1, accent: 0.16 },
  { key: 'schedule', w: 1.15, h: 0.954, x: -0.55, y: -3.1, z: 0.35, rz: 0.06, rx: -0.05, ry: -0.16, accent: 0.22 },
  { key: 'tds', w: 1.9, h: 0.594, x: -1.0, y: -1.85, z: 0.8, rz: -0.06, rx: -0.04, ry: 0.25, accent: 0.3 },
  { key: 'figures', w: 1.4, h: 1.193, x: 1.3, y: -2.25, z: 1.0, rz: 0.06, rx: -0.05, ry: -0.18, accent: 0.34 },
];

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function GlassStage() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const reduced = prefersReducedMotion();
    const compact = window.innerWidth < 1024;
    const defs = compact ? COMPACT_PANELS : DESKTOP_PANELS;

    /* ---------------- renderer ---------------- */
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
    camera.position.set(0, 0, compact ? 12.5 : 10.6);

    const world = new THREE.Group();
    scene.add(world);

    const disposables: Array<{ dispose: () => void }> = [];

    /* ---------------- shared assets ---------------- */
    const bundle = createGlassTextures(renderer.capabilities.getMaxAnisotropy());
    disposables.push(bundle.textures.gst); // one texture is enough to flag; dispose all below
    (Object.keys(bundle.textures) as TextureKey[]).forEach((k) => disposables.push(bundle.textures[k]));

    const planeGeo = new THREE.PlaneGeometry(1, 1);
    disposables.push(planeGeo);

    let darkMode = document.documentElement.dataset.theme === 'dark';

    const themeObs = new MutationObserver(() => {
      darkMode = document.documentElement.dataset.theme === 'dark';
      applyTheme();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    /* ---------------- panels ---------------- */
    interface PanelRT {
      def: PanelDef;
      group: THREE.Group;
      frontMat: THREE.ShaderMaterial;
      rimMat: THREE.ShaderMaterial;
      base: THREE.Vector3;
      baseRot: THREE.Euler;
      cur: THREE.Vector3;
      curRot: THREE.Euler;
      phase: number;
      index: number;
    }

    const panels: PanelRT[] = defs.map((def, index) => {
      const group = new THREE.Group();

      const frontMat = new THREE.ShaderMaterial({
        vertexShader: PANEL_VERT,
        fragmentShader: PANEL_FRAG,
        uniforms: {
          uMap: { value: bundle.textures[def.key] },
          uTime: { value: 0 },
          uOpacity: { value: 1 },
          uAccent: { value: def.accent ?? 0.2 },
          uHasMap: { value: 1 },
          uLiquid: { value: 0 },
          uDark: { value: 0 },
          uCursor: { value: new THREE.Vector2(99, 99) },
          uCursorOn: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        depthTest: false,
        side: THREE.DoubleSide,
      });

      const rimMat = new THREE.ShaderMaterial({
        vertexShader: PANEL_VERT,
        fragmentShader: PANEL_FRAG,
        uniforms: {
          uMap: { value: bundle.textures[def.key] },
          uTime: { value: 0 },
          uOpacity: { value: 0.5 },
          uAccent: { value: (def.accent ?? 0.2) + 0.25 },
          uHasMap: { value: 0 },
          uLiquid: { value: 0 },
          uDark: { value: 0 },
          uCursor: { value: new THREE.Vector2(99, 99) },
          uCursorOn: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
        depthTest: false,
        side: THREE.DoubleSide,
      });
      disposables.push(frontMat, rimMat);

      const rim = new THREE.Mesh(planeGeo, rimMat);
      rim.scale.set(def.w * 1.02, def.h * 1.026, 1);
      rim.position.z = -0.09;
      rim.renderOrder = 2;

      const front = new THREE.Mesh(planeGeo, frontMat);
      front.scale.set(def.w, def.h, 1);
      front.renderOrder = 3;

      group.add(rim, front);
      world.add(group);

      return {
        def,
        group,
        frontMat,
        rimMat,
        base: new THREE.Vector3(def.x, def.y, def.z),
        baseRot: new THREE.Euler(def.rx, def.ry, def.rz),
        cur: new THREE.Vector3(def.x, def.y, def.z),
        curRot: new THREE.Euler(def.rx, def.ry, def.rz),
        phase: index * 1.37 + 0.4,
        index,
      };
    });

    /* ---------------- theme: glass + card content swap ---------------- */
    const applyTheme = () => {
      const set = darkMode ? bundle.darkTextures : bundle.textures;
      const dk = darkMode ? 1 : 0;
      panels.forEach((p) => {
        p.frontMat.uniforms.uMap.value = set[p.def.key];
        p.rimMat.uniforms.uMap.value = set[p.def.key];
        p.frontMat.uniforms.uDark.value = dk;
        p.rimMat.uniforms.uDark.value = dk;
      });
    };
    applyTheme();

    /* ---------------- liquid blob ---------------- */
    const blobGeo = new THREE.IcosahedronGeometry(1, compact ? 8 : 12);
    const blobMat = new THREE.ShaderMaterial({
      vertexShader: BLOB_VERT,
      fragmentShader: BLOB_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uMelt: { value: 1 },
        uFlat: { value: 0 },
        uGlow: { value: 0.6 },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      depthTest: false,
      side: THREE.FrontSide,
    });
    const blob = new THREE.Mesh(blobGeo, blobMat);
    blob.renderOrder = 1;
    blob.visible = false;
    blob.frustumCulled = false;
    world.add(blob);
    disposables.push(blobGeo, blobMat);

    /* ---------------- glass fragments ---------------- */
    const FRAG_COUNT = compact ? 110 : 220;
    const rnd = mulberry32(20261226);
    const fragGeo = new THREE.OctahedronGeometry(0.108, 0);
    const tintArray = new Float32Array(FRAG_COUNT);
    for (let i = 0; i < FRAG_COUNT; i++) tintArray[i] = rnd() < 0.24 ? 1 : 0;
    fragGeo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tintArray, 1));

    const fragMat = new THREE.ShaderMaterial({
      vertexShader: FRAG_VERT,
      fragmentShader: FRAG_FRAG,
      uniforms: { uOpacity: { value: 0 } },
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const frags = new THREE.InstancedMesh(fragGeo, fragMat, FRAG_COUNT);
    frags.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    frags.frustumCulled = false;
    frags.renderOrder = 4;
    frags.visible = false;
    world.add(frags);
    disposables.push(fragGeo, fragMat);

    interface FragParam {
      sx: number;
      sy: number;
      sz: number;
      radius: number;
      y0: number;
      angle: number;
      speed: number;
      spin: number;
      scale: number;
      phase: number;
    }
    const fragParams: FragParam[] = [];
    for (let i = 0; i < FRAG_COUNT; i++) {
      const src = defs[Math.floor(rnd() * defs.length)];
      fragParams.push({
        sx: src.x + (rnd() - 0.5) * src.w * 1.1,
        sy: src.y + (rnd() - 0.5) * src.h * 1.1,
        sz: src.z + (rnd() - 0.5) * 0.6,
        radius: rnd(),
        y0: rnd() * 2 - 1,
        angle: rnd() * Math.PI * 2,
        speed: 0.5 + rnd() * 1.3,
        spin: 0.6 + rnd() * 1.8,
        scale: 0.55 + rnd() * 0.95,
        phase: rnd() * Math.PI * 2,
      });
    }

    /* ---------------- scroll state ---------------- */
    let heroPRaw = 0;
    let finalePRaw = 0;
    let heroPSmooth = 0;
    let finalePSmooth = 0;
    let primed = false;
    let scrollVelTarget = 0;
    let scrollVel = 0;
    let velTimer = 0;
    let lastScrollY = window.scrollY;

    const pointer = { x: 0, y: 0 };
    const pointerWorld = new THREE.Vector2(99, 99);
    let aspect = window.innerWidth / Math.max(1, window.innerHeight);

    const applySize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      aspect = w / Math.max(1, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.75 : 2));
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      if (compact) {
        world.scale.setScalar(Math.min(1, aspect / 0.46));
      } else {
        world.scale.setScalar(Math.min(0.94, Math.max(0.55, aspect / 1.62)));
      }
    };
    applySize();

    /* ---------------- per-frame update ---------------- */
    const camTarget = { z: compact ? 12.5 : 10.6 };
    const tmpVec = new THREE.Vector3();
    const tmpPos = new THREE.Vector3();
    const tmpScale = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    const tmpEuler = new THREE.Euler();
    const tmpMatrix = new THREE.Matrix4();

    const updateStage = (time: number, dt: number) => {
      if (!primed) {
        heroPSmooth = heroPRaw;
        finalePSmooth = finalePRaw;
        primed = true;
      } else {
        heroPSmooth += (heroPRaw - heroPSmooth) * (1 - Math.exp(-dt * 14));
        finalePSmooth += (finalePRaw - finalePSmooth) * (1 - Math.exp(-dt * 14));
      }
      const heroP = heroPSmooth;
      const finaleP = finalePSmooth;
      const hp = heroP;
      const fp = finaleP;
      const introActive = hp < 0.985;
      const finaleActive = fp > 0.015 && fp < 0.985;

      const tornado = smoothstep(0.12, 0.42, heroP);
      const liquid = smoothstep(0.4, 0.58, heroP);
      const flat = smoothstep(0.62, 0.86, heroP);
      const kFollow = 1 - Math.exp(-dt * (6.5 + tornado * 7));

      /* pointer → world (plane at camera base distance) */
      const halfH = Math.tan(THREE.MathUtils.degToRad(21)) * (compact ? 12.5 : 10.6);
      pointerWorld.set(pointer.x * halfH * aspect, pointer.y * halfH);

      /* ---------- panels ---------- */
      panels.forEach((p) => {
        const i = p.index;
        let opacity = 0;
        const sp = tmpVec.set(p.def.x, p.def.y, p.def.z);
        let rotX = p.def.rx + Math.sin(time * 0.28 + p.phase) * 0.05;
        let rotY = p.def.ry + Math.sin(time * 0.24 + p.phase * 0.7) * 0.13;
        let rotZ = p.def.rz + Math.sin(time * 0.31 + p.phase) * 0.035;
        let scale = 1;

        if (introActive) {
          const energy = 1 + Math.abs(scrollVel) * 1.4;
          sp.x += (Math.sin(time * 0.42 + p.phase) * 0.13 + Math.sin(time * 0.19 + p.phase * 2.1) * 0.05) * energy;
          sp.y += Math.cos(time * 0.36 + p.phase * 1.3) * 0.16 * energy;
          sp.z += Math.sin(time * 0.27 + p.phase) * 0.11;

          // magnetic response near the cursor (desktop only)
          if (!compact && tornado < 0.6) {
            const dx = pointerWorld.x - sp.x;
            const dy = pointerWorld.y - sp.y;
            const dist = Math.hypot(dx, dy);
            const pull = Math.max(0, 1 - dist / 3.4) * 0.3 * (1 - tornado);
            sp.x += dx * pull;
            sp.y += dy * pull;
            rotY += dx * pull * 0.45;
            rotX -= dy * pull * 0.45;
          }

          // tornado: layered spiral with a clear central axis
          if (tornado > 0) {
            const dir = i % 2 === 0 ? 1 : -1;
            const angle = i * 2.399 + dir * tornado * (4.8 + i * 0.32) + time * 0.5 + scrollVel * 0.35;
            const yOrbit = -2.4 + ((i * 0.618) % 1) * 4.8 + Math.sin(tornado * 3.0 + i * 1.3) * 0.25;
            const cone = 0.42 + 0.58 * ((yOrbit + 2.4) / 4.8);
            const radius = (2.25 + 0.55 * Math.sin(i * 1.7)) * cone;
            const tx = Math.cos(angle) * radius;
            const ty = yOrbit;
            const tz = Math.sin(angle) * radius * 0.58;
            sp.set(lerp(sp.x, tx, tornado), lerp(sp.y, ty, tornado), lerp(sp.z, tz, tornado));
            rotX += tornado * Math.PI * 2.0 * (1 + i * 0.06) * dir;
            rotY += tornado * Math.PI * 2.8 * dir;
            rotZ += tornado * Math.PI * 2.2 * dir;
            scale *= 1 - 0.22 * tornado;
          }

          opacity = 1 - smoothstep(0.3, 0.5, heroP);
          const warp = Math.max(tornado * 0.7, liquid);
          p.frontMat.uniforms.uLiquid.value = warp;
          p.rimMat.uniforms.uLiquid.value = warp;
          const cursorOn = compact ? 0 : (1 - tornado) * (1 - smoothstep(0.22, 0.32, heroP));
          p.frontMat.uniforms.uCursor.value.copy(pointerWorld);
          p.rimMat.uniforms.uCursor.value.copy(pointerWorld);
          p.frontMat.uniforms.uCursorOn.value = cursorOn;
          p.rimMat.uniforms.uCursorOn.value = cursorOn;
        }

        p.cur.lerp(sp, kFollow);
        p.curRot.x += (rotX - p.curRot.x) * kFollow;
        p.curRot.y += (rotY - p.curRot.y) * kFollow;
        p.curRot.z += (rotZ - p.curRot.z) * kFollow;

        p.group.visible = opacity > 0.012;
        if (p.group.visible) {
          p.group.position.copy(p.cur);
          p.group.rotation.copy(p.curRot);
          p.group.scale.setScalar(scale);
          p.frontMat.uniforms.uOpacity.value = opacity;
          p.rimMat.uniforms.uOpacity.value = opacity * 0.45;
          p.frontMat.uniforms.uTime.value = time;
          p.rimMat.uniforms.uTime.value = time;
        }
      });

      /* ---------- liquid blob ---------- */
      let blobOpacity = 0;
      let blobX = 0;
      let blobY = 0;
      let blobZ = 0;
      let blobSX = 1;
      let blobSY = 1;
      let blobSZ = 1;
      let blobMelt = 1;
      let blobFlat = 0;
      let blobGlow = 0.6;

      if (introActive && heroP > 0.4) {
        const appear = smoothstep(0.4, 0.56, heroP);
        blobOpacity = appear * (1 - smoothstep(0.84, 0.96, heroP)) * 0.96;
        blobFlat = flat;
        const grow = 0.4 + 0.6 * appear;
        blobSX = lerp(1.05, 6.2, flat) * grow;
        blobSY = lerp(0.98, 0.15, flat) * grow;
        blobSZ = lerp(0.92, 0.14, flat) * grow;
        blobY = lerp(0, -1.25, flat);
        blobZ = -0.28;
        blobMelt = 1 - flat * 0.86;
        blobGlow = lerp(0.55, 1.0, flat);
      } else if (finaleActive) {
        const appear = smoothstep(0.44, 0.6, finaleP);
        const contract = smoothstep(0.55, 0.8, finaleP);
        blobOpacity = appear * (1 - smoothstep(0.76, 0.88, finaleP)) * 0.96;
        const s = lerp(1.85, 0.22, contract) * appear;
        blobSX = s;
        blobSY = s * lerp(1, 0.82, contract);
        blobSZ = s;
        blobMelt = 1 - contract * 0.3;
        blobGlow = 1;
      }

      blob.visible = blobOpacity > 0.012;
      if (blob.visible) {
        blob.position.set(blobX, blobY, blobZ);
        blob.scale.set(blobSX, blobSY, blobSZ);
        blobMat.uniforms.uTime.value = time;
        blobMat.uniforms.uMelt.value = blobMelt;
        blobMat.uniforms.uFlat.value = blobFlat;
        blobMat.uniforms.uGlow.value = blobGlow;
        blobMat.uniforms.uOpacity.value = blobOpacity;
      }

      /* ---------- glass fragments ---------- */
      const introFragO = introActive
        ? smoothstep(0.2, 0.32, heroP) * (1 - smoothstep(0.56, 0.72, heroP))
        : 0;
      const finaleFragO = finaleActive
        ? smoothstep(0.03, 0.12, finaleP) * (1 - smoothstep(0.62, 0.78, finaleP))
        : 0;
      const useFinale = finaleFragO > introFragO;
      const fragO = Math.max(introFragO, finaleFragO);
      fragMat.uniforms.uOpacity.value = fragO;
      frags.visible = fragO > 0.012;
      if (frags.visible) {
        const ft1 = smoothstep(0.18, 0.42, heroP);
        const ft2 = smoothstep(0.42, 0.68, heroP);
        const inward = smoothstep(0.08, 0.64, finaleP);
        const energy = 1 + Math.abs(scrollVel) * 0.9;

        for (let i = 0; i < FRAG_COUNT; i++) {
          const f = fragParams[i];
          const spin = time * f.spin * (useFinale ? 1.4 : 1) + f.phase;

          if (useFinale) {
            const radius = lerp(6.4 + f.radius * 2.2, 0.12, inward) * (compact ? 0.82 : 1);
            const angle = f.angle + finaleP * energy * (7.2 + f.speed * 3.0);
            tmpPos.set(
              Math.cos(angle) * radius * 1.12,
              lerp(f.y0 * 4.2, 0, inward) + Math.sin(finaleP * 8 + f.phase) * 0.28 * (1 - inward),
              Math.sin(angle) * radius * 0.5 - 0.3,
            );
            tmpScale.setScalar(f.scale * (0.85 + 0.45 * Math.sin(finaleP * Math.PI)));
          } else {
            const radius = (1.25 + f.radius * 1.85) * (1 - 0.94 * ft2) * (compact ? 0.82 : 1);
            const angle = f.angle + heroP * energy * (5.4 + f.speed * 2.4) * 1.9 + time * 0.28;
            const tx = Math.cos(angle) * radius;
            const ty = f.y0 * 2.7 * (1 - ft2);
            const tz = Math.sin(angle) * radius * 0.6;
            tmpPos.set(
              lerp(f.sx + Math.sin(angle * 0.7) * 0.2, tx, ft1),
              lerp(f.sy + Math.cos(time * 0.6 + f.phase) * 0.1, ty, ft1),
              lerp(f.sz, tz, ft1),
            );
            tmpScale.setScalar(f.scale);
          }

          tmpEuler.set(spin * 0.9, spin * 1.3, spin * 0.6);
          tmpQuat.setFromEuler(tmpEuler);
          tmpMatrix.compose(tmpPos, tmpQuat, tmpScale);
          frags.setMatrixAt(i, tmpMatrix);
        }
        frags.instanceMatrix.needsUpdate = true;
      }

      /* ---------- camera ---------- */
      let targetZ = compact ? 12.5 : 10.6;
      if (introActive) {
        targetZ = (compact ? 12.5 : 10.6) - 0.85 * tornado - 0.5 * flat;
      } else if (finaleActive) {
        targetZ = (compact ? 12.5 : 10.6) - 0.7 * smoothstep(0.05, 0.5, finaleP) + 0.6 * smoothstep(0.55, 0.85, finaleP);
      }
      camTarget.z = targetZ;
      const camK = 1 - Math.exp(-dt * 4.6);
      camera.position.z += (camTarget.z - camera.position.z) * camK;
      const track = compact ? 0.35 : 1;
      camera.position.x += (pointer.x * 0.3 * track - camera.position.x) * camK;
      camera.position.y += (pointer.y * 0.2 * track - camera.position.y) * camK;
      camera.lookAt(0, 0, 0);

      /* ---------- layer: in front of the hero, behind the page ---------- */
      const front =
        !reduced &&
        ((heroP < 0.66) || (finaleP > 0.015 && finaleP < 0.7));
      if (front !== lastFront) {
        lastFront = front;
        host.classList.toggle('is-front', front);
      }
    };

    /* ---------------- loop ---------------- */
    let lastFront: boolean | null = null;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      elapsed += dt;

      scrollVel += (scrollVelTarget - scrollVel) * Math.min(1, dt * 6);

      updateStage(elapsed, dt);
      renderer.render(scene, camera);
    };

    /* ---------------- events ---------------- */
    const onScroll = () => {
      const y = window.scrollY;
      scrollVelTarget = THREE.MathUtils.clamp((y - lastScrollY) * 0.018, -1, 1);
      lastScrollY = y;
      window.clearTimeout(velTimer);
      velTimer = window.setTimeout(() => {
        scrollVelTarget = 0;
      }, 90);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => {
      applySize();
      if (reduced) renderer.render(scene, camera);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);

    /* ---------------- reduced motion: static composition ---------------- */
    if (reduced) {
      heroPRaw = 0;
      finalePRaw = 0;
      updateStage(1.2, 1);
      // force everything to its resting place
      panels.forEach((p) => {
        p.cur.copy(p.base);
        p.group.position.copy(p.base);
      });
      updateStage(1.2, 1);
      renderer.render(scene, camera);
      const redrawAndRender = () => {
        bundle.redraw();
        renderer.render(scene, camera);
      };
      if (document.fonts?.ready) document.fonts.ready.then(redrawAndRender).catch(() => undefined);
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('resize', onResize);
        themeObs.disconnect();
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    }

    /* ---------------- scroll triggers: intro + finale ---------------- */
    const heroEl = document.getElementById('hero-stage');
    const finaleEl = document.getElementById('finale');
    const finaleHasScroll = !!finaleEl && finaleEl.offsetHeight > window.innerHeight * 1.2;
    heroPRaw = heroEl ? 0 : 1;

    const heroTrigger = heroEl
      ? ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            heroPRaw = self.progress;
          },
          onRefresh: (self) => {
            heroPRaw = self.progress;
          },
        })
      : null;

    const finaleTrigger = finaleEl && finaleHasScroll
      ? ScrollTrigger.create({
          trigger: finaleEl,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            finalePRaw = self.progress;
          },
          onRefresh: (self) => {
            finalePRaw = self.progress;
          },
        })
      : null;

    raf = requestAnimationFrame(tick);

    const refresh = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', refresh);
    const refreshTimer = window.setTimeout(refresh, 450);

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          bundle.redraw();
          ScrollTrigger.refresh();
        })
        .catch(() => undefined);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(velTimer);
      window.clearTimeout(refreshTimer);
      window.removeEventListener('load', refresh);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      heroTrigger?.kill();
      finaleTrigger?.kill();
      themeObs.disconnect();
      host.classList.remove('is-front');
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  const initialFront = typeof window !== 'undefined' && !prefersReducedMotion();

  return (
    <div ref={hostRef} className={`glass-stage${initialFront ? ' is-front' : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
