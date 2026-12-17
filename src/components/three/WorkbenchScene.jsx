import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Cpu, Flame, Laptop, Waves } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewActive } from '../../hooks/useGraphicsMode';
import { SceneErrorBoundary } from '../ui/MotionPrimitives';
import { labAudio } from '../../utils/sound';

const WORKBENCH_ITEMS = [
  {
    id: 'oscilloscope',
    title: 'Digital Oscilloscope',
    subtitle: 'Signal Visualizer & FFT Analyzer',
    actionLabel: 'Open Signal Lab',
    targetType: 'lab',
    target: 'oscilloscope',
    icon: Waves,
  },
  {
    id: 'esp32',
    title: 'Arduino / ESP32 Node',
    subtitle: 'Embedded RTU, Sensors & Hybrid RF-VLC',
    actionLabel: 'Filter Embedded Projects',
    targetType: 'projectFilter',
    target: 'Embedded',
    icon: Cpu,
  },
  {
    id: 'laptop',
    title: 'AI / ML Workstation',
    subtitle: 'PyTorch, XGBoost & Browser ML Lab',
    actionLabel: 'Filter AI-ML Projects',
    targetType: 'projectFilter',
    target: 'AI-ML',
    icon: Laptop,
  },
  {
    id: 'soldering',
    title: 'Soldering Iron & Circuit Bench',
    subtitle: 'Circuit Builder & Semiconductor TCAD',
    actionLabel: 'Open Circuit Builder',
    targetType: 'lab',
    target: 'circuit',
    icon: Flame,
  },
];

function useOscilloscopeTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);

    const drawWave = (phase = 0) => {
      ctx.fillStyle = '#031318';
      ctx.fillRect(0, 0, 256, 128);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.2)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= 256; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 128);
        ctx.stroke();
      }
      for (let y = 0; y <= 128; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y);
        ctx.stroke();
      }
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x < 256; x += 2) {
        const y = 64 + Math.sin(x * 0.08 + phase) * 34;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      tex.needsUpdate = true;
    };
    drawWave(0);
    return { tex, drawWave };
  }, []);
}

