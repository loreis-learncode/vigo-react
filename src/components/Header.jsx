import CongCu from './CongCu.jsx'
import { useEffect, useState } from 'react'

export default function Header() {
  const [menu, setMenu] = useState(false)
  const [mo, setMo] = useState('')
  const bam = (e, k) => { e.preventDefault(); setMo(mo === k ? '' : k) }
  const logo = e => {
    if (location.hash === '' || location.hash === '#/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }

  // MỚI: bấm ra ngoài hoặc nhấn Esc thì đóng menu
  useEffect(() => {
    const dong = () => { setMenu(false); setMo('') }
    const bamNgoai = e => { if (!e.target.closest('#menu, #nutmenu')) dong() }
    const nhanEsc = e => { if (e.key === 'Escape') dong() }
    window.addEventListener('pointerdown', bamNgoai, true)
    window.addEventListener('keydown', nhanEsc)
    return () => {
      window.removeEventListener('pointerdown', bamNgoai, true)
      window.removeEventListener('keydown', nhanEsc)
    }
  }, [])

  // MỚI: chọn một trang trong menu thì đóng menu
  const chonMuc = e => {
    const a = e.target.closest('a')
    if (a && a.getAttribute('href') !== '#') setMenu(false)
  }

  return (
    <header>
      <div className="khung thanh">
        <a href="#/" onClick={logo}><img className="logo" src="img/logo.webp" alt="VIGO Logistics" /></a>
        <CongCu />
        <a className="nut" href="#/lien-he">Nhận báo giá</a>
        <button id="nutmenu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
        <nav id="menu" className={menu ? 'mo' : ''} onClick={chonMuc}><a href='#/gioi-thieu'>Về VIGO</a>
          <div className={mo === 'dv' ? 'muc mo' : 'muc'}><a href='#' onClick={e => bam(e, 'dv')}>Dịch vụ {mo === 'dv' ? '▴' : '▾'}</a>
            <div className='con'><a href='#/duong-bo'>Vận tải đường bộ</a><a href='#/hang-khong'>Vận tải hàng
              không</a><a href='#/duong-bien'>Vận tải đường biển</a><a href='#/logistics'>Dịch vụ
              Logistics</a></div>
          </div>
          <div className={mo === 'kh' ? 'muc mo' : 'muc'}><a href='#' onClick={e => bam(e, 'kh')}>Khách hàng {mo === 'kh' ? '▴' : '▾'}</a>
            <div className='con'><a href='#/ca-nhan'>Cá nhân & Shop online</a><a href='#/doanh-nghiep'>Doanh
              nghiệp</a></div>
          </div><a href='#/tin-tuc'>Tin
            tức</a><a href='#/lien-he'>Liên hệ</a>
        </nav>
      </div>
    </header>
  )
}