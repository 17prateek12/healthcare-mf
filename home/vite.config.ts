import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    appType: 'spa',
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: 'home',
        filename: 'remoteEntry.js',
        exposes: {
          './App': './src/App.tsx',
          './Header': './src/components/Header',
        },
        remotes: {
          shell: `${env.VITE_SHELL_REMOTE}/assets/remoteEntry.js`,
        },

        shared: ['react', 'react-dom', 'zustand', 'firebase/app', 'firebase/auth'],
      }),
    ],
    build: { target: 'esnext', minify: false, cssCodeSplit: false },
    server: { port: Number(env.VITE_PORT) || 3002, fs: { strict: false } },
    preview: { port: Number(env.VITE_PORT) || 3002, strictPort: true },
  }
})