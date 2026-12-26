export default function TinBienHayBay() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a> / <a href='#/tin-bien-hay-bay'>Đường biển hay hàng không?</a>
                <h1>Đường biển hay hàng không?</h1>
                <p>Chọn theo khối lượng, thời gian và ngân sách.</p>
            </div>
        </div>
        <section className='bai'>
            <div className='khung'>
                <ul className='tick'>
                    <li>Đường biển thường tiết kiệm hơn cho hàng nặng, cồng kềnh, không gấp.</li>
                    <li>Hàng không phù hợp khi cần nhanh hoặc hàng nhỏ, giá trị cao.</li>
                    <li>Hãy hỏi báo giá cả hai phương án, gồm cả phí ở hai đầu.</li>
                </ul><a href='#/tin-tuc'>← Tất cả tin tức</a>
            </div>
        </section>
    </>)
}
