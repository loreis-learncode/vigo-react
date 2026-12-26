export default function KhoBai() {
    return (<>
        <div className='bia' style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/kho-bai'>Dịch vụ kho bãi</a>
                <h1>Dịch vụ kho bãi</h1>
                <p>Lưu trữ, quản lý và đóng gói hàng hóa theo nhu cầu.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li>Hàng cần lưu kho ngắn hoặc dài hạn</li>
                            <li>Shop online cần đóng gói, chia đơn</li>
                            <li>Doanh nghiệp cần điểm trung chuyển</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Loại hàng và số lượng</li>
                            <li>Thời gian lưu kho</li>
                            <li>Yêu cầu bảo quản</li>
                        </ul>
                    </div>
                    <img className='hinh' src='img/dv-kho-bai.webp' alt='Dịch vụ kho bãi' />
                </div>
            </div>
        </section>
        <section className='cta'>
            <div className='khung'>
                <h2>Bạn cần gửi hàng vào kho?</h2>
                <p>Cho VIGO biết loại hàng, số lượng và thời gian lưu.</p>
                <a className='nut' href='#/lien-he'>Nhận báo giá</a>
            </div>
        </section>
    </>)
}