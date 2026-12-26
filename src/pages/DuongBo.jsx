export default function HangKhong() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/duong-bo'>Vận tải đường bộ</a>
                <h1>Vận tải đường bộ</h1>
                <p>Tổ chức vận chuyển hàng hóa qua mạng lưới đối tác vận tải.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li>Hàng nguyên chuyến</li>
                            <li>Hàng ghép liên tỉnh</li>
                            <li>Tuyến Bắc - Trung - Nam</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Loại hàng, khối lượng</li>
                            <li>Nơi lấy và nơi giao</li>
                            <li>Thời gian lấy hàng</li>
                        </ul>
                    </div><img className='hinh' src='img/dv-duong-bo.webp' alt='Vận tải đường bộ' />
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
