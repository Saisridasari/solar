import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [tailwindcss()],
  esbuild: {
    jsx: 'automatic',
  },
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return;
              if (id.includes('framer-motion')) return 'motion';
              if (id.includes('lucide-react')) return 'icons';
              if (id.includes('react-router')) return 'router';
              if (id.includes('react-dom') || id.includes('/react/') || id.includes('\\react\\')) {
                return 'react-vendor';
              }
            },
          },
        },
      },
}));
