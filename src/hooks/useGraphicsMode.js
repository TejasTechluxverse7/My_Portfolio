import { useEffect, useRef, useState } from 'react';

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Evaluates device capabilities, reduced-motion preference, mobile viewport,
 * and optional user quality override to decide whether to render full 3D WebGL
 * or automatically fall back to lightweight 2D Canvas hardware scenes.
 */
export function useGraphicsMode(manualMode = 'auto') {
  // Initialize deterministically for SSR parity, then detect client capabilities on mount.
  const [state, setState] = useState({
    webgl: false,
    reducedMotion: false,
    isMobile: false,
    lowPower: true,
    dprMax: 1.5,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const webgl = detectWebGL();
      const reducedMotion = mq.matches;
      const isMobile = window.innerWidth < 768;
      const lowCores = (navigator.hardwareConcurrency || 4) <= 2;
      const saveData = Boolean(navigator.connection?.saveData);
      setState({
        webgl,
        reducedMotion,
        isMobile,
        lowPower: !webgl || reducedMotion || lowCores || saveData,
        dprMax: isMobile ? 1.25 : 1.75,
      });
    };

    update();
    mq.addEventListener?.('change', update);
    window.addEventListener('resize', update);
    return () => {
      mq.removeEventListener?.('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const use3D =
    manualMode === '2d'
      ? false
      : manualMode === '3d'
        ? state.webgl && !state.reducedMotion
        : state.webgl && !state.lowPower && !state.isMobile;

  return {
    ...state,
    use3D,
    allowSimple3DOnMobile: state.webgl && !state.reducedMotion && manualMode !== '2d',
  };
}

/**
 * Pauses 3D / animation loops automatically when an element is off-screen.
 */
export function useInViewActive(rootMargin = '120px') {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}
