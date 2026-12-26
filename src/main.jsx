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
// Ghi vị trí chuột để bong bóng loang ra từ đó
document.addEventListener('pointerover', e => {
  const n = e.target.closest('.nut, #menu a')
  if (!n || n.contains(e.relatedTarget)) return
  const r = n.getBoundingClientRect()
  n.style.setProperty('--x', e.clientX - r.left + 'px')
  n.style.setProperty('--y', e.clientY - r.top + 'px')
})