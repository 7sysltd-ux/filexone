import React from 'react'
import ReactDOM from 'react-dom/client'
import App, { preloadRoute } from '@/App.jsx'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/jetbrains-mono/600.css'
import '@/index.css'

// Load the current page's code first so the prerendered HTML is swapped for the
// real page in one step (no blank flash, better LCP).
const render = () => ReactDOM.createRoot(document.getElementById('root')).render(<App />)
preloadRoute(window.location.pathname).then(render, render)
