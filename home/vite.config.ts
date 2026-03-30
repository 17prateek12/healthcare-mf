import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), 
    tailwindcss(),
    federation({
    name: "home",
    filename: "remoteEntry.js",
    exposes: {
      "./App": "./src/App.tsx",
      "./Header":"./src/components/Header"
    },
    remotes: {
      shell: "http://localhost:3000/assets/remoteEntry.js"
    },
    shared: ["react", "react-dom", "zustand"],
  }),
  {
      name: 'vite-plugin-notify-host-on-rebuild',
      apply(config, { command }) {
        return Boolean(command === 'build' && config.build?.watch);
      },
      async buildEnd(error) {
        if (!error) {
          try {
            await fetch('http://localhost:3002/__fullReload');
          } catch (e) {
            console.log(e);
          }
        }
      },
    },
    {
      name: 'vite-plugin-reload-endpoint',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/__fullReload') {
            server.hot.send({ type: 'full-reload' });

            res.end('Full reload triggered');
          } else {
            next();
          }
        });
      },
    },
  ],
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server:{
    port:3002,
  },
    preview: {
    port: 3002,
    strictPort: true,
  },
})
