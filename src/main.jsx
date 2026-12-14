import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

async function enforceLatestVersion() {
  try {
    const currentUrl = new URL(window.location.href);
    if (currentUrl.searchParams.has('_v')) {
      currentUrl.searchParams.delete('_v');
      window.history.replaceState({}, '', currentUrl.toString());
    }

    const res = await fetch(`/version.json?t=${Date.now()}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
    });
    if (!res.ok) return true;

    const data = await res.json();
    const serverVersion = data?.version;
    if (!serverVersion) return true;

    const localVersion = localStorage.getItem('jn_build_version');
    if (!localVersion) {
      localStorage.setItem('jn_build_version', serverVersion);
      return true;
    }

    if (
      serverVersion !== localVersion &&
      sessionStorage.getItem('jn_reloaded_version') !== serverVersion
    ) {
      localStorage.setItem('jn_build_version', serverVersion);
      sessionStorage.setItem('jn_reloaded_version', serverVersion);

      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }

      if ('caches' in window) {
        const cacheKeys = await window.caches.keys();
        await Promise.all(cacheKeys.map((key) => window.caches.delete(key)));
      }

      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('_v', serverVersion);
      window.location.replace(nextUrl.toString());
      return false;
    }
  } catch {
    // Ignore network or storage restrictions
  }
  return true;
}

enforceLatestVersion().then((shouldRender) => {
  if (!shouldRender) return;
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
