import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-sans/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/fraunces/700-italic.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App';
import { initBrandProtection } from './security/brandGuard';

initBrandProtection();

// Restore GitHub Pages SPA deep-link path saved by 404.html before router mounts
const redirectPath = window.sessionStorage.getItem('fdm_spa_redirect');
if (redirectPath) {
  window.sessionStorage.removeItem('fdm_spa_redirect');
  window.history.replaceState(null, '', redirectPath);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
