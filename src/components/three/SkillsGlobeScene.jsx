import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewActive } from '../../hooks/useGraphicsMode';
import { SceneErrorBoundary } from '../ui/MotionPrimitives';
import { content } from '../../data/content';

const PILLAR_COLORS = {
  violet: '#a855f7',
  cyan: '#22d3ee',
  amber: '#f59e0b',
};

function GlobeNodes({ skillsList, onSelectSkill, hoveredSkill, setHoveredSkill }) {
  const groupRef = useRef(null);

  const points = useMemo(() => {
    const n = skillsList.length;
    const radius = 2.05;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return skillsList.map((skill, i) => {
      const y = 1 - (i / Math.max(n - 1, 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        skill,
        position: [Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius],
      };
    });
  }, [skillsList]);

  useFrame((_, delta) => {
    if (groupRef.current && !hoveredSkill) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.65, 2]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.15, 0.008, 12, 90]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.35} />
      </mesh>

      {points.map(({ skill, position }) => {
        const isHovered = hoveredSkill?.name === skill.name;
        const hex = PILLAR_COLORS[skill.color] || '#22d3ee';
        return (
          <group key={`${skill.group}-${skill.name}`} position={position}>
            <mesh>
              <sphereGeometry args={[isHovered ? 0.08 : 0.045, 12, 12]} />
              <meshStandardMaterial color={hex} emissive={hex} emissiveIntensity={1.6} />
            </mesh>
            <Html center distanceFactor={7.5} zIndexRange={[10, 0]}>
              <button
                type="button"
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => onSelectSkill(skill)}
                className={`whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] border transition-all duration-200 ${
                  isHovered
                    ? 'scale-125 border-white bg-accent text-slate-950 font-bold shadow-glow-sm'
                    : 'border-white/20 bg-slate-950/85 text-slate-100 hover:border-accent/60'
                }`}
              >
                {skill.name}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export function SkillsGlobeScene() {
  const { graphics, jumpToProjectsWithFilter } = usePortfolio();
  const [containerRef, inView] = useInViewActive('120px');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillsList = useMemo(
    () =>
      content.skillGroups.flatMap((g) =>
        g.items.map((item) => ({ ...item, group: g.title, color: g.color }))
      ),
    []
  );

  const handleSelectSkill = (skill) => {
    jumpToProjectsWithFilter(skill.filter || 'All');
  };

  const fallbackTagCloud = (
    <div className="flex flex-wrap justify-center gap-2 p-5">
      {skillsList.map((skill) => (
        <button
          key={`${skill.group}-${skill.name}`}
          type="button"
          onClick={() => handleSelectSkill(skill)}
          className="rounded-full glass-panel-glow px-3.5 py-1.5 font-mono text-xs text-ink hover:text-accent hover:scale-105 transition-transform"
        >
          {skill.name}
        </button>
      ))}
    </div>
  );

  return (
    <div ref={containerRef} className="rounded-3xl glass-panel-glow overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            Interactive 3D Skills Globe
          </span>
          <p className="text-xs text-muted">
            Color-coded by pillar (Violet: AI/ML · Cyan: Wireless · Amber: Semiconductors) — drag to spin, click to filter.
          </p>
        </div>
        {hoveredSkill && (
          <div className="rounded-full bg-accent/15 border border-accent/40 px-3 py-1 font-mono text-xs text-ink">
            {hoveredSkill.name} · {hoveredSkill.group}
          </div>
        )}
      </div>

      <SceneErrorBoundary fallback={fallbackTagCloud}>
        {graphics.use3D ? (
          <div data-cursor="3d" className="relative h-[380px] sm:h-[420px] w-full">
            <Canvas
              dpr={[1, graphics.dprMax]}
              frameloop={inView && !graphics.reducedMotion ? 'always' : 'never'}
              camera={{ position: [0, 0, 5.4], fov: 42 }}
            >
              <ambientLight intensity={0.8} />
              <pointLight position={[4, 4, 4]} intensity={1.2} color="#22d3ee" />
              <GlobeNodes
                skillsList={skillsList}
                onSelectSkill={handleSelectSkill}
                hoveredSkill={hoveredSkill}
                setHoveredSkill={setHoveredSkill}
              />
              <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.75} />
            </Canvas>
          </div>
        ) : (
          fallbackTagCloud
        )}
      </SceneErrorBoundary>
    </div>
  );
}
