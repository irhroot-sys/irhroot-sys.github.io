// A small WebGL lens for the homepage photograph: one pass over the real
// photo, no 3D library. It renders
//   · lens blur with depth — a 40-tap disc (Vogel spiral) whose radius grows
//     with distance from a focus plane, highlights weighted so bright points
//     bloom into soft bokeh discs, as a real lens defocuses;
//   · a low key light raking across the yard, strongest on bright surfaces;
//   · exposure rising from a pre-dawn navy to daylight, vignette and grain;
//   · the site's photo grade, finished with a filmic curve: soft highlight
//     roll-off, cool shadows, warm highlights;
//   · scroll depth: the lens loses focus and dims as the hero leaves.
// It draws only when asked (render()), never in a loop of its own.

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uCover;
uniform float uPosX;
uniform float uZoom;
uniform float uBlur;
uniform float uFocus;
uniform float uDawn;
uniform float uLight;
uniform float uLightX;
uniform float uVignette;
uniform float uGrain;
uniform float uSeed;
uniform float uFilm;
uniform float uScrollBlur;
uniform float uScrollDim;
varying vec2 vUv;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

vec2 toTex(vec2 uv) {
  vec2 zoomed = (uv - 0.5) / uZoom + 0.5;
  vec2 offset = vec2((1.0 - uCover.x) * uPosX, (1.0 - uCover.y) * 0.5);
  return zoomed * uCover + offset;
}
vec3 tap(vec2 uv) {
  return texture2D(uTex, clamp(toTex(uv), vec2(0.0005), vec2(0.9995))).rgb;
}

void main() {
  float depth = clamp(abs(vUv.y - uFocus) * 1.7, 0.0, 1.0);
  float b = clamp(uBlur + uScrollBlur, 0.0, 1.0);
  float radius = b * (4.0 + 24.0 * depth) + b * b * 16.0;
  vec3 col;
  if (radius < 0.35) {
    col = tap(vUv);
  } else {
    vec3 acc = vec3(0.0);
    float total = 0.0;
    for (int i = 0; i < 40; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / 40.0);
      float a = fi * 2.39996323;
      vec3 s = tap(vUv + vec2(cos(a), sin(a)) * r * radius / uRes);
      float w = 1.0 + 6.0 * pow(dot(s, LUMA), 5.0);
      acc += s * w;
      total += w;
    }
    col = acc / total;
  }

  // Key light: a low sun raking across the yard, catching bright surfaces.
  float lx = vUv.x - uLightX;
  // Weighted to walls and ground; the sky only catches a trace of it.
  float beam = exp(-lx * lx / 0.05) * uLight * mix(0.15, 1.0, smoothstep(0.3, 0.62, vUv.y));
  col += beam * vec3(1.0, 0.94, 0.84) * (0.08 + 0.55 * smoothstep(0.35, 0.92, dot(col, LUMA)));

  // Pre-dawn: lifted into the brand's navy and held low, then released.
  vec3 night = col * vec3(0.42, 0.55, 0.78) * 0.55 + vec3(0.02, 0.06, 0.12);
  col = mix(col, night, uDawn);

  // The site's photo grade: saturate(.8) contrast(1.05) brightness(.96).
  float g = dot(col, LUMA);
  col = mix(vec3(g), col, 0.8);
  col = (col - 0.5) * 1.05 + 0.5;
  col *= 0.96;

  // Filmic finish, in linear light: an ACES-style curve deepens the shadows,
  // keeps the midtones and rolls the highlights off softly; then a touch of
  // saturation, cool shadows and warm highlights.
  vec3 lin = pow(max(col, 0.0), vec3(2.2)) * 1.0;
  vec3 aces = clamp((lin * (2.51 * lin + 0.03)) / (lin * (2.43 * lin + 0.59) + 0.14), 0.0, 1.0);
  vec3 curve = pow(aces, vec3(1.0 / 2.2));
  float tone = dot(curve, LUMA);
  curve = mix(vec3(tone), curve, 1.3);
  curve *= mix(vec3(0.98, 0.995, 1.03), vec3(1.025, 1.0, 0.97), smoothstep(0.2, 0.85, tone));
  col = mix(col, curve, uFilm);
  col *= 1.0 - uScrollDim;

  vec2 q = vUv - 0.5;
  q.x *= uRes.x / uRes.y * 0.5;
  col *= 1.0 - uVignette * smoothstep(0.2, 0.9, length(q) * 1.25);

  float n = fract(sin(dot(vUv * uRes + uSeed, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  col += n * uGrain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || "shader");
  return shader;
}

// Software GL (no graphics chip: headless browsers, some low-end devices)
// would run the 40-tap lens on the CPU; the CSS focus pull is the better
// experience there.
function isSoftwareRenderer(gl) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(renderer));
}

// Returns null when WebGL is unavailable or software-only; the caller keeps
// the <img> and its CSS focus pull. `source` is a decoded ImageBitmap (or
// the <img>), `aspect` the photograph's width / height.
export function createHeroLens(stage, source, aspect, { allowSoftware = false } = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = "hero-gl";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false, powerPreference: "high-performance" });
  if (!gl || (!allowSoftware && isSoftwareRenderer(gl))) {
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  }

  let program;
  try {
    program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("link");
  } catch {
    return null;
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
  } catch {
    return null;
  }

  const names = ["uRes", "uCover", "uPosX", "uZoom", "uBlur", "uFocus", "uDawn", "uLight", "uLightX", "uVignette", "uGrain", "uSeed", "uFilm", "uScrollBlur", "uScrollDim"];
  const loc = Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]));

  // Animated by GSAP; read on every render.
  const state = { posX: 0.5, zoom: 1, blur: 0, focus: 0.55, dawn: 0, light: 0, lightX: -0.3, vignette: 0.18, grain: 0.014, seed: 0, film: 1, scrollBlur: 0, scrollDim: 0 };
  const imageAspect = aspect;
  let width = 0;
  let height = 0;

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    width = Math.max(1, Math.round(rect.width * dpr));
    height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
  };

  const render = () => {
    if (gl.isContextLost()) return;
    const canvasAspect = width / height;
    const cover = canvasAspect > imageAspect ? [1, imageAspect / canvasAspect] : [canvasAspect / imageAspect, 1];
    gl.uniform2f(loc.uRes, width, height);
    gl.uniform2f(loc.uCover, cover[0], cover[1]);
    gl.uniform1f(loc.uPosX, state.posX);
    gl.uniform1f(loc.uZoom, state.zoom);
    gl.uniform1f(loc.uBlur, state.blur);
    gl.uniform1f(loc.uFocus, state.focus);
    gl.uniform1f(loc.uDawn, state.dawn);
    gl.uniform1f(loc.uLight, state.light);
    gl.uniform1f(loc.uLightX, state.lightX);
    gl.uniform1f(loc.uVignette, state.vignette);
    gl.uniform1f(loc.uGrain, state.grain);
    gl.uniform1f(loc.uSeed, state.seed);
    gl.uniform1f(loc.uFilm, state.film);
    gl.uniform1f(loc.uScrollBlur, state.scrollBlur);
    gl.uniform1f(loc.uScrollDim, state.scrollDim);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  resize();
  stage.appendChild(canvas);

  return {
    state,
    canvas,
    resize,
    render,
    destroy() {
      canvas.remove();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
