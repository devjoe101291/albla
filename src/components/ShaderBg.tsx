import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ShaderBgProps {
  className?: string;
}

export const ShaderBg: React.FC<ShaderBgProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId: number;
    let renderer: THREE.WebGLRenderer;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const width = container.clientWidth || 300;
      const height = container.clientHeight || 150;
      renderer.setSize(width, height);

      container.appendChild(renderer.domElement);

      const geometry = new THREE.PlaneGeometry(2, 2);

      const vertexShader = `
        varying vec2 v_texCoord;
        void main() {
          v_texCoord = uv;
          gl_Position = vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        precision highp float;
        uniform float u_time;
        uniform vec2 u_resolution;
        varying vec2 v_texCoord;

        void main() {
          vec2 uv = v_texCoord;
          
          float noise = sin(uv.x * 8.0 + u_time * 0.8) * cos(uv.y * 8.0 + u_time * 0.8) * 0.12;
          
          vec3 color1 = vec3(0.04, 0.39, 1.0); // Primary #0A63FF
          vec3 color2 = vec3(0.53, 0.33, 0.94); // Secondary Purple #8455EF
          vec3 color3 = vec3(0.96, 0.97, 0.98); // Light surface
          
          float mixFactor = uv.x + noise;
          vec3 finalColor = mix(color1, color2, mixFactor);
          finalColor = mix(finalColor, color3, uv.y * 0.7);
          
          float pulse = (sin(u_time * 1.5) + 1.0) * 0.05;
          finalColor += color2 * pulse;
          
          gl_FragColor = vec4(finalColor, 0.18);
        }
      `;

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          u_time: { value: 0 },
          u_resolution: { value: new THREE.Vector2(width, height) },
        },
        transparent: true,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h);
        material.uniforms.u_resolution.value.set(w, h);
      };

      window.addEventListener('resize', handleResize);

      const startTime = Date.now();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        material.uniforms.u_time.value = (Date.now() - startTime) * 0.001;
        renderer.render(scene, camera);
      };

      // Check motion preference
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (!prefersReducedMotion.matches) {
        animate();
      } else {
        renderer.render(scene, camera);
      }

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', handleResize);
        if (container && renderer.domElement) {
          container.removeChild(renderer.domElement);
        }
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    } catch (err) {
      console.warn("Shader initialization fallback:", err);
    }
  }, []);

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 z-0 opacity-30 pointer-events-none rounded-2xl overflow-hidden ${className}`}
    />
  );
};
