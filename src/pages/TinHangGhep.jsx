export default function TinHangGhep() {
  return (<>
    <div className='bia'
      style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
      <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a> / <a href='#/hang-ghep'>Hàng ghép hay nguyên chuyến?</a>
        <h1>Hàng ghép hay nguyên chuyến?</h1>
        <p>Cùng một lô hàng, chọn đúng hình thức vận chuyển giúp bạn tiết kiệm chi phí mà vẫn kịp thời gian. Hai lựa chọn phổ biến là hàng ghép và nguyên chuyến.</p>
      </div>
    </div>
    <section className='bai'>
    <div className='khung'>
        <h3>1. Hàng ghép là gì?</h3>
        <p>Hàng của bạn đi chung xe với hàng của khách khác. Chi phí được chia theo khối lượng hoặc thể tích, phù hợp khi lượng hàng ít và không quá gấp.</p>
        <h3>2. Nguyên chuyến là gì?</h3>
        <p>Cả xe chỉ chở hàng của bạn. Hàng đi thẳng, hạn chế bốc xếp qua nhiều điểm, phù hợp với hàng nhiều, dễ vỡ hoặc cần đúng giờ.</p>
        <h3>3. Nên chọn loại nào?</h3>
        <ul className='tick'>
            <li>Hàng ít, muốn tiết kiệm: chọn hàng ghép.</li>
            <li>Hàng nhiều, đủ gần một xe: chọn nguyên chuyến.</li>
            <li>Hàng giá trị cao hoặc cần giao gấp: ưu tiên nguyên chuyến.</li>
        </ul>
        <p><b>Chưa biết nên chọn gì?</b> Gọi <a href='tel:0367959616'>0367 959 616</a>, cho VIGO biết loại hàng, khối lượng và nơi giao để được tư vấn.</p>
        <a href='#/tin-tuc'>← Tất cả tin tức</a>
    </div>
</section>
  </>)
}