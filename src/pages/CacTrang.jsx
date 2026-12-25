import The from '../components/The.jsx'
import { FORM, hoiDap, tinTuc } from '../data.js'

export const ChiTiet = ({ muc, anh }) => (
  <section className="bai"><h1>{muc.ten}</h1><p>{muc.mota}</p>
    <img src={`img/${anh}.webp`} alt={muc.ten} />
    <ul>{muc.y.map(y => <li key={y}>{y}</li>)}</ul>
    <a className="nut" href="#/lien-he">Nhận báo giá</a></section>
)
export const DanhSachTin = () => (
  <section><h1>Tin tức</h1>
    <div className="luoi">{tinTuc.map(t => <The key={t.id} {...t} href={'#/tin-tuc/' + t.id} />)}</div></section>
)
export const GioiThieu = () => (
  <section className="bai"><h1>Về VIGO Logistics</h1>
    <p>VIGO Logistics thành lập năm 2027 với mong muốn giúp việc gửi hàng trở nên đơn giản hơn.</p>
    <h2>Sứ mệnh</h2><p>Đưa hàng hoá đến đúng nơi, đúng hẹn và an toàn, với chi phí rõ ràng.</p>
    <img src="img/banner.webp" alt="VIGO Logistics" /></section>
)
export const HoiDap = () => (
  <section className="bai"><h1>Câu hỏi thường gặp</h1>
    {hoiDap.map(([h, d]) => <details key={h}><summary>{h}</summary><p>{d}</p></details>)}</section>
)
export const LienHe = () => (
  <section><h1>Nhận báo giá</h1>
    <form className="lien-he" action={FORM} method="POST">
      <input name="ten" placeholder="Họ tên" aria-label="Họ tên" required />
      <input name="sdt" type="tel" placeholder="Số điện thoại" aria-label="Số điện thoại" required />
      <textarea name="noidung" rows="4" placeholder="Hàng gì, gửi từ đâu đến đâu?" aria-label="Nội dung" />
      <button className="nut">Gửi yêu cầu</button>
    </form></section>
)
