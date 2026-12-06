import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import './styles/global.css';

// After a new deploy (e.g. the hourly Libsyn rebuild), a page that was already open still asks for the
// previous build's files, which are gone. Vite reports that here; reload once to pick up the new build.
// The timestamp stops a reload loop if the files are missing for some other reason.
window.addEventListener('vite:preloadError', (event) => {
  const last = Number(sessionStorage.getItem('reloadedForNewBuild') ?? 0);
  if (Date.now() - last < 30_000) return;
  event.preventDefault();
  sessionStorage.setItem('reloadedForNewBuild', String(Date.now()));
  window.location.reload();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
