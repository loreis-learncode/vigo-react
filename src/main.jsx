// Tải lại trang thì luôn về đầu trang
history.scrollRestoration = 'manual'
window.scrollTo({ top: 0, behavior: 'instant' })
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
createRoot(document.getElementById('root')).render(<App />)
