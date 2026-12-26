export default function DuongBien() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/giao-nhan'>Giao nhận hàng hóa</a>
                <h1>Giao nhận hàng hóa</h1>
                <p>Phối hợp tiếp nhận, giao nhận và theo dõi tiến độ.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li>Đơn cần theo dõi tiến độ</li>
                            <li>Giao nhận tại kho, cửa hàng</li>
                            <li>Hàng gửi theo đợt</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Danh sách hàng</li>
                            <li>Người gửi, người nhận</li>
                            <li>Thời gian giao mong muốn</li>
                        </ul>
                    </div><img className='hinh' src='img/dv-giao-nhan.webp' alt='Giao nhận hàng hóa' />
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
