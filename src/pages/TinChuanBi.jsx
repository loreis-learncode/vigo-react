export default function TinChuanBi() {
  return (<>
    <div className='bia'
      style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
      <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a> / <a href='#/tin-chuan-bi'>Chuẩn bị gửi hàng</a>
        <h1>Chuẩn bị gì trước khi gửi hàng?</h1>
        <p>Thông tin người nhận, kích thước, cân nặng và chứng từ cần có.</p>
      </div>
    </div>
    <section className='bai'>
      <div className='khung'>
        <ul className='tick'>
          <li>Ghi đúng tên, số điện thoại và địa chỉ người nhận.</li>
          <li>Cân, đo kích thước và đếm số kiện để báo giá sát hơn.</li>
          <li>Chuẩn bị hóa đơn hoặc giấy tờ nguồn gốc nếu hàng yêu cầu.</li>
        </ul><a href='#/tin-tuc'>← Tất cả tin tức</a>
      </div>
    </section>
  </>)
}