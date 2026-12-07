import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { initRadarCursor } from './engines/radarCursor.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

const startRadarCursor = () => {
  initRadarCursor();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startRadarCursor, { once: true });
} else {
  startRadarCursor();
}
