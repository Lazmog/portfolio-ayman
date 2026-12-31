import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createMonogramRig } from './monogramGeometry';
import { useApp } from '../context/AppContext';

interface MonogramStageProps {
  mode: 'hero' | 'contact';
  className?: string;
}

function easeOutExpo(x: number): number {
  return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export const MonogramStage: React.FC<MonogramStageProps> = ({ mode, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme, architectMode, reducedMotion, sceneStateRef, setCursor, resetCursor } = useApp();
  const [webglFailed, setWebglFailed] = useState(false);

  const themeRef = useRef(theme);
  const archRef = useRef(architectMode);
  const reducedRef = useRef(reducedMotion);

  themeRef.current = theme;
  archRef.current = architectMode;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const isSmallScreen = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = themeRef.current === 'dark' ? 1.25 : 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth || 1, container.clientHeight || 1, false);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 1) / Math.max(1, container.clientHeight || 1),
      0.1,
      60
    );
    camera.position.set(0, 0, mode === 'hero' ? 8.2 : 8.8);

    // Studio procedural reflections (zero external HDRI fetch!)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // Sculptural lighting rig
    const ambient = new THREE.AmbientLight('#c8d4f0', 0.45);
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
    keyLight.position.set(5.5, 6.5, 7.0);

    const rimBlue = new THREE.PointLight('#395bff', 18, 22, 1.4);
    rimBlue.position.set(-4.2, -2.5, 4.0);

    const sweepLight = new THREE.PointLight('#729bff', 16, 18, 1.5);
    sweepLight.position.set(-6, 2.5, 5.2);

    const backLight = new THREE.DirectionalLight('#729bff', 1.2);
    backLight.position.set(-4, 3, -6);

    scene.add(ambient, keyLight, rimBlue, sweepLight, backLight);

    const rig = createMonogramRig(themeRef.current);
    scene.add(rig.root);

    // Subtle floating metallic dust / calibration vertices (architectural, not generic snow)
    const particleCount = isSmallScreen ? 32 : 56;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.2;
    }
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const ptsMat = new THREE.PointsMaterial({
      color: '#729bff',
      size: 0.032,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    const calibrationNodes = new THREE.Points(ptsGeo, ptsMat);
    scene.add(calibrationNodes);

    // Pointer + Drag interaction with spring inertia
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    const drag = {
      active: false,
      startX: 0,
      startY: 0,
      rotY: 0,
      rotX: 0,
      velY: 0,
      velX: 0,
    };

    const onWindowMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.targetX = nx;
      pointer.targetY = ny;

      if (drag.active) {
        const dx = (e.clientX - drag.startX) * 0.008;
        const dy = (e.clientY - drag.startY) * 0.008;
        drag.velY = dx - drag.rotY;
        drag.velX = dy - drag.rotX;
        drag.rotY = Math.max(-1.3, Math.min(1.3, dx));
        drag.rotX = Math.max(-0.85, Math.min(0.85, dy));
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      drag.active = true;
      drag.startX = e.clientX - drag.rotY / 0.008;
      drag.startY = e.clientY - drag.rotX / 0.008;
      container.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = () => {
      drag.active = false;
    };

    window.addEventListener('pointermove', onWindowMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    // Responsive ResizeObserver (RAF-debounced to prevent ResizeObserver loop warnings)
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const w = container.clientWidth || 1;
        const h = container.clientHeight || 1;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      });
    });
    ro.observe(container);

    // Pause when offscreen or hidden tab
    let inView = true;
    let tabVisible = !document.hidden;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onVisibility = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    let rafId = 0;
    const clock = new THREE.Clock();
    const tmpPos = new THREE.Vector3();
    let lastTheme = themeRef.current;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || !tabVisible) return;

      const t = clock.getElapsedTime();
      const state = sceneStateRef.current;
      const isArch = archRef.current;
      const isDark = themeRef.current === 'dark';
      const isReduced = reducedRef.current;

      // Sync theme materials smoothly when changed
      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        renderer.toneMappingExposure = isDark ? 1.25 : 1.05;
        rig.materials.chrome.color.set(isDark ? '#eef2fa' : '#252c3a');
        rig.materials.chrome.roughness = isDark ? 0.12 : 0.18;
        rig.materials.chrome.envMapIntensity = isDark ? 1.85 : 1.35;
        rig.materials.brushed.color.set(isDark ? '#9ea7b8' : '#4a5364');
        rig.materials.cobalt.color.set(isDark ? '#395bff' : '#2747e8');
        rig.materials.cobalt.emissiveIntensity = isDark ? 0.42 : 0.18;
        rig.materials.ringMat.color.set(isDark ? '#729bff' : '#2747e8');
      }

      // Architect wireframe toggle
      rig.materials.chrome.wireframe = isArch;
      rig.materials.brushed.wireframe = isArch;
      rig.materials.cobalt.wireframe = isArch;
      rig.materials.edgeMat.opacity = isArch ? 0.85 : isDark ? 0.1 : 0.14;
      rig.materials.ringMat.opacity = isArch ? 0.55 : isDark ? 0.18 : 0.22;

      // Pointer inertia & drag spring-back
      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;
      if (!drag.active) {
        drag.rotY *= 0.93;
        drag.rotX *= 0.93;
      }

      const introT = mode === 'hero' ? easeOutExpo(Math.min(1, Math.max(0, state.introProgress))) : 1;
      const exitT =
        mode === 'hero'
          ? easeInOutCubic(Math.min(1, Math.max(0, state.heroExitProgress)))
          : easeInOutCubic(1 - Math.min(1, Math.max(0, state.contactEnterProgress)));

      // Piece-by-piece assembly / scroll disassembly
      for (let i = 0; i < rig.pieces.length; i++) {
        const p = rig.pieces[i];
        const pieceDelay = i * 0.055;
        const localIntro =
          mode === 'hero'
            ? easeOutExpo(Math.min(1, Math.max(0, (state.introProgress - pieceDelay) / (1 - pieceDelay))))
            : 1;

        // First interpolate from introPos -> assembledPos
        tmpPos.lerpVectors(p.introPos, p.assembledPos, localIntro);

        // Then interpolate toward explodedPos on Hero scroll exit (or Contact enter)
        if (exitT > 0.001) {
          tmpPos.lerp(p.explodedPos, exitT);
        }

        // Subtle organic levitation at rest
        const floatY = isReduced ? 0 : Math.sin(t * 1.15 + p.floatPhase) * p.floatAmp * localIntro;
        p.mesh.position.set(tmpPos.x, tmpPos.y + floatY, tmpPos.z);

        const rx =
          THREE.MathUtils.lerp(p.introRot.x, p.assembledRot.x, localIntro) +
          p.explodedRot.x * exitT;
        const ry =
          THREE.MathUtils.lerp(p.introRot.y, p.assembledRot.y, localIntro) +
          p.explodedRot.y * exitT;
        const rz =
          THREE.MathUtils.lerp(p.introRot.z, p.assembledRot.z, localIntro) +
          p.explodedRot.z * exitT;
        p.mesh.rotation.set(rx, ry, rz);
      }

      // Root subtle idle rotation + pointer response + drag
      const idleY = isReduced ? 0 : Math.sin(t * 0.45) * 0.14;
      const idleX = isReduced ? 0 : Math.cos(t * 0.35) * 0.06;
      const introSpin = (1 - introT) * 0.9;

      rig.root.rotation.y = idleY + pointer.currentX * 0.32 + drag.rotY + introSpin;
      rig.root.rotation.x = idleX - pointer.currentY * 0.2 + drag.rotX;

      // Rings delicate counter-rotation
      if (!isReduced) {
        rig.rings.rotation.z = t * 0.08;
        rig.rings.rotation.y = -t * 0.05;
        calibrationNodes.rotation.y = t * 0.03;
      }

      // Camera subtle zoom / fly-through on Hero scroll exit
      const baseZ = mode === 'hero' ? (window.innerWidth < 768 ? 10.6 : 8.1) : 8.6;
      const targetZ = mode === 'hero' ? baseZ - exitT * 4.4 : baseZ + exitT * 1.6;
      camera.position.z += (targetZ - camera.position.z) * 0.1;
      camera.position.x += (pointer.currentX * 0.35 - camera.position.x) * 0.06;
      camera.position.y += (pointer.currentY * 0.22 - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);

      // Sweeping blue specular light across the chrome
      sweepLight.position.x = Math.sin(t * 0.85) * 6.5;
      sweepLight.position.y = Math.cos(t * 0.6) * 2.8;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onWindowMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      rig.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, sceneStateRef]);

  if (webglFailed) {
    return (
      <div className={`monogram-fallback ${className}`} aria-label="Monogramme AH">
        <svg viewBox="0 0 240 140" className="monogram-fallback-svg">
          <defs>
            <linearGradient id="ahFallbackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5F5F3" />
              <stop offset="50%" stopColor="#729BFF" />
              <stop offset="100%" stopColor="#395BFF" />
            </linearGradient>
          </defs>
          <path
            d="M28 118 L66 22 H84 L114 118 H94 L87 92 H57 L49 118 Z M62 76 H82 L73 42 Z"
            fill="url(#ahFallbackGrad)"
          />
          <path
            d="M132 22 H151 V62 H186 V22 H205 V118 H186 V78 H151 V118 H132 Z"
            fill="url(#ahFallbackGrad)"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={className}
      onMouseEnter={() => setCursor({ variant: 'drag', label: 'Glisser' })}
      onMouseLeave={resetCursor}
      aria-label="Monogramme 3D interactif AH — cliquer et glisser pour orienter"
      role="img"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        touchAction: 'pan-y',
        cursor: 'grab',
      }}
    />
  );
};
