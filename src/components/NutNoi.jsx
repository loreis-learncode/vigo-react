import { useState } from 'react'
import { SDT } from '../data.js'
export default function NutNoi() {
  const [mo, setMo] = useState(false)
  return (<>
    <button className="cuon" aria-label="Lên đầu hoặc xuống cuối"
      onClick={() => window.scrollTo({ top: scrollY < 200 ? document.body.scrollHeight : 0, behavior: 'smooth' })}>↕</button>
    <div className={mo ? 'noi mo' : 'noi'}>
      <a href={'tel:' + SDT} aria-label="Gọi điện">📞</a>
      <a href={'https://zalo.me/' + SDT} target="_blank" rel="noopener" aria-label="Zalo">💬</a>
      <button onClick={() => setMo(!mo)} aria-label="Liên hệ">🎧</button>
    </div>
  </>)
}
