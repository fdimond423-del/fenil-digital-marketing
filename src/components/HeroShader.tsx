import { useEffect, useRef } from 'react';
import { useMotion } from '../motion/MotionContext';

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime;
varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

  // Sweeping solar-orange orbital arc inspired by FDM logo flare, tucked softly under copy
  float curveY = -0.32 + 0.32 * pow(p.x + 0.12, 2.0) + 0.035 * sin(p.x * 2.4 + uTime * 0.45);
  float dArc = abs(p.y - curveY);
  float arcCore = exp(-dArc * 26.0);
  float arcHalo = exp(-dArc * 5.5) * 0.48;

  // Secondary crossing light ribbon
  float curve2 = -0.38 + 0.16 * pow(p.x - 0.25, 2.0) - 0.02 * cos(p.x * 3.0 - uTime * 0.35);
  float dArc2 = abs(p.y - curve2);
  float arc2 = exp(-dArc2 * 14.0) * 0.45;

  // Interactive pointer warmth
  float distM = length(p - m);
  float pointerGlow = exp(-distM * 2.8) * 0.28;

  // Gentle reading-zone calm mask on the left so hero text keeps razor-sharp contrast
  float calmMask = mix(0.45, 1.0, smoothstep(0.12, 0.72, uv.x));

  vec3 col = vec3(0.024, 0.022, 0.031);
  vec3 ember = vec3(0.82, 0.24, 0.02);
  vec3 solar = vec3(1.0, 0.48, 0.02);
  vec3 hot = vec3(1.0, 0.78, 0.36);

  col += ember * (arcHalo + pointerGlow) * calmMask;
  col += solar * (arcCore * 0.78 + arc2) * calmMask;
  col += hot * pow(arcCore, 3.0) * 0.75 * calmMask;

  // Subtle temporal film grain to avoid banding
  float grain = (hash12(uv * uRes + fract(uTime) * 173.0) - 0.5) * 0.028;
  col = clamp(col + grain, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}`;

export function HeroShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionOn } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motionOn) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    let targetX = 0.65;
    let targetY = 0.35;
    let curX = targetX;
    let curY = targetY;
    let visible = true;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / Math.max(1, rect.width);
      targetY = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    };

    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    obs.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    const start = performance.now();
    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!visible || document.hidden) return;
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, curX, curY);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [motionOn]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
