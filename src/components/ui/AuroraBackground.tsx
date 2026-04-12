import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Color, Triangle } from 'ogl';

const VERTEX = `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0, 1);
  }
`;

const FRAGMENT = `
  precision highp float;
  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    p.x *= uResolution.x / uResolution.y;

    float t = uTime * 0.15;
    
    // Parallax based on mouse
    vec2 m = (uMouse * 2.0 - 1.0) * 0.05;
    vec2 pMod = p + m;

    // Abstract Aurora patterns
    float noise1 = sin(pMod.x * 1.5 + t) * cos(pMod.y * 1.2 - t * 0.8);
    float noise2 = sin(pMod.y * 2.5 - t * 0.4) * cos(pMod.x * 2.0 + t * 0.6);
    
    vec3 col = uColor1;
    col = mix(col, uColor2, smoothstep(-0.8, 1.2, noise1));
    col = mix(col, uColor3, smoothstep(-1.2, 0.8, noise2));
    
    // Deeper shimmer
    float shimmer = 0.03 * sin(pMod.x * 8.0 + t * 2.0) * sin(pMod.y * 8.0 - t * 1.5);
    col += shimmer;
    
    // Dynamic Vignette affected by mouse
    float dist = length(p - m * 2.0);
    float vig = 1.0 - smoothstep(0.4, 1.8, dist);
    col *= vig;

    // Contrast boost
    col = pow(col, vec3(1.1));

    gl_FragColor = vec4(col, 0.45);
  }
`;

export const AuroraBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (!containerRef.current) return;

    const renderer = new Renderer({ alpha: true, premultipliedAlpha: false });
    const gl = renderer.gl;
    containerRef.current.appendChild(gl.canvas);

    const geometry = new Triangle(gl);

    const program = new Program(gl, {
      vertex: VERTEX,
      fragment: FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new Color("#020205") },
        uColor2: { value: new Color("#0033CC") },
        uColor3: { value: new Color("#1D4ED8") },
        uResolution: { value: [window.innerWidth, window.innerHeight] },
        uMouse: { value: [0.5, 0.5] },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    function resize() {
      renderer.setSize(window.innerWidth, window.innerHeight);
      program.uniforms.uResolution.value = [window.innerWidth, window.innerHeight];
    }

    function onMouseMove(e: MouseEvent) {
      targetMouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: 1.0 - (e.clientY / window.innerHeight)
      };
    }

    window.addEventListener('resize', resize, false);
    window.addEventListener('mousemove', onMouseMove, false);
    resize();

    let request: number;
    function update(t: number) {
      request = requestAnimationFrame(update);
      
      // Lerp mouse for smoothness
      mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;
      
      program.uniforms.uMouse.value = [mouseRef.current.x, mouseRef.current.y];
      program.uniforms.uTime.value = t * 0.001;
      
      renderer.render({ scene: mesh });
    }
    request = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(request);
      if (containerRef.current?.contains(gl.canvas)) {
        containerRef.current.removeChild(gl.canvas);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[-1] pointer-events-none opacity-60 mix-blend-screen overflow-hidden" 
    />
  );
};
