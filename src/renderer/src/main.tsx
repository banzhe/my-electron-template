import '@radix-ui/themes/styles.css'
import './assets/main.css'
import { Theme } from '@radix-ui/themes'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// biome-ignore lint/style/noNonNullAssertion: root
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme>
      <App />
    </Theme>
  </StrictMode>,
)
