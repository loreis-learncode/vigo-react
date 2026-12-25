import { DIA_CHI, EMAIL, dichVu } from '../data.js'
export default function Footer() {
  return (
    <footer>
      <div className="khung cot">
        <div><img className="logo-chan" src="img/logo.webp" alt="VIGO Logistics" />
          <p>Hotline: 0367 959 616<br />Email: {EMAIL}<br />Địa chỉ: {DIA_CHI}</p></div>
        <div><h4>Dịch vụ</h4>{dichVu.map(m => <a key={m.id} href={'#/' + m.id}>{m.ten}</a>)}</div>
        <div><h4>Công ty</h4><a href="#/gioi-thieu">Về VIGO</a><a href="#/tin-tuc">Tin tức</a></div>
        <div><h4>Hỗ trợ</h4><a href="#/hoi-dap">Câu hỏi thường gặp</a><a href="#/">Tra cứu vận đơn</a><a href="#/lien-he">Liên hệ</a></div>
      </div>
      <p className="ban">© VIGO Logistics</p>
    </footer>
  )
}
