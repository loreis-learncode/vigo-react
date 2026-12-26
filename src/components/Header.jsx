import { useEffect, useState } from 'react'

export default function Header() {
  const [menu, setMenu] = useState(false)
  const [mo, setMo] = useState('')
  // Máy có chuột: bấm không đóng menu đang rê. Điện thoại: bấm để mở/đóng
  const bam = (e, k) => {
    e.preventDefault()
    setMo(mo === k && !window.matchMedia('(hover: hover)').matches ? '' : k)
  }
  const re = (e, k) => { if (e.pointerType === 'mouse') setMo(k) }
  const logo = e => {
    if (location.hash === '' || location.hash === '#/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }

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

  const chonMuc = e => {
    const a = e.target.closest('a')
    if (a && a.getAttribute('href') !== '#') setMenu(false)
  }
  // Đánh dấu mục menu của trang đang xem
  useEffect(() => {
    const danhDau = () => {
      const trang = location.hash.split('/')[1] || 'index'
      const href = trang === 'index' ? '#/' : '#/' + trang
      document.querySelectorAll('#menu a:not(.nut)').forEach(a => a.classList.toggle('dang', a.getAttribute('href') === href))
      // Đang ở trang con thì tô cả mục cha (Dịch vụ, Khách hàng)
      document.querySelectorAll('#menu .muc').forEach(m => m.firstElementChild.classList.toggle('dang', !!m.querySelector('.con a.dang')))
    }
    danhDau()
    window.addEventListener('hashchange', danhDau)
    return () => window.removeEventListener('hashchange', danhDau)
  }, [])

  const moMenu = () => {
    if (!menu) {
      const i = [...document.querySelectorAll('#menu .muc')].findIndex(m => m.querySelector('.con a.dang'))
      setMo(['dv', 'kh'][i] || '')
    }
    setMenu(!menu)
  }

  return (
    <header>
      <div className="khung thanh">
        <a href="#/" onClick={logo}><img className="logo" src="img/logo-chan.webp" alt="VIGO Logistics" /></a>
        {menu && <div className="menu-nen"></div>}
        <nav id="menu" className={menu ? 'mo' : ''} onClick={chonMuc}>
          <div className="menu-dau">DANH MỤC
            <button type="button" onClick={() => setMenu(false)} aria-label="Đóng menu">✕</button>
          </div>
          <a href="#/" onClick={logo}>Trang chủ</a>
          <a href="#/gioi-thieu">Giới thiệu</a>
          <div className={mo === 'dv' ? 'muc mo' : 'muc'} onPointerEnter={e => re(e, 'dv')} onPointerLeave={e => re(e, '')}>
            <a href="#" onClick={e => bam(e, 'dv')}>Dịch vụ {mo === 'dv' ? '▴' : '▾'}</a>
            <div className="con">
              <a href="#/noi-dia">Vận tải nội địa</a>
              <a href="#/duong-bo">Vận tải đường bộ</a>
              <a href="#/giao-nhan">Giao nhận hàng hóa</a>
              <a href="#/giai-phap">Giải pháp logistics</a>
              <a href="#/kho-bai">Dịch vụ kho bãi</a>
            </div>
          </div>
          <div className={mo === 'kh' ? 'muc mo' : 'muc'} onPointerEnter={e => re(e, 'kh')} onPointerLeave={e => re(e, '')}>
            <a href="#" onClick={e => bam(e, 'kh')}>Khách hàng {mo === 'kh' ? '▴' : '▾'}</a>
            <div className="con">
              <a href="#/ca-nhan">Cá nhân & Shop online</a>
              <a href="#/doanh-nghiep">Doanh nghiệp</a>
            </div>
          </div>
          <a href="#/tin-tuc">Tin tức</a>
          <a href="#/lien-he">Liên hệ</a>
        </nav>
        <button id="nutmenu" aria-label="Menu" aria-expanded={menu} onClick={moMenu}>{menu ? '✕' : '☰'}</button>
      </div>
    </header>
  )
}