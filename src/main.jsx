import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './cloudpulse.css';
import { CloudPulseProvider } from './context/CloudPulseContext';
import { AuthProvider } from './context/AuthContext';

const App = lazy(() => import('./App.jsx'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CloudPulseProvider>
        <Suspense fallback={<div className="app-loading">Loading CloudPulse…</div>}>
          <App />
        </Suspense>
      </CloudPulseProvider>
    </AuthProvider>
  </StrictMode>,
);
