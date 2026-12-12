import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Drop the static <head> tags (generic fallback, or a prerendered page's own);
// React renders the current page's metadata itself.
document.head
  .querySelectorAll('[data-fallback], [data-prerender]')
  .forEach((node) => node.remove());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
