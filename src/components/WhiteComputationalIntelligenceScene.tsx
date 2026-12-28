import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Props {
  onReady?: () => void;
  animate?: boolean;
}

const GREEN = 0x3fa877;
const GRAPHITE = 0xc9d1d6;
const WHITE = 0xffffff;

/**
 * Transparent, white-background-friendly Three.js scene: an interconnected
 * computational-intelligence environment with neural lattices, flowing
 * data streams, translucent geometric structures, nodes, and particles.
 * The scene never paints a background color, so it blends into the white
 * website background. `animate` toggles motion for reduced-motion users.
 */
const WhiteComputationalIntelligenceScene: React.FC<Props> = ({ onReady, animate = true }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });
    } catch {
      onReady?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(mount.clientWidth || 800, mount.clientHeight || 500, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, (mount.clientWidth || 800) / (mount.clientHeight || 500), 0.1, 100);
    camera.position.set(0, 0.4, 10);

    // Lighting: subtle ambient + gentle directional; colors stay restrained.
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(3, 4, 5);
    scene.add(dirLight);
    const rimLight = new THREE.DirectionalLight(GREEN, 0.45);
    rimLight.position.set(-4, -1, -3);
    scene.add(rimLight);

    // ── Master group ───────────────────────────────────────────────
    const structure = new THREE.Group();
    scene.add(structure);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Faceted crystalline core (translucent, no heavy transmission pipeline)
    const coreGeo = track(new THREE.IcosahedronGeometry(1.15, 1));
    const coreMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xdfe7ec,
        metalness: 0.35,
        roughness: 0.25,
        transparent: true,
        opacity: 0.35,
      })
    );
    const core = new THREE.Mesh(coreGeo, coreMat);
    structure.add(core);

    const coreEdgesGeo = track(new THREE.EdgesGeometry(coreGeo));
    const coreEdgesMat = track(
      new THREE.LineBasicMaterial({ color: 0x9fd8bd, transparent: true, opacity: 0.5 })
    );
    const coreEdges = new THREE.LineSegments(coreEdgesGeo, coreEdgesMat);
    core.add(coreEdges);

    // Inner luminous nucleus
    const nucleusGeo = track(new THREE.SphereGeometry(0.3, 16, 16));
    const nucleusMat = track(
      new THREE.MeshBasicMaterial({ color: 0xbfe8d4, transparent: true, opacity: 0.9 })
    );
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    structure.add(nucleus);

    // Concentric wireframe rings
    const ringMat = track(new THREE.MeshBasicMaterial({ color: 0x7fbfa4, wireframe: true, transparent: true, opacity: 0.28 }));
    for (let i = 0; i < 3; i++) {
      const radius = 1.7 + i * 0.85;
      const ring = new THREE.Mesh(new THREE.RingGeometry(radius - 0.08, radius, 64), ringMat);
      ring.rotation.x = -Math.PI / 2.4;
      ring.rotation.z = i * 0.6;
      structure.add(ring);
    }

    // ── Neural network lattice (instanced nodes + edges) ───────────
    const nodePositions: THREE.Vector3[] = [];
    const layerCount = 4;
    const nodesPerLayer = 14;
    for (let layer = 0; layer < layerCount; layer++) {
      const z = (layer - (layerCount - 1) / 2) * 1.5;
      for (let n = 0; n < nodesPerLayer; n++) {
        const golden = n * 2.399963229728653;
        const r = 1.1 + Math.sin((layer / (layerCount - 1)) * Math.PI) * 1.4;
        nodePositions.push(
          new THREE.Vector3(
            Math.cos(golden) * r + (Math.random() - 0.5) * 0.3,
            Math.sin(golden) * r * 0.8 + (Math.random() - 0.5) * 0.3,
            z + (Math.random() - 0.5) * 0.4
          )
        );
      }
    }

    const nodeGeo = track(new THREE.IcosahedronGeometry(0.07, 0));
    const nodeMat = track(new THREE.MeshBasicMaterial({ color: GRAPHITE }));
    const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodePositions.length);
    const dummy = new THREE.Object3D();
    nodePositions.forEach((p, i) => {
      dummy.position.copy(p);
      dummy.updateMatrix();
      nodeMesh.setMatrixAt(i, dummy.matrix);
    });
    nodeMesh.instanceMatrix.needsUpdate = true;
    structure.add(nodeMesh);

    // Edges between nearby nodes (nearest-neighbor linking)
    const edgePairs: Array<[number, number]> = [];
    for (let i = 0; i < nodePositions.length; i++) {
      let links = 0;
      for (let j = i + 1; j < nodePositions.length && links < 2; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.9) {
          edgePairs.push([i, j]);
          links++;
        }
      }
    }
    if (edgePairs.length > 0) {
      const positions: number[] = [];
      edgePairs.forEach(([a, b]) => {
        positions.push(
          nodePositions[a].x, nodePositions[a].y, nodePositions[a].z,
          nodePositions[b].x, nodePositions[b].y, nodePositions[b].z
        );
      });
      const edgesGeo = track(new THREE.BufferGeometry());
      edgesGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      const edgesMat = track(
        new THREE.LineBasicMaterial({ color: GREEN, transparent: true, opacity: 0.28, depthWrite: false })
      );
      const edges = new THREE.LineSegments(edgesGeo, edgesMat);
      structure.add(edges);
    }

    // ── Organic data streams (tubes along selected node pairs) ──────
    const streamMat = track(
      new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.14, depthWrite: false })
    );
    const streamCount = Math.min(edgePairs.length, 14);
    for (let s = 0; s < streamCount; s++) {
      const [a, b] = edgePairs[(s * 7) % edgePairs.length];
      const pA = nodePositions[a];
      const pB = nodePositions[b];
      const mid = pA.clone().add(pB).multiplyScalar(0.5).add(new THREE.Vector3((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2, 0));
      const curve = new THREE.CatmullRomCurve3([pA, mid, pB], false, 'catmullrom', 0.5);
      const geo = track(new THREE.TubeGeometry(curve, 24, 0.018, 5, false));
      const mesh = new THREE.Mesh(geo, streamMat);
      structure.add(mesh);
    }

    // ── Floating geometric structures (wireframes) ─────────────────
    const wireMat = track(new THREE.MeshBasicMaterial({ color: 0x9fd8bd, wireframe: true, transparent: true, opacity: 0.22 }));
    for (let i = 0; i < 5; i++) {
      const shape = new THREE.IcosahedronGeometry(0.5 + Math.random() * 0.7, 1);
      const mesh = new THREE.Mesh(shape, wireMat);
      mesh.position.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
      structure.add(mesh);
    }

    // ── Particles ───────────────────────────────────────────────────
    const particleCount = 260;
    const particleGeo = track(new THREE.BufferGeometry());
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.5 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      particlePositions[i * 3 + 2] = r * Math.cos(phi) * 0.75;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = track(
      new THREE.PointsMaterial({
        size: 0.05,
        color: 0xdfe7ec,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Pointer parallax + resize/visibility ───────────────────────
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    mount.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    let isDocumentVisible = !document.hidden;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '100px' }
    );
    intersectionObserver.observe(mount);

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);

    // ── Animation loop ─────────────────────────────────────────────
    const clock = new THREE.Clock();
    let frameId = 0;
    let lastFrame = 0;
    const targetFrameMs = Math.min(window.devicePixelRatio || 1, 1.5) <= 1 ? 1000 / 30 : 1000 / 45;
    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    let t = 0;

    const render = (now: number) => {
      frameId = requestAnimationFrame(render);
      if (!isVisible || !isDocumentVisible) return;
      if (now - lastFrame < targetFrameMs) return;
      lastFrame = now;
      if (!animate) return;

      t += 0.016;
      structure.rotation.y = t * 0.12;
      structure.rotation.x = Math.sin(t * 0.1) * 0.06;
      core.rotation.y = -t * 0.2;
      core.rotation.z = t * 0.12;
      nucleus.scale.setScalar(1 + Math.sin(t * 1.4) * 0.06);
      particles.rotation.y = t * 0.02;

      // Gentle cursor-responsive camera drift
      const targetX = pointer.x * 0.6;
      const targetY = pointer.y * 0.5;
      camera.position.x += (targetX - camera.position.x) * 0.02;
      camera.position.y += (targetY - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    if (animate) {
      frameId = requestAnimationFrame(render);
    }
    onReady?.();

    return () => {
      cancelAnimationFrame(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      mount.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [onReady, animate]);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
};

export default WhiteComputationalIntelligenceScene;