function WorkbenchObjects({ hovered, setHovered, onSelect }) {
  const { tex, drawWave } = useOscilloscopeTexture();
  const ledRef = useRef(null);
  const itemsRef = useRef({});

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    drawWave(t * 4.2);

    if (ledRef.current) {
      ledRef.current.material.emissiveIntensity = Math.sin(t * 6) > 0 ? 2.2 : 0.3;
    }

    WORKBENCH_ITEMS.forEach((item) => {
      const grp = itemsRef.current[item.id];
      if (!grp) return;
      const targetY = hovered === item.id ? 0.14 : 0;
      const targetScale = hovered === item.id ? 1.07 : 1;
      grp.position.y += (targetY - grp.position.y) * 0.16;
      grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
    });
  });

  const makeHandlers = (id) => ({
    onPointerOver: (e) => {
      e.stopPropagation();
      setHovered(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: (e) => {
      e.stopPropagation();
      setHovered((prev) => (prev === id ? null : prev));
      document.body.style.cursor = 'auto';
    },
    onClick: (e) => {
      e.stopPropagation();
      labAudio.playClick(740);
      onSelect(id);
    },
  });

  return (
    <group position={[0, -0.45, 0]}>
      {/* Engineer Desk & ESD Mat */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.2, 3.6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.65} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[5.8, 0.03, 3.0]} />
        <meshStandardMaterial color="#0b172a" roughness={0.8} />
      </mesh>

      {/* 1. Oscilloscope (Back Left) */}
      <group
        ref={(el) => {
          itemsRef.current.oscilloscope = el;
        }}
        position={[-1.8, 0, -0.55]}
        rotation={[0, 0.28, 0]}
        {...makeHandlers('oscilloscope')}
      >
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[1.45, 1.02, 0.88]} />
          <meshStandardMaterial
            color="#334155"
            emissive={hovered === 'oscilloscope' ? '#22d3ee' : '#000000'}
            emissiveIntensity={hovered === 'oscilloscope' ? 0.25 : 0}
            roughness={0.4}
          />
        </mesh>
        {/* Oscilloscope CRT Screen */}
        <mesh position={[-0.2, 0.58, 0.45]}>
          <planeGeometry args={[0.88, 0.62]} />
          <meshBasicMaterial map={tex} />
        </mesh>
        {/* Knobs */}
        {[0.74, 0.5, 0.28].map((ky, i) => (
          <mesh key={i} position={[0.45, ky, 0.46]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.08, 16]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* 2. Arduino / ESP32 Board (Front Center-Left) */}
      <group
        ref={(el) => {
          itemsRef.current.esp32 = el;
        }}
        position={[-0.55, 0, 0.72]}
        rotation={[0, -0.18, 0]}
        {...makeHandlers('esp32')}
      >
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[1.05, 0.08, 0.68]} />
          <meshStandardMaterial
            color="#0284c7"
            emissive={hovered === 'esp32' ? '#22d3ee' : '#0369a1'}
            emissiveIntensity={hovered === 'esp32' ? 0.45 : 0.12}
            roughness={0.35}
          />
        </mesh>
        {/* ESP32 RF Shield */}
        <mesh position={[0.2, 0.15, 0]}>
          <boxGeometry args={[0.38, 0.07, 0.42]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* USB Port */}
        <mesh position={[-0.46, 0.15, 0]}>
          <boxGeometry args={[0.18, 0.08, 0.24]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Blinking TX/RX LED */}
        <mesh ref={ledRef} position={[-0.1, 0.14, 0.2]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* 3. Laptop Workstation (Back Right) */}
      <group
        ref={(el) => {
          itemsRef.current.laptop = el;
        }}
        position={[1.1, 0, -0.2]}
        rotation={[0, -0.32, 0]}
        {...makeHandlers('laptop')}
      >
        {/* Laptop Base */}
        <mesh position={[0, 0.07, 0.25]}>
          <boxGeometry args={[1.65, 0.07, 1.1]} />
          <meshStandardMaterial
            color="#475569"
            metalness={0.75}
            roughness={0.25}
            emissive={hovered === 'laptop' ? '#a855f7' : '#000000'}
            emissiveIntensity={hovered === 'laptop' ? 0.2 : 0}
          />
        </mesh>
        {/* Lid */}
        <group position={[0, 0.56, -0.3]} rotation={[-0.24, 0, 0]}>
          <mesh>
            <boxGeometry args={[1.65, 1.0, 0.05]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.48, 0.84]} />
            <meshBasicMaterial color={hovered === 'laptop' ? '#38bdf8' : '#0f172a'} />
          </mesh>
          {/* Glowing code/AI bars on screen */}
          {[-0.22, 0, 0.2].map((y, idx) => (
            <mesh key={idx} position={[-0.2 + idx * 0.12, y, 0.04]}>
              <planeGeometry args={[0.85, 0.06]} />
              <meshBasicMaterial color={idx === 1 ? '#a855f7' : '#22d3ee'} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 4. Soldering Iron & Brass Stand (Front Right) */}
      <group
        ref={(el) => {
          itemsRef.current.soldering = el;
        }}
        position={[1.95, 0, 0.72]}
        rotation={[0, 0.2, 0]}
        {...makeHandlers('soldering')}
      >
        {/* Stand Base */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.56, 0.09, 0.65]} />
          <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
        </mesh>
        {/* Sponge Pad */}
        <mesh position={[0, 0.14, 0.15]}>
          <boxGeometry args={[0.38, 0.03, 0.24]} />
          <meshStandardMaterial color="#eab308" roughness={0.9} />
        </mesh>
        {/* Iron Handle + Tip */}
        <group position={[0, 0.34, -0.1]} rotation={[0.55, 0, 0]}>
          <mesh>
            <cylinderGeometry args={[0.055, 0.065, 0.55, 16]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive={hovered === 'soldering' ? '#f59e0b' : '#000000'}
              emissiveIntensity={hovered === 'soldering' ? 0.35 : 0}
            />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.015, 0.035, 0.32, 12]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.18} />
          </mesh>
          {/* Glowing hot tip */}
          <mesh position={[0, 0.6, 0]}>
            <coneGeometry args={[0.016, 0.08, 12]} />
            <meshStandardMaterial color="#fb923c" emissive="#f97316" emissiveIntensity={2.2} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function WorkbenchScene() {
  const { graphics, jumpToLabTool, jumpToProjectsWithFilter } = usePortfolio();
  const [containerRef, inView] = useInViewActive('120px');
  const [hoveredId, setHoveredId] = useState(null);

  const handleSelect = (id) => {
    const item = WORKBENCH_ITEMS.find((w) => w.id === id);
    if (!item) return;
    if (item.targetType === 'lab') {
      jumpToLabTool(item.target);
    } else {
      jumpToProjectsWithFilter(item.target);
    }
  };

  const activeItem = WORKBENCH_ITEMS.find((w) => w.id === hoveredId);
  const show3D = graphics.use3D;

  const fallbackGrid = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4">
      {WORKBENCH_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.id)}
            className="text-left rounded-2xl glass-panel-glow p-4 hover:-translate-y-1 transition-transform"
          >
            <Icon className="h-6 w-6 text-accent mb-2.5" />
            <h4 className="font-display font-semibold text-sm text-ink">{item.title}</h4>
            <p className="mt-1 text-xs text-muted">{item.subtitle}</p>
            <span className="mt-3 inline-block font-mono text-[11px] text-accent">{item.actionLabel} →</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div ref={containerRef} className="mb-10 rounded-3xl glass-panel-glow overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            3D HARDWARE WORKBENCH
          </span>
          <p className="text-xs sm:text-sm text-muted">
            Hover any instrument to inspect it; click to jump directly to its matching Lab demo or Project stack.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {WORKBENCH_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleSelect(item.id)}
              className={`rounded-full px-3 py-1 font-mono text-[11px] border transition-colors ${
                hoveredId === item.id
                  ? 'border-accent bg-accent/20 text-ink'
                  : 'border-white/10 text-muted hover:text-ink'
              }`}
            >
              {item.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <SceneErrorBoundary fallback={fallbackGrid}>
        {show3D ? (
          <div data-cursor="3d" className="relative h-[340px] sm:h-[380px] w-full">
            {activeItem && (
              <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-2xl glass-panel-glow px-4 py-2.5 max-w-xs">
                <p className="font-display text-sm font-bold text-ink">{activeItem.title}</p>
                <p className="text-xs text-muted mt-0.5">{activeItem.subtitle}</p>
                <p className="font-mono text-[11px] text-accent mt-1.5">Click → {activeItem.actionLabel}</p>
              </div>
            )}
            <Canvas
              dpr={[1, graphics.dprMax]}
              frameloop={inView && !graphics.reducedMotion ? 'always' : 'never'}
              camera={{ position: [0, 2.35, 4.9], fov: 42 }}
            >
              <ambientLight intensity={0.7} />
              <directionalLight position={[4, 7, 4]} intensity={1.3} />
              <pointLight position={[-3, 2.5, 2]} intensity={1.1} color="#22d3ee" />
              <pointLight position={[3, 2.5, -2]} intensity={0.9} color="#a855f7" />
              <WorkbenchObjects hovered={hoveredId} setHovered={setHoveredId} onSelect={handleSelect} />
              <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2.15} minPolarAngle={0.45} />
            </Canvas>
          </div>
        ) : (
          fallbackGrid
        )}
      </SceneErrorBoundary>
    </div>
  );
}
