/* GLSL for the liquid-glass stage. One coherent physical language:
   frosted glass panels, fresnel ribbons, a viscous liquid blob and glass shards. */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v){
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

/* ------------------------------- glass card ------------------------------- */

export const PANEL_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const PANEL_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uMap;
uniform float uTime;
uniform float uOpacity;
uniform float uAccent;
uniform float uHasMap;
uniform float uLiquid;
uniform float uDark;
uniform vec2 uCursor;
uniform float uCursorOn;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying vec3 vWorldPos;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;

  // liquid surface wobble (only in the tornado / liquid stage)
  float wob = sin(p.y * 6.0 + uTime * 2.2) * cos(p.x * 5.0 - uTime * 1.4);
  vec2 warp = vec2(wob, -wob) * 0.024 * uLiquid;

  // cursor-driven refraction on nearby glass
  float md = 1.0 - smoothstep(0.0, 1.9, distance(vWorldPos.xy, uCursor.xy));
  warp += normalize(p + vec2(0.0001)) * md * 0.045 * uCursorOn;

  // No rest ripple: the outline stays pixel-exact at rest.
  vec2 pw = p + warp;

  float d = sdRoundBox(pw, vec2(1.0), 0.16);
  float aa = max(fwidth(d) * 1.1, 0.0025);
  float shape = 1.0 - smoothstep(-aa, aa, d);

  // soft drop shadow behind the card (separates it from the page)
  float ds = sdRoundBox(p - vec2(0.015, -0.055), vec2(1.0), 0.16);
  float shadow = 1.0 - smoothstep(-0.02, 0.16, ds);
  float shadowA = shadow * mix(0.18, 0.42, uDark) * (1.0 - shape);

  if (shape <= 0.001) {
    if (shadowA > 0.002) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, clamp(shadowA, 0.0, 1.0) * uOpacity);
    } else {
      discard;
    }
    return;
  }

  vec3 N = normalize(vNormalW);
  vec3 V = normalize(vViewDir);
  float fres = pow(1.0 - abs(dot(N, V)), 2.6);

  // glass body: light = cool grey glass, dark = dark grey glass
  vec3 lightBody = mix(vec3(0.67, 0.735, 0.765), vec3(0.88, 0.915, 0.925), smoothstep(0.0, 1.0, vUv.y));
  vec3 darkBody = mix(vec3(0.115, 0.125, 0.13), vec3(0.275, 0.295, 0.305), smoothstep(0.0, 1.0, vUv.y));
  vec3 glass = mix(lightBody, darkBody, uDark);

  float sweepPos = sin(uTime * 0.55 + vUv.y * 2.2) * 0.55;
  float sweep = 1.0 - smoothstep(0.0, 0.30, abs(pw.x * 0.62 + pw.y * 0.38 - sweepPos - 0.15));
  glass += sweep * mix(0.10, 0.035, uDark);
  glass += vec3(0.55, 0.66, 0.72) * fres * mix(0.18, 0.10, uDark);

  // lime signature inside the rim
  float rimBand = smoothstep(0.16, 0.03, abs(d + 0.10));
  glass = mix(glass, vec3(0.874, 1.0, 0.271), uAccent * rimBand * mix(0.34, 0.22, uDark));

  float baseA = mix(0.72, 0.82, uDark) + rimBand * 0.12 + fres * 0.10;
  vec3 col = glass;
  float alpha = baseA;

  // content texture (ink on transparent) over the glass body
  if (uHasMap > 0.5) {
    vec2 tuv = (p * 0.5 + 0.5) + warp * 0.25;
    vec4 tex = texture2D(uMap, clamp(tuv, 0.0, 1.0));
    if (tex.a > 0.004) {
      col = mix(col, tex.rgb, tex.a);
      alpha = max(alpha, tex.a * 0.98);
    }
  }

  // Frozen, razor-sharp edge: outer hairline + inner highlight line
  float outer = smoothstep(-0.034 - aa, -0.034 + aa, d) * (1.0 - smoothstep(-0.006 - aa, -0.006 + aa, d));
  float inner = smoothstep(-0.088 - aa, -0.088 + aa, d) * (1.0 - smoothstep(-0.062 - aa, -0.062 + aa, d));

  vec3 outerCol = mix(vec3(0.045, 0.06, 0.07), vec3(1.0), uDark);
  outerCol = mix(outerCol, vec3(0.874, 1.0, 0.271), uDark * uAccent * 0.3);
  col = mix(col, outerCol, outer * 0.95);
  alpha = max(alpha, outer * 0.97);

  vec3 innerCol = vec3(1.0);
  innerCol = mix(innerCol, vec3(0.874, 1.0, 0.271), uAccent * mix(0.15, 0.28, uDark));
  col = mix(col, innerCol, inner * mix(0.9, 0.62, uDark));
  alpha = max(alpha, inner * mix(0.92, 0.74, uDark));

  // soft yellow glow pooling at the bottom of the card
  col += vec3(0.874, 1.0, 0.271) * uAccent * mix(0.08, 0.05, uDark) * smoothstep(0.2, -1.0, p.y);

  float outA = clamp(clamp(alpha, 0.0, 1.0) * shape + shadowA, 0.0, 1.0);
  gl_FragColor = vec4(col, outA * uOpacity);
}
`;

/* ------------------------------ glass ribbon ------------------------------ */

export const RIBBON_VERT = /* glsl */ `
varying vec3 vNormalW;
varying vec3 vViewDir;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const RIBBON_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
uniform float uAccent;
uniform float uTime;
varying vec3 vNormalW;
varying vec3 vViewDir;
void main() {
  vec3 n = normalize(vNormalW);
  vec3 v = normalize(vViewDir);
  float fres = pow(1.0 - abs(dot(n, v)), 2.1);
  vec3 l = normalize(vec3(0.35, 0.8, 0.55));
  float spec = pow(max(dot(reflect(-v, n), l), 0.0), 46.0);
  vec3 col = mix(vec3(0.90, 0.94, 0.96), vec3(1.0), fres);
  col = mix(col, vec3(0.874, 1.0, 0.271), uAccent * (0.35 + 0.4 * sin(uTime * 0.4 + vNormalW.x * 2.0) * 0.5 + 0.2));
  col += spec * vec3(1.0, 1.0, 0.96);
  float a = (0.07 + fres * 0.5 + spec * 0.55) * uOpacity;
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
}
`;

/* ------------------------------- liquid blob ------------------------------ */

export const BLOB_VERT = /* glsl */ `
uniform float uTime;
uniform float uMelt;
uniform float uFlat;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying vec3 vWorldPos;
varying float vNoise;
${NOISE}
void main() {
  vec3 p = position;
  float n1 = snoise(p * 1.55 + vec3(0.0, uTime * 0.32, uTime * 0.12));
  float n2 = snoise(p * 3.2 - vec3(uTime * 0.24, 0.0, uTime * 0.18));
  float amp = mix(0.33, 0.035, uFlat) * uMelt;
  p += normal * (n1 * 0.78 + n2 * 0.22) * amp;
  vNoise = n1;
  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorldPos = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const BLOB_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uGlow;
uniform float uOpacity;
uniform float uFlat;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying vec3 vWorldPos;
varying float vNoise;
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(vViewDir);
  float fres = pow(1.0 - abs(dot(N, V)), 2.3);
  vec3 L = normalize(vec3(0.35, 0.9, 0.55));
  float spec = pow(max(dot(reflect(-V, N), L), 0.0), 34.0);

  float flow = sin(vWorldPos.x * 0.85 + uTime * 1.05 + vNoise * 3.2) * 0.5 + 0.5;
  vec3 deep = mix(vec3(0.80, 0.90, 0.94), vec3(0.87, 0.93, 0.95), flow);
  vec3 col = mix(deep, vec3(1.0), clamp(fres * 0.95 + flow * 0.12, 0.0, 1.0));

  float yellowMask = (0.16 + 0.42 * flow) * uGlow * (1.0 - uFlat * 0.55);
  col = mix(col, vec3(0.874, 1.0, 0.271), clamp(yellowMask, 0.0, 0.62));
  col += vec3(0.874, 1.0, 0.271) * fres * 0.4 * uGlow;
  col += spec * 0.9;

  float a = 0.22 + fres * 0.6 + spec * 0.45 + uGlow * 0.07 + uFlat * 0.12;
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.96) * uOpacity);
}
`;

/* --------------------------- glass solid (3D) ----------------------------- */

export const SOLID_VERT = /* glsl */ `
varying vec3 vNormalW;
varying vec3 vViewDir;
varying vec3 vWorldPos;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const SOLID_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform float uOpacity;
uniform float uAccent;
uniform float uDark;
varying vec3 vNormalW;
varying vec3 vViewDir;
varying vec3 vWorldPos;
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(vViewDir);
  float fres = pow(1.0 - abs(dot(N, V)), 2.1);
  vec3 L = normalize(vec3(0.35, 0.85, 0.55));
  float spec = pow(max(dot(reflect(-V, N), L), 0.0), 42.0);
  float flow = sin(vWorldPos.x * 1.3 + vWorldPos.y * 1.1 + uTime * 0.7) * 0.5 + 0.5;
  vec3 body = mix(vec3(0.56, 0.64, 0.67), vec3(0.20, 0.22, 0.23), uDark);
  vec3 col = mix(body, vec3(1.0), clamp(fres * 0.95 + spec * 0.8, 0.0, 1.0));
  col = mix(col, vec3(0.874, 1.0, 0.271), uAccent * (0.18 + flow * 0.42));
  col += spec * 0.9;
  float a = mix(0.28, 0.44, uDark) + fres * 0.58 + spec * 0.45;
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0) * uOpacity);
}
`;

/* ----------------------------- glass fragments ---------------------------- */

export const FRAG_VERT = /* glsl */ `
attribute float aTint;
varying float vFres;
varying float vTint;
void main() {
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  vec3 n = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal);
  vFres = pow(1.0 - abs(n.z), 2.0);
  vTint = aTint;
  gl_Position = projectionMatrix * mv;
}
`;

export const FRAG_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
varying float vFres;
varying float vTint;
void main() {
  vec3 col = mix(vec3(0.93, 0.97, 0.99), vec3(0.874, 1.0, 0.271), vTint);
  float a = (0.26 + vFres * 0.58) * uOpacity;
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
}
`;
