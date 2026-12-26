export default function TinHangGhep() {
  return (<>
    <div className='bia'
      style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
      <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a> / <a href='#/tin-hang-ghep'>Hàng ghép hay nguyên chuyến?</a>
        <h1>Hàng ghép hay nguyên chuyến?</h1>
        <p>Chọn theo khối lượng hàng, thời gian và chi phí.</p>
      </div>
    </div>
    <section className='bai'>
      <div className='khung'>
        <ul className='tick'>
          <li>Hàng ghép phù hợp khi lượng hàng ít, chia sẻ chi phí chuyến xe với hàng khác.</li>
          <li>Nguyên chuyến phù hợp khi hàng nhiều, cần đi thẳng hoặc hạn chế bốc xếp.</li>
          <li>Hãy cho biết khối lượng, kích thước và thời gian cần giao để được tư vấn.</li>
        </ul><a href='#/tin-tuc'>← Tất cả tin tức</a>
      </div>
    </section>
  </>)
}