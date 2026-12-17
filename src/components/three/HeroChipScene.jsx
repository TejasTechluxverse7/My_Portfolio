import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewActive } from '../../hooks/useGraphicsMode';
import { SceneErrorBoundary } from '../ui/MotionPrimitives';

function getAccentHex(accent) {
  switch (accent) {
    case 'violet':
      return '#a855f7';
    case 'lime':
      return '#84cc16';
    case 'amber':
      return '#f59e0b';
    default:
      return '#22d3ee';
  }
}

function getSecondaryHex(accent) {
  switch (accent) {
    case 'violet':
      return '#38bdf8';
    case 'lime':
      return '#14b8a6';
    case 'amber':
      return '#f43f5e';
    default:
      return '#6366f1';
  }
}

function DieTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#091224';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
    ctx.lineWidth = 2;
    for (let i = 32; i < 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 24);
      ctx.lineTo(i, 488);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(24, i);
      ctx.lineTo(488, i);
      ctx.stroke();
    }

    ctx.fillStyle = '#0d1a33';
    ctx.fillRect(108, 108, 296, 296);
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 4;
    ctx.strokeRect(108, 108, 296, 296);

    ctx.fillStyle = '#e2f1ff';
    ctx.font = 'bold 54px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TVK // 01', 256, 232);
    ctx.fillStyle = '#22d3ee';
    ctx.font = '600 22px monospace';
    ctx.fillText('ECE · AI/ML · TCAD', 256, 292);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }, []);
}

