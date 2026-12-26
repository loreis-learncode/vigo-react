import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import NutNoi from './components/NutNoi.jsx'
import Index from './pages/Index.jsx'
import CaNhan from './pages/CaNhan.jsx'
import DoanhNghiep from './pages/DoanhNghiep.jsx'
import DuongBien from './pages/DuongBien.jsx'
import DuongBo from './pages/DuongBo.jsx'
import GioiThieu from './pages/GioiThieu.jsx'
import HangKhong from './pages/HangKhong.jsx'
import HoiDap from './pages/HoiDap.jsx'
import LienHe from './pages/LienHe.jsx'
import Logistics from './pages/Logistics.jsx'
import TinBienHayBay from './pages/TinBienHayBay.jsx'
import TinDongGoi from './pages/TinDongGoi.jsx'
import TinQuocTe from './pages/TinQuocTe.jsx'
import TinTuc from './pages/TinTuc.jsx'

const trang = {
  'index': [Index, 'Kết nối mọi hành trình | VIGO Logistics'],
  'ca-nhan': [CaNhan, 'Cá nhân & Shop online | VIGO Logistics'],
  'doanh-nghiep': [DoanhNghiep, 'Khách hàng doanh nghiệp | VIGO Logistics'],
  'duong-bien': [DuongBien, 'Vận tải đường biển | VIGO Logistics'],
  'duong-bo': [DuongBo, 'Vận tải đường bộ | VIGO Logistics'],
  'gioi-thieu': [GioiThieu, 'Giới thiệu | VIGO Logistics'],
  'hang-khong': [HangKhong, 'Vận tải hàng không | VIGO Logistics'],
  'hoi-dap': [HoiDap, 'Câu hỏi thường gặp | VIGO Logistics'],
  'lien-he': [LienHe, 'Liên hệ & Báo giá | VIGO Logistics'],
  'logistics': [Logistics, 'Dịch vụ Logistics | VIGO Logistics'],
  'tin-bien-hay-bay': [TinBienHayBay, 'Đường biển hay hàng không? | VIGO Logistics'],
  'tin-dong-goi': [TinDongGoi, 'Đóng gói hàng an toàn | VIGO Logistics'],
  'tin-quoc-te': [TinQuocTe, 'Gửi hàng quốc tế | VIGO Logistics'],
  'tin-tuc': [TinTuc, 'Tin tức | VIGO Logistics'],
}
// Địa chỉ dạng #/ten-trang/muc-can-cuon-toi
const doc = () => { const [, ten, muc] = location.hash.split('/'); return { ten: trang[ten] ? ten : 'index', muc } }

export default function App() {
  const [noi, setNoi] = useState(doc)
  useEffect(() => {
    const doi = () => setNoi(doc())
    window.addEventListener('hashchange', doi)
    return () => window.removeEventListener('hashchange', doi)
  }, [])
  const [Trang, tieuDe] = trang[noi.ten]

  useEffect(() => {
    document.title = tieuDe
    const dich = noi.muc && document.getElementById(noi.muc)
    if (dich) dich.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
    // Hiện dần khi cuộn tới
    const xem = new IntersectionObserver(ds => ds.forEach(m => {
      if (m.isIntersecting) { m.target.classList.add('hien'); xem.unobserve(m.target) }
    }), { threshold: 0.15 })
    document.querySelectorAll('.dau, .the, .xe, .loi, .buoc li, .hinh, .gt p, .gt img').forEach(el => { el.classList.add('an'); xem.observe(el) })
    return () => xem.disconnect()
  }, [noi])

  return (<>
    <Header key={noi.ten + noi.muc} />
    <main key={noi.ten}><Trang /></main>
    <Footer />
    <NutNoi />
  </>)
}
