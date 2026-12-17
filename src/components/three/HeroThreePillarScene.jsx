import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { CloudRain, Cpu, Layers, Radio, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewActive } from '../../hooks/useGraphicsMode';
import { SceneErrorBoundary } from '../ui/MotionPrimitives';

/**
 * Three-Layer Interactive 3D Hero Scene:
 * 1) Wireless Layer (Cyan + Amber): Vehicle platoon on highway with cyan RF radio wave rings & amber VLC headlight/taillight beams fading in rain/fog.
 * 2) Semiconductor Layer (Amber/Silicon-Gold): Rotating 3D MOSFET cross-section with glowing gate, source, drain, wafer-die backdrop & carrier particles.
 * 3) AI/ML Layer (Violet): Neural-network graph pulsing as it dynamically chooses RF vs VLC vs Aggregated based on weather attenuation.
 */

function ThreePillarAssembly({ weather, focusMode, pointerRef }) {
  const worldRef = useRef(null);
  const wirelessRef = useRef(null);
  const semiRef = useRef(null);
  const aiRef = useRef(null);

  const rfRingRefs = useRef([]);
  const vlcConeRefs = useRef([]);
  const rainRef = useRef(null);
  const carrierRef = useRef(null);
  const mosfetGroupRef = useRef(null);
  const nodeRefs = useRef([]);

  // Carrier flow initial offsets across MOSFET channel
  const carrierGeo = useMemo(() => {
    const count = 42;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = ((i / count) - 0.5) * 1.4;
      pos[i * 3 + 1] = 0.04 + (i % 3) * 0.03;
      pos[i * 3 + 2] = ((i % 7) - 3) * 0.11;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  // Rain / Fog streak particles
  const rainGeo = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 6.5;
      pos[i * 3 + 1] = Math.random() * 3.8 - 0.4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);

  // Neural-Network decision graph (Input: Dist/Weather/SNR -> Hidden -> Output: RF / Agg / VLC)
  const { nodes, edgeGeo } = useMemo(() => {
    const layers = [
      [
        [-1.7, 1.55, -0.45],
        [-1.7, 1.9, 0.0],
        [-1.7, 1.55, 0.45],
      ],
      [
        [0.0, 1.7, -0.55],
        [0.0, 2.05, 0.0],
        [0.0, 1.7, 0.55],
      ],
      [
        [1.7, 1.95, -0.45], // Node index 6 -> VLC
        [1.7, 1.68, 0.0],  // Node index 7 -> Aggregated
        [1.7, 1.4, 0.45],  // Node index 8 -> RF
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
    const scrollBlend = Math.min(1, window.scrollY / Math.max(window.innerHeight * 0.9, 1));

    // Scroll-driven camera path + mouse parallax
    let targetCamPos = [pointerRef.current.x * 0.7, 2.15 + pointerRef.current.y * 0.4, 6.1 - scrollBlend * 0.7];
    let targetLook = [0, 0.45, 0];

    if (focusMode === 'wireless') {
      targetCamPos = [pointerRef.current.x * 0.5 + 1.8, 1.55, 5.1];
      targetLook = [0, -0.55, 0];
    } else if (focusMode === 'semiconductors') {
      targetCamPos = [pointerRef.current.x * 0.5 - 1.4, 1.3, 4.4];
      targetLook = [0, 0.3, 0];
    } else if (focusMode === 'ai-ml') {
      targetCamPos = [pointerRef.current.x * 0.5, 2.3, 4.6];
      targetLook = [0, 1.65, 0];
    } else {
      // Blend smoothly with scroll across the 3 layers
      targetCamPos = [
        pointerRef.current.x * 0.65 + Math.sin(scrollBlend * Math.PI) * 1.3,
        2.1 - scrollBlend * 0.55 + pointerRef.current.y * 0.35,
        6.1 - scrollBlend * 0.9,
      ];
    }

    state.camera.position.lerp(new THREE.Vector3(...targetCamPos), 0.06);
    state.camera.lookAt(...targetLook);

    if (worldRef.current) {
      worldRef.current.rotation.y = Math.sin(t * 0.2) * 0.16 + pointerRef.current.x * 0.22;
    }

    // 1. Wireless Layer Animations (RF rings + VLC optical cones attenuated by weather)
    const vlcVisibility = Math.max(0.08, 1 - weather * 0.9);
    const rfGain = 0.7 + weather * 1.4;

    vlcConeRefs.current.forEach((cone, idx) => {
      if (!cone) return;
      cone.material.opacity = (0.28 + Math.sin(t * 4 + idx) * 0.06) * vlcVisibility;
      cone.scale.setScalar(0.8 + vlcVisibility * 0.25);
    });

    rfRingRefs.current.forEach((ring, idx) => {
      if (!ring) return;
      const cycle = (t * 0.9 + idx * 0.33) % 1;
      const scale = 0.35 + cycle * 1.55;
      ring.scale.set(scale, scale, 1);
      ring.material.opacity = (1 - cycle) * 0.65 * Math.min(1, rfGain * 0.75);
    });

    // Rain fall
    if (rainRef.current) {
      const attr = rainRef.current.geometry.attributes.position;
      for (let i = 0; i < attr.count; i += 1) {
        let y = attr.getY(i) - delta * (2.5 + weather * 4.2);
        if (y < -1.1) y = 2.6;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
      rainRef.current.material.opacity = weather * 0.65;
    }

    // 2. Semiconductor Layer Animations (MOSFET rotation + electron carrier flow)
    if (mosfetGroupRef.current) {
      mosfetGroupRef.current.rotation.y = t * 0.45;
      mosfetGroupRef.current.position.y = 0.35 + Math.sin(t * 1.2) * 0.06;
    }
    if (carrierRef.current) {
      const cAttr = carrierRef.current.geometry.attributes.position;
      for (let i = 0; i < cAttr.count; i += 1) {
        let x = cAttr.getX(i) + delta * 0.85;
        if (x > 0.7) x = -0.7;
        cAttr.setX(i, x);
      }
      cAttr.needsUpdate = true;
    }

    // 3. AI/ML Layer Animations (Active output node switches VLC -> Aggregated -> RF)
    const chosenIndex = weather < 0.35 ? 6 : weather < 0.72 ? 7 : 8;
    nodeRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const isChosen = idx === chosenIndex;
      const pulse = 0.8 + Math.sin(t * 5 + idx) * 0.5;
      mesh.material.emissiveIntensity = isChosen ? 2.4 : idx < 6 ? 0.9 + pulse * 0.4 : 0.25;
      mesh.scale.setScalar(isChosen ? 1.45 : 1.0);
    });
  });

  const platoonZ = [-1.45, 0.0, 1.45];

  return (
    <group ref={worldRef}>
      {/* ==================== LAYER 1: WIRELESS PLATOON (Bottom Plane) ==================== */}
      <group ref={wirelessRef} position={[0, -0.85, 0]}>
        {/* Highway Asphalt Strip */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[5.8, 1.8]} />
          <meshStandardMaterial color="#0b1322" roughness={0.85} metalness={0.15} />
        </mesh>
        {/* Lane edge glow rails */}
        {[-0.82, 0.82].map((z, i) => (
          <mesh key={i} position={[0, 0.01, z]}>
            <boxGeometry args={[5.8, 0.015, 0.03]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.65} />
          </mesh>
        ))}

        {/* 3-Vehicle Platoon */}
        {platoonZ.map((xPos, idx) => (
          <group key={xPos} position={[xPos, 0.14, 0]}>
            {/* Chassis */}
            <mesh>
              <boxGeometry args={[0.72, 0.2, 0.4]} />
              <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.3} />
            </mesh>
            {/* Cabin */}
            <mesh position={[-0.04, 0.16, 0]}>
              <boxGeometry args={[0.38, 0.14, 0.34]} />
              <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.25} />
            </mesh>
            {/* Roof RF Antenna */}
            <mesh position={[-0.1, 0.29, 0]}>
              <cylinderGeometry args={[0.012, 0.015, 0.14, 8]} />
              <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.5} />
            </mesh>
            {/* Expanding Cyan RF Radio Wave Rings */}
            <mesh
              position={[-0.1, 0.36, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              ref={(el) => {
                rfRingRefs.current[idx] = el;
              }}
            >
              <ringGeometry args={[0.22, 0.26, 32]} />
              <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} side={THREE.DoubleSide} />
            </mesh>

            {/* Amber VLC Headlight / Inter-vehicle Light Cones */}
            {idx < 2 && (
              <mesh
                position={[0.78, 0.0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                ref={(el) => {
                  vlcConeRefs.current[idx] = el;
                }}
              >
                <coneGeometry args={[0.22, 0.85, 20, 1, true]} />
                <meshBasicMaterial color="#f59e0b" transparent opacity={0.3} side={THREE.DoubleSide} depthWrite={false} />
              </mesh>
            )}
          </group>
        ))}

        {/* Rain / Fog Particles */}
        <points ref={rainRef} geometry={rainGeo} position={[0, 0.5, 0]}>
          <pointsMaterial color="#93c5fd" size={0.045} transparent opacity={0} />
        </points>
      </group>

      {/* ==================== LAYER 2: SEMICONDUCTOR MOSFET (Mid Plane) ==================== */}
      <group ref={semiRef}>
        {/* Wafer Die Grid Backdrop */}
        <gridHelper args={[5.2, 16, '#f59e0b', '#334155']} position={[0, -0.02, 0]} />

        <group ref={mosfetGroupRef} position={[0, 0.35, 0]}>
          {/* p-Substrate Base */}
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[2.1, 0.26, 1.1]} />
            <meshStandardMaterial color="#1c1917" metalness={0.55} roughness={0.35} />
          </mesh>
          {/* Source (S) & Drain (D) n+ Wells */}
          {[-0.78, 0.78].map((x, idx) => (
            <group key={idx} position={[x, 0.04, 0]}>
              <mesh>
                <boxGeometry args={[0.42, 0.14, 0.95]} />
                <meshStandardMaterial color="#d97706" emissive="#f59e0b" emissiveIntensity={0.45} metalness={0.75} roughness={0.22} />
              </mesh>
              {/* Metallic Contact Pad */}
              <mesh position={[0, 0.11, 0]}>
                <boxGeometry args={[0.24, 0.08, 0.72]} />
                <meshStandardMaterial color="#fbbf24" metalness={0.92} roughness={0.15} />
              </mesh>
            </group>
          ))}
          {/* Gate Oxide (SiO2) */}
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.92, 0.04, 0.95]} />
            <meshStandardMaterial color="#38bdf8" transparent opacity={0.45} />
          </mesh>
          {/* Glowing Polysilicon Gate (G) */}
          <mesh position={[0, 0.11, 0]}>
            <boxGeometry args={[0.76, 0.14, 0.96]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={1.25} metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Electron Carrier Flow Particles */}
          <points ref={carrierRef} geometry={carrierGeo}>
            <pointsMaterial color="#22d3ee" size={0.055} transparent opacity={0.95} />
          </points>
        </group>
      </group>

      {/* ==================== LAYER 3: AI/ML DECISION GRAPH (Top Plane) ==================== */}
      <group ref={aiRef}>
        <lineSegments geometry={edgeGeo}>
          <lineBasicMaterial color="#a855f7" transparent opacity={0.55} />
        </lineSegments>
        {nodes.map((pos, idx) => {
          const isOutVlc = idx === 6;
          const isOutRF = idx === 8;
          const col = isOutVlc ? '#f59e0b' : isOutRF ? '#22d3ee' : '#a855f7';
          return (
            <mesh
              key={idx}
              position={pos}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.085, 16, 16]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={1.1} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/**
 * 2D Interactive Canvas Fallback for mobile / low-power / reduced-motion devices.
 */
function Hero2DFallback({ weather, decisionLabel }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let t = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.height = r.height * Math.min(window.devicePixelRatio || 1, 1.5);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.03;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Top: AI/ML Violet Neural Graph
      const layers = [
        [w * 0.25, h * 0.2],
        [w * 0.5, h * 0.16],
        [w * 0.75, h * 0.2],
      ];
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(layers[0][0], layers[0][1]);
      ctx.lineTo(layers[1][0], layers[1][1]);
      ctx.lineTo(layers[2][0], layers[2][1]);
      ctx.stroke();

      layers.forEach(([x, y], i) => {
        ctx.fillStyle = i === 2 ? (weather < 0.35 ? '#f59e0b' : '#22d3ee') : '#a855f7';
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      });

      // Middle: MOSFET Cross-Section (Amber)
      const mw = w * 0.44;
      const mx = (w - mw) / 2;
      const my = h * 0.44;
      ctx.fillStyle = '#1c1917';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.fillRect(mx, my, mw, 36);
      ctx.strokeRect(mx, my, mw, 36);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(mx + mw * 0.32, my - 12, mw * 0.36, 12);

      // Bottom: Wireless Platoon + RF Rings + VLC Cones
      const ry = h * 0.78;
      ctx.fillStyle = '#0b1322';
      ctx.fillRect(w * 0.08, ry, w * 0.84, 24);
      const cars = [w * 0.22, w * 0.5, w * 0.78];
      const vlcAlpha = Math.max(0.08, 0.45 * (1 - weather));

      cars.forEach((cx, i) => {
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 22, ry - 14, 44, 14);
        // RF wave arc
        const rad = 14 + ((t * 18 + i * 10) % 28);
        ctx.strokeStyle = `rgba(34, 211, 238, ${Math.max(0, 1 - rad / 42)})`;
        ctx.beginPath();
        ctx.arc(cx, ry - 16, rad, Math.PI, 0);
        ctx.stroke();

        // VLC beam
        if (i < 2) {
          ctx.fillStyle = `rgba(245, 158, 11, ${vlcAlpha})`;
          ctx.beginPath();
          ctx.moveTo(cx + 22, ry - 8);
          ctx.lineTo(cx + 90, ry - 22);
          ctx.lineTo(cx + 90, ry + 4);
          ctx.closePath();
          ctx.fill();
        }
      });

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`AI Decision: ${decisionLabel}`, w / 2, h * 0.94);

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [weather, decisionLabel]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label="2D Three-Pillar visual fallback" />;
}

export function HeroThreePillarScene() {
  const { graphics, activePillar } = usePortfolio();
  const [containerRef, inView] = useInViewActive('150px');
  const pointerRef = useRef({ x: 0, y: 0 });
  const [weather, setWeather] = useState(0.18);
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
      ? 'VLC Primary (High Optical SNR)'
      : weather < 0.72
        ? 'Hybrid RF + VLC Aggregated'
        : 'RF Primary (Optical Rain/Fog Fade)';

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
      className="relative h-[390px] sm:h-[460px] lg:h-[520px] w-full rounded-3xl glass-panel-glow overflow-hidden flex flex-col"
    >
      {/* Top HUD: Layer Switcher + Live AI Link Decision */}
      <div className="pointer-events-auto relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-bg/70 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-1">
          {[
            { id: 'all', label: 'All 3 Layers', icon: Layers },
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
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] border transition-colors ${
                  active
                    ? 'border-accent bg-accent/20 text-ink font-semibold'
                    : 'border-white/10 text-muted hover:text-ink'
                }`}
              >
                <Icon className="h-3 w-3 text-accent" />
                {btn.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10px] text-ink bg-surface/80 border border-white/10 rounded-full px-2.5 py-1">
          Model Pick: <strong className="text-accent">{decisionLabel}</strong>
        </span>
      </div>

      {/* 3D / 2D Viewport */}
      <div className="relative flex-1 w-full">
        <SceneErrorBoundary fallback={<Hero2DFallback weather={weather} decisionLabel={decisionLabel} />}>
          {show3D ? (
            <Canvas
              dpr={[1, graphics.dprMax]}
              frameloop={inView && !graphics.reducedMotion ? 'always' : 'never'}
              camera={{ position: [0, 2.1, 6.1], fov: 42 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <ambientLight intensity={0.6} />
              <directionalLight position={[4, 7, 4]} intensity={1.35} />
              <pointLight position={[-3, -1, 2]} intensity={1.3} color="#22d3ee" />
              <pointLight position={[3, 0.5, 2]} intensity={1.3} color="#f59e0b" />
              <pointLight position={[0, 2.5, 1]} intensity={1.3} color="#a855f7" />
              <ThreePillarAssembly weather={weather} focusMode={focusMode} pointerRef={pointerRef} />
              {!graphics.isMobile && (
                <EffectComposer multisampling={0}>
                  <Bloom intensity={0.62} luminanceThreshold={0.42} mipmapBlur />
                </EffectComposer>
              )}
            </Canvas>
          ) : (
            <Hero2DFallback weather={weather} decisionLabel={decisionLabel} />
          )}
        </SceneErrorBoundary>
      </div>

      {/* Bottom Interactive Weather Attenuation Slider */}
      <div className="relative z-10 border-t border-white/10 bg-bg/75 px-4 py-2.5 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink shrink-0">
          <CloudRain className="h-3.5 w-3.5 text-cyan-400" />
          <span>Rain / Fog Intensity:</span>
          <strong className="text-accent tabular-nums">{Math.round(weather * 100)}%</strong>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={weather}
          aria-label="Simulate rain and fog attenuation on VLC light cones and RF waves"
          onChange={(e) => setWeather(Number(e.target.value))}
          className="flex-1 min-w-[140px] accent-cyan-400 cursor-pointer"
        />
        <span className="font-mono text-[10px] text-muted hidden sm:inline">
          VLC attenuates in fog → AI switches to RF
        </span>
      </div>
    </div>
  );
}