function ChipAssembly({ accentHex, secondaryHex, pointerRef }) {
  const rootRef = useRef(null);
  const pulseRef = useRef([]);
  const neuralRef = useRef(null);
  const particlesRef = useRef(null);
  const dieMap = DieTexture();

  // Trace coordinates along the PCB
  const tracePaths = useMemo(
    () => [
      { pos: [0, 0.14, 1.35], size: [0.06, 0.02, 1.3] },
      { pos: [0.45, 0.14, 1.35], size: [0.05, 0.02, 1.25] },
      { pos: [-0.45, 0.14, 1.35], size: [0.05, 0.02, 1.25] },
      { pos: [0, 0.14, -1.35], size: [0.06, 0.02, 1.3] },
      { pos: [0.45, 0.14, -1.35], size: [0.05, 0.02, 1.25] },
      { pos: [-0.45, 0.14, -1.35], size: [0.05, 0.02, 1.25] },
      { pos: [1.35, 0.14, 0], size: [1.3, 0.02, 0.06] },
      { pos: [1.35, 0.14, 0.45], size: [1.25, 0.02, 0.05] },
      { pos: [1.35, 0.14, -0.45], size: [1.25, 0.02, 0.05] },
      { pos: [-1.35, 0.14, 0], size: [1.3, 0.02, 0.06] },
      { pos: [-1.35, 0.14, 0.45], size: [1.25, 0.02, 0.05] },
      { pos: [-1.35, 0.14, -0.45], size: [1.25, 0.02, 0.05] },
    ],
    []
  );

  // Neural-network nodes hovering over silicon die
  const { nodePositions, lineGeo } = useMemo(() => {
    const layers = [
      [
        [-1.3, 1.05, -0.5],
        [-1.3, 1.45, 0.0],
        [-1.3, 1.05, 0.5],
      ],
      [
        [0, 1.35, -0.6],
        [0, 1.75, 0.0],
        [0, 1.35, 0.6],
        [0, 0.95, 0.0],
      ],
      [
        [1.3, 1.15, -0.35],
        [1.3, 1.5, 0.35],
      ],
    ];
    const nodes = layers.flat();
    const verts = [];
    for (let l = 0; l < layers.length - 1; l += 1) {
      for (const a of layers[l]) {
        for (const b of layers[l + 1]) {
          verts.push(...a, ...b);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return { nodePositions: nodes, lineGeo: geo };
  }, []);

  // Orbiting electrons / data particles
  const particleGeo = useMemo(() => {
    const count = 160;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.35 + (i % 5) * 0.35;
      const theta = (i / count) * Math.PI * 2 * 3;
      const y = Math.sin(i * 0.8) * 1.1;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollRatio = Math.min(1, window.scrollY / Math.max(window.innerHeight * 0.9, 1));

    // Scroll-driven camera path + subtle mouse parallax
    const targetCamX = pointerRef.current.x * 0.65 + Math.sin(scrollRatio * 1.4) * 1.4;
    const targetCamY = 2.4 + pointerRef.current.y * 0.45 - scrollRatio * 0.7;
    const targetCamZ = 5.4 - scrollRatio * 1.2;

    state.camera.position.x += (targetCamX - state.camera.position.x) * 0.06;
    state.camera.position.y += (targetCamY - state.camera.position.y) * 0.06;
    state.camera.position.z += (targetCamZ - state.camera.position.z) * 0.06;
    state.camera.lookAt(0, 0.35, 0);

    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.25) * 0.22 + pointerRef.current.x * 0.28 + scrollRatio * 0.85;
      rootRef.current.rotation.x = 0.22 + pointerRef.current.y * 0.16;
    }

    if (neuralRef.current) {
      neuralRef.current.position.y = Math.sin(t * 1.4) * 0.06;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.22;
      particlesRef.current.rotation.z = Math.sin(t * 0.3) * 0.12;
    }

    pulseRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const wave = (Math.sin(t * 3.2 - idx * 0.55) + 1) * 0.5;
      mesh.material.emissiveIntensity = 0.4 + wave * 1.8;
    });
  });

  // Pins around chip perimeter
  const pins = useMemo(() => {
    const arr = [];
    for (let i = -3; i <= 3; i += 1) {
      const p = i * 0.24;
      arr.push([p, 0.19, 1.02], [p, 0.19, -1.02], [1.02, 0.19, p], [-1.02, 0.19, p]);
    }
    return arr;
  }, []);

  return (
    <group ref={rootRef}>
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.22}>
        {/* PCB Base Board */}
        <mesh position={[0, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[4.2, 0.22, 4.2]} />
          <meshStandardMaterial color="#0b1528" metalness={0.55} roughness={0.35} />
        </mesh>

        {/* Gold PCB Corner Mounting Standoffs */}
        {[
          [-1.85, 0.14, -1.85],
          [1.85, 0.14, -1.85],
          [-1.85, 0.14, 1.85],
          [1.85, 0.14, 1.85],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <cylinderGeometry args={[0.12, 0.12, 0.08, 16]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}

        {/* Pulsing Circuit Traces */}
        {tracePaths.map((tr, idx) => (
          <mesh
            key={idx}
            position={tr.pos}
            ref={(el) => {
              pulseRef.current[idx] = el;
            }}
          >
            <boxGeometry args={tr.size} />
            <meshStandardMaterial
              color={accentHex}
              emissive={accentHex}
              emissiveIntensity={1.2}
              toneMapped={false}
            />
          </mesh>
        ))}

        {/* Central Package Substrate */}
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[1.95, 0.22, 1.95]} />
          <meshStandardMaterial color="#111c33" metalness={0.65} roughness={0.28} />
        </mesh>

        {/* Silicon Die Top Plate */}
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[1.45, 0.06, 1.45]} />
          <meshStandardMaterial
            map={dieMap}
            metalness={0.7}
            roughness={0.22}
            emissive={accentHex}
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Gold Package Pins */}
        {pins.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.09, 0.08, 0.09]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.92} roughness={0.18} />
          </mesh>
        ))}

        {/* Floating Neural-Network Node Graph */}
        <group ref={neuralRef}>
          <lineSegments geometry={lineGeo}>
            <lineBasicMaterial color={secondaryHex} transparent opacity={0.68} />
          </lineSegments>
          {nodePositions.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.085, 16, 16]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? accentHex : secondaryHex}
                emissive={idx % 2 === 0 ? accentHex : secondaryHex}
                emissiveIntensity={1.7}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>

        {/* Glowing Orbital Ring */}
        <mesh rotation={[Math.PI / 2.3, 0.25, 0]} position={[0, 0.4, 0]}>
          <torusGeometry args={[2.55, 0.015, 12, 96]} />
          <meshBasicMaterial color={accentHex} transparent opacity={0.42} />
        </mesh>
      </Float>

      {/* Orbiting Data Particles */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial color={accentHex} size={0.055} transparent opacity={0.85} sizeAttenuation />
      </points>
    </group>
  );
}

