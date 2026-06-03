'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Procedural full-bleed background.
 *
 * A single WebGL fragment shader renders a slow, flowing field of domain-warped
 * fractal noise in a purple→indigo→blue palette on near-black. Because it's
 * generated from a continuous time uniform there is no loop seam, and it's a
 * few KB of GLSL rather than a video file.
 *
 * It renders at a reduced internal resolution and is softly blurred + scrimmed
 * (see the wrapper), so the cost stays low and the foreground glass/text stay
 * legible. Honors `prefers-reduced-motion` by drawing a single static frame.
 */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
  float t = u_time * 0.04;

  // Two-stage domain warp for organic, flowing forms.
  vec2 q = vec2(
    fbm(uv * 1.4 + vec2(0.0, t)),
    fbm(uv * 1.4 + vec2(5.2, 1.3 - t))
  );
  vec2 r = vec2(
    fbm(uv * 1.4 + 4.0 * q + vec2(1.7, 9.2 + t)),
    fbm(uv * 1.4 + 4.0 * q + vec2(8.3, 2.8 - t))
  );
  float f = fbm(uv * 1.4 + 4.0 * r);

  // Palette: near-black base, deep indigo body, purple mids, blue highlights.
  vec3 col = mix(vec3(0.015, 0.0, 0.04), vec3(0.20, 0.05, 0.42), clamp(f * f * 1.6, 0.0, 1.0));
  col = mix(col, vec3(0.46, 0.20, 0.86), clamp(r.x * 0.85, 0.0, 1.0));
  col += vec3(0.10, 0.18, 0.60) * pow(clamp(q.y, 0.0, 1.0), 3.0);

  // Soft vignette + overall slight darken.
  float vig = smoothstep(1.25, 0.2, length(uv));
  col *= 0.55 + 0.45 * vig;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('Shader compile error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = (canvas.getContext('webgl', { antialias: false, alpha: false }) ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) return; // No WebGL — black <body> remains the fallback.

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Full-screen triangle.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');

    // Render at a reduced internal resolution — it's blurred anyway.
    const RENDER_SCALE = 0.5;
    const resize = () => {
      const w = Math.max(1, Math.floor(window.innerWidth * RENDER_SCALE));
      const h = Math.max(1, Math.floor(window.innerHeight * RENDER_SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    };

    if (reduceMotion) {
      gl.uniform1f(uTime, 12.0); // a pleasant static frame
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="fixed inset-0 -z-20 h-full w-full scale-110 blur-[6px]"
      />
      {/* Light dark scrim for legibility */}
      <div className="fixed inset-0 -z-10 bg-black/40" aria-hidden />
    </>
  );
}
