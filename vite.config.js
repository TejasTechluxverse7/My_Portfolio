import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  ssr: {
    noExternal: ['framer-motion', 'lucide-react', 'lenis', 'gsap'],
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    modulePreload: isSsrBuild
      ? false
      : {
          resolveDependencies: (filename, deps) =>
            deps.filter((d) => !d.includes('three-core') && !d.includes('r3f-vendor')),
        },
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks: {
              'react-vendor': ['react', 'react-dom', 'react-dom/client', 'scheduler'],
              'three-core': ['three'],
              'r3f-vendor': ['@react-three/fiber', '@react-three/drei', '@react-three/postprocessing', 'postprocessing'],
              'motion-vendor': ['framer-motion', 'gsap', 'lenis'],
              'icons-vendor': ['lucide-react'],
            },
          },
        },
  },
}));
