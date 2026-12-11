"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useReducedMotion } from "@/hooks/useOptimizedAnimation";

const MODEL_URL = "/3d/monograph-web.glb";
const BASE_ROT_Y = -0.62;
const BASE_ROT_X = 0.04;

/**
 * Interactive Three.js studio renderer for the desktop architectural monograph.
 * Lazily mounted only at >=1024px; pauses render loop when scrolled offscreen.
 */
export function HeroMonograph3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isReduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const raf = requestAnimationFrame(() => setFailed(true));
      return () => cancelAnimationFrame(raf);
    }

    const width = container.clientWidth || 580;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.72;

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 40);
    const camDir = new THREE.Vector3(0.06, 0.44, 0.895).normalize();
    const camRight = new THREE.Vector3(0, 1, 0).cross(camDir).normalize();
    const camUp = new THREE.Vector3().crossVectors(camDir, camRight).normalize();

    let worldCorners: THREE.Vector3[] = [];
    const worldCenter = new THREE.Vector3(0, 0.34, 0);

    const fitCameraToContainer = (aspect: number) => {
      const vHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      const hHalf = vHalf * Math.max(aspect, 0.5);

      if (worldCorners.length === 0) {
        const fallbackDist = 1.45 / Math.min(vHalf, hHalf);
        camera.position.copy(worldCenter).addScaledVector(camDir, fallbackDist);
        camera.lookAt(worldCenter);
        return;
      }

      const marginFactor = 1.07;
      let dist = 0;
      const rel = new THREE.Vector3();
      for (const corner of worldCorners) {
        rel.subVectors(corner, worldCenter);
        const px = Math.abs(rel.dot(camRight)) * marginFactor;
        const py = Math.abs(rel.dot(camUp)) * marginFactor;
        const pz = rel.dot(camDir);
        dist = Math.max(dist, py / vHalf + pz, px / hHalf + pz);
      }

      camera.position.copy(worldCenter).addScaledVector(camDir, dist);
      camera.lookAt(worldCenter);
    };
    fitCameraToContainer(width / height);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.1);
    keyLight.position.set(3.4, 4.8, 3.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.2;
    keyLight.shadow.camera.right = 2.2;
    keyLight.shadow.camera.top = 2.2;
    keyLight.shadow.camera.bottom = -2.2;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdfe8f1, 0.9);
    fillLight.position.set(-3.8, 2.2, -2.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf3c6a5, 0.85);
    rimLight.position.set(-0.6, 2.6, -4.0);
    scene.add(rimLight);

    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.01;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const applyThemeLighting = () => {
      const isDark = document.documentElement.classList.contains("dark");
      scene.environmentIntensity = isDark ? 0.95 : 0.72;
      keyLight.intensity = isDark ? 2.45 : 2.1;
      fillLight.intensity = isDark ? 1.15 : 0.9;
      rimLight.intensity = isDark ? 1.45 : 0.85;
      shadowMat.opacity = isDark ? 0.34 : 0.14;
    };
    applyThemeLighting();

    const themeObserver = new MutationObserver(applyThemeLighting);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const pivot = new THREE.Group();
    pivot.rotation.set(BASE_ROT_X, BASE_ROT_Y, 0);
    scene.add(pivot);

    let disposed = false;
    let modelLoaded = false;
    let visible = true;
    let rafId = 0;

    let pointerHoverX = 0;
    let pointerHoverY = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let lastDragX = 0;
    let curRotY = BASE_ROT_Y;
    let curRotX = BASE_ROT_X;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      MODEL_URL,
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;
        root.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });

        const rawBox = new THREE.Box3().setFromObject(root);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
        root.scale.setScalar(2.3 / maxDim);

        const scaledBox = new THREE.Box3().setFromObject(root);
        const center = scaledBox.getCenter(new THREE.Vector3());
        root.position.set(-center.x, -scaledBox.min.y + 0.04, -center.z);

        pivot.add(root);
        pivot.updateMatrixWorld(true);

        // Compute actual rotated bounding box corners (scaledBox is prior to root.position; shift + apply pivot rotation once)
        const min = scaledBox.min;
        const max = scaledBox.max;
        const localCenter = scaledBox.getCenter(new THREE.Vector3());
        worldCenter.copy(localCenter).add(root.position).applyMatrix4(pivot.matrixWorld);
        worldCorners = [
          new THREE.Vector3(min.x, min.y, min.z),
          new THREE.Vector3(min.x, min.y, max.z),
          new THREE.Vector3(min.x, max.y, min.z),
          new THREE.Vector3(min.x, max.y, max.z),
          new THREE.Vector3(max.x, min.y, min.z),
          new THREE.Vector3(max.x, min.y, max.z),
          new THREE.Vector3(max.x, max.y, min.z),
          new THREE.Vector3(max.x, max.y, max.z),
        ].map((v) => v.add(root.position).applyMatrix4(pivot.matrixWorld));

        const curW = container.clientWidth || width;
        const curH = container.clientHeight || height;
        camera.aspect = curW / curH;
        fitCameraToContainer(camera.aspect);
        camera.updateProjectionMatrix();

        modelLoaded = true;
        setLoaded(true);
        renderer.render(scene, camera);
      },
      undefined,
      () => {
        if (!disposed) setFailed(true);
      }
    );

    const onPointerDown = (e: PointerEvent) => {
      if (isReduced) return;
      isDragging = true;
      lastDragX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerHoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerHoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (isDragging) {
        const dx = e.clientX - lastDragX;
        lastDragX = e.clientX;
        dragOffsetY += dx * 0.0085;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      if (!isDragging) {
        pointerHoverX = 0;
        pointerHoverY = 0;
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      fitCameraToContainer(w / h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (modelLoaded) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    visibilityObserver.observe(container);

    const clock = new THREE.Clock();
    const tick = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(tick);

      if (!visible || !modelLoaded) return;

      const t = clock.getElapsedTime();
      if (isReduced) {
        renderer.render(scene, camera);
        return;
      }

      if (!isDragging) {
        dragOffsetY *= 0.96;
      }

      const idleBreath = Math.sin(t * 1.1) * 0.025;
      const targetRotY = BASE_ROT_Y + dragOffsetY + pointerHoverX * 0.22;
      const targetRotX = BASE_ROT_X + pointerHoverY * 0.1;

      curRotY += (targetRotY - curRotY) * 0.08;
      curRotX += (targetRotX - curRotX) * 0.08;

      pivot.rotation.y = curRotY;
      pivot.rotation.x = curRotX;
      pivot.position.y = idleBreath;

      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) {
            for (const val of Object.values(mat)) {
              if (val instanceof THREE.Texture) val.dispose();
            }
            mat.dispose();
          }
        }
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [isReduced]);

  if (failed) {
    return null;
  }

  return (
    <div ref={containerRef} className="relative w-full h-[450px] xl:h-[clamp(460px,59svh,590px)] select-none">
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D architectural monograph specimen"
        className={`block w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle"
        >
          Loading 3D monograph...
        </div>
      )}
    </div>
  );
}
