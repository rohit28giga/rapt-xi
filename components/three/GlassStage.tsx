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
  QUAD_VERT,
  BLUR_FRAG,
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
  order: number;
}

/* Desktop composition mirrors the approved 1600x900 hero references. */
const DESKTOP_PANELS: PanelDef[] = [
  { key: 'gst', w: 2.45, h: 1.84, x: -4.44, y: 1.22, z: 1.1, rz: 0.08, rx: 0.05, ry: 0.22, accent: 0.24, order: 3 },
  { key: 'tds', w: 2.63, h: 0.72, x: -4.56, y: -1.3, z: 1.25, rz: -0.04, rx: -0.05, ry: 0.26, accent: 0.3, order: 4 },
  { key: 'schedule', w: 2.39, h: 1.91, x: -0.37, y: 1.86, z: 0.3, rz: 0.11, rx: 0.06, ry: -0.16, accent: 0.22, order: 1 },
  { key: 'chart', w: 2.53, h: 1.62, x: 4.12, y: 1.5, z: 0.8, rz: 0.06, rx: 0.04, ry: -0.22, accent: 0.26, order: 1 },
  { key: 'form3cd', w: 2.47, h: 1.59, x: 4.78, y: -0.64, z: 1.0, rz: -0.07, rx: -0.05, ry: -0.2, accent: 0.16, order: 2 },
  { key: 'figures', w: 2.38, h: 1.56, x: 3.02, y: -2.32, z: 1.4, rz: 0.08, rx: -0.07, ry: -0.18, accent: 0.34, order: 5 },
  { key: 'ledger', w: 2.03, h: 1.41, x: -2.44, y: -2.68, z: 0.6, rz: -0.09, rx: 0.05, ry: 0.2, accent: 0.1, order: 6 },
];

/* Compact layout: fewer objects, closer to the wordmark. */
const COMPACT_PANELS: PanelDef[] = [
  { key: 'gst', w: 1.7, h: 1.276, x: -1.12, y: 1.82, z: 0.6, rz: 0.07, rx: 0.05, ry: 0.2, accent: 0.24, order: 3 },
  { key: 'chart', w: 1.65, h: 1.057, x: 1.22, y: 2.98, z: 0.3, rz: 0.06, rx: 0.04, ry: -0.2, accent: 0.26, order: 1 },
  { key: 'form3cd', w: 1.5, h: 0.967, x: -0.35, y: 3.55, z: 0.0, rz: -0.06, rx: 0.04, ry: 0.08, accent: 0.16, order: 2 },
  { key: 'schedule', w: 1.4, h: 1.12, x: -0.35, y: -3.45, z: 0.35, rz: 0.08, rx: -0.05, ry: -0.14, accent: 0.22, order: 1 },
  { key: 'tds', w: 2.3, h: 0.629, x: -0.88, y: -2.08, z: 0.8, rz: -0.03, rx: -0.04, ry: 0.24, accent: 0.3, order: 4 },
  { key: 'figures', w: 1.55, h: 1.017, x: 1.18, y: -2.62, z: 1.0, rz: 0.06, rx: -0.05, ry: -0.18, accent: 0.34, order: 5 },
];

/* Small floating glass pieces in the background (rounded rects + capsules). */
interface FragDef {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  rz: number;
  tint: number;
}

