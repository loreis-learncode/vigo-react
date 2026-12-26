export default function Logistics() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/giai-phap'>Giải pháp logistics</a>
                <h1>Giải pháp logistics</h1>
                <p>Tư vấn giải pháp theo đặc thù hàng hóa và nhu cầu khách hàng.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li>Lưu kho</li>
                            <li>Đóng gói</li>
                            <li>Phân phối đến điểm bán</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Loại hàng cần lưu kho</li>
                            <li>Số lượng và thời gian lưu</li>
                            <li>Khu vực cần phân phối</li>
                        </ul>
                    </div><img className='hinh' src='img/dv-giai-phap.webp' alt='Giải pháp logistics' />
                </div>
            </div>
        </section>
        <section className='nen'>
            <div className='khung'>
                <div className='dau'><small>Quy trình</small>
                    <h2>4 bước đơn giản</h2>
                    <p></p>
                </div>
                <ol className='buoc'>
                    <li>Gửi yêu cầu</li>
                    <li>Nhận báo giá</li>
                    <li>Lấy hàng</li>
                    <li>Giao hàng</li>
                </ol>
            </div>
        </section>
        <section className='cta'>
            <div className='khung'>
                <h2>Bạn có hàng cần gửi?</h2>
                <p>Cho VIGO biết hàng gì, đi từ đâu đến đâu.</p><a className='nut' href='#/lien-he'>Nhận báo giá</a>
            </div>
        </section>
    </>)
}
