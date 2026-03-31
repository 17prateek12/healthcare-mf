import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/service-worker.js")
    .then((reg) => {
      console.log("✅ REGISTERED", reg);
    })
    .catch((err) => {
      console.error("❌ REGISTER ERROR", err);
    });

  navigator.serviceWorker.ready.then(() => {
    console.log("✅ READY");
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
