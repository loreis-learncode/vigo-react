export default function HangKhong() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/duong-bo'>Vận tải đường bộ</a>
                <h1>Vận tải đường bộ</h1>
                <p>Tổ chức vận chuyển hàng hóa qua mạng lưới đối tác vận tải.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='dau'>
                    <h2>Kết nối hàng hóa trên mọi cung đường</h2>
                    <p>Thông qua mạng lưới đối tác vận tải, VIGO tổ chức chuyến hàng liên tỉnh với phương tiện phù hợp. Bạn chỉ cần làm việc với một đầu mối, phần điều phối để chúng tôi lo.</p>
                </div>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li><b>Nguyên chuyến:</b> lô hàng lớn, cần đi thẳng đến nơi nhận.</li>
                            <li><b>Hàng ghép liên tỉnh:</b> lượng hàng vừa phải, tối ưu cước phí.</li>
                            <li><b>Tuyến Bắc - Trung - Nam:</b> lên lịch theo quãng đường.</li>
                            <li><b>Nhiều loại xe:</b> xe van, xe tải thùng kín, xe container.</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Loại hàng, khối lượng, quy cách đóng gói.</li>
                            <li>Nơi lấy, nơi giao và người liên hệ hai đầu.</li>
                            <li>Thời gian lấy hàng và hạn cần giao.</li>
                            <li>Giấy tờ đi kèm theo loại hàng.</li>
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