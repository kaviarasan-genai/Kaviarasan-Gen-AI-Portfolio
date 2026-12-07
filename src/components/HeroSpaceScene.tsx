import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface FloatingBadgeSpec {
  id: string;
  label: string;
  localPos: [number, number, number];
  accentClass: string;
}

const FLOATING_BADGES: FloatingBadgeSpec[] = [
  {
    id: 'ai',
    label: 'ARTIFICIAL INTELLIGENCE',
    localPos: [2.15, 1.15, 0.95],
    accentClass: 'border-cyan-400/45 text-cyan-200',
  },
  {
    id: 'stack',
    label: 'PYTHON · ML · GEN AI',
    localPos: [-2.2, 0.35, 1.35],
    accentClass: 'border-violet-400/45 text-violet-200',
  },
  {
    id: 'future',
    label: 'EXPLORING THE FUTURE',
    localPos: [0.85, -1.95, 1.35],
    accentClass: 'border-emerald-400/45 text-emerald-200',
  },
];

// Reusable math objects allocated once outside the animation loop (zero per-frame GC)
const _worldPos = new THREE.Vector3();
const _projected = new THREE.Vector3();

function createRadialGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 4, half, half, half);
    grad.addColorStop(0, 'rgba(221, 214, 254, 0.95)');
    grad.addColorStop(0.24, 'rgba(139, 92, 246, 0.62)');
    grad.addColorStop(0.56, 'rgba(34, 211, 238, 0.18)');
    grad.addColorStop(1, 'rgba(5, 7, 17, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const HeroSpaceScene: React.FC<{
  interactionTargetRef: React.RefObject<HTMLElement | null>;
}> = ({ interactionTargetRef }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const badgeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    const interactionEl = interactionTargetRef.current;
    if (!container || !interactionEl) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));

    const getBounds = () => ({
      width: Math.max(container.clientWidth, 320),
      height: Math.max(container.clientHeight, 320),
    });

    const initialBounds = getBounds();
    renderer.setSize(initialBounds.width, initialBounds.height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050711);
    scene.fog = new THREE.FogExp2(0x050711, 0.028);

    const camera = new THREE.PerspectiveCamera(
      46,
      initialBounds.width / initialBounds.height,
      0.1,
      120
    );
    camera.position.set(0, 0, 9.2);

    // Studio environment reflection for metallic orbital rings
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point cosmic lighting rig
    const hemiLight = new THREE.HemisphereLight(0xc4b5fd, 0x050711, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.45);
    keyLight.position.set(6, 5, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.25);
    rimLight.position.set(-6, -4, -5);
    scene.add(rimLight);

    const corePointLight = new THREE.PointLight(0x8b5cf6, 4.8, 16, 1.5);
    scene.add(corePointLight);

    // ------------------------------------------------------------------------
    // 1. Deep Space Starfield with twinkling shader & parallax group
    // ------------------------------------------------------------------------
    const starGroup = new THREE.Group();
    scene.add(starGroup);

    const STAR_COUNT = 850;
    const starPositions = new Float32Array(STAR_COUNT * 3);
    const starScales = new Float32Array(STAR_COUNT);
    const starPhases = new Float32Array(STAR_COUNT);
    const starColors = new Float32Array(STAR_COUNT * 3);

    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xa5f3fc),
      new THREE.Color(0xc4b5fd),
      new THREE.Color(0x67e8f9),
    ];

    for (let i = 0; i < STAR_COUNT; i++) {
      const r = 12 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      starPositions[i * 3 + 2] = -Math.abs(r * Math.cos(phi)) - 2;

      starScales[i] = 1.4 + Math.random() * 2.8;
      starPhases[i] = Math.random() * Math.PI * 2;

      const tint = palette[i % palette.length];
      starColors[i * 3] = tint.r;
      starColors[i * 3 + 1] = tint.g;
      starColors[i * 3 + 2] = tint.b;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('aScale', new THREE.BufferAttribute(starScales, 1));
    starGeometry.setAttribute('aPhase', new THREE.BufferAttribute(starPhases, 1));
    starGeometry.setAttribute('aColor', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        attribute vec3 aColor;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aPhase);
          vTwinkle = twinkle;
          vColor = aColor;
          gl_PointSize = aScale * (0.85 + 0.35 * twinkle) * uPixelRatio * (18.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float dist = distance(gl_PointCoord, vec2(0.5));
          if (dist > 0.5) discard;
          float strength = smoothstep(0.5, 0.05, dist);
          gl_FragColor = vec4(vColor, strength * vTwinkle);
        }
      `,
    });

    const starField = new THREE.Points(starGeometry, starMaterial);
    starGroup.add(starField);

    // ------------------------------------------------------------------------
    // 2. Main Interactive Geodesic Structure (Right-balanced on Desktop)
    // ------------------------------------------------------------------------
    const anchorRoot = new THREE.Group();
    scene.add(anchorRoot);

    const updateAnchorOffset = (width: number) => {
      if (width >= 1024) {
        anchorRoot.position.set(2.15, 0.05, 0);
        anchorRoot.scale.setScalar(1.0);
      } else if (width >= 640) {
        anchorRoot.position.set(0, -0.45, -0.6);
        anchorRoot.scale.setScalar(0.86);
      } else {
        anchorRoot.position.set(0, -0.65, -1.1);
        anchorRoot.scale.setScalar(0.76);
      }
    };
    updateAnchorOffset(initialBounds.width);

    const sphereGroup = new THREE.Group();
    sphereGroup.rotation.set(0.24, -0.38, 0);
    anchorRoot.add(sphereGroup);

    // Geodesic wireframe outer shell in luminous violet
    const geodesicSourceGeo = new THREE.IcosahedronGeometry(2.12, 2);
    const geodesicEdgesGeo = new THREE.EdgesGeometry(geodesicSourceGeo, 1);
    const geodesicWireMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.62,
    });
    const geodesicWireframe = new THREE.LineSegments(geodesicEdgesGeo, geodesicWireMat);
    sphereGroup.add(geodesicWireframe);

    // Geodesic vertex nodes
    const vertexPointsMat = new THREE.PointsMaterial({
      color: 0xddd6fe,
      size: 0.065,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const vertexNodes = new THREE.Points(geodesicSourceGeo, vertexPointsMat);
    sphereGroup.add(vertexNodes);

    // Secondary subtle inner wireframe cage
    const innerCageSource = new THREE.IcosahedronGeometry(1.42, 1);
    const innerCageEdges = new THREE.EdgesGeometry(innerCageSource, 1);
    const innerCageMat = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.34,
    });
    const innerCage = new THREE.LineSegments(innerCageEdges, innerCageMat);
    sphereGroup.add(innerCage);

    // Glowing Inner Core (deep violet core + aura + radial glow sprite)
    const coreGeo = new THREE.IcosahedronGeometry(0.82, 3);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: new THREE.Color(0x6d28d9),
      emissiveIntensity: 2.1,
      roughness: 0.22,
      metalness: 0.3,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sphereGroup.add(coreMesh);

    const coreAuraGeo = new THREE.SphereGeometry(1.12, 28, 28);
    const coreAuraMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: new THREE.Color(0x7c3aed),
      emissiveIntensity: 1.15,
      transparent: true,
      opacity: 0.26,
      roughness: 0.1,
      metalness: 0.1,
      depthWrite: false,
    });
    const coreAura = new THREE.Mesh(coreAuraGeo, coreAuraMat);
    sphereGroup.add(coreAura);

    const glowTex = createRadialGlowTexture();
    const glowSpriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glowSprite = new THREE.Sprite(glowSpriteMat);
    glowSprite.scale.set(4.8, 4.8, 1);
    sphereGroup.add(glowSprite);

    // ------------------------------------------------------------------------
    // 3. Dual Tilted Orbital Rings (Cyan + Soft Violet)
    // ------------------------------------------------------------------------
    const ring1Pivot = new THREE.Group();
    ring1Pivot.rotation.set(Math.PI * 0.34, Math.PI * 0.12, 0.28);
    sphereGroup.add(ring1Pivot);

    const ring1Geo = new THREE.TorusGeometry(2.68, 0.022, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: new THREE.Color(0x06b6d4),
      emissiveIntensity: 0.9,
      metalness: 0.85,
      roughness: 0.2,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Pivot.add(ring1Mesh);

    const ring1SatelliteGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const ring1SatelliteMat = new THREE.MeshStandardMaterial({
      color: 0xa5f3fc,
      emissive: new THREE.Color(0x22d3ee),
      emissiveIntensity: 1.9,
      roughness: 0.2,
      metalness: 0.4,
    });
    const ring1SatA = new THREE.Mesh(ring1SatelliteGeo, ring1SatelliteMat);
    ring1SatA.position.set(2.68, 0, 0);
    ring1Pivot.add(ring1SatA);

    const ring2Pivot = new THREE.Group();
    ring2Pivot.rotation.set(-Math.PI * 0.3, -Math.PI * 0.2, -0.42);
    sphereGroup.add(ring2Pivot);

    const ring2Geo = new THREE.TorusGeometry(3.02, 0.018, 16, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: new THREE.Color(0x7c3aed),
      emissiveIntensity: 0.65,
      metalness: 0.8,
      roughness: 0.25,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Pivot.add(ring2Mesh);

    const ring2SatMat = new THREE.MeshStandardMaterial({
      color: 0xddd6fe,
      emissive: new THREE.Color(0x8b5cf6),
      emissiveIntensity: 1.8,
      roughness: 0.2,
      metalness: 0.4,
    });
    const ring2SatB = new THREE.Mesh(ring1SatelliteGeo, ring2SatMat);
    ring2SatB.position.set(-3.02, 0, 0);
    ring2Pivot.add(ring2SatB);

    // ------------------------------------------------------------------------
    // 4. Floating 3D HTML Badge Anchor Nodes (attached to rotating sphereGroup)
    // ------------------------------------------------------------------------
    const badgeAnchors = FLOATING_BADGES.map((badge) => {
      const anchor = new THREE.Object3D();
      anchor.position.set(...badge.localPos);
      sphereGroup.add(anchor);
      return anchor;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ------------------------------------------------------------------------
    // 5. Interactive Touch & Mouse Dragging with Smooth Damping + Parallax
    // ------------------------------------------------------------------------
    let isDragging = false;
    let activePointerId: number | null = null;
    let prevX = 0;
    let prevY = 0;

    let velX = 0;
    let velY = 0;
    let targetMouseNdcX = 0;
    let targetMouseNdcY = 0;
    let smoothParallaxX = 0;
    let smoothParallaxY = 0;

    const isInteractiveElement = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      return Boolean(target.closest('a, button, input, select, textarea, [role="button"]'));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isInteractiveElement(e.target)) return;
      isDragging = true;
      activePointerId = e.pointerId;
      prevX = e.clientX;
      prevY = e.clientY;
      velX = 0;
      velY = 0;
      interactionEl.classList.add('cursor-grabbing');
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = interactionEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetMouseNdcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        targetMouseNdcY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }

      if (!isDragging || e.pointerId !== activePointerId) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      velY = dx * 0.0072;
      velX = dy * 0.0072;
      sphereGroup.rotation.y += velY;
      sphereGroup.rotation.x = THREE.MathUtils.clamp(
        sphereGroup.rotation.x + velX,
        -1.25,
        1.25
      );
    };

    const onPointerUpOrCancel = (e: PointerEvent) => {
      if (e.pointerId !== activePointerId) return;
      isDragging = false;
      activePointerId = null;
      interactionEl.classList.remove('cursor-grabbing');
    };

    interactionEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUpOrCancel);
    window.addEventListener('pointercancel', onPointerUpOrCancel);

    // ------------------------------------------------------------------------
    // 6. Resize & WebGL Context Recovery
    // ------------------------------------------------------------------------
    let currentWidth = initialBounds.width;
    let currentHeight = initialBounds.height;

    const handleResize = () => {
      const bounds = getBounds();
      currentWidth = bounds.width;
      currentHeight = bounds.height;
      camera.aspect = currentWidth / currentHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentWidth, currentHeight);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      starMaterial.uniforms.uPixelRatio.value = isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio, 2);
      updateAnchorOffset(currentWidth);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onContextLost = (event: Event) => {
      event.preventDefault();
    };
    const onContextRestored = () => {
      handleResize();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // ------------------------------------------------------------------------
    // 7. Animation Loop (with Software-GL afterDraw pacing)
    // ------------------------------------------------------------------------
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateFloatingBadges = () => {
      for (let i = 0; i < badgeAnchors.length; i++) {
        const badgeEl = badgeRefs.current[i];
        if (!badgeEl) continue;

        badgeAnchors[i].getWorldPosition(_worldPos);
        _projected.copy(_worldPos).project(camera);

        const screenX = ((_projected.x + 1) * 0.5) * currentWidth;
        const screenY = ((-_projected.y + 1) * 0.5) * currentHeight;

        const depthFactor = THREE.MathUtils.clamp((_worldPos.z + 2.2) / 4.4, 0, 1);
        const opacity = 0.45 + depthFactor * 0.55;
        const scale = 0.86 + depthFactor * 0.16;

        badgeEl.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        badgeEl.style.opacity = opacity.toFixed(2);
        badgeEl.style.zIndex = depthFactor > 0.48 ? '18' : '6';
      }
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        starMaterial.uniforms.uTime.value = elapsed;

        smoothParallaxX = THREE.MathUtils.damp(smoothParallaxX, targetMouseNdcX, 4.5, delta);
        smoothParallaxY = THREE.MathUtils.damp(smoothParallaxY, targetMouseNdcY, 4.5, delta);

        starGroup.rotation.y = smoothParallaxX * 0.09 + elapsed * 0.012;
        starGroup.rotation.x = -smoothParallaxY * 0.07;

        camera.position.x = smoothParallaxX * 0.35;
        camera.position.y = smoothParallaxY * 0.25;
        camera.lookAt(0, 0, 0);

        if (!isDragging) {
          const dampFactor = Math.exp(-4.2 * delta);
          velX *= dampFactor;
          velY *= dampFactor;

          const idleSpeed = 0.14;
          sphereGroup.rotation.y += velY + idleSpeed * delta;
          sphereGroup.rotation.x = THREE.MathUtils.clamp(
            sphereGroup.rotation.x + velX,
            -1.25,
            1.25
          );
        }

        const corePulse = 1 + Math.sin(elapsed * 2.2) * 0.05;
        coreMesh.scale.setScalar(corePulse);
        coreMesh.rotation.y -= delta * 0.35;
        innerCage.rotation.y -= delta * 0.22;
        innerCage.rotation.x += delta * 0.12;

        ring1Pivot.rotation.z += delta * 0.48;
        ring2Pivot.rotation.z -= delta * 0.36;
      }

      scene.updateMatrixWorld();
      updateFloatingBadges();
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      interactionEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUpOrCancel);
      window.removeEventListener('pointercancel', onPointerUpOrCancel);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      starGeometry.dispose();
      starMaterial.dispose();
      geodesicSourceGeo.dispose();
      geodesicEdgesGeo.dispose();
      geodesicWireMat.dispose();
      vertexPointsMat.dispose();
      innerCageSource.dispose();
      innerCageEdges.dispose();
      innerCageMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      coreAuraGeo.dispose();
      coreAuraMat.dispose();
      glowTex.dispose();
      glowSpriteMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring1SatelliteGeo.dispose();
      ring1SatelliteMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring2SatMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactionTargetRef]);

  if (webglUnavailable) {
    return (
      <div
        className="absolute inset-0 bg-[#050711]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 72% 48%, rgba(139, 92, 246, 0.28), transparent 48%)',
        }}
      />
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden select-none">
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {FLOATING_BADGES.map((badge, index) => (
          <div
            key={badge.id}
            ref={(el) => {
              badgeRefs.current[index] = el;
            }}
            style={{
              left: 0,
              top: 0,
              backgroundColor: 'rgba(7, 11, 24, 0.86)',
            }}
            className={`absolute px-3 py-1.5 rounded-md border text-[10px] sm:text-[11px] font-mono font-medium tracking-wider whitespace-nowrap shadow-lg ${badge.accentClass}`}
          >
            {badge.label}
          </div>
        ))}
      </div>
    </div>
  );
};
