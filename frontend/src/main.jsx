import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import WakeGate from "./components/WakeGate.jsx";

const healthUrl = `${import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"}/api/health`;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WakeGate name="Riskky" healthUrl={healthUrl}>
      <App />
    </WakeGate>
  </StrictMode>,
)
