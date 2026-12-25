export default function DuongBien() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/duong-bien.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a>
                <h1>Vận tải đường biển</h1>
                <p>Vận chuyển container, hàng số lượng lớn.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li>Hàng nguyên container (FCL)</li>
                            <li>Hàng lẻ ghép container (LCL)</li>
                            <li>Hàng nặng, không gấp</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Loại hàng và tổng thể tích</li>
                            <li>Cảng đi, cảng đến</li>
                            <li>Thời gian dự kiến xuất hàng</li>
                        </ul>
                    </div><img className='hinh' src='img/duong-bien.webp' alt='Vận tải đường biển' />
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
