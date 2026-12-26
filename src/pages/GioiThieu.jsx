export default function GioiThieu() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'>
                <div className='duongdan'><a href='#/'>Trang chủ</a> / <a href='#/gioi-thieu'>Giới thiệu</a></div>                <h1>Giới thiệu chung về VIGO</h1>
            </div>
        </div>
        <section>
            <div className='khung gt'>
                <div className='gt-cot'>
                    <p>Công ty TNHH VIGO Logistics hoạt động chuyên sâu trong lĩnh vực logistics tích hợp, vận tải hàng hóa
                        nội địa, dịch vụ và kho bãi lưu trữ. Được xây dựng trên nền tảng tinh gọn nhưng bài bản, VIGO Logistics
                        đáp ứng linh hoạt nhu cầu vận chuyển từ khách hàng doanh nghiệp (B2B) - đến khách hàng cá nhân và hộ
                        kinh doanh (B2C).</p>
                    <img src='img/gioithieu2.png' alt='Đoàn xe tải VIGO trên cầu' />
                    <p><b>KIM CHỈ NAM HOẠT ĐỘNG:</b> Đặt “Khách hàng làm trọng tâm”, VIGO luôn nỗ lực nâng cao dịch vụ để
                        đảm bảo sự hài lòng nhất cho khách hàng.</p>
                </div>
                <div className='gt-cot'>
                    <img src='img/gioithieu1.png' alt='Kho hàng VIGO Logistics' />
                    <p>Với lợi thế am hiểu địa bàn trọng điểm TP. Hồ Chí Minh và các khu vực lân cận cùng mạng lưới kết nối
                        các cảng biển, sân bay và tuyến vận tải Bắc - Trung - Nam, chúng tôi giúp rút ngắn thời gian luân chuyển
                        hàng hóa, minh bạch toàn bộ chi phí phụ phí và kiểm soát chặt chẽ rủi ro trên từng chuyến hàng.</p>
                    <img src='img/gioithieu3.png' alt='Cảng container' />
                </div>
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
