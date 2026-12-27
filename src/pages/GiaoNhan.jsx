export default function DuongBien() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/giao-nhan'>Giao nhận hàng hóa</a>
                <h1>Giao nhận hàng hóa</h1>
                <p>Phối hợp tiếp nhận, giao nhận và theo dõi tiến độ.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='dau'>
                    <h2>Cẩn thận từ lúc nhận đến lúc trao tay</h2>
                    <p>Giao nhận không chỉ là chuyển hàng từ nơi này sang nơi khác. Đó còn là kiểm đúng số lượng, đúng người nhận và cập nhật kịp thời khi có thay đổi.</p>
                </div>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li><b>Đơn cần theo dõi:</b> cập nhật tiến độ trong quá trình vận chuyển.</li>
                            <li><b>Kho, cửa hàng:</b> giao nhận theo khung giờ đã hẹn.</li>
                            <li><b>Hàng gửi theo đợt:</b> chia lịch giao theo kế hoạch của bạn.</li>
                            <li><b>Kiểm đếm khi bàn giao:</b> đối chiếu số kiện và tình trạng bên ngoài.</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Danh sách hàng, số kiện.</li>
                            <li>Họ tên, số điện thoại người gửi và người nhận.</li>
                            <li>Thời gian giao mong muốn.</li>
                            <li>Yêu cầu khi giao: ký nhận, thu lại chứng từ.</li>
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