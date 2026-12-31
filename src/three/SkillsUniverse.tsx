import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryId,
} from '../data/skills';
import { useApp } from '../context/AppContext';

interface SkillsUniverseProps {
  selectedCategory: SkillCategoryId | null;
  onSelectCategory: (id: SkillCategoryId | null) => void;
  onHoverCategory: (id: SkillCategoryId | null) => void;
}

interface PulseRunner {
  curve: THREE.QuadraticBezierCurve3;
  speed: number;
  offset: number;
  categoryId: SkillCategoryId;
}

export const SkillsUniverse: React.FC<SkillsUniverseProps> = ({
  selectedCategory,
  onSelectCategory,
  onHoverCategory,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme, architectMode, reducedMotion, setCursor, resetCursor } = useApp();
  const [webglFailed, setWebglFailed] = useState(false);

  const selectedRef = useRef<SkillCategoryId | null>(selectedCategory);
  const themeRef = useRef(theme);
  const archRef = useRef(architectMode);
  const reducedRef = useRef(reducedMotion);

  selectedRef.current = selectedCategory;
  themeRef.current = theme;
  archRef.current = architectMode;
  reducedRef.current = reducedMotion;

  const onSelectRef = useRef(onSelectCategory);
  const onHoverRef = useRef(onHoverCategory);
  onSelectRef.current = onSelectCategory;
  onHoverRef.current = onHoverCategory;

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

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth || 1, container.clientHeight || 1, false);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 1) / Math.max(1, container.clientHeight || 1),
      0.1,
      80
    );
    camera.position.set(0, 1.3, isMobile ? 11.4 : 9.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const ambient = new THREE.AmbientLight('#c9d6f4', 0.5);
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.2);
    keyLight.position.set(6, 8, 6);
    const blueCoreLight = new THREE.PointLight('#395bff', 16, 16, 1.4);
    blueCoreLight.position.set(0, 0, 0);
    scene.add(ambient, keyLight, blueCoreLight);

    const universe = new THREE.Group();
    scene.add(universe);

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];

    // Central sculpted metallic core (Icosahedron + precision gyro rings)
    const coreGeo = new THREE.IcosahedronGeometry(0.76, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eef2fa'),
      emissive: new THREE.Color('#1d35a8'),
      emissiveIntensity: 0.32,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    const coreEdgeGeo = new THREE.EdgesGeometry(coreGeo);
    const coreEdgeMat = new THREE.LineBasicMaterial({
      color: '#729bff',
      transparent: true,
      opacity: 0.55,
    });
    coreMesh.add(new THREE.LineSegments(coreEdgeGeo, coreEdgeMat));
    universe.add(coreMesh);

    const gyroGeo1 = new THREE.TorusGeometry(1.18, 0.012, 8, 84);
    const gyroGeo2 = new THREE.TorusGeometry(1.48, 0.008, 8, 96);
    const gyroMat = new THREE.MeshBasicMaterial({
      color: '#729bff',
      transparent: true,
      opacity: 0.34,
    });
    const gyro1 = new THREE.Mesh(gyroGeo1, gyroMat);
    gyro1.rotation.set(Math.PI / 3, 0.4, 0);
    const gyro2 = new THREE.Mesh(gyroGeo2, gyroMat);
    gyro2.rotation.set(-Math.PI / 3.2, -0.5, 0.2);
    universe.add(gyro1, gyro2);

    disposableGeos.push(coreGeo, coreEdgeGeo, gyroGeo1, gyroGeo2);
    disposableMats.push(coreMat, coreEdgeMat, gyroMat);

    // 8 Orbital Category Nodes + Satellite Skill Dots + Curved Connections
    const categoryMeshes: THREE.Mesh[] = [];
    const categoryMap = new Map<
      SkillCategoryId,
      {
        group: THREE.Group;
        node: THREE.Mesh;
        ring: THREE.Mesh;
        pos: THREE.Vector3;
        satellites: THREE.Group;
        line: THREE.Line;
        lineMat: THREE.LineBasicMaterial;
        nodeMat: THREE.MeshPhysicalMaterial;
      }
    >();

    const pulses: PulseRunner[] = [];
    const nodeGeo = new THREE.OctahedronGeometry(0.32, 1);
    const satGeo = new THREE.SphereGeometry(0.062, 12, 12);
    const haloGeo = new THREE.TorusGeometry(0.52, 0.01, 8, 48);
    disposableGeos.push(nodeGeo, satGeo, haloGeo);

    SKILL_CATEGORIES.forEach((cat, idx) => {
      const x = Math.cos(cat.orbitAngle) * cat.orbitRadius;
      const z = Math.sin(cat.orbitAngle) * cat.orbitRadius;
      const y = cat.orbitElevation;
      const pos = new THREE.Vector3(x, y, z);

      const group = new THREE.Group();
      group.position.copy(pos);

      const nodeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(cat.color),
        emissive: new THREE.Color(cat.color),
        emissiveIntensity: 0.26,
        metalness: 0.72,
        roughness: 0.22,
        clearcoat: 0.85,
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.userData = { categoryId: cat.id };
      categoryMeshes.push(node);

      const ringMat = new THREE.MeshBasicMaterial({
        color: cat.color,
        transparent: true,
        opacity: 0.38,
      });
      const ring = new THREE.Mesh(haloGeo, ringMat);
      ring.rotation.x = Math.PI * 0.4;
      group.add(node, ring);

      // Satellites for each skill in this category
      const satellites = new THREE.Group();
      const catSkills = SKILLS.filter((s) => s.category === cat.id);
      const satMat = new THREE.MeshStandardMaterial({
        color: '#f5f5f3',
        emissive: new THREE.Color(cat.color),
        emissiveIntensity: 0.45,
        metalness: 0.6,
        roughness: 0.25,
      });
      catSkills.forEach((_, sIdx) => {
        const a = (sIdx / Math.max(1, catSkills.length)) * Math.PI * 2;
        const r = 0.68 + (sIdx % 2) * 0.14;
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(Math.cos(a) * r, Math.sin(a * 2) * 0.18, Math.sin(a) * r);
        satellites.add(sat);
      });
      group.add(satellites);
      universe.add(group);

      // Curved fiber from core to category
      const mid = pos.clone().multiplyScalar(0.5);
      mid.y += idx % 2 === 0 ? 0.55 : -0.45;
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), mid, pos);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      const lineMat = new THREE.LineBasicMaterial({
        color: cat.color,
        transparent: true,
        opacity: 0.3,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      universe.add(line);

      disposableGeos.push(lineGeo);
      disposableMats.push(nodeMat, ringMat, satMat, lineMat);

      pulses.push(
        { curve, speed: 0.22 + (idx % 3) * 0.06, offset: idx * 0.13, categoryId: cat.id },
        { curve, speed: 0.19 + (idx % 4) * 0.05, offset: idx * 0.13 + 0.5, categoryId: cat.id }
      );

      categoryMap.set(cat.id, {
        group,
        node,
        ring,
        pos,
        satellites,
        line,
        lineMat,
        nodeMat,
      });
    });

    // Cross-domain architectural mesh links (connecting adjacent orbital clusters)
    const ringLinksGeoPts: THREE.Vector3[] = [];
    for (let i = 0; i < SKILL_CATEGORIES.length; i++) {
      const a = categoryMap.get(SKILL_CATEGORIES[i].id)!.pos;
      const b = categoryMap.get(SKILL_CATEGORIES[(i + 1) % SKILL_CATEGORIES.length].id)!.pos;
      ringLinksGeoPts.push(a, b);
    }
    const crossGeo = new THREE.BufferGeometry().setFromPoints(ringLinksGeoPts);
    const crossMat = new THREE.LineBasicMaterial({
      color: '#729bff',
      transparent: true,
      opacity: 0.12,
    });
    universe.add(new THREE.LineSegments(crossGeo, crossMat));
    disposableGeos.push(crossGeo);
    disposableMats.push(crossMat);

    // Traveling luminous data pulses along the fibers
    const pulsePositions = new Float32Array(pulses.length * 3);
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
    const pulseMat = new THREE.PointsMaterial({
      color: '#9db8ff',
      size: 0.14,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: true,
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    universe.add(pulsePoints);
    disposableGeos.push(pulseGeo);
    disposableMats.push(pulseMat);

    // Orbit Drag + Raycasting
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2(-9, -9);
    let hoveredId: SkillCategoryId | null = null;
    let isDragging = false;
    let dragMoved = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0.25;
    let rotX = 0.16;

    const updateNdc = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    };

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      prevX = e.clientX;
      prevY = e.clientY;
      updateNdc(e);
    };

    const onMove = (e: PointerEvent) => {
      updateNdc(e);
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        if (Math.hypot(dx, dy) > 3) dragMoved = true;
        rotY += dx * 0.0065;
        rotX = Math.max(-0.65, Math.min(0.75, rotX + dy * 0.005));
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onUp = () => {
      if (isDragging && !dragMoved) {
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(categoryMeshes, false);
        if (hits[0]) {
          const id = hits[0].object.userData.categoryId as SkillCategoryId;
          onSelectRef.current(selectedRef.current === id ? null : id);
        } else if (selectedRef.current !== null) {
          onSelectRef.current(null);
        }
      }
      isDragging = false;
    };

    const onLeave = () => {
      ndc.set(-9, -9);
      if (hoveredId !== null) {
        hoveredId = null;
        onHoverRef.current(null);
      }
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    dom.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    dom.addEventListener('pointerleave', onLeave);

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

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    const camTargetPos = new THREE.Vector3(0, 1.3, isMobile ? 11.4 : 9.2);
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const currentLook = new THREE.Vector3(0, 0, 0);
    const worldNodePos = new THREE.Vector3();
    const tmpPulsePt = new THREE.Vector3();

    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;

      const t = clock.getElapsedTime();
      const sel = selectedRef.current;
      const isArch = archRef.current;
      const isReduced = reducedRef.current;
      const isDark = themeRef.current === 'dark';

      // Auto gentle orbit when not dragging or focused
      if (!isDragging && !sel && !isReduced) {
        rotY += 0.0022;
      }

      universe.rotation.y += (rotY - universe.rotation.y) * 0.08;
      universe.rotation.x += (rotX - universe.rotation.x) * 0.08;

      if (!isReduced) {
        coreMesh.rotation.y = t * 0.25;
        coreMesh.rotation.x = t * 0.14;
        gyro1.rotation.z = t * 0.3;
        gyro2.rotation.z = -t * 0.22;
      }

      // Wireframe & theme adaptation
      coreMat.wireframe = isArch;
      coreMat.color.set(isDark ? '#eef2fa' : '#262d3c');
      crossMat.opacity = isArch ? 0.42 : 0.14;

      // Hover raycast
      if (!isDragging && ndc.x > -2) {
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(categoryMeshes, false);
        const hitId = (hits[0]?.object.userData.categoryId as SkillCategoryId) || null;
        if (hitId !== hoveredId) {
          hoveredId = hitId;
          onHoverRef.current(hitId);
        }
      }

      // Update nodes, highlights, satellites
      categoryMap.forEach((entry, catId) => {
        const isActive = sel === catId || hoveredId === catId;
        const isDimmed = sel !== null && sel !== catId;
        const targetScale = isActive ? 1.38 : isDimmed ? 0.8 : 1.0;

        entry.node.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        entry.nodeMat.wireframe = isArch;
        entry.nodeMat.emissiveIntensity = isActive ? 0.72 : isDimmed ? 0.08 : 0.28;
        entry.lineMat.opacity = isActive ? 0.88 : isDimmed ? 0.08 : 0.32;

        if (!isReduced) {
          entry.satellites.rotation.y = t * (isActive ? 0.9 : 0.4);
          entry.ring.rotation.z = -t * 0.45;
        }
      });

      // Update data pulses along curves
      const attr = pulseGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const u = isReduced ? 0.5 : (t * p.speed + p.offset) % 1;
        p.curve.getPoint(u, tmpPulsePt);
        attr.setXYZ(i, tmpPulsePt.x, tmpPulsePt.y, tmpPulsePt.z);
      }
      attr.needsUpdate = true;

      // Smooth camera zoom onto selected category or back to global view
      if (sel && categoryMap.has(sel)) {
        const entry = categoryMap.get(sel)!;
        entry.group.getWorldPosition(worldNodePos);
        const dir = worldNodePos.clone().normalize();
        camTargetPos.copy(worldNodePos).addScaledVector(dir, isMobile ? 4.4 : 3.5);
        camTargetPos.y += 0.55;
        lookTarget.copy(worldNodePos);
      } else {
        camTargetPos.set(0, 1.35, isMobile ? 11.4 : 9.2);
        lookTarget.set(0, 0, 0);
      }

      camera.position.lerp(camTargetPos, 0.065);
      currentLook.lerp(lookTarget, 0.08);
      camera.lookAt(currentLook);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      dom.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      dom.removeEventListener('pointerleave', onLeave);
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="skills-webgl-fallback">
        <p className="mono-label">Mode 3D indisponible sur ce navigateur — utilisez la vue structurée ci-contre.</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="skills-universe-canvas"
      onMouseEnter={() => setCursor({ variant: 'drag', label: 'Explorer' })}
      onMouseLeave={resetCursor}
      aria-label="Univers 3D interactif des compétences techniques — glisser pour pivoter, cliquer un nœud pour zoomer"
      role="img"
    />
  );
};
