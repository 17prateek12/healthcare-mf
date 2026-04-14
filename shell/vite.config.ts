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
        name: 'shell',
        remotes: {
          auth: `${env.VITE_AUTH_URL}/assets/remoteEntry.js`,
          home: `${env.VITE_HOME_URL}/assets/remoteEntry.js`,
          analytics: `${env.VITE_ANALYTICS_URL}/assets/remoteEntry.js`,
          patients: `${env.VITE_PATIENTS_URL}/assets/remoteEntry.js`,
        },
        exposes: {
          './patientTypes': './src/types/patient',
          './store': './src/store/useStore',
          './firebase': './src/service/firebase',
          './toggleTheme': './src/components/ThemeToggle',
          './healthCareLogo': './src/components/HealthcareLogo',
          './notifications': './src/service/notifications',
        },
        shared: ['react', 'react-dom', 'zustand', 'firebase/app', 'firebase/auth'],
      }),
    ],
    build: { target: 'esnext', minify: false, cssCodeSplit: false },
    server: { port: Number(env.VITE_SHELL_PORT) || 3000, fs: { strict: false } },
    preview: { port: Number(env.VITE_SHELL_PORT) || 3000, strictPort: true },
  }
})