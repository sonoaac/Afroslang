import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'
import App from './App.tsx'
import './styles/globals.css'

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)

// The loading screen from index.html: gone once the app is up. In the installed app (Capacitor) it stays for one pour
// (about 3 s, until "ling" is red) so the logo is seen; on the website it goes as soon as the app has drawn.
const boot = document.getElementById('boot-loader');
if (boot) {
  const native = !!(window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = native && !still ? Math.max(0, 3000 - performance.now()) : 0;
  setTimeout(() => requestAnimationFrame(() => {
    boot.classList.add('is-done');
    setTimeout(() => boot.remove(), 400);
  }), wait);
}

