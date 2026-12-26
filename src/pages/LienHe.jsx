const diaChi = '24 Đường 329, Ấp Nhân Thuận, Xã Xuyên Mộc, TP.HCM, Việt Nam'

export default function LienHe() {
  return (<>
    <div className='bia' style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/duong-bo.webp')" }}>
      <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/lien-he'>Liên hệ</a>
        <h1>Liên hệ và nhận báo giá</h1>
        <a>Điền thông tin bên dưới hoặc liên hệ qua Hotline/Email để được hỗ trợ!</a>
      </div>
    </div>
    <section className='lh'>
      <div className='khung'>
        <h2>Công ty TNHH VIGO Logistics</h2>
        <p>
          <b>Địa chỉ:</b> <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(diaChi)} target='_blank' rel='noopener'>{diaChi}</a><br />
          <b>Hotline:</b> <a href='tel:0367959616'>0367 959 616</a><br />
          <b>Email:</b> <a href='mailto:Vigo.logistics2027@gmail.com'>Vigo.logistics2027@gmail.com</a>
        </p>
        <h3>LIÊN HỆ NGAY VỚI VIGO</h3>
        <form action='https://formspree.io/f/xnpvlqky' method='POST'>
          <label>Họ tên<input name='ten' required /></label>
          <label>Email<input name='email' type='email' /></label>
          <label>Số điện thoại<input name='sdt' type='tel' required /></label>
          <label>Nội dung<textarea name='noidung' rows='5' placeholder='Hàng gì, gửi từ đâu đến đâu?' required></textarea></label>
          <button className='nut'>Gửi yêu cầu</button>
        </form>
      </div>
    </section>
  </>)
}