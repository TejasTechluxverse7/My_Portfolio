import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewActive } from '../../hooks/useGraphicsMode';
import { useThemeTokens } from '../../hooks/useThemeTokens';
import { FigureCaption, SceneErrorBoundary } from '../ui/MotionPrimitives';
import { content } from '../../data/content';

function GlobeNodes({ skillsList, onSelectSkill, hoveredSkill, setHoveredSkill, tokens }) {
  const groupRef = useRef(null);

  const points = useMemo(() => {
    const n = skillsList.length;
    const radius = 2.0;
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
      groupRef.current.rotation.y += delta * 0.12;
    }
  });

  const wireColor = tokens.isDark ? '#5a5f59' : '#9aa0a6';

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.6, 2]} />
        <meshBasicMaterial color={wireColor} wireframe transparent opacity={0.35} />
      </mesh>

      {points.map(({ skill, position }) => {
        const isHovered = hoveredSkill?.name === skill.name;
        return (
          <group key={`${skill.group}-${skill.name}`} position={position}>
            <mesh>
              <sphereGeometry args={[isHovered ? 0.075 : 0.045, 10, 10]} />
              <meshBasicMaterial color={isHovered ? tokens.accent : tokens.ink} />
            </mesh>
            <Html center distanceFactor={7.4} zIndexRange={[10, 0]}>
              <button
                type="button"
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => onSelectSkill(skill)}
                className={`whitespace-nowrap rounded-sm px-2 py-0.5 font-mono text-[10px] border transition-colors duration-200 ${
                  isHovered
                    ? 'border-accent bg-accent text-accent-ink font-semibold'
                    : 'border-[color:var(--border)] bg-surface text-ink hover:border-accent'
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
  const tokens = useThemeTokens();
  const [containerRef, inView] = useInViewActive('120px');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillsList = useMemo(
    () => content.skillGroups.flatMap((g) => g.items.map((item) => ({ ...item, group: g.title }))),
    []
  );

  const fallbackTagCloud = (
    <div className="flex flex-wrap justify-center gap-2 p-5">
      {skillsList.map((skill) => (
        <button
          key={`${skill.group}-${skill.name}`}
          type="button"
          onClick={() => jumpToProjectsWithFilter(skill.filter || 'All')}
          className="rounded-sm border border-[color:var(--border)] bg-surface px-3 py-1 font-mono text-xs text-ink hover:border-accent"
        >
          {skill.name}
        </button>
      ))}
    </div>
  );

  return (
    <figure className="space-y-1">
      <div ref={containerRef} className="lab-card rounded-lg overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--border)] bg-surface-alt px-4 py-2.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink">
            Spherical Competency Lattice
          </span>
          <span className="font-mono text-[11px] text-accent">
            {hoveredSkill ? `${hoveredSkill.name} (${hoveredSkill.group})` : 'Drag to rotate · Click node to filter'}
          </span>
        </div>

        <SceneErrorBoundary fallback={fallbackTagCloud}>
          {graphics.use3D ? (
            <div className="relative h-[340px] w-full bg-surface-alt">
              <Canvas
                dpr={[1, graphics.dprMax]}
                frameloop={inView && !graphics.reducedMotion ? 'always' : 'never'}
                camera={{ position: [0, 0, 5.2], fov: 42 }}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={0.9} />
                <GlobeNodes
                  skillsList={skillsList}
                  onSelectSkill={(s) => jumpToProjectsWithFilter(s.filter || 'All')}
                  hoveredSkill={hoveredSkill}
                  setHoveredSkill={setHoveredSkill}
                  tokens={tokens}
                />
                <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.7} />
              </Canvas>
            </div>
          ) : (
            fallbackTagCloud
          )}
        </SceneErrorBoundary>
      </div>
      <FigureCaption fig="Fig. 3" text="Interactive 3D skill distribution across ML, Wireless, TCAD, Languages, and Tooling." />
    </figure>
  );
}
