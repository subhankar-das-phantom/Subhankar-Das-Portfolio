"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface DebrisBody {
  group: number; // 0 = boulder, 1 = mid chunk, 2 = gravel chip
  indexInGroup: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotVel: THREE.Vector3;
  scale: THREE.Vector3;
}

function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates an angular, fractured 3D masonry/concrete chunk geometry by
 * non-uniformly flattening cleavage planes and displacing vertices sharply,
 * then un-indexing for crisp flat-shaded fractured faces.
 */
function buildFracturedRockGeometry(seed: number): THREE.BufferGeometry {
  const rng = createRng(seed);
  const base = new THREE.DodecahedronGeometry(1, 0);
  // DodecahedronGeometry is already non-indexed in modern Three.js; guard to avoid warning
  const nonIndexed = base.index ? base.toNonIndexed() : base;
  if (base.index) base.dispose();

  const pos = nonIndexed.attributes.position as THREE.BufferAttribute;

  // Pick 3 random fracture plane normals to slice flat angular stone faces
  const planes = Array.from({ length: 3 }, () => ({
    n: new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize(),
    d: 0.56 + rng() * 0.24,
  }));

  // Group vertices by quantized original position so adjacent faces share clean sharp corners
  const offsetMap = new Map<string, THREE.Vector3>();
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const key = `${Math.round(v.x * 100)},${Math.round(v.y * 100)},${Math.round(v.z * 100)}`;

    let displaced = offsetMap.get(key);
    if (!displaced) {
      displaced = v.clone();
      // Slight anisotropic blockiness so chunks feel like heavy broken slabs, not round pebbles
      displaced.x *= 0.8 + rng() * 0.52;
      displaced.y *= 0.62 + rng() * 0.52;
      displaced.z *= 0.68 + rng() * 0.48;

      // Craggy surface noise
      const jitter = 0.78 + rng() * 0.36;
      displaced.multiplyScalar(jitter);

      // Slice flat angular masonry cleavage planes
      for (const pl of planes) {
        const dot = displaced.dot(pl.n);
        if (dot > pl.d) {
          displaced.addScaledVector(pl.n, -(dot - pl.d) * 0.85);
        }
      }
      offsetMap.set(key, displaced);
    }

    pos.setXYZ(i, displaced.x, displaced.y, displaced.z);
  }

  nonIndexed.computeVertexNormals();
  return nonIndexed;
}

interface HulkDebris3DProps {
  impactDelayMs?: number;
  seed?: number;
}

/**
 * Real 3D WebGL rigid-body concrete shatter using Three.js (already installed).
 * Replaces flat 2D canvas paper polygons with ~112 volumetric PBR-lit angular
 * concrete rocks rendered via InstancedMesh in 3 draw calls:
 * - True 3D thickness, flat-shaded fracture facets, bumpMap stone pores
 * - Real near-zero air drag + heavy gravity (-36 m/s^2) + stiff damped tumble
 * - Upper-left key directional light + decaying emerald crater point light
 * - Perspective projection launching boulders straight toward & past camera lens
 */
