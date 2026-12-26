export default function TinDongGoi() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a> / <a href='#/tin-dong-goi'>Tin đóng gói</a>
                <h1>Đóng gói hàng an toàn</h1>
                <p>Chọn thùng vừa kích thước và chèn kín khoảng trống.</p>
            </div>
        </div>
        <section className='bai'>
            <div className='khung'>
                <ul className='tick'>
                    <li>Chọn thùng vừa với món hàng và đủ cứng so với khối lượng.</li>
                    <li>Bọc riêng từng món dễ vỡ, chèn kín khoảng trống để hàng không xê dịch.</li>
                    <li>Dán kín các mép, ghi rõ người nhận và đánh dấu hàng dễ vỡ.</li>
                </ul><a href='#/tin-tuc'>← Tất cả tin tức</a>
            </div>
        </section>
    </>)
}
