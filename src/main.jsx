// Tải lại trang thì luôn về đầu trang
history.scrollRestoration = 'manual'
window.scrollTo({ top: 0, behavior: 'instant' })
// Nhấn F5 thì quay về trang chủ
if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  history.replaceState(null, '', location.pathname)
}
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
createRoot(document.getElementById('root')).render(<App />)
