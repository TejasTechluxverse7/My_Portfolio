import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolio } from '../../context/PortfolioContext';
import { useInViewActive } from '../../hooks/useGraphicsMode';
import { SceneErrorBoundary } from '../ui/MotionPrimitives';

function WaveGrid({ accent }) {
  const ptsRef = useRef(null);
  const color = accent === 'violet' ? '#a855f7' : accent === 'lime' ? '#84cc16' : accent === 'amber' ? '#f59e0b' : '#22d3ee';

  const { geometry, count } = useMemo(() => {
    const cols = 30;
    const rows = 16;
    const arr = new Float32Array(cols * rows * 3);
    let idx = 0;
    for (let x = 0; x < cols; x += 1) {
      for (let z = 0; z < rows; z += 1) {
        arr[idx * 3] = (x - cols / 2) * 0.45;
        arr[idx * 3 + 1] = 0;
        arr[idx * 3 + 2] = (z - rows / 2) * 0.45;
        idx += 1;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return { geometry: geo, count: cols * rows };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pos = ptsRef.current?.geometry.attributes.position;
    if (!pos) return;
    for (let i = 0; i < count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = Math.sin(x * 0.7 + t * 1.4) * 0.25 + Math.cos(z * 0.8 + t) * 0.2;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={ptsRef} geometry={geometry} position={[0, -0.7, 0]} rotation={[0.25, 0, 0]}>
      <pointsMaterial color={color} size={0.055} transparent opacity={0.55} />
    </points>
  );
}

export function Contact3DBackground() {
  const { accent, graphics } = usePortfolio();
  const [ref, inView] = useInViewActive('100px');

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl opacity-65">
      <SceneErrorBoundary fallback={<div className="h-full w-full pcb-grid-bg opacity-40" />}>
        {graphics.use3D ? (
          <Canvas
            dpr={[1, 1.3]}
            frameloop={inView && !graphics.reducedMotion ? 'always' : 'never'}
            camera={{ position: [0, 1.6, 5.2], fov: 45 }}
          >
            <WaveGrid accent={accent} />
          </Canvas>
        ) : (
          <div className="h-full w-full pcb-grid-bg opacity-40" />
        )}
      </SceneErrorBoundary>
    </div>
  );
}
