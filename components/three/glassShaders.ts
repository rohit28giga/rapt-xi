/* GLSL for the liquid-glass stage. One coherent physical language:
   frosted glass panels that refract a blurred backdrop, floating glass
   fragments and a viscous liquid blob. */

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
uniform sampler2D uBackdrop;
uniform vec2 uResolution;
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

const vec3 LIME = vec3(0.874, 1.0, 0.271);

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  // the quad is 25% larger than the card so the glow and shadow have room
  vec2 qp = (vUv - 0.5) * 2.0;
  vec2 p = qp * 1.25;
  float aspect = uResolution.x / max(uResolution.y, 1.0);

  // liquid surface wobble (only in the tornado / liquid stage)
  float wob = sin(p.y * 6.0 + uTime * 2.2) * cos(p.x * 5.0 - uTime * 1.4);
  vec2 warp = vec2(wob, -wob) * 0.024 * uLiquid;

  // cursor-driven refraction on nearby glass
  float md = 1.0 - smoothstep(0.0, 1.9, distance(vWorldPos.xy, uCursor.xy));
  warp += normalize(p + vec2(0.0001)) * md * 0.045 * uCursorOn;

  vec2 pw = p + warp;

  float d = sdRoundBox(pw, vec2(1.0), 0.2);
  float aa = max(fwidth(d) * 1.1, 0.0025);
  float shape = 1.0 - smoothstep(-aa, aa, d);

  // lighting side: top-left lit, bottom-right shaded
  vec2 nd = normalize(pw + vec2(0.0001));
  float side = clamp(0.5 + 0.5 * dot(nd, normalize(vec2(-0.55, 0.85))), 0.0, 1.0);

  // fade everything out before the square quad edge so no corner is ever visible
  float guard = 1.0 - smoothstep(1.05, 1.23, max(abs(p.x), abs(p.y)));

  // outside the card: soft drop shadow + glowing halo
  float ds = sdRoundBox(p - vec2(0.015, -0.06), vec2(1.0), 0.2);
  float shadow = 1.0 - smoothstep(-0.02, 0.22, ds);
  float shadowA = shadow * mix(0.16, 0.52, uDark) * guard;
  float halo = 1.0 - smoothstep(0.0, 0.3, d);
  vec3 haloCol = mix(vec3(1.0), LIME, mix(0.5, 0.16, uDark) * uAccent);
  float haloA = halo * mix(0.62, 0.5, uDark) * (0.45 + 0.55 * side) * (0.5 + 0.5 * uAccent) * guard;

  if (shape <= 0.001) {
    float sa = shadowA * (1.0 - halo * 0.45);
    float a = sa + haloA;
    if (a <= 0.002) discard;
    vec3 c = (haloCol * haloA) / max(a, 1e-3);
    gl_FragColor = vec4(c, clamp(a, 0.0, 1.0) * uOpacity);
    return;
  }

  // Real frosted glass: sample the blurred page behind the card and bend it.
  vec2 suv = gl_FragCoord.xy / uResolution;
  float edgeNear = smoothstep(-0.5, 0.0, d);
  vec2 refr = nd * vec2(1.0 / aspect, 1.0) * (0.010 + edgeNear * 0.016);
  refr += warp * vec2(1.0 / aspect, 1.0) * 0.3;
  vec3 back = texture2D(uBackdrop, clamp(suv + refr, 0.0, 1.0)).rgb;

  // milky glass body (light) / smoky glass body (dark)
  vec3 lightBody = mix(vec3(0.86, 0.89, 0.89), vec3(0.98, 0.985, 0.98), smoothstep(0.0, 1.0, vUv.y));
  vec3 darkBody = mix(vec3(0.155, 0.170, 0.165), vec3(0.355, 0.375, 0.365), smoothstep(0.0, 1.0, vUv.y));
  vec3 tint = mix(lightBody, darkBody, uDark);
  float milk = mix(0.62, 0.78, uDark);
  vec3 glass = mix(back, tint, milk);

  // thicker, brighter glass toward the edges
  float bev = smoothstep(-0.15, 0.0, d);
  vec3 bevCol = mix(vec3(1.0), vec3(0.52, 0.57, 0.55), uDark);
  glass = mix(glass, bevCol, bev * mix(0.30, 0.18, uDark) * (0.35 + 0.65 * side));

  // gentle moving sheen
  float sweepPos = sin(uTime * 0.5 + vUv.y * 2.2) * 0.55;
  float sweep = 1.0 - smoothstep(0.0, 0.32, abs(pw.x * 0.62 + pw.y * 0.38 - sweepPos - 0.15));
  glass += sweep * mix(0.07, 0.025, uDark);
  glass += vec3(0.72, 0.80, 0.82) * pow(1.0 - abs(dot(normalize(vNormalW), normalize(vViewDir))), 2.6) * mix(0.10, 0.05, uDark);

  // lime reflections pooling along the lower rim
  float limeZone = smoothstep(-0.55, 0.0, d) * clamp(0.5 - 0.5 * nd.y, 0.0, 1.0);
  glass = mix(glass, LIME, uAccent * limeZone * mix(0.36, 0.22, uDark));

  vec3 col = glass;
  float alpha = mix(0.92, 0.95, uDark);

  // content (ink on transparent) sits crisp on top of the glass
  if (uHasMap > 0.5) {
    vec2 tuv = (p * 0.5 + 0.5) + warp * 0.25;
    vec4 tex = texture2D(uMap, clamp(tuv, 0.0, 1.0));
    if (tex.a > 0.004) {
      col = mix(col, tex.rgb, tex.a);
      alpha = max(alpha, tex.a * 0.99);
    }
  }

  // razor-sharp thick rim: bright outer edge line + soft inner hairline
  float outerLine = smoothstep(-0.052, -0.036, d);
  float innerHair = smoothstep(-0.15, -0.128, d) * (1.0 - smoothstep(-0.10, -0.078, d));
  vec3 edgeCol = vec3(1.0);
  col = mix(col, edgeCol, clamp(outerLine * (0.78 + 0.22 * side) * mix(0.98, 0.95, uDark), 0.0, 1.0));
  col = mix(col, edgeCol, innerHair * mix(0.6, 0.4, uDark) * (0.35 + 0.65 * side));

  float outA = clamp(alpha * shape + (1.0 - shape) * (shadowA * 0.5 + haloA), 0.0, 1.0);
  gl_FragColor = vec4(col, outA * uOpacity);
}
`;

/* ------------------------------ fullscreen quad --------------------------- */

export const QUAD_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const BLUR_FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(uTex, vUv).rgb * 0.227027;
  c += texture2D(uTex, vUv + uDir * 1.384615).rgb * 0.316216;
  c += texture2D(uTex, vUv - uDir * 1.384615).rgb * 0.316216;
  c += texture2D(uTex, vUv + uDir * 3.230769).rgb * 0.070270;
  c += texture2D(uTex, vUv - uDir * 3.230769).rgb * 0.070270;
  gl_FragColor = vec4(c, 1.0);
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
/* Instanced rounded glass pieces floating in the background. */

export const FRAG_VERT = /* glsl */ `
attribute float aTint;
varying vec2 vUv;
varying vec2 vSize;
varying float vTint;
varying float vSoft;
varying float vFade;
void main() {
  vUv = uv;
  vTint = aTint;
  vSize = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
  float tz = instanceMatrix[3].z;
  vSoft = smoothstep(-2.4, 2.4, tz) * 0.75;
  vFade = mix(1.0, 0.55, smoothstep(-2.4, 2.4, tz));
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}
`;

export const FRAG_FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
uniform float uDark;
varying vec2 vUv;
varying vec2 vSize;
varying float vTint;
varying float vSoft;
varying float vFade;

const vec3 LIME = vec3(0.874, 1.0, 0.271);

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  // work in local world units so pills and rounded squares keep true proportions
  vec2 hb = vSize * 0.5;
  vec2 p = (vUv - 0.5) * vSize;
  float m = min(hb.x, hb.y);
  float rad = m * 0.62;
  float d = sdRoundBox(p, hb - 0.012, rad);
  float aa = max(fwidth(d) * 1.2, 0.004) + vSoft * 0.03;
  float shape = 1.0 - smoothstep(-aa, aa, d);

  // frosted body
  // fade halo before the square quad edge so no sharp corner is visible
  vec2 qn = abs(p) / max(hb - 0.012, vec2(1e-3));
  float guard = 1.0 - smoothstep(0.86, 0.995, max(qn.x, qn.y));
  float ty = clamp(p.y / max(hb.y, 1e-3), -1.0, 1.0);
  vec3 lightBody = mix(vec3(0.95, 0.97, 0.97), vec3(0.76, 0.80, 0.80), ty * 0.5 + 0.5);
  vec3 darkBody = mix(vec3(0.26, 0.30, 0.29), vec3(0.46, 0.50, 0.48), ty * 0.5 + 0.5);
  vec3 body = mix(lightBody, darkBody, uDark);
  body = mix(body, mix(LIME, vec3(0.66, 0.74, 0.34), uDark), vTint * 0.8);
  float bodyA = mix(mix(0.56, 0.62, vTint), mix(0.52, 0.58, vTint), uDark);

  // lit top-left rim + bright glass edge line
  float rim = smoothstep(-m * 0.85, -m * 0.25, d) * (1.0 - smoothstep(-0.01, 0.004, d));
  float line = smoothstep(-0.032, -0.012, d);
  vec2 pn = p / max(length(p), 1e-3);
  float lit = clamp(0.55 + 0.45 * (-pn.x * 0.35 + pn.y * 0.65), 0.0, 1.0);
  vec3 rimCol = mix(vec3(1.0), LIME, vTint * 0.65);
  vec3 col = mix(body, rimCol, clamp(rim * (0.45 + 0.55 * lit), 0.0, 1.0));
  // soft shaded edge on the unlit side so light-mode pieces read on pale grey
  col = mix(col, mix(vec3(0.60, 0.65, 0.64), vec3(0.44, 0.48, 0.46), uDark), (1.0 - lit) * rim * mix(0.42, 0.22, uDark));
  col = mix(col, rimCol, clamp(line * (0.7 + 0.3 * lit), 0.0, 1.0));
  float a = shape * max(bodyA, max(rim * 0.9 * (0.45 + 0.55 * lit), line * 0.96));

  // white / lime halo
  float halo = (1.0 - smoothstep(0.0, m * 1.8, d)) * (1.0 - shape);
  vec3 haloCol = mix(vec3(1.0), LIME, vTint * 0.85);
  float haloA = halo * mix(0.16, 0.24, vTint) * mix(1.0, 0.5, uDark) * guard;

  float outA = clamp(a + haloA, 0.0, 1.0);
  vec3 outC = mix(haloCol, col, a / max(outA, 1e-3));
  gl_FragColor = vec4(outC, outA * vFade * uOpacity);
}
`;