/**
 * Crisp 2D Canvas PCB + Neural-Graph fallback for mobile, low-power, or WebGL-unavailable devices.
 */
function HeroChip2DFallback({ accentHex, secondaryHex }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let t = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.height = rect.height * Math.min(window.devicePixelRatio || 1, 1.5);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.025;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const die = Math.min(w, h) * 0.34;

      // Circuit traces
      ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i += 1) {
        const offset = i * (die * 0.22);
        const alpha = 0.25 + 0.5 * Math.abs(Math.sin(t - i * 0.5));
        ctx.strokeStyle = accentHex;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(cx + offset, cy - die * 0.92);
        ctx.lineTo(cx + offset, cy + die * 0.92);
        ctx.moveTo(cx - die * 0.92, cy + offset);
        ctx.lineTo(cx + die * 0.92, cy + offset);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Silicon die box
      ctx.fillStyle = '#0b1528';
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(cx - die / 2, cy - die / 2, die, die, 14);
      ctx.fill();
      ctx.stroke();

      // Orbiting particles
      for (let i = 0; i < 16; i += 1) {
        const a = t * 0.7 + (i / 16) * Math.PI * 2;
        const r = die * 0.75 + Math.sin(t + i) * 10;
        ctx.fillStyle = i % 2 === 0 ? accentHex : secondaryHex;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.65, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#eef4ff';
      ctx.font = `bold ${Math.max(14, Math.round(die * 0.16))}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TVK // ECE + AI', cx, cy);

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [accentHex, secondaryHex]);

  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <canvas ref={canvasRef} className="h-full w-full" aria-label="2D PCB and neural network visual fallback" />
    </div>
  );
}

export function HeroChipScene() {
  const { accent, graphics } = usePortfolio();
  const [containerRef, inView] = useInViewActive('150px');
  const pointerRef = useRef({ x: 0, y: 0 });
  const accentHex = getAccentHex(accent);
  const secondaryHex = getSecondaryHex(accent);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: -((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const show3D = graphics.use3D || graphics.allowSimple3DOnMobile;

  return (
    <div
      ref={containerRef}
      data-cursor="3d"
      onPointerMove={handleMove}
      className="relative h-[340px] sm:h-[420px] lg:h-[500px] w-full rounded-3xl glass-panel-glow overflow-hidden"
    >
      <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-bg/75 border border-white/10 px-3 py-1 backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
          {show3D ? '3D Silicon Die // Interactive' : '2D Eco Hardware Render'}
        </span>
      </div>

      <SceneErrorBoundary fallback={<HeroChip2DFallback accentHex={accentHex} secondaryHex={secondaryHex} />}>
        {show3D ? (
          <Canvas
            dpr={[1, graphics.dprMax]}
            frameloop={inView && !graphics.reducedMotion ? 'always' : 'never'}
            camera={{ position: [0, 2.4, 5.4], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.55} />
            <directionalLight position={[5, 8, 5]} intensity={1.3} color="#ffffff" />
            <pointLight position={[-3, 3, -2]} intensity={1.6} color={accentHex} />
            <pointLight position={[3, 2, 3]} intensity={1.4} color={secondaryHex} />
            <ChipAssembly accentHex={accentHex} secondaryHex={secondaryHex} pointerRef={pointerRef} />
            {!graphics.isMobile && (
              <EffectComposer multisampling={0}>
                <Bloom intensity={0.65} luminanceThreshold={0.45} mipmapBlur />
              </EffectComposer>
            )}
          </Canvas>
        ) : (
          <HeroChip2DFallback accentHex={accentHex} secondaryHex={secondaryHex} />
        )}
      </SceneErrorBoundary>
    </div>
  );
}
