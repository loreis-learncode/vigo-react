import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import NutNoi from './components/NutNoi.jsx'
import Index from './pages/Index.jsx'
import CaNhan from './pages/CaNhan.jsx'
import DoanhNghiep from './pages/DoanhNghiep.jsx'
import VanTaiNoiDia from './pages/VanTaiNoiDia.jsx'
import DuongBo from './pages/DuongBo.jsx'
import GiaoNhan from './pages/GiaoNhan.jsx'
import GiaiPhap from './pages/GiaiPhap.jsx'
import GioiThieu from './pages/GioiThieu.jsx'
import HoiDap from './pages/HoiDap.jsx'
import LienHe from './pages/LienHe.jsx'
import TinDongGoi from './pages/TinDongGoi.jsx'
import TinHangGhep from './pages/TinHangGhep.jsx'
import TinChuanBi from './pages/TinChuanBi.jsx'
import TinTuc from './pages/TinTuc.jsx'
import BaiViet from './pages/BaiViet.jsx'
import dsTin from './data/docTin.js'
import KhoBai from './pages/KhoBai.jsx'
import BaoMat from './pages/BaoMat.jsx'
const trang = {
  'bao-mat': [BaoMat, 'Chính sách bảo mật | VIGO Logistics'],
  'kho-bai': [KhoBai, 'Dịch vụ kho bãi | VIGO Logistics'],
  'index': [Index, 'VIGO Logistics | Kết nối mọi hành trình'],
  'noi-dia': [VanTaiNoiDia, 'Vận tải nội địa | VIGO Logistics'],
  'duong-bo': [DuongBo, 'Vận tải đường bộ | VIGO Logistics'],
  'giao-nhan': [GiaoNhan, 'Giao nhận hàng hóa | VIGO Logistics'],
  'giai-phap': [GiaiPhap, 'Giải pháp logistics | VIGO Logistics'],
  'ca-nhan': [CaNhan, 'Cá nhân & Shop online | VIGO Logistics'],
  'doanh-nghiep': [DoanhNghiep, 'Khách hàng doanh nghiệp | VIGO Logistics'],
  'gioi-thieu': [GioiThieu, 'Giới thiệu | VIGO Logistics'],
  'hoi-dap': [HoiDap, 'Câu hỏi thường gặp | VIGO Logistics'],
  'lien-he': [LienHe, 'Liên hệ & Báo giá | VIGO Logistics'],
  'hang-ghep': [TinHangGhep, 'Hàng ghép hay nguyên chuyến? | VIGO Logistics'],
  'dong-goi': [TinDongGoi, 'Đóng gói hàng an toàn | VIGO Logistics'],
  'chuan-bi': [TinChuanBi, 'Chuẩn bị gửi hàng | VIGO Logistics'],
  'tin-tuc': [TinTuc, 'Tin tức | VIGO Logistics'],
}
// Địa chỉ dạng #/ten-trang/muc-can-cuon-toi
dsTin.forEach(b => { trang[b.ma] = [BaiViet, b.ten + ' | VIGO Logistics'] })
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

  }, [noi])

  return (<>
    <Header key={noi.ten + noi.muc} />
    <main key={noi.ten}><Trang /></main>
    <Footer />
    <NutNoi />
  </>)
}