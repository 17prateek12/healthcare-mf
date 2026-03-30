import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), 
    tailwindcss(),
    federation({
      name: "shell",
      remotes: {
        auth: "http://localhost:3001/assets/remoteEntry.js",
        home: "http://localhost:3002/assets/remoteEntry.js",
        analytics: "http://localhost:3003/assets/remoteEntry.js",
        patients: "http://localhost:3004/assets/remoteEntry.js",
      },
      exposes: {
        "./store": "./src/store/useStore",
        "./firebase": "./src/service/firebase",
        "./toggleTheme": "./src/components/ThemeToggle",
        "./healthCareLogo":"./src/components/HealthcareLogo"
      },
      shared: ["react", "react-dom", "zustand"],
    }),
    {
  name: 'reload-on-rebuild',
  closeBundle() {
    // Write a timestamp file after every build
    import('fs').then(fs => 
      fs.writeFileSync('./dist/.buildtime', Date.now().toString())
    )
  }
}
  ],
    build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server:{
    port:3000,
  },
  preview: {
  port: 3000,
  strictPort: true,
},
})
