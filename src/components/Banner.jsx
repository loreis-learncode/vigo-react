import { useEffect, useRef, useState } from 'react'
const anh = ['banner2', 'banner', 'banner3']
export default function Banner() {
  const [i, setI] = useState(0)
  const x = useRef(null)
  const chuyen = n => setI((n + anh.length) % anh.length)
  useEffect(() => { const t = setTimeout(() => chuyen(i + 1), 4000); return () => clearTimeout(t) }, [i])
  return (
    <div className="banner"
      onPointerDown={e => { x.current = e.clientX }}
      onPointerUp={e => { const l = e.clientX - x.current; if (Math.abs(l) > 50) chuyen(i + (l < 0 ? 1 : -1)) }}>
      <div className="day" style={{ transform: `translateX(-${i * 100}%)` }}>
        {anh.map(a => <img key={a} src={`img/${a}.webp`} alt="VIGO Logistics" draggable="false" />)}
      </div>
      <div className="chu">
        <h1>Kết nối <em>mọi hành trình</em></h1>
        <p>Đường bộ, hàng không, đường biển và logistics.</p>
        <a className="nut" href="#/lien-he">Nhận báo giá</a>
      </div>
      <div className="cham">{anh.map((a, n) => <button key={a} className={n === i ? 'chon' : ''} onClick={() => chuyen(n)} aria-label={'Ảnh ' + (n + 1)} />)}</div>
    </div>
  )
}
