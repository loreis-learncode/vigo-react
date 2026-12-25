import { useEffect, useState } from 'react'

const kenh = [
  { ten: 'Zalo', mota: 'Nhắn tin trực tiếp qua Zalo', icon: 'Zalo', mau: '#0068ff', link: 'https://zalo.me/0367959616', tabMoi: true },
  { ten: 'Gọi điện', mota: '0367 959 616', icon: '📞', mau: '#16a34a', link: 'tel:0367959616' },
  { ten: 'Gửi yêu cầu', mota: 'Để lại thông tin, VIGO liên hệ lại', icon: '📝', mau: '#f97316', link: '#/lien-he' },
]

export default function NutNoi() {
  const [mo, setMo] = useState(false)
  const [chao, setChao] = useState(false)
  const [xuong, setXuong] = useState(true)
  const [tat, setTat] = useState(false)

  // Lời chào: hiện 10 giây, ẩn 5 giây, rồi lặp lại
  useEffect(() => {
    if (mo || tat) return
    const hen = setTimeout(() => setChao(!chao), chao ? 2000 : 2000)
    return () => clearTimeout(hen)
  }, [chao, mo, tat])

  useEffect(() => {

    const capNhat = () => {
      const toiDa = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY < 100) setXuong(true)
      else if (window.scrollY > toiDa - 100) setXuong(false)
    }
    window.addEventListener('scroll', capNhat)
    return () => window.removeEventListener('scroll', capNhat)
  }, [])

  const batTat = () => { setMo(!mo); setChao(false) }
  // Bấm ra ngoài khung (hoặc nhấn Esc) thì đóng
  useEffect(() => {
    if (!mo) return
    const bamNgoai = e => {
      if (!e.target.closest('.ht-khung, .ht-nut')) setMo(false)
    }
    const nhanEsc = e => { if (e.key === 'Escape') setMo(false) }
    document.addEventListener('pointerdown', bamNgoai)
    document.addEventListener('keydown', nhanEsc)
    return () => {
      document.removeEventListener('pointerdown', bamNgoai)
      document.removeEventListener('keydown', nhanEsc)
    }
  }, [mo])

  return (<>
    {chao && !mo && (
      <div className="ht-chao">
        <button className="ht-chao-chu" onClick={batTat}><b>Xin chào! 👋</b><span>Bạn cần hỗ trợ gì không?</span></button>
        <button className="ht-x" onClick={() => { setChao(false); setTat(true) }} aria-label="Đóng lời chào">✕</button>
      </div>
    )}

    {mo && (
      <div className="ht-khung">
        <div className="ht-dau">
          <span className="ht-logo">🎧</span>
          <div><b>Hỗ trợ khách hàng</b><small>VIGO sẵn sàng hỗ trợ bạn</small></div>
          <button onClick={batTat} aria-label="Đóng">✕</button>
        </div>
        <div className="ht-than">
          <p className="ht-gio">🕒 Thời gian hỗ trợ: <b>8:00 – 17:00</b></p>
          <p className="ht-tieude">CHỌN KÊNH LIÊN HỆ</p>
          {kenh.map(k => (
            <a key={k.ten} className="ht-kenh" href={k.link} onClick={() => setMo(false)}
              target={k.tabMoi ? '_blank' : undefined} rel="noopener">
              <span className="ht-icon" style={{ background: k.mau }}>{k.icon}</span>
              <span><b>{k.ten}</b><small>{k.mota}</small></span>
              <i>›</i>
            </a>
          ))}
        </div>
      </div>
    )}

    <button className="ht-nut" onClick={batTat} aria-label="Hỗ trợ" aria-expanded={mo}>{mo ? '✕' : '🎧'}</button>

    <button className="nut-cuon" aria-label={xuong ? 'Xuống cuối trang' : 'Lên đầu trang'}
      onClick={() => window.scrollTo({ top: xuong ? document.documentElement.scrollHeight : 0, behavior: 'smooth' })}>
      {xuong ? '↓' : '↑'}
    </button>
  </>)
}