const DESKTOP_FRAGMENTS: FragDef[] = [
  { x: -5.71, y: 3.08, z: -0.5, w: 0.62, h: 0.18, rz: -0.55, tint: 0 },
  { x: -6.42, y: 2.43, z: 0.8, w: 0.46, h: 0.17, rz: -0.5, tint: 1 },
  { x: -6.31, y: -0.02, z: -0.8, w: 0.64, h: 0.42, rz: 0.12, tint: 0 },
  { x: -1.25, y: 2.09, z: 0.2, w: 0.33, h: 0.13, rz: -0.6, tint: 0 },
  { x: 2.55, y: 2.74, z: -0.3, w: 0.46, h: 0.16, rz: -0.35, tint: 0 },
  { x: 5.85, y: 2.83, z: 0.4, w: 0.62, h: 0.18, rz: -0.4, tint: 0 },
  { x: 5.87, y: 1.51, z: -0.6, w: 0.3, h: 0.12, rz: 0.25, tint: 0 },
  { x: -1.09, y: 2.42, z: 0.0, w: 0.28, h: 0.11, rz: -0.5, tint: 0 },
  { x: 1.53, y: 1.04, z: 0.5, w: 0.29, h: 0.11, rz: 0.35, tint: 0 },
  { x: 3.29, y: 3.28, z: -1.0, w: 0.31, h: 0.12, rz: 0.3, tint: 0 },
  { x: -6.49, y: -1.36, z: 0.3, w: 0.32, h: 0.12, rz: -0.3, tint: 0 },
  { x: -5.18, y: -2.66, z: 0.2, w: 0.64, h: 0.44, rz: -0.15, tint: 1 },
  { x: -1.0, y: -1.62, z: -1.2, w: 0.39, h: 0.15, rz: 0.65, tint: 0 },
  { x: 0.51, y: -2.04, z: 0.3, w: 0.43, h: 0.14, rz: -0.5, tint: 0 },
  { x: 0.89, y: -2.51, z: 0.6, w: 0.37, h: 0.13, rz: -0.35, tint: 1 },
  { x: 4.64, y: -2.04, z: -0.4, w: 0.46, h: 0.16, rz: -0.3, tint: 0 },
  { x: 5.4, y: -2.55, z: 0.5, w: 0.32, h: 0.12, rz: -0.6, tint: 0 },
  { x: 4.51, y: -0.94, z: -0.7, w: 0.37, h: 0.13, rz: 0.5, tint: 0 },
  { x: 6.12, y: -0.17, z: 0.2, w: 0.3, h: 0.12, rz: 0.2, tint: 0 },
  { x: 1.19, y: -0.77, z: -0.9, w: 0.31, h: 0.12, rz: -0.35, tint: 0 },
  { x: -5.93, y: 1.19, z: -0.3, w: 0.25, h: 0.1, rz: 0.3, tint: 0 },
  { x: 4.16, y: 3.15, z: -0.6, w: 0.34, h: 0.13, rz: 0.35, tint: 0 },
];

