export default function DuongBo() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/noi-dia'>Vận tải nội địa</a>
                <h1>Vận tải nội địa</h1>
                <p>Kết nối và điều phối phương tiện phù hợp với nhu cầu giao nhận.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li>Hàng lẻ và hàng nguyên chuyến</li>
                            <li>Giao nhận tận nơi</li>
                            <li>Chuyển kho, chuyển văn phòng</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Loại hàng, khối lượng, kích thước</li>
                            <li>Địa chỉ lấy và giao hàng</li>
                            <li>Thời gian cần lấy hàng</li>
                        </ul>
                    </div><img className='hinh' src='img/dv-noi-dia.webp' alt='Vận tải nội địa' />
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
