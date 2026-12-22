import React, { useEffect, useRef, useState } from 'react';

export default function TopographicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scrollOpacity, setScrollOpacity] = useState(0);

  useEffect(() => {
    let lastOpacity = -1;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      
      let opacity = 1;

      // 1. Smooth fade out towards the top header/hero (from 0px to 450px)
      if (scrollY < 450) {
        opacity = scrollY / 450;
      } 
      // 2. Smooth fade out towards the bottom footer (last 550px of page height)
      else if (maxScroll - scrollY < 550) {
        const distanceToBottom = maxScroll - scrollY;
        opacity = Math.max(0, distanceToBottom / 550);
      }

      // Round to 2 decimal places to throttle unnecessary state-triggered React re-renders
      const roundedOpacity = Math.round(opacity * 100) / 100;

      if (roundedOpacity !== lastOpacity) {
        lastOpacity = roundedOpacity;
        setScrollOpacity(roundedOpacity);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once initially to trigger state evaluation
    handleScroll();

    // Re-check periodically in case layout size changes dynamically (e.g., lazily loaded content)
    const interval = setInterval(handleScroll, 500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Detect mobile / low power status
    const isMobileDevice = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldStaticRender = prefersReducedMotion;

    // Synchronize drawing buffer with client sizing, using clamped DPI for maximum performance
    const syncSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      
      // Limit DPI to 1.5 on desktop, 1.0 on mobile to prevent extreme pixel load on 4K/Retina displays
      const dpr = isMobileDevice ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5);
      const targetWidth = Math.floor(w * dpr);
      const targetHeight = Math.floor(h * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (shouldStaticRender) {
        triggerRender(15000); // redraw single static snapshot on resize
      }
    });
    resizeObserver.observe(canvas);
    syncSize();

    const gl = canvas.getContext('webgl', { 
      alpha: true, 
      depth: false, 
      antialias: false,
      powerPreference: "low-power" // tell the browser to prefer integrated graphics
    }) || canvas.getContext('experimental-webgl', { 
      alpha: true, 
      depth: false, 
      antialias: false,
      powerPreference: "low-power" 
    }) as WebGLRenderingContext | null;
    
    if (!gl) return;

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      varying vec2 v_texCoord;

      #define PI 3.14159265359

      // Simple noise for topographic feel
      float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
      }

      float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }

      void main() {
          vec2 uv = v_texCoord;
          vec2 centered_uv = (uv - 0.5) * 2.0;
          centered_uv.x *= u_resolution.x / u_resolution.y;
          
          // Subtle rotation
          float angle = u_time * 0.06;
          mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
          vec2 rot_uv = rot * centered_uv;

          // Geographic grid lines
          float grid = 0.0;
          grid += smoothstep(0.485, 0.5, abs(sin(centered_uv.x * 12.0 + u_time * 0.08)));
          grid += smoothstep(0.485, 0.5, abs(sin(centered_uv.y * 12.0)));
          
          // Topographic contours
          float n = noise(rot_uv * 2.5 + u_time * 0.06);
          float contours = fract(n * 8.0);
          contours = smoothstep(0.0, 0.1, contours) * smoothstep(0.2, 0.1, contours);
          
          // Base colors from Ahmed's elegant theme
          vec3 bg = vec3(0.015, 0.027, 0.043); // #04070b / #03070c approximate
          vec3 accent = vec3(0.0, 0.95, 0.65); // Vibrant GIS green/cyan #00f2a5
          
          float mask = smoothstep(1.3, 0.1, length(centered_uv));
          
          vec3 color = mix(bg, accent * 0.12, grid * mask);
          color = mix(color, accent * 0.35, contours * mask);
          
          // Pulsing geo-markers (simulating satellite beacon / field target)
          float marker = smoothstep(0.015, 0.0, length(centered_uv - vec2(0.45, 0.25)));
          marker += smoothstep(0.015, 0.0, length(centered_uv - vec2(-0.5, -0.3)));
          marker += smoothstep(0.012, 0.0, length(centered_uv - vec2(0.1, -0.45)));
          
          float pulse = 0.4 + 0.6 * sin(u_time * 1.5);
          color += accent * marker * pulse;

          gl_FragColor = vec4(color, 1.0);
      }
    `;

    const compileShader = (type: number, src: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compilation error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const finalProg = gl.createProgram();
    if (!finalProg) return;
    const s1 = compileShader(gl.VERTEX_SHADER, vs);
    const s2 = compileShader(gl.FRAGMENT_SHADER, fs);
    if (!s1 || !s2) return;
    gl.attachShader(finalProg, s1);
    gl.attachShader(finalProg, s2);
    gl.linkProgram(finalProg);
    if (!gl.getProgramParameter(finalProg, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(finalProg));
      return;
    }
    gl.useProgram(finalProg);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(finalProg, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(finalProg, 'u_time');
    const uRes = gl.getUniformLocation(finalProg, 'u_resolution');
    const uMouse = gl.getUniformLocation(finalProg, 'u_mouse');

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const triggerRender = (t: number) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    let animFrameId: number;
    const render = (t: number) => {
      triggerRender(t);
      animFrameId = requestAnimationFrame(render);
    };

    // Performance enhancement: static rendering for mobile and low-performance mode
    if (shouldStaticRender) {
      triggerRender(15000); // Render a beautiful, static snapshot
    } else {
      // Start dynamic mouse tracking and full animation loops
      const handleMouseMove = (event: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width && rect.height) {
          const nx = (event.clientX - rect.left) / rect.width;
          const ny = 1.0 - (event.clientY - rect.top) / rect.height;
          mouse.x = nx * canvas.width;
          mouse.y = ny * canvas.height;
        }
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      animFrameId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(animFrameId);
        resizeObserver.disconnect();
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 w-full h-full -z-10 bg-transparent transition-opacity duration-500 ease-out pointer-events-none"
      style={{ opacity: scrollOpacity }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none"
      />
      {/* Black layer/overlay to dim the topographic lines and maximize readability */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />
    </div>
  );
}
