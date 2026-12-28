import { useEffect, useRef, useState } from 'react'
// Thêm, bớt, đổi thứ tự ảnh ở đây
const anh = ['img/banner.webp', 'img/banner3.webp', 'img/banner1.webp']

export default function Banner() {
  const day = useRef(null)
  const [i, setI] = useState(0)
  const viTri = () => Math.round(day.current.scrollLeft / day.current.clientWidth)
  const chuyen = n => day.current.scrollTo({ left: n * day.current.clientWidth, behavior: 'smooth' })

  useEffect(() => {
    let hen, batDau = null
    const dung = () => clearInterval(hen)
    const chay = () => { dung(); hen = setInterval(() => chuyen((viTri() + 1) % anh.length), 3000) }
    const nhan = e => { dung(); if (e.pointerType === 'mouse') batDau = e.clientX }
    const tha = e => {
      if (batDau !== null && Math.abs(e.clientX - batDau) > 50) chuyen(viTri() + (e.clientX < batDau ? 1 : -1))
      batDau = null
      chay()
    }
    const el = day.current
    el.addEventListener('pointerdown', nhan)
    window.addEventListener('pointerup', tha)
    window.addEventListener('pointercancel', chay)
    chay()
    return () => {
      dung()
      el.removeEventListener('pointerdown', nhan)
      window.removeEventListener('pointerup', tha)
      window.removeEventListener('pointercancel', chay)
    }
  }, [])

  return (
    <div className="bao-anh">
      <div className="day-anh" ref={day} onScroll={() => setI(viTri())}>
        {anh.map((a, n) => <img key={a} src={a} alt="VIGO Logistics" draggable="false"
          srcSet={`${a.replace('.webp', '-nho.webp')} 900w, ${a} 1672w`} sizes="100vw"
          fetchPriority={n === 0 ? 'high' : 'low'} />)}
      </div>
      <div className="cham">
        {anh.map((a, n) => <button key={a} className={n === i ? 'chon' : ''} onClick={() => chuyen(n)} aria-label={'Ảnh ' + (n + 1)} />)}
      </div>
    </div>
  )
}