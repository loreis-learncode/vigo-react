import { useState } from 'react'
import { dichVu, khachHang } from '../data.js'

function Muc({ ten, ds }) {
  const [mo, setMo] = useState(false)
  return (
    <div className={mo ? 'muc mo' : 'muc'}>
      <button onClick={() => setMo(!mo)} aria-expanded={mo}>{ten} ▾</button>
      <div className="con">{ds.map(m => <a key={m.id} href={'#/' + m.id}>{m.ten}</a>)}</div>
    </div>
  )
}
export default function Header() {
  const [mo, setMo] = useState(false)
  return (
    <header>
      <a href="#/"><img className="logo" src="img/logo.webp" alt="VIGO Logistics" /></a>
      <nav className={mo ? 'mo' : ''}>
        <a href="#/gioi-thieu">Về VIGO</a>
        <Muc ten="Dịch vụ" ds={dichVu} />
        <Muc ten="Khách hàng" ds={khachHang} />
        <a href="#/tin-tuc">Tin tức</a>
        <a href="#/lien-he">Liên hệ</a>
      </nav>
      <a className="nut" href="#/lien-he">Nhận báo giá</a>
      <button className="ba-gach" onClick={() => setMo(!mo)} aria-label="Menu">{mo ? '✕' : '☰'}</button>
    </header>
  )
}
