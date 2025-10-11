import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '../src/pages/App.js'
import Navbar from './components/navbar.js';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div>
      <Navbar />
    </div>
    <div>
      <App />
    </div>
    
  </StrictMode>,
)