export function HulkDebris3D({
  impactDelayMs = 435,
  seed = 5821,
}: HulkDebris3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isMobile = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      return; // Graceful no-op if WebGL is unavailable
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.2, 80);
    camera.position.set(0, 0, 12);

    // 3-Point Cinema Lighting matching `hulk-wall-intact.jpg` & `hulk-bg.jpg`
    const hemi = new THREE.HemisphereLight(0x4a5d52, 0x050706, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xe4eee8, 2.85);
    keyLight.position.set(-7, 9, 8);
    scene.add(keyLight);

    const rimBack = new THREE.DirectionalLight(0x6fa882, 1.3);
    rimBack.position.set(6, -3, -6);
    scene.add(rimBack);

    // Decaying emerald crater bounce light — illuminates inner fractured faces on burst!
    const craterLight = new THREE.PointLight(0x4ade80, 0, 22, 1.8);
    craterLight.position.set(0, 0, -1.2);
    scene.add(craterLight);

    // Load real poured-concrete texture for diffuse + micro-pitted bumpMap
    const loader = new THREE.TextureLoader();
    const tex = loader.load("/images/heroes/hulk-wall-intact.jpg");
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;

    const bump = isMobile ? null : tex.clone();
    if (bump) {
      bump.colorSpace = THREE.NoColorSpace;
      bump.needsUpdate = true;
    }

    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x626b66,
      map: tex,
      bumpMap: bump ?? undefined,
      bumpScale: bump ? 0.16 : 0,
      roughness: 0.92,
      metalness: 0.04,
      flatShading: true,
    });

    const geometries = [
      buildFracturedRockGeometry(seed + 11),
      buildFracturedRockGeometry(seed + 37),
      buildFracturedRockGeometry(seed + 73),
    ];

    const counts = isMobile ? [10, 18, 18] : [18, 34, 34]; // Chiseled concrete chunks, low-end friendly
    const meshes = geometries.map(
      (geo, idx) => new THREE.InstancedMesh(geo, rockMat, counts[idx])
    );
    meshes.forEach((m) => {
      m.visible = false;
      m.frustumCulled = false;
      scene.add(m);
    });

    // Pre-compile WebGL shaders before the punch frame to avoid mid-impact jank spike
    renderer.compile(scene, camera);

    const rng = createRng(seed);
    const bodies: DebrisBody[] = [];

    // Populate heavy ballistic 3D trajectories
    for (let group = 0; group < 3; group++) {
      const count = counts[group];
      for (let i = 0; i < count; i++) {
        const angle = rng() * Math.PI * 2;
        const spread = group === 0 ? 1.15 : group === 1 ? 1.9 : 2.35;

        // Heavy radial blast straight outward + strong +Z velocity rushing past lens!
        const radialSpeed =
          group === 0
            ? (4.2 + rng() * 6.5) * spread
            : group === 1
              ? (5.5 + rng() * 10.5) * spread
              : (7.5 + rng() * 13.5) * spread;

        const zVel =
          group === 0
            ? 10.5 + rng() * 10.5
            : group === 1
              ? 6.5 + rng() * 10.0
              : 5.0 + rng() * 9.5;

        const baseScale =
          group === 0
            ? 0.42 + rng() * 0.46
            : group === 1
              ? 0.17 + rng() * 0.22
              : 0.07 + rng() * 0.1;

        bodies.push({
          group,
          indexInGroup: i,
          pos: new THREE.Vector3(
            Math.cos(angle) * (0.2 + rng() * 1.4),
            Math.sin(angle) * (0.2 + rng() * 1.1),
            -0.5 + (rng() - 0.5) * 0.9
          ),
          vel: new THREE.Vector3(
            Math.cos(angle) * radialSpeed,
            Math.sin(angle) * radialSpeed + (group === 0 ? 4.2 : 3.2) + rng() * 2.5,
            zVel
          ),
          rot: new THREE.Euler(
            rng() * Math.PI * 2,
            rng() * Math.PI * 2,
            rng() * Math.PI * 2
          ),
          // Stiff heavy rock tumble (NOT fluttering wind-blown spinning!)
          rotVel: new THREE.Vector3(
            (rng() - 0.5) * (group === 0 ? 4.2 : 7.5),
            (rng() - 0.5) * (group === 0 ? 4.2 : 7.5),
            (rng() - 0.5) * (group === 0 ? 3.5 : 6.0)
          ),
          scale: new THREE.Vector3(
            baseScale * (0.85 + rng() * 0.38),
            baseScale * (0.7 + rng() * 0.38),
            baseScale * (0.78 + rng() * 0.4)
          ),
        });
      }
    }

    const dummy = new THREE.Object3D();
    let rafId = 0;
    let delayTimer = 0;
    let burstAge = 0;
    const maxRunS = 1.65;
    let lastTs = 0;

    // Dense heavy stone gravity & near-zero air drag (prevents paper/leaf floating!)
    const GRAVITY = -36;
    const LINEAR_DRAG = 0.996;
    const ANGULAR_DRAG = 0.986;

    const tick = (ts: number) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.032, Math.max(0.008, (ts - lastTs) / 1000));
      lastTs = ts;
      burstAge += dt;

      // Decaying crater emerald bounce flash
      craterLight.intensity =
        burstAge < 0.14
          ? 24 * (1 - burstAge / 0.14) + 8
          : Math.max(0, 8 * Math.exp(-(burstAge - 0.14) * 3.2));

      const linDamp = Math.pow(LINEAR_DRAG, dt * 60);
      const angDamp = Math.pow(ANGULAR_DRAG, dt * 60);

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.vel.multiplyScalar(linDamp);
        b.vel.y += GRAVITY * dt;
        b.pos.addScaledVector(b.vel, dt);

        b.rotVel.multiplyScalar(angDamp);
        b.rot.x += b.rotVel.x * dt;
        b.rot.y += b.rotVel.y * dt;
        b.rot.z += b.rotVel.z * dt;

        // Clean hide once behind camera or plummeted well below frame
        const outOfView = b.pos.z > 12.6 || b.pos.y < -14;
        dummy.position.copy(b.pos);
        dummy.rotation.copy(b.rot);
        if (outOfView) {
          dummy.scale.set(0, 0, 0);
        } else {
          dummy.scale.copy(b.scale);
        }
        dummy.updateMatrix();
        meshes[b.group].setMatrixAt(b.indexInGroup, dummy.matrix);
      }

      meshes.forEach((m) => {
        m.instanceMatrix.needsUpdate = true;
      });

      renderer!.render(scene, camera);

      if (burstAge < maxRunS) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        renderer!.clear();
      }
    };

    const onResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    delayTimer = window.setTimeout(() => {
      meshes.forEach((m) => {
        m.visible = true;
      });
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    }, impactDelayMs);

    return () => {
      window.clearTimeout(delayTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      tex.dispose();
      bump?.dispose();
      rockMat.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      }
    };
  }, [impactDelayMs, seed]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full z-40 pointer-events-none"
      aria-hidden="true"
    />
  );
}
