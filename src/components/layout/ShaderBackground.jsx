import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

const SECTION_PHASE = {
  hero: 0.0,
  about: 0.16,
  services: 0.3,
  skills: 0.45,
  projects: 0.6,
  lab: 0.76,
  education: 0.85,
  experience: 0.92,
  contact: 1.0,
};

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform vec3 u_accent;
uniform vec3 u_accent2;
uniform vec3 u_bg;
uniform float u_phase;
uniform float u_light;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 st = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 mouse = (u_mouse - 0.5) * vec2(aspect, 1.0);

  float dist = length(st - mouse);
  float ripple = exp(-dist * 3.1) * 0.24;

  vec2 flow = st * (1.8 + u_phase * 0.9) + vec2(u_time * 0.07, -u_time * 0.05);
  float n1 = fbm(flow + ripple);
  float n2 = fbm(flow * 1.6 - vec2(u_time * 0.04, u_phase * 1.4));

  float blobA = smoothstep(0.32, 0.88, n1);
  float blobB = smoothstep(0.38, 0.92, n2);

  vec3 tint = mix(u_accent, u_accent2, clamp(blobB + u_phase * 0.35, 0.0, 1.0));
  float intensity = mix(0.24, 0.14, u_light);

  vec3 col = u_bg + tint * (blobA * intensity + ripple * 0.55);

  // Subtle circuit trace grid glow near mouse
  vec2 grid = abs(fract(st * 8.0) - 0.5);
  float line = smoothstep(0.47, 0.5, max(grid.x, grid.y));
  col += u_accent * line * (0.03 + ripple * 0.16);

  gl_FragColor = vec4(col, 1.0);
}
`;

function parseCssRgb(varName, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return fallback;
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    return parts.map((n) => n / 255);
  }
  return fallback;
}

/**
 * Full-viewport reactive shader background with automatic 2D canvas fallback on low-power/mobile.
 */
export function ShaderBackground() {
  const canvasRef = useRef(null);
  const { activeSection, theme, accent, graphics } = usePortfolio();
  const phaseRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    phaseRef.current = SECTION_PHASE[activeSection] ?? 0.2;
  }, [activeSection]);

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = {
        x: e.clientX / Math.max(window.innerWidth, 1),
        y: 1 - e.clientY / Math.max(window.innerHeight, 1),
      };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let raf = 0;
    let isDisposed = false;

    const run2DFallback = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return undefined;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener('resize', resize);

      let t = 0;
      const draw = () => {
        if (isDisposed) return;
        if (!document.hidden && !graphics.reducedMotion) {
          t += 0.01;
        }
        const [ar, ag, ab] = parseCssRgb('--accent-rgb', [0.13, 0.82, 0.93]).map((v) => Math.round(v * 255));
        const [br, bgc, bb] = parseCssRgb('--accent-2-rgb', [0.66, 0.33, 0.97]).map((v) => Math.round(v * 255));
        const [bgr, bgg, bgb] = parseCssRgb('--bg-rgb', [6, 9, 17]).map((v) => Math.round(v * 255));

        ctx.fillStyle = `rgb(${bgr},${bgg},${bgb})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const x1 = canvas.width * (0.28 + Math.sin(t + phaseRef.current * 2) * 0.12);
        const y1 = canvas.height * (0.3 + Math.cos(t * 0.8) * 0.1);
        const g1 = ctx.createRadialGradient(x1, y1, 20, x1, y1, canvas.width * 0.55);
        g1.addColorStop(0, `rgba(${ar},${ag},${ab}, ${theme === 'light' ? 0.12 : 0.18})`);
        g1.addColorStop(1, 'transparent');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const x2 = canvas.width * (0.75 + Math.cos(t * 0.7) * 0.1);
        const y2 = canvas.height * (0.68 + Math.sin(t * 0.6) * 0.1);
        const g2 = ctx.createRadialGradient(x2, y2, 20, x2, y2, canvas.width * 0.5);
        g2.addColorStop(0, `rgba(${br},${bgc},${bb}, ${theme === 'light' ? 0.1 : 0.15})`);
        g2.addColorStop(1, 'transparent');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (!graphics.reducedMotion) {
          raf = requestAnimationFrame(draw);
        }
      };
      draw();
      return () => {
        isDisposed = true;
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
      };
    };

    if (!graphics.use3D) {
      return run2DFallback();
    }

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) {
      return run2DFallback();
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return run2DFallback();

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return run2DFallback();

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uAccent = gl.getUniformLocation(prog, 'u_accent');
    const uAccent2 = gl.getUniformLocation(prog, 'u_accent2');
    const uBg = gl.getUniformLocation(prog, 'u_bg');
    const uPhase = gl.getUniformLocation(prog, 'u_phase');
    const uLight = gl.getUniformLocation(prog, 'u_light');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr * 0.75);
      canvas.height = Math.floor(window.innerHeight * dpr * 0.75);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let smoothPhase = phaseRef.current;
    const start = performance.now();

    const render = (now) => {
      if (isDisposed) return;
      if (!document.hidden) {
        smoothPhase += (phaseRef.current - smoothPhase) * 0.04;
        const c1 = parseCssRgb('--accent-rgb', [0.13, 0.82, 0.93]);
        const c2 = parseCssRgb('--accent-2-rgb', [0.66, 0.33, 0.97]);
        const bg = parseCssRgb('--bg-rgb', [0.024, 0.035, 0.067]);

        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform3fv(uAccent, c1);
        gl.uniform3fv(uAccent2, c2);
        gl.uniform3fv(uBg, bg);
        gl.uniform1f(uPhase, smoothPhase);
        gl.uniform1f(uLight, theme === 'light' ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [graphics.use3D, graphics.reducedMotion, theme, accent]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
