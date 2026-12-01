import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { avviaLingua } from './i18n.js';
import './sim/sim.css';
import './public.css';

avviaLingua();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
