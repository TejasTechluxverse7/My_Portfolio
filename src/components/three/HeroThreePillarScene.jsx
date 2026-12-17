import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CloudRain, Cpu, Layers, Radio, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewActive } from '../../hooks/useGraphicsMode';
import { useThemeTokens } from '../../hooks/useThemeTokens';
import { FigureCaption, SceneErrorBoundary } from '../ui/MotionPrimitives';

/**
 * Restrained 3D Hero Apparatus:
 * Monochrome graphite/ceramic geometry + ONE restrained accent color matching active theme tokens.
 * No particle storms, no neon bloom.
 * Blends across Wireless platoon (RF rings + VLC beams), rotating MOSFET die, and AI decision graph.
 */
function RestrainedAssembly({ weather, focusMode, pointerRef, tokens }) {
  const worldRef = useRef(null);
  const rfRingRefs = useRef([]);
  const vlcConeRefs = useRef([]);
  const carrierRef = useRef(null);
  const mosfetGroupRef = useRef(null);
  const nodeRefs = useRef([]);

  const monoStruct = tokens.isDark ? '#3a3f3a' : '#4a4e54';
  const monoPlate = tokens.isDark ? '#252925' : '#d6d2c8';
  const monoWire = tokens.isDark ? '#686d67' : '#8b8f94';
  const roadColor = tokens.isDark ? '#1e221e' : '#e4e0d6';

  const carrierGeo = useMemo(() => {
    const count = 24;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = ((i / count) - 0.5) * 1.3;
      pos[i * 3 + 1] = 0.04 + (i % 2) * 0.03;
      pos[i * 3 + 2] = ((i % 5) - 2) * 0.14;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  const { nodes, edgeGeo } = useMemo(() => {
    const layers = [
      [
        [-1.6, 1.5, -0.4],
        [-1.6, 1.82, 0.0],
        [-1.6, 1.5, 0.4],
      ],
      [
        [0.0, 1.66, -0.45],
        [0.0, 1.98, 0.0],
        [0.0, 1.66, 0.45],
      ],
      [
        [1.6, 1.86, -0.4],
        [1.6, 1.6, 0.0],
        [1.6, 1.35, 0.4],
      ],
    ];
    const flat = layers.flat();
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
    return { nodes: flat, edgeGeo: geo };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollBlend = Math.min(1, window.scrollY / Math.max(window.innerHeight * 0.85, 1));

    let targetCamPos = [
      pointerRef.current.x * 0.45 + Math.sin(scrollBlend * Math.PI) * 1.1,
      2.1 - scrollBlend * 0.45 + pointerRef.current.y * 0.25,
      6.0 - scrollBlend * 0.7,
    ];
    let targetLook = [0, 0.45, 0];

    if (focusMode === 'wireless') {
      targetCamPos = [pointerRef.current.x * 0.4 + 1.4, 1.45, 4.9];
      targetLook = [0, -0.55, 0];
    } else if (focusMode === 'semiconductors') {
      targetCamPos = [pointerRef.current.x * 0.4 - 1.2, 1.25, 4.3];
      targetLook = [0, 0.35, 0];
    } else if (focusMode === 'ai-ml') {
      targetCamPos = [pointerRef.current.x * 0.4, 2.25, 4.5];
      targetLook = [0, 1.62, 0];
    }

    state.camera.position.lerp(new THREE.Vector3(...targetCamPos), 0.055);
    state.camera.lookAt(...targetLook);

    if (worldRef.current) {
      worldRef.current.rotation.y = Math.sin(t * 0.16) * 0.14 + pointerRef.current.x * 0.18;
    }

    const vlcVisibility = Math.max(0.08, 1 - weather * 0.9);
    const rfScale = 0.65 + weather * 0.75;

    vlcConeRefs.current.forEach((cone) => {
      if (!cone) return;
      cone.material.opacity = 0.32 * vlcVisibility;
    });

    rfRingRefs.current.forEach((ring, idx) => {
      if (!ring) return;
      const cycle = (t * 0.7 + idx * 0.33) % 1;
      const scale = 0.35 + cycle * 1.35 * rfScale;
      ring.scale.set(scale, scale, 1);
      ring.material.opacity = (1 - cycle) * 0.55;
    });

    if (mosfetGroupRef.current) {
      mosfetGroupRef.current.rotation.y = t * 0.3;
    }
    if (carrierRef.current) {
      const cAttr = carrierRef.current.geometry.attributes.position;
      for (let i = 0; i < cAttr.count; i += 1) {
        let x = cAttr.getX(i) + delta * 0.65;
        if (x > 0.65) x = -0.65;
        cAttr.setX(i, x);
      }
      cAttr.needsUpdate = true;
    }

    const chosenIdx = weather < 0.35 ? 6 : weather < 0.72 ? 7 : 8;
    nodeRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.scale.setScalar(idx === chosenIdx ? 1.4 : 1.0);
    });
  });

  const platoonX = [-1.4, 0.0, 1.4];

  return (
    <group ref={worldRef}>
      {/* Layer 1: Wireless Platoon */}
      <group position={[0, -0.82, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.6, 1.7]} />
          <meshStandardMaterial color={roadColor} roughness={0.9} metalness={0.05} />
        </mesh>
        {[-0.78, 0.78].map((z, i) => (
          <mesh key={i} position={[0, 0.008, z]}>
            <boxGeometry args={[5.6, 0.01, 0.02]} />
            <meshBasicMaterial color={monoWire} />
          </mesh>
        ))}

        {platoonX.map((xPos, idx) => (
          <group key={xPos} position={[xPos, 0.12, 0]}>
            <mesh>
              <boxGeometry args={[0.68, 0.18, 0.38]} />
              <meshStandardMaterial color={monoStruct} roughness={0.6} metalness={0.2} />
            </mesh>
            <mesh position={[-0.04, 0.14, 0]}>
              <boxGeometry args={[0.36, 0.12, 0.32]} />
              <meshStandardMaterial color={monoPlate} roughness={0.5} metalness={0.2} />
            </mesh>
            <mesh position={[-0.1, 0.25, 0]}>
              <cylinderGeometry args={[0.012, 0.014, 0.12, 8]} />
              <meshBasicMaterial color={tokens.accent} />
            </mesh>
            <mesh
              position={[-0.1, 0.32, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              ref={(el) => {
                rfRingRefs.current[idx] = el;
              }}
            >
              <ringGeometry args={[0.2, 0.23, 32]} />
              <meshBasicMaterial color={tokens.accent} transparent opacity={0.5} side={THREE.DoubleSide} />
            </mesh>

            {idx < 2 && (
              <mesh
                position={[0.74, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                ref={(el) => {
                  vlcConeRefs.current[idx] = el;
                }}
              >
                <coneGeometry args={[0.2, 0.8, 18, 1, true]} />
                <meshBasicMaterial color={tokens.accent} transparent opacity={0.3} side={THREE.DoubleSide} depthWrite={false} />
              </mesh>
            )}
          </group>
        ))}
      </group>

      {/* Layer 2: Rotating MOSFET Cross-Section */}
      <group>
        <gridHelper key={tokens.isDark ? 'grid-dark' : 'grid-light'} args={[5.0, 14, monoWire, monoPlate]} position={[0, -0.02, 0]} />
        <group ref={mosfetGroupRef} position={[0, 0.34, 0]}>
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[2.0, 0.24, 1.05]} />
            <meshStandardMaterial color={monoPlate} roughness={0.65} metalness={0.15} />
          </mesh>
          {[-0.74, 0.74].map((x, i) => (
            <mesh key={i} position={[x, 0.04, 0]}>
              <boxGeometry args={[0.38, 0.14, 0.9]} />
              <meshStandardMaterial color={monoStruct} roughness={0.45} metalness={0.35} />
            </mesh>
          ))}
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.88, 0.04, 0.9]} />
            <meshStandardMaterial color={monoWire} transparent opacity={0.45} />
          </mesh>
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[0.72, 0.12, 0.92]} />
            <meshStandardMaterial color={tokens.accent} roughness={0.35} metalness={0.3} />
          </mesh>
          <points ref={carrierRef} geometry={carrierGeo}>
            <pointsMaterial color={tokens.accent} size={0.05} />
          </points>
        </group>
      </group>

      {/* Layer 3: AI/ML Link Decision Graph */}
      <group>
        <lineSegments geometry={edgeGeo}>
          <lineBasicMaterial color={monoWire} transparent opacity={0.55} />
        </lineSegments>
        {nodes.map((pos, idx) => {
          const isChosen = idx === (weather < 0.35 ? 6 : weather < 0.72 ? 7 : 8);
          return (
            <mesh
              key={idx}
              position={pos}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                color={isChosen ? tokens.accent : monoStruct}
                roughness={0.4}
                metalness={0.2}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function Hero2DNotebookFallback({ weather, decisionLabel, tokens }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, r.width * Math.min(window.devicePixelRatio || 1, 1.5));
    canvas.height = Math.max(240, r.height * Math.min(window.devicePixelRatio || 1, 1.5));

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = tokens.surfaceAlt;
    ctx.fillRect(0, 0, w, h);

    // Graph-paper grid
    ctx.strokeStyle = tokens.gridLine;
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Neural graph
    const pts = [
      [w * 0.28, h * 0.22],
      [w * 0.5, h * 0.16],
      [w * 0.72, h * 0.22],
    ];
    ctx.strokeStyle = tokens.muted;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.lineTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.stroke();
    pts.forEach(([px, py], i) => {
      ctx.fillStyle = i === 2 ? tokens.accent : tokens.ink;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // MOSFET Schematic Cross-section
    const mw = w * 0.42;
    const mx = (w - mw) / 2;
    const my = h * 0.44;
    ctx.strokeStyle = tokens.ink;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(mx, my, mw, 34);
    ctx.fillStyle = tokens.accent;
    ctx.fillRect(mx + mw * 0.34, my - 10, mw * 0.32, 10);

    // Vehicle platoon & VLC/RF indicator
    const ry = h * 0.77;
    ctx.fillStyle = tokens.ink;
    [w * 0.24, w * 0.5, w * 0.76].forEach((cx, i) => {
      ctx.fillRect(cx - 18, ry - 12, 36, 12);
      if (i < 2) {
        ctx.fillStyle = tokens.accent;
        ctx.globalAlpha = Math.max(0.12, 0.45 * (1 - weather));
        ctx.beginPath();
        ctx.moveTo(cx + 18, ry - 6);
        ctx.lineTo(cx + 76, ry - 16);
        ctx.lineTo(cx + 76, ry + 4);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = tokens.ink;
      }
    });

    ctx.fillStyle = tokens.ink;
    ctx.font = '11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Selector Output: ${decisionLabel}`, w / 2, h * 0.92);
  }, [weather, decisionLabel, tokens]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label="Technical apparatus diagram fallback" />;
}

export function HeroThreePillarScene() {
  const { graphics, activePillar } = usePortfolio();
  const tokens = useThemeTokens();
  const [containerRef, inView] = useInViewActive('150px');
  const pointerRef = useRef({ x: 0, y: 0 });
  const [weather, setWeather] = useState(0.2);
  const [manualLayer, setManualLayer] = useState('all');

  const focusMode =
    manualLayer !== 'all'
      ? manualLayer
      : activePillar === 'Wireless'
        ? 'wireless'
        : activePillar === 'Semiconductors'
          ? 'semiconductors'
          : activePillar === 'AI-ML'
            ? 'ai-ml'
            : 'all';

  const decisionLabel =
    weather < 0.35
      ? 'VLC Optical Primary'
      : weather < 0.72
        ? 'Aggregated RF + VLC'
        : 'RF Resilient Fallback';

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: -((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const show3D = graphics.use3D || graphics.allowSimple3DOnMobile;

  return (
    <figure className="space-y-1">
      <div
        ref={containerRef}
        onPointerMove={handleMove}
        className="lab-card rounded-lg overflow-hidden flex flex-col h-[380px] sm:h-[430px]"
      >
        {/* Instrument Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--border)] bg-surface-alt px-3 py-2">
          <div className="flex flex-wrap items-center gap-1">
            {[
              { id: 'all', label: 'All Layers', icon: Layers },
              { id: 'wireless', label: 'Wireless', icon: Radio },
              { id: 'semiconductors', label: 'MOSFET', icon: Cpu },
              { id: 'ai-ml', label: 'AI/ML', icon: Sparkles },
            ].map((btn) => {
              const Icon = btn.icon;
              const active = focusMode === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setManualLayer(btn.id)}
                  className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1 font-mono text-[10px] border transition-colors duration-200 ${
                    active
                      ? 'border-accent bg-accent text-accent-ink font-medium'
                      : 'border-[color:var(--border)] bg-surface text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="h-3 w-3" strokeWidth={1.5} />
                  {btn.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] text-ink">
            Mode: <strong className="text-accent">{decisionLabel}</strong>
          </span>
        </div>

        {/* 3D / 2D Apparatus Viewport */}
        <div className="relative flex-1 w-full bg-surface-alt">
          <SceneErrorBoundary fallback={<Hero2DNotebookFallback weather={weather} decisionLabel={decisionLabel} tokens={tokens} />}>
            {show3D ? (
              <Canvas
                dpr={[1, graphics.dprMax]}
                frameloop={inView && !graphics.reducedMotion ? 'always' : 'never'}
                camera={{ position: [0, 2.1, 6.0], fov: 40 }}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={tokens.isDark ? 0.75 : 1.05} />
                <directionalLight position={[5, 8, 5]} intensity={tokens.isDark ? 1.15 : 1.4} />
                <directionalLight position={[-4, 3, -3]} intensity={0.45} color={tokens.accent} />
                <RestrainedAssembly weather={weather} focusMode={focusMode} pointerRef={pointerRef} tokens={tokens} />
              </Canvas>
            ) : (
              <Hero2DNotebookFallback weather={weather} decisionLabel={decisionLabel} tokens={tokens} />
            )}
          </SceneErrorBoundary>
        </div>

        {/* Weather Attenuation Calibration Control */}
        <div className="border-t border-[color:var(--border)] bg-surface px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-ink">
            <CloudRain className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
            <span>Attenuation (Rain / Fog):</span>
            <strong className="text-accent tabular-nums">{Math.round(weather * 100)}%</strong>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={weather}
            aria-label="Rain and fog optical attenuation intensity"
            onChange={(e) => setWeather(Number(e.target.value))}
            className="flex-1 min-w-[130px] accent-[rgb(var(--accent-rgb))] cursor-pointer"
          />
        </div>
      </div>

      <FigureCaption
        fig="Fig. 1"
        text="Coupled 3D view of hybrid RF–VLC vehicle platooning, rotating n-MOSFET channel die, and ML link-mode selector."
      />
    </figure>
  );
}