const COMPACT_FRAGMENTS: FragDef[] = [
  { x: -1.75, y: 3.9, z: -0.5, w: 0.5, h: 0.16, rz: -0.5, tint: 0 },
  { x: 1.7, y: 3.5, z: 0.4, w: 0.42, h: 0.14, rz: 0.4, tint: 1 },
  { x: -1.6, y: 1.9, z: 0.2, w: 0.32, h: 0.12, rz: 0.3, tint: 0 },
  { x: 1.8, y: 0.9, z: -0.4, w: 0.4, h: 0.14, rz: -0.3, tint: 0 },
  { x: -1.85, y: -0.6, z: 0.5, w: 0.36, h: 0.13, rz: 0.5, tint: 0 },
  { x: 1.75, y: -1.2, z: -0.2, w: 0.5, h: 0.16, rz: 0.35, tint: 1 },
  { x: -0.9, y: 4.9, z: 0.0, w: 0.34, h: 0.12, rz: -0.4, tint: 0 },
  { x: 1.1, y: 4.7, z: -0.8, w: 0.46, h: 0.15, rz: 0.5, tint: 0 },
  { x: -1.5, y: -4.6, z: 0.3, w: 0.48, h: 0.16, rz: -0.3, tint: 0 },
  { x: 1.65, y: -4.3, z: -0.5, w: 0.36, h: 0.12, rz: 0.45, tint: 1 },
  { x: 0.6, y: -5.0, z: 0.1, w: 0.32, h: 0.12, rz: -0.5, tint: 0 },
  { x: -1.9, y: 2.9, z: -0.9, w: 0.3, h: 0.11, rz: 0.2, tint: 0 },
  { x: 1.6, y: 2.4, z: 0.6, w: 0.34, h: 0.12, rz: -0.3, tint: 0 },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const BG_LIGHT = new THREE.Color(0xeff1f0);
const BG_DARK = new THREE.Color(0x161a18);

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
    const fragDefs = compact ? COMPACT_FRAGMENTS : DESKTOP_FRAGMENTS;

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
    (Object.keys(bundle.textures) as TextureKey[]).forEach((k) => disposables.push(bundle.textures[k]));
    (Object.keys(bundle.darkTextures) as TextureKey[]).forEach((k) => disposables.push(bundle.darkTextures[k]));

    const planeGeo = new THREE.PlaneGeometry(1, 1);
    disposables.push(planeGeo);

    let darkMode = document.documentElement.dataset.theme === 'dark';

    /* ---------------- backdrop blur pipeline ---------------- */
    const rtOpts: THREE.RenderTargetOptions = {
      depthBuffer: false,
      stencilBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    };
    const rtA = new THREE.WebGLRenderTarget(2, 2, rtOpts);
    const rtB = new THREE.WebGLRenderTarget(2, 2, rtOpts);
    const rtC = new THREE.WebGLRenderTarget(2, 2, rtOpts);
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadCam = new THREE.Camera();
    const blurMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: BLUR_FRAG,
      uniforms: { uTex: { value: null }, uDir: { value: new THREE.Vector2() } },
      depthTest: false,
      depthWrite: false,
    });
    const quadScene = new THREE.Scene();
    quadScene.add(new THREE.Mesh(quadGeo, blurMat));
    disposables.push(rtA, rtB, rtC, quadGeo, blurMat);
    let rtW = 2;
    let rtH = 2;

    /* ---------------- panels ---------------- */
    interface PanelRT {
      def: PanelDef;
      group: THREE.Group;
      frontMat: THREE.ShaderMaterial;
      base: THREE.Vector3;
      cur: THREE.Vector3;
      curRot: THREE.Euler;
      phase: number;
      index: number;
    }

    const panels: PanelRT[] = defs.map((def, index) => {
      const group = new THREE.Group();
      // remove perspective magnification from the base position so every card
      // lands on its reference screen fraction regardless of its depth
      const zc = (10.6 - def.z) / 10.6;

      const frontMat = new THREE.ShaderMaterial({
        vertexShader: PANEL_VERT,
        fragmentShader: PANEL_FRAG,
        uniforms: {
          uMap: { value: bundle.textures[def.key] },
          uBackdrop: { value: rtC.texture },
          uResolution: { value: new THREE.Vector2(1, 1) },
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
      disposables.push(frontMat);

      const front = new THREE.Mesh(planeGeo, frontMat);
      // 25% larger quad: the shader maps the card to the centre and uses the
      // margin for the glow and drop shadow
      front.scale.set(def.w * 1.25, def.h * 1.25, 1);
      front.renderOrder = 10 + def.order;

      group.add(front);
      world.add(group);

      return {
        def,
        group,
        frontMat,
        base: new THREE.Vector3(def.x * zc, def.y * zc, def.z),
        cur: new THREE.Vector3(def.x * zc, def.y * zc, def.z),
        curRot: new THREE.Euler(def.rx, def.ry, def.rz),
        phase: index * 1.37 + 0.4,
        index,
      };
    });

    /* ---------------- theme: glass + card content swap ---------------- */
    let fragMat: THREE.ShaderMaterial | null = null;
    const applyTheme = () => {
      const set = darkMode ? bundle.darkTextures : bundle.textures;
      const dk = darkMode ? 1 : 0;
      panels.forEach((p) => {
        p.frontMat.uniforms.uMap.value = set[p.def.key];
        p.frontMat.uniforms.uDark.value = dk;
      });
      if (fragMat) fragMat.uniforms.uDark.value = dk;
    };
    const themeObs = new MutationObserver(() => {
      darkMode = document.documentElement.dataset.theme === 'dark';
      applyTheme();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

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
    blob.renderOrder = 5;
    blob.visible = false;
    blob.frustumCulled = false;
    world.add(blob);
    disposables.push(blobGeo, blobMat);

    /* ---------------- glass fragments ---------------- */
    const FRAG_COUNT = fragDefs.length;
    const fragGeo = new THREE.PlaneGeometry(1, 1);
    const tintArray = new Float32Array(FRAG_COUNT);
    for (let i = 0; i < FRAG_COUNT; i++) tintArray[i] = fragDefs[i].tint;
    fragGeo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tintArray, 1));

    fragMat = new THREE.ShaderMaterial({
      vertexShader: FRAG_VERT,
      fragmentShader: FRAG_FRAG,
      uniforms: { uOpacity: { value: 1 }, uDark: { value: darkMode ? 1 : 0 } },
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    applyTheme();
    const frags = new THREE.InstancedMesh(fragGeo, fragMat, FRAG_COUNT);
    frags.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    frags.frustumCulled = false;
    frags.renderOrder = 1;
    frags.layers.set(1); // backdrop pass + main pass
    world.add(frags);
    disposables.push(fragGeo, fragMat);

    interface FragParam {
      phase: number;
      radius: number;
      y0: number;
      angle: number;
      speed: number;
      spin: number;
    }
    const fragParams: FragParam[] = fragDefs.map((_, i) => ({
      phase: i * 1.618 + 0.3,
      radius: (i * 0.618) % 1,
      y0: ((i % 7) / 3.5) - 1,
      angle: i * 2.399,
      speed: 0.5 + ((i * 7) % 5) / 5,
      spin: 0.6 + ((i * 3) % 7) / 7,
    }));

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
      const pr = Math.min(window.devicePixelRatio || 1, compact ? 1.75 : 2);
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      if (compact) {
        world.scale.setScalar(Math.min(1, aspect / 0.46));
      } else {
        world.scale.setScalar(Math.min(0.94, Math.max(0.55, aspect / 1.62)));
      }
      rtW = Math.max(2, Math.floor(w * pr * 0.5));
      rtH = Math.max(2, Math.floor(h * pr * 0.5));
      rtA.setSize(rtW, rtH);
      rtB.setSize(rtW, rtH);
      rtC.setSize(rtW, rtH);
      panels.forEach((p) => p.frontMat.uniforms.uResolution.value.set(w * pr, h * pr));
    };
    applySize();

    /* ---------------- render: backdrop blur + main frame ---------------- */
    let lastFront: boolean | null = null;

    const renderAll = () => {
      // 1. background layer (fragments) into a half-res target
      renderer.setClearColor(darkMode ? BG_DARK : BG_LIGHT, 1);
      camera.layers.set(1);
      renderer.setRenderTarget(rtA);
      renderer.render(scene, camera);

      // 2. separable gaussian blur
      blurMat.uniforms.uTex.value = rtA.texture;
      blurMat.uniforms.uDir.value.set(1.5 / rtW, 0);
      renderer.setRenderTarget(rtB);
      renderer.render(quadScene, quadCam);
      blurMat.uniforms.uTex.value = rtB.texture;
      blurMat.uniforms.uDir.value.set(0, 1.5 / rtH);
      renderer.setRenderTarget(rtC);
      renderer.render(quadScene, quadCam);

      // 3. visible frame: fragments + liquid + refracting glass cards
      renderer.setRenderTarget(null);
      renderer.setClearColor(0x000000, 0);
      camera.layers.set(0);
      camera.layers.enable(1);
      renderer.render(scene, camera);
    };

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
      // keep the horizontal composition tied to viewport width (design aspect 16:9)
      const xk = compact ? 1 : aspect / 1.7778;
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
        const sp = tmpVec.set(p.base.x * xk, p.base.y, p.def.z);
        let rotX = p.def.rx + Math.sin(time * 0.28 + p.phase) * 0.045;
        let rotY = p.def.ry + Math.sin(time * 0.24 + p.phase * 0.7) * 0.11;
        let rotZ = p.def.rz + Math.sin(time * 0.31 + p.phase) * 0.03;
        let scale = 1;

        if (introActive) {
          const energy = 1 + Math.abs(scrollVel) * 1.4;
          sp.x += (Math.sin(time * 0.42 + p.phase) * 0.11 + Math.sin(time * 0.19 + p.phase * 2.1) * 0.04) * energy;
          sp.y += Math.cos(time * 0.36 + p.phase * 1.3) * 0.14 * energy;
          sp.z += Math.sin(time * 0.27 + p.phase) * 0.1;

          // magnetic response near the cursor (desktop only)
          if (!compact && tornado < 0.6) {
            const dx = pointerWorld.x - sp.x;
            const dy = pointerWorld.y - sp.y;
            const dist = Math.hypot(dx, dy);
            const pull = Math.max(0, 1 - dist / 3.4) * 0.24 * (1 - tornado);
            sp.x += dx * pull;
            sp.y += dy * pull;
            rotY += dx * pull * 0.4;
            rotX -= dy * pull * 0.4;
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
          const cursorOn = compact ? 0 : (1 - tornado) * (1 - smoothstep(0.22, 0.32, heroP));
          p.frontMat.uniforms.uCursor.value.copy(pointerWorld);
          p.frontMat.uniforms.uCursorOn.value = cursorOn;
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
          p.frontMat.uniforms.uTime.value = time;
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
      const introFragO = introActive ? 1 - smoothstep(0.5, 0.7, heroP) : 0;
      const finaleFragO = finaleActive
        ? smoothstep(0.03, 0.12, finaleP) * (1 - smoothstep(0.62, 0.78, finaleP))
        : 0;
      const useFinale = finaleFragO > introFragO;
      const fragO = Math.max(introFragO, finaleFragO);
      if (fragMat) fragMat.uniforms.uOpacity.value = fragO;
      frags.visible = fragO > 0.012;
      if (frags.visible) {
        const ft1 = smoothstep(0.18, 0.42, heroP);
        const ft2 = smoothstep(0.42, 0.68, heroP);
        const inward = smoothstep(0.08, 0.64, finaleP);
        const energy = 1 + Math.abs(scrollVel) * 0.9;

        for (let i = 0; i < FRAG_COUNT; i++) {
          const f = fragDefs[i];
          const fp2 = fragParams[i];
          const dir = i % 2 === 0 ? 1 : -1;

          if (useFinale) {
            const radius = lerp(6.4 + fp2.radius * 2.2, 0.12, inward) * (compact ? 0.82 : 1);
            const angle = fp2.angle + finaleP * energy * (7.2 + fp2.speed * 3.0);
            tmpPos.set(
              Math.cos(angle) * radius * 1.12,
              lerp(fp2.y0 * 4.2, 0, inward) + Math.sin(finaleP * 8 + fp2.phase) * 0.28 * (1 - inward),
              Math.sin(angle) * radius * 0.5 - 0.3,
            );
            const s = 0.85 + 0.45 * Math.sin(finaleP * Math.PI);
            tmpScale.set(f.w * s, f.h * s, 1);
            tmpEuler.set(
              time * fp2.spin * 0.9 + fp2.phase,
              time * fp2.spin * 1.3 + fp2.phase,
              f.rz + time * fp2.spin * 0.6,
            );
          } else {
            // independent rest drift: slow vertical bob, horizontal sway, gentle tilt
            const driftX = f.x * xk + Math.sin(time * 0.23 + fp2.phase) * 0.12 + Math.sin(time * 0.11 + fp2.phase * 2.2) * 0.04;
            const driftY = f.y + Math.cos(time * 0.19 + fp2.phase * 1.3) * 0.17;
            const driftZ = f.z + Math.sin(time * 0.15 + fp2.phase * 0.7) * 0.18;

            const radius = (1.6 + fp2.radius * 2.1) * (1 - 0.95 * ft2) * (compact ? 0.8 : 1);
            const angle = fp2.angle + heroP * energy * (5.0 + fp2.speed * 2.2) * 1.7 + time * 0.3;
            const tx = Math.cos(angle) * radius * xk;
            const ty = fp2.y0 * 3.0 * (1 - ft2);
            const tz = Math.sin(angle) * radius * 0.6;

            tmpPos.set(
              lerp(driftX, tx, ft1),
              lerp(driftY, ty, ft1),
              lerp(driftZ, tz, ft1),
            );
            tmpScale.set(f.w, f.h, 1);
            tmpEuler.set(
              Math.sin(time * 0.17 + fp2.phase * 0.9) * 0.12 + ft1 * heroP * energy * 2.4 * dir,
              Math.cos(time * 0.14 + fp2.phase * 1.1) * 0.2 + ft1 * heroP * energy * 3.1 * dir,
              f.rz + Math.sin(time * 0.21 + fp2.phase * 1.6) * 0.07 + ft1 * heroP * energy * 2.6 * dir,
            );
          }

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
      renderAll();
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
      if (reduced) {
        updateStage(1.2, 1);
        renderAll();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);

    /* ---------------- reduced motion: static composition ---------------- */
    if (reduced) {
      heroPRaw = 0;
      finalePRaw = 0;
      updateStage(1.2, 1);
      panels.forEach((p) => {
        p.cur.copy(p.base);
        p.group.position.copy(p.base);
      });
      updateStage(1.2, 1);
      renderAll();
      const redrawAndRender = () => {
        bundle.redraw();
        renderAll();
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
