import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/* Apply the saved theme and motion capability before the first paint. */
try {
  const saved = localStorage.getItem('rapt-theme');
  if (saved === 'dark' || saved === 'light') {
    document.documentElement.dataset.theme = saved;
  }
} catch {
  /* storage may be blocked */
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
