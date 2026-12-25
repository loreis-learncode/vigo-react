import { useState } from 'react'
import Banner from '../components/Banner.jsx'
import The from '../components/The.jsx'
import { SHEET, dichVu, khachHang, tinTuc } from '../data.js'

function TraCuu() {
  const [ma, setMa] = useState('')
  const [kq, setKq] = useState('')
  async function tra(e) {
    e.preventDefault()
    setKq('Đang tra cứu...')
    try {
      const res = await fetch(SHEET)
      if (!res.ok) throw new Error()
      const dong = (await res.text()).split(/\r?\n/).slice(1).map(d => d.split(','))
      const thay = dong.find(d => d[0].trim().toUpperCase() === ma.trim().toUpperCase())
      setKq(ma.trim() && thay ? thay.slice(1).join(',') : 'Không tìm thấy đơn hàng.')
    } catch { setKq('Chưa tra cứu được, vui lòng gọi 0367 959 616.') }
  }
  return (
    <section><h2>Tra cứu vận đơn</h2>
      <form className="tim" onSubmit={tra}>
        <input value={ma} onChange={e => setMa(e.target.value)} placeholder="Ví dụ: VG001" aria-label="Mã vận đơn" />
        <button className="nut">Tra cứu</button>
      </form>
      <p aria-live="polite">{kq}</p>
    </section>
  )
}
const xe = [
  ['duong-bo', 'Xe đầu kéo container', '10 tấn', '50 x 42 x 32m'],
  ['xe-van', 'Xe van', '650 - 950KG', '1,55 x 1,45 x 1,15m - 2,93 x 1,55 x 1,33m'],
]
export default function TrangChu() {
  return (<>
    <Banner />
    <div className="solieu">
      <div><b>4</b>Loại hình dịch vụ</div><div><b>2027</b>Năm thành lập</div>
      <div><b>📦</b>Trọn gói từ kho đến tay</div><div><b>🌏</b>Trong nước và quốc tế</div>
    </div>
    <TraCuu />
    <section className="nen"><h2>Dịch vụ</h2>
      <div className="luoi">{dichVu.map(m => <The key={m.id} {...m} anh={m.id} href={'#/' + m.id} />)}</div></section>
    <section><h2>Phương tiện của VIGO</h2>
      <div className="luoi">{xe.map(([anh, ten, tai, thung]) => (
        <div className="the" key={anh}><img src={`img/${anh}.webp`} alt={ten} />
          <div><h3>{ten}</h3><p>Tải trọng: {tai}<br />Thùng: {thung}</p></div></div>))}</div></section>
    <section className="nen"><h2>Khách hàng</h2>
      <div className="luoi">{khachHang.map(m => <The key={m.id} {...m} href={'#/' + m.id} />)}</div></section>
    <section><h2>Kinh nghiệm gửi hàng</h2>
      <div className="luoi">{tinTuc.map(t => <The key={t.id} {...t} href={'#/tin-tuc/' + t.id} />)}</div></section>
  </>)
}
