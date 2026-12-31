import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { useApp } from '../context/AppContext';

interface DisplacementPlaneProps {
  imageSrc: string;
  alt: string;
  className?: string;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform sampler2D uTexPrev;
  uniform sampler2D uTexNext;
  uniform float uProgress;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec2 uPrevSize;
  uniform vec2 uNextSize;

  vec2 coverUv(vec2 uv, vec2 planeRes, vec2 texRes) {
    float planeAspect = planeRes.x / max(1.0, planeRes.y);
    float texAspect = texRes.x / max(1.0, texRes.y);
    vec2 scale = vec2(1.0);
    if (planeAspect > texAspect) {
      scale.y = texAspect / planeAspect;
    } else {
      scale.x = planeAspect / texAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    float p = smoothstep(0.0, 1.0, uProgress);
    float wave = sin(vUv.y * 14.0 + p * 6.28318) * 0.032 * sin(p * 3.14159);
    float sweep = (vUv.x - 0.5) * 0.08 * sin(p * 3.14159);

    vec2 mouseShift = (uMouse - 0.5) * 0.014;
    vec2 uvPrev = coverUv(vUv + vec2(wave + sweep, -sweep * 0.5) + mouseShift, uResolution, uPrevSize);
    vec2 uvNext = coverUv(vUv - vec2(wave - sweep, sweep * 0.5) + mouseShift, uResolution, uNextSize);

    float rgbSplit = 0.012 * sin(p * 3.14159);
    vec4 prevColor = vec4(
      texture2D(uTexPrev, uvPrev + vec2(rgbSplit, 0.0)).r,
      texture2D(uTexPrev, uvPrev).g,
      texture2D(uTexPrev, uvPrev - vec2(rgbSplit, 0.0)).b,
      1.0
    );
    vec4 nextColor = vec4(
      texture2D(uTexNext, uvNext + vec2(rgbSplit, 0.0)).r,
      texture2D(uTexNext, uvNext).g,
      texture2D(uTexNext, uvNext - vec2(rgbSplit, 0.0)).b,
      1.0
    );

    vec4 col = mix(prevColor, nextColor, p);
    // Subtle architectural specular gleam across the glass during transition
    float sheen = smoothstep(0.18, 0.0, abs(vUv.x - p)) * sin(p * 3.14159) * 0.18;
    col.rgb += vec3(0.45, 0.62, 1.0) * sheen;
    gl_FragColor = col;
  }
`;

export const DisplacementPlane: React.FC<DisplacementPlaneProps> = ({
  imageSrc,
  alt,
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useApp();
  const [fallback, setFallback] = useState(false);

  const uniformsRef = useRef<{
    uTexPrev: { value: THREE.Texture | null };
    uTexNext: { value: THREE.Texture | null };
    uProgress: { value: number };
    uMouse: { value: THREE.Vector2 };
    uResolution: { value: THREE.Vector2 };
    uPrevSize: { value: THREE.Vector2 };
    uNextSize: { value: THREE.Vector2 };
  } | null>(null);

  const textureCacheRef = useRef<Map<string, THREE.Texture>>(new Map());
  const activeSrcRef = useRef<string>(imageSrc);

  useEffect(() => {
    if (reducedMotion) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth || 1, host.clientHeight || 1, false);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    const initTex = loader.load(activeSrcRef.current, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearFilter;
      const img = t.image as HTMLImageElement | undefined;
      if (img && uniformsRef.current) {
        uniformsRef.current.uPrevSize.value.set(img.width || 16, img.height || 10);
        uniformsRef.current.uNextSize.value.set(img.width || 16, img.height || 10);
      }
    });
    textureCacheRef.current.set(activeSrcRef.current, initTex);

    const uniforms = {
      uTexPrev: { value: initTex },
      uTexNext: { value: initTex },
      uProgress: { value: 1 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(host.clientWidth || 800, host.clientHeight || 500) },
      uPrevSize: { value: new THREE.Vector2(16, 10) },
      uNextSize: { value: new THREE.Vector2(16, 10) },
    };
    uniformsRef.current = uniforms;

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetMouse.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      targetMouse.y = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    };
    const onLeave = () => targetMouse.set(0.5, 0.5);
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const w = host.clientWidth || 1;
        const h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        uniforms.uResolution.value.set(w, h);
      });
    });
    ro.observe(host);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    let rafId = 0;
    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop);
      if (!inView || document.hidden) return;
      uniforms.uMouse.value.lerp(targetMouse, 0.08);
      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      geo.dispose();
      mat.dispose();
      textureCacheRef.current.forEach((t) => t.dispose());
      textureCacheRef.current.clear();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      uniformsRef.current = null;
    };
  }, [reducedMotion]);

  // Trigger smooth WebGL displacement transition whenever imageSrc changes
  useEffect(() => {
    if (reducedMotion || fallback || !uniformsRef.current) {
      activeSrcRef.current = imageSrc;
      return;
    }
    if (activeSrcRef.current === imageSrc) return;
    activeSrcRef.current = imageSrc;

    const uniforms = uniformsRef.current;
    const cache = textureCacheRef.current;

    const applyTransition = (nextTex: THREE.Texture) => {
      const img = nextTex.image as HTMLImageElement | undefined;
      uniforms.uTexPrev.value = uniforms.uTexNext.value;
      uniforms.uPrevSize.value.copy(uniforms.uNextSize.value);
      uniforms.uTexNext.value = nextTex;
      if (img) {
        uniforms.uNextSize.value.set(img.width || 16, img.height || 10);
      }
      uniforms.uProgress.value = 0;
      gsap.killTweensOf(uniforms.uProgress);
      gsap.to(uniforms.uProgress, {
        value: 1,
        duration: 0.78,
        ease: 'power3.inOut',
      });
    };

    const cached = cache.get(imageSrc);
    if (cached) {
      applyTransition(cached);
    } else {
      const loader = new THREE.TextureLoader();
      loader.load(imageSrc, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        cache.set(imageSrc, tex);
        if (activeSrcRef.current === imageSrc) {
          applyTransition(tex);
        }
      });
    }
  }, [imageSrc, reducedMotion, fallback]);

  if (reducedMotion || fallback) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={className}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      className={className}
      role="img"
      aria-label={alt}
      style={{ width: '100%', height: '100%', position: 'relative' }}
    />
  );
};
