import * as THREE from 'three';

export interface MonogramPiece {
  id: string;
  mesh: THREE.Mesh;
  edges: THREE.LineSegments;
  assembledPos: THREE.Vector3;
  assembledRot: THREE.Euler;
  introPos: THREE.Vector3;
  introRot: THREE.Euler;
  explodedPos: THREE.Vector3;
  explodedRot: THREE.Euler;
  floatPhase: number;
  floatAmp: number;
  materialKind: 'chrome' | 'brushed' | 'cobalt';
}

export interface MonogramRig {
  root: THREE.Group;
  pieces: MonogramPiece[];
  rings: THREE.Group;
  materials: {
    chrome: THREE.MeshPhysicalMaterial;
    brushed: THREE.MeshPhysicalMaterial;
    cobalt: THREE.MeshPhysicalMaterial;
    edgeMat: THREE.LineBasicMaterial;
    ringMat: THREE.MeshBasicMaterial;
  };
  dispose: () => void;
}

function makeExtrudedShape(points: [number, number][], depth = 0.42, bevel = 0.055): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  points.forEach(([x, y], idx) => {
    if (idx === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 8,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

export function createMonogramRig(theme: 'dark' | 'light'): MonogramRig {
  const root = new THREE.Group();
  const isDark = theme === 'dark';

  const chrome = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(isDark ? '#eef2fa' : '#252c3a'),
    metalness: 0.96,
    roughness: isDark ? 0.12 : 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    reflectivity: 1.0,
    envMapIntensity: isDark ? 1.85 : 1.35,
  });

  const brushed = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(isDark ? '#9ea7b8' : '#4a5364'),
    metalness: 0.88,
    roughness: isDark ? 0.3 : 0.34,
    clearcoat: 0.35,
    clearcoatRoughness: 0.25,
    envMapIntensity: isDark ? 1.4 : 1.1,
  });

  const cobalt = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(isDark ? '#395bff' : '#2747e8'),
    emissive: new THREE.Color(isDark ? '#1a32b8' : '#1832b5'),
    emissiveIntensity: isDark ? 0.42 : 0.18,
    metalness: 0.78,
    roughness: 0.18,
    clearcoat: 0.95,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.5,
  });

  const edgeMat = new THREE.LineBasicMaterial({
    color: new THREE.Color('#729bff'),
    transparent: true,
    opacity: 0.08,
  });

  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(isDark ? '#729bff' : '#2747e8'),
    transparent: true,
    opacity: isDark ? 0.2 : 0.24,
  });

  // Sculpted geometric AH monogram coordinates centered around (0, 0, 0)
  // Letter A occupies x in [-2.35 .. -0.15], Letter H occupies x in [0.18 .. 2.35]
  const definitions: Array<{
    id: string;
    points: [number, number][];
    depth: number;
    zOffset: number;
    materialKind: 'chrome' | 'brushed' | 'cobalt';
    introPos: [number, number, number];
    introRot: [number, number, number];
    explodedPos: [number, number, number];
    explodedRot: [number, number, number];
    floatPhase: number;
    floatAmp: number;
  }> = [
    {
      id: 'A-left-leg',
      points: [
        [-2.25, -1.42],
        [-1.78, -1.42],
        [-1.12, 1.05],
        [-1.56, 1.05],
      ],
      depth: 0.46,
      zOffset: 0.04,
      materialKind: 'chrome',
      introPos: [-4.6, -2.5, 2.6],
      introRot: [-0.8, 0.9, -0.5],
      explodedPos: [-4.2, -1.4, 3.2],
      explodedRot: [-0.45, -0.75, 0.35],
      floatPhase: 0.2,
      floatAmp: 0.028,
    },
    {
      id: 'A-right-leg',
      points: [
        [-0.95, 1.05],
        [-0.52, 1.05],
        [-0.08, -1.42],
        [-0.55, -1.42],
      ],
      depth: 0.46,
      zOffset: -0.02,
      materialKind: 'brushed',
      introPos: [-0.4, 3.8, -3.2],
      introRot: [0.9, -0.7, 0.4],
      explodedPos: [-1.4, 2.6, 2.4],
      explodedRot: [0.6, 0.5, -0.4],
      floatPhase: 1.4,
      floatAmp: 0.032,
    },
    {
      id: 'A-apex',
      points: [
        [-1.56, 1.05],
        [-0.52, 1.05],
        [-0.84, 1.48],
        [-1.24, 1.48],
      ],
      depth: 0.5,
      zOffset: 0.09,
      materialKind: 'cobalt',
      introPos: [-1.5, 4.9, 1.8],
      introRot: [1.1, 0.6, -0.9],
      explodedPos: [-2.4, 3.4, 3.6],
      explodedRot: [0.85, -0.4, 0.6],
      floatPhase: 2.3,
      floatAmp: 0.036,
    },
    {
      id: 'A-crossbar',
      points: [
        [-1.62, -0.42],
        [-0.62, -0.42],
        [-0.52, -0.08],
        [-1.52, -0.08],
      ],
      depth: 0.34,
      zOffset: 0.14,
      materialKind: 'cobalt',
      introPos: [-3.4, -0.2, 4.2],
      introRot: [0.5, 1.2, 0.3],
      explodedPos: [-2.9, -2.2, 4.1],
      explodedRot: [-0.5, 0.9, -0.2],
      floatPhase: 3.1,
      floatAmp: 0.025,
    },
    {
      id: 'H-left-pillar',
      points: [
        [0.32, -1.42],
        [0.78, -1.42],
        [0.78, 1.44],
        [0.32, 1.44],
      ],
      depth: 0.48,
      zOffset: -0.04,
      materialKind: 'brushed',
      introPos: [1.2, -4.4, -2.5],
      introRot: [-0.7, -0.8, 0.6],
      explodedPos: [1.5, -2.8, 2.6],
      explodedRot: [0.4, -0.8, -0.35],
      floatPhase: 4.0,
      floatAmp: 0.03,
    },
    {
      id: 'H-right-pillar',
      points: [
        [1.76, -1.42],
        [2.22, -1.42],
        [2.22, 1.44],
        [1.76, 1.44],
      ],
      depth: 0.48,
      zOffset: 0.06,
      materialKind: 'chrome',
      introPos: [5.1, 2.7, 2.2],
      introRot: [0.6, -1.0, 0.7],
      explodedPos: [4.4, 1.8, 3.3],
      explodedRot: [-0.55, 0.75, 0.45],
      floatPhase: 4.9,
      floatAmp: 0.034,
    },
    {
      id: 'H-bridge',
      points: [
        [0.78, -0.22],
        [1.76, -0.22],
        [1.76, 0.2],
        [0.78, 0.2],
      ],
      depth: 0.36,
      zOffset: 0.12,
      materialKind: 'cobalt',
      introPos: [3.2, -0.4, 4.5],
      introRot: [-0.9, 0.5, 1.0],
      explodedPos: [2.8, 0.2, 4.5],
      explodedRot: [0.75, -0.5, 0.55],
      floatPhase: 5.7,
      floatAmp: 0.026,
    },
  ];

  const matMap = { chrome, brushed, cobalt };
  const pieces: MonogramPiece[] = [];
  const disposableGeos: THREE.BufferGeometry[] = [];

  for (const def of definitions) {
    const geo = makeExtrudedShape(def.points, def.depth, 0.05);
    disposableGeos.push(geo);

    const mesh = new THREE.Mesh(geo, matMap[def.materialKind]);
    mesh.position.set(0, 0, def.zOffset);
    mesh.castShadow = false;
    mesh.receiveShadow = false;

    const edgesGeo = new THREE.EdgesGeometry(geo, 24);
    disposableGeos.push(edgesGeo);
    const edges = new THREE.LineSegments(edgesGeo, edgeMat);
    mesh.add(edges);

    root.add(mesh);

    pieces.push({
      id: def.id,
      mesh,
      edges,
      assembledPos: new THREE.Vector3(0, 0, def.zOffset),
      assembledRot: new THREE.Euler(0, 0, 0),
      introPos: new THREE.Vector3(...def.introPos),
      introRot: new THREE.Euler(...def.introRot),
      explodedPos: new THREE.Vector3(...def.explodedPos),
      explodedRot: new THREE.Euler(...def.explodedRot),
      floatPhase: def.floatPhase,
      floatAmp: def.floatAmp,
      materialKind: def.materialKind,
    });
  }

  // Precision architectural calibration rings orbiting softly behind AH
  const rings = new THREE.Group();
  const ringGeo1 = new THREE.TorusGeometry(2.95, 0.008, 8, 96);
  const ringGeo2 = new THREE.TorusGeometry(3.45, 0.006, 8, 112);
  disposableGeos.push(ringGeo1, ringGeo2);

  const ring1 = new THREE.Mesh(ringGeo1, ringMat);
  ring1.rotation.set(Math.PI * 0.44, 0.25, 0);
  const ring2 = new THREE.Mesh(ringGeo2, ringMat);
  ring2.rotation.set(-Math.PI * 0.36, -0.4, 0.2);

  rings.add(ring1, ring2);
  root.add(rings);

  const dispose = () => {
    disposableGeos.forEach((g) => g.dispose());
    chrome.dispose();
    brushed.dispose();
    cobalt.dispose();
    edgeMat.dispose();
    ringMat.dispose();
  };

  return {
    root,
    pieces,
    rings,
    materials: { chrome, brushed, cobalt, edgeMat, ringMat },
    dispose,
  };
}
