import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), 
    tailwindcss(),
    federation({
    name: "analytics",
    filename: "remoteEntry.js",
    exposes: {
      "./App": "./src/App.tsx",
    },
    remotes: {
      shell: "http://localhost:3000/assets/remoteEntry.js",
      home: "http://localhost:3002/assets/remoteEntry.js"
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
            await fetch('http://localhost:3004/__fullReload');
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
  server: {
    port: 3004,
  },
  preview: {
    port: 3004,
    strictPort: true,
  },
})
