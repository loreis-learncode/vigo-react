import { useEffect, useState } from 'react'
export default function NutNoi() {
  const [mo, setMo] = useState(false)
  const [xuong, setXuong] = useState(true)
  useEffect(() => {
    const capNhat = () => {
      const toiDa = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY < 100) setXuong(true)
      else if (window.scrollY > toiDa - 100) setXuong(false)
    }
    window.addEventListener('scroll', capNhat)
    return () => window.removeEventListener('scroll', capNhat)
  }, [])
  return (<>
    <div className={mo ? 'noi mo' : 'noi'}>
      <a href="tel:0367959616" aria-label="Gọi điện">📞</a>
      <a href="https://zalo.me/0367959616" target="_blank" rel="noopener" aria-label="Zalo">💬</a>
      <button className="nut-tron" onClick={() => setMo(!mo)} aria-label="Liên hệ">🎧</button>
    </div>
    <button className="nut-cuon" aria-label={xuong ? 'Xuống cuối trang' : 'Lên đầu trang'}
      onClick={() => window.scrollTo({ top: xuong ? document.documentElement.scrollHeight : 0, behavior: 'smooth' })}>
      {xuong ? '↓' : '↑'}
    </button>
  </>)
}
