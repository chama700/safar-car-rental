import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/montserrat/wght.css'
import '@fontsource-variable/open-sans/wght.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/fleet.css'
import './styles/vehicle.css'
import './styles/booking.css'
import './styles/pages.css'
import App from './App'
import { TripProvider } from './lib/trip'
import { IntroProvider } from './components/layout/Intro'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TripProvider>
        <IntroProvider>
          <App />
        </IntroProvider>
      </TripProvider>
    </BrowserRouter>
  </StrictMode>,
)
