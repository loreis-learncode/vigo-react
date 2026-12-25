import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import NutNoi from './components/NutNoi.jsx'
import TrangChu from './pages/TrangChu.jsx'
import { ChiTiet, DanhSachTin, GioiThieu, HoiDap, LienHe } from './pages/CacTrang.jsx'
import { dichVu, khachHang, tinTuc } from './data.js'

export default function App() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const doi = () => { setHash(location.hash); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', doi)
    return () => window.removeEventListener('hashchange', doi)
  }, [])
  const [, trang, id] = hash.split('/')
  const muc = [...dichVu, ...khachHang].find(m => m.id === trang)
  const bai = tinTuc.find(t => t.id === id)
  let noiDung = <TrangChu />
  if (muc) noiDung = <ChiTiet muc={muc} anh={muc.anh || muc.id} />
  else if (trang === 'tin-tuc') noiDung = bai ? <ChiTiet muc={bai} anh={bai.anh} /> : <DanhSachTin />
  else if (trang === 'gioi-thieu') noiDung = <GioiThieu />
  else if (trang === 'hoi-dap') noiDung = <HoiDap />
  else if (trang === 'lien-he') noiDung = <LienHe />
  return <><Header key={hash} /><main>{noiDung}</main><Footer /><NutNoi /></>
}
