import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

const CODE_TOKENS = ['{ }', '</>', '=>', 'TS', 'API', 'SQL'] as const;

interface ThemePalette {
  fuchsiaHex: string;
  electricHex: string;
  coreOpacity: number;
  innerOpacity: number;
  ringOpacity: number;
  nodeOpacity: number;
  lineOpacity: number;
  spriteOpacity: number;
  badgeBg: string;
  badgeBorderAlpha: number;
}

function resolveIsDarkTheme(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return true;
  const metaContent = document
    .querySelector('meta[name="color-scheme"]')
    ?.getAttribute('content')
    ?.trim();

  if (metaContent === 'dark') return true;
  if (metaContent === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getThemePalette(isDark: boolean): ThemePalette {
  if (isDark) {
    return {
      fuchsiaHex: '#ff1f8f',
      electricHex: '#00d4ff',
      coreOpacity: 0.48,
      innerOpacity: 0.62,
      ringOpacity: 0.34,
      nodeOpacity: 0.9,
      lineOpacity: 0.28,
      spriteOpacity: 0.88,
      badgeBg: 'rgba(15, 18, 38, 0.78)',
      badgeBorderAlpha: 0.85,
    };
  }

  return {
    fuchsiaHex: '#c8146e',
    electricHex: '#007ab8',
    coreOpacity: 0.24,
    innerOpacity: 0.32,
    ringOpacity: 0.18,
    nodeOpacity: 0.65,
    lineOpacity: 0.14,
    spriteOpacity: 0.56,
    badgeBg: 'rgba(250, 250, 255, 0.86)',
    badgeBorderAlpha: 0.65,
  };
}

function createTokenTexture(
  label: string,
  accentHex: string,
  badgeBg: string,
  borderAlpha: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rounded pill card
    const x = 22;
    const y = 24;
    const w = 212;
    const h = 80;
    const r = 24;

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    ctx.fillStyle = badgeBg;
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = borderAlpha;
    ctx.lineWidth = 4;
    ctx.strokeStyle = accentHex;
    ctx.stroke();
    ctx.restore();

    ctx.font = '600 42px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = accentHex;
    ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

interface OrbitNode {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  angle: number;
  inclination: number;
  phaseY: number;
}

interface FloatingToken {
  sprite: THREE.Sprite;
  label: string;
  isFuchsia: boolean;
  baseX: number;
  baseY: number;
  baseZ: number;
  floatSpeed: number;
  floatPhase: number;
}

export function DevScene3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [webglReady, setWebglReady] = useState(true);

  const isPausedRef = useRef(isPaused);
  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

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
      setWebglReady(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 12.5);

    const initialIsDark = resolveIsDarkTheme();
    let palette = getThemePalette(initialIsDark);

    // Master architectural group
    const rootGroup = new THREE.Group();
    const updateGroupAnchor = () => {
      const w = window.innerWidth;
      if (w >= 1024) {
        rootGroup.position.set(2.35, 0.15, 0);
        rootGroup.scale.setScalar(1.0);
      } else if (w >= 640) {
        rootGroup.position.set(1.0, 0.4, -0.6);
        rootGroup.scale.setScalar(0.86);
      } else {
        rootGroup.position.set(0, 1.35, -1.6);
        rootGroup.scale.setScalar(0.7);
      }
    };
    updateGroupAnchor();
    scene.add(rootGroup);

    // 1. Central Software Architecture Core: Icosahedron wireframe + inner rotating cube lattice
    const outerIcoGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerIcoGeo);
    const outerEdgesMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(palette.electricHex),
      transparent: true,
      opacity: palette.coreOpacity,
    });
    const outerCore = new THREE.LineSegments(outerEdgesGeo, outerEdgesMat);
    rootGroup.add(outerCore);

    const innerCubeGeo = new THREE.BoxGeometry(1.75, 1.75, 1.75, 2, 2, 2);
    const innerCubeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(palette.fuchsiaHex),
      wireframe: true,
      transparent: true,
      opacity: palette.innerOpacity,
    });
    const innerCube = new THREE.Mesh(innerCubeGeo, innerCubeMat);
    rootGroup.add(innerCube);

    const ringGeo = new THREE.TorusGeometry(3.45, 0.015, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(palette.electricHex),
      transparent: true,
      opacity: palette.ringOpacity,
    });
    const orbitalRing = new THREE.Mesh(ringGeo, ringMat);
    orbitalRing.rotation.x = Math.PI * 0.38;
    orbitalRing.rotation.y = Math.PI * 0.14;
    rootGroup.add(orbitalRing);

    // 2. Orbiting Microservice / API Nodes + Luminous Topology LineSegments
    const nodeCount = 16;
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeFuchsiaMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(palette.fuchsiaHex),
      transparent: true,
      opacity: palette.nodeOpacity,
    });
    const nodeElectricMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(palette.electricHex),
      transparent: true,
      opacity: palette.nodeOpacity,
    });

    const nodes: OrbitNode[] = [];
    for (let i = 0; i < nodeCount; i += 1) {
      const mat = i % 2 === 0 ? nodeFuchsiaMat : nodeElectricMat;
      const mesh = new THREE.Mesh(nodeGeo, mat);
      const radius = 3.2 + (i % 4) * 0.72;
      const angle = (i / nodeCount) * Math.PI * 2;
      const inclination = ((i % 5) - 2) * 0.34;
      const speed = (0.14 + (i % 3) * 0.05) * (i % 2 === 0 ? 1 : -1);
      const phaseY = i * 0.85;

      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * Math.sin(inclination) * radius,
        Math.sin(angle) * Math.cos(inclination) * radius
      );

      rootGroup.add(mesh);
      nodes.push({ mesh, radius, speed, angle, inclination, phaseY });
    }

    // Pre-allocate LineSegments buffer for node-to-node & node-to-core connections
    const maxSegments = (nodeCount * (nodeCount - 1)) / 2 + nodeCount;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setDrawRange(0, 0);

    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(palette.electricHex),
      transparent: true,
      opacity: palette.lineOpacity,
    });
    const topologyLines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(topologyLines);

    // 3. Floating 3D Code Tokens (CanvasTexture Sprites across Z depth)
    const tokenPositions: [number, number, number][] = [
      [-4.6, 2.3, -1.2],
      [4.5, 2.5, -0.5],
      [-3.8, -2.5, 0.8],
      [4.2, -2.3, 1.1],
      [-1.4, 3.6, -2.1],
      [1.8, -3.4, -1.6],
    ];

    const floatingTokens: FloatingToken[] = CODE_TOKENS.map((label, idx) => {
      const isFuchsia = idx % 2 === 0;
      const tex = createTokenTexture(
        label,
        isFuchsia ? palette.fuchsiaHex : palette.electricHex,
        palette.badgeBg,
        palette.badgeBorderAlpha
      );
      const spriteMat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: palette.spriteOpacity,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(spriteMat);
      const [bx, by, bz] = tokenPositions[idx] ?? [0, 0, 0];
      sprite.position.set(bx, by, bz);
      sprite.scale.set(1.55, 0.78, 1);
      rootGroup.add(sprite);

      return {
        sprite,
        label,
        isFuchsia,
        baseX: bx,
        baseY: by,
        baseZ: bz,
        floatSpeed: 0.65 + (idx % 3) * 0.22,
        floatPhase: idx * 1.15,
      };
    });

    const updateTopology = () => {
      let ptr = 0;
      const thresholdSq = 3.55 * 3.55;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]!.mesh.position;

        // Connect inner ring nodes to core
        if (i % 3 === 0) {
          linePositions[ptr++] = 0;
          linePositions[ptr++] = 0;
          linePositions[ptr++] = 0;
          linePositions[ptr++] = a.x;
          linePositions[ptr++] = a.y;
          linePositions[ptr++] = a.z;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]!.mesh.position;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dz = a.z - b.z;
          if (dx * dx + dy * dy + dz * dz <= thresholdSq) {
            linePositions[ptr++] = a.x;
            linePositions[ptr++] = a.y;
            linePositions[ptr++] = a.z;
            linePositions[ptr++] = b.x;
            linePositions[ptr++] = b.y;
            linePositions[ptr++] = b.z;
          }
        }
      }

      const attr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
      attr.needsUpdate = true;
      lineGeo.setDrawRange(0, ptr / 3);
    };

    const applyThemePalette = (isDark: boolean) => {
      palette = getThemePalette(isDark);

      outerEdgesMat.color.set(palette.electricHex);
      outerEdgesMat.opacity = palette.coreOpacity;

      innerCubeMat.color.set(palette.fuchsiaHex);
      innerCubeMat.opacity = palette.innerOpacity;

      ringMat.color.set(palette.electricHex);
      ringMat.opacity = palette.ringOpacity;

      nodeFuchsiaMat.color.set(palette.fuchsiaHex);
      nodeFuchsiaMat.opacity = palette.nodeOpacity;

      nodeElectricMat.color.set(palette.electricHex);
      nodeElectricMat.opacity = palette.nodeOpacity;

      lineMat.color.set(palette.electricHex);
      lineMat.opacity = palette.lineOpacity;

      for (const token of floatingTokens) {
        const mat = token.sprite.material as THREE.SpriteMaterial;
        const oldMap = mat.map;
        mat.map = createTokenTexture(
          token.label,
          token.isFuchsia ? palette.fuchsiaHex : palette.electricHex,
          palette.badgeBg,
          palette.badgeBorderAlpha
        );
        mat.opacity = palette.spriteOpacity;
        mat.needsUpdate = true;
        oldMap?.dispose();
      }

      renderer.render(scene, camera);
    };

    // Observe Light/Dark Mode changes via <meta name="color-scheme"> & OS media query
    const metaEl = document.querySelector('meta[name="color-scheme"]');
    const metaObserver = new MutationObserver(() => {
      applyThemePalette(resolveIsDarkTheme());
    });
    if (metaEl) {
      metaObserver.observe(metaEl, {
        attributes: true,
        attributeFilter: ['content'],
      });
    }

    const darkMql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = () => {
      applyThemePalette(resolveIsDarkTheme());
    };
    darkMql.addEventListener('change', handleMediaChange);

    // Smooth pointer parallax & scroll depth state
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || isPausedRef.current) return;
      pointerTarget.x = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerTarget.y = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    handleScroll();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      updateGroupAnchor();
      renderer.render(scene, camera);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    // Render initial static frame cleanly (critical when paused / reduced-motion)
    updateTopology();
    renderer.render(scene, camera);
    renderOnceRef.current = () => renderer.render(scene, camera);

    // Main animation loop
    let rafId = 0;
    let simTime = 0;
    let lastTimestamp = performance.now();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);

      if (document.hidden || isPausedRef.current) {
        lastTimestamp = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;
      simTime += dt;

      // Damped pointer parallax
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.055;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.055;

      // Rotate architecture cores
      outerCore.rotation.y = simTime * 0.16 + scrollProgress * 1.15;
      outerCore.rotation.x = simTime * 0.09 + pointerCurrent.y * 0.2;

      innerCube.rotation.x = -simTime * 0.28;
      innerCube.rotation.y = -simTime * 0.22 - scrollProgress * 0.85;

      orbitalRing.rotation.z = simTime * 0.12;

      // Update orbiting nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i]!;
        const a = n.angle + simTime * n.speed;
        n.mesh.position.set(
          Math.cos(a) * n.radius,
          Math.sin(a) * Math.sin(n.inclination) * n.radius +
            Math.sin(simTime * 0.8 + n.phaseY) * 0.16,
          Math.sin(a) * Math.cos(n.inclination) * n.radius
        );
        n.mesh.rotation.y += dt * 0.9;
      }

      updateTopology();

      // Float code token sprites gently across Z depth
      for (const token of floatingTokens) {
        token.sprite.position.y =
          token.baseY + Math.sin(simTime * token.floatSpeed + token.floatPhase) * 0.28;
        token.sprite.position.z =
          token.baseZ + Math.cos(simTime * token.floatSpeed * 0.7 + token.floatPhase) * 0.35;
      }

      // Camera parallax + scroll depth
      camera.position.x = pointerCurrent.x * 0.65;
      camera.position.y = -pointerCurrent.y * 0.45 - scrollProgress * 1.15;
      camera.position.z = 12.5 - scrollProgress * 1.9;
      camera.lookAt(rootGroup.position.x * 0.22, -scrollProgress * 0.45, 0);

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      metaObserver.disconnect();
      darkMql.removeEventListener('change', handleMediaChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      // Complete WebGL memory cleanup
      outerIcoGeo.dispose();
      outerEdgesGeo.dispose();
      outerEdgesMat.dispose();
      innerCubeGeo.dispose();
      innerCubeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      nodeFuchsiaMat.dispose();
      nodeElectricMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();

      for (const token of floatingTokens) {
        const mat = token.sprite.material as THREE.SpriteMaterial;
        mat.map?.dispose();
        mat.dispose();
      }

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const togglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      if (next) {
        renderOnceRef.current?.();
      }
      return next;
    });
  };

  if (!webglReady) {
    return null;
  }

  const pauseLabel = isPaused ? 'Reanudar animación 3D' : 'Pausar animación 3D';

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      />

      {/* WCAG 2.2.2 Pause / Resume Control for Background 3D Motion */}
      <button
        type="button"
        onClick={togglePause}
        aria-label={pauseLabel}
        title={pauseLabel}
        className={cn(
          'wm-glass fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-3 z-30 inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-full',
          'px-3 py-2 text-xs font-medium text-ink-secondary',
          'transition-[color,border-color,background-color] duration-150 cursor-pointer',
          'hover:border-border-strong hover:text-ink',
          'md:bottom-4 md:left-4 md:px-3.5'
        )}
      >
        {isPaused ? (
          <Play className="h-3.5 w-3.5 text-brand-electric-text" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5 text-brand-fuchsia-text" aria-hidden="true" />
        )}
        <span className="hidden md:inline">{pauseLabel}</span>
      </button>
    </>
  );
}

export default DevScene3D;
