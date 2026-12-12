import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/* Build-time render: the page text is written into index.html so readers
   and crawlers that do not run JavaScript still get the full content. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
