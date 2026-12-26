const suMenh = [
    ['Kết nối', 'Kết nối hiệu quả dòng chảy hàng hóa của khách hàng thông qua dịch vụ tận tâm.'],
    ['Tin cậy', 'Mang lại trải nghiệm giao nhận an tâm tuyệt đối cho mọi khách hàng.'],
    ['Linh hoạt', 'Thiết kế giải pháp phù hợp với nhu cầu và đặc thù hàng hóa.'],
    ['Hiệu quả', 'Tối ưu thời gian, kiểm soát quy trình theo thời gian thực và chi phí logistics luôn minh bạch.'],
    ['Đồng hành', 'Phát triển quan hệ bền vững cùng khách hàng và đối tác.'],
]
const tamNhin = [
    ['2027 - 2028', 'Xây dựng nền tảng', ['Hoàn thiện hệ thống quản trị và quy trình vận hành', 'Xây dựng mạng lưới đối tác vận tải tin cậy', 'Phát triển tệp khách hàng doanh nghiệp', 'Chuẩn hóa chất lượng dịch vụ và chăm sóc khách hàng']],
    ['2029 - 2030', 'Mở rộng quy mô', ['Mở rộng thị trường và phạm vi cung cấp dịch vụ', 'Phát triển mạng lưới vận tải và phân phối', 'Ứng dụng công nghệ vào quản lý và điều phối', 'Đa dạng hóa các giải pháp logistics']],
    ['2031 - 2035', 'Phát triển hệ sinh thái', ['Hướng đến mô hình 3PL tích hợp', 'Kết nối vận tải, kho bãi và phân phối', 'Nâng cao năng lực quản trị chuỗi cung ứng', 'Xây dựng thương hiệu logistics uy tín tại Việt Nam']],
]
const giaTri = [
    ['Tín', 'Chữ Tín làm gốc', 'Trung thực báo giá, minh bạch phụ phí. Giữ đúng lịch hẹn và cam kết hợp đồng.'],
    ['Tốc', 'Tốc độ và linh hoạt', 'Phản hồi nhanh, xử lý chứng từ kịp thời. Linh hoạt điều phối phương án dự phòng.'],
    ['Chuẩn', 'Quy trình chuẩn hóa', 'Tuân thủ quy trình giao nhận và pháp luật. Đảm bảo an toàn, đúng chuẩn đóng gói.'],
    ['Tâm', 'Tận tâm phục vụ', 'Coi hàng hóa của khách như tài sản riêng. Hỗ trợ từ tư vấn đến sau giao.'],
    ['Bền', 'Phát triển bền vững', 'Tối ưu lộ trình, hạn chế chạy rỗng. Ưu tiên chứng từ điện tử và vận tải thân thiện môi trường.'],
]

export default function GioiThieu() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'>
                <div className='duongdan'><a href='#/'>Trang chủ</a> / <a href='#/gioi-thieu'>Giới thiệu</a></div>
                <h1>Giới thiệu chung về VIGO</h1>
                <p> 
                    <p>

                    </p>
                </p>
            </div>
        </div>
        <section>
            <div className='dau'><h2>Về chúng tôi</h2></div>
            <div className='khung gt'>
                <div className='gt-cot'>
                    <p>Công ty TNHH VIGO Logistics hoạt động chuyên sâu trong lĩnh vực logistics tích hợp, vận tải hàng hóa
                        nội địa, dịch vụ và kho bãi lưu trữ. Được xây dựng trên nền tảng tinh gọn nhưng bài bản, VIGO Logistics
                        đáp ứng linh hoạt nhu cầu vận chuyển từ khách hàng doanh nghiệp (B2B) - đến khách hàng cá nhân và hộ
                        kinh doanh (B2C).</p>
                    <img src='img/gioithieu2.webp' alt='Đoàn xe tải VIGO trên cầu' />
                    <p><b>KIM CHỈ NAM HOẠT ĐỘNG:</b> Đặt “Khách hàng làm trọng tâm”, VIGO luôn nỗ lực nâng cao dịch vụ để
                        đảm bảo sự hài lòng nhất cho khách hàng.</p>
                </div>
                <div className='gt-cot'>
                    <img src='img/gioithieu1.webp' alt='Kho hàng VIGO Logistics' />
                    <p>Với lợi thế am hiểu địa bàn trọng điểm TP. Hồ Chí Minh và các khu vực lân cận cùng mạng lưới kết nối
                        các cảng biển, sân bay và tuyến vận tải Bắc - Trung - Nam, chúng tôi giúp rút ngắn thời gian luân chuyển
                        hàng hóa, minh bạch toàn bộ chi phí phụ phí và kiểm soát chặt chẽ rủi ro trên từng chuyến hàng.</p>
                    <img src='img/gioithieu3.webp' alt='Cảng container' />
                </div>
            </div>
        </section>
        <section className='nen'>
            <div className='khung'>
                <div className='dau'><h2>Sứ mệnh</h2></div>
                <div className='hang'>
                    {suMenh.map(([ten, mota]) => (
                        <div className='loi' key={ten}><h3>{ten}</h3><p>{mota}</p></div>
                    ))}
                </div>
            </div>
        </section>
        <section>
            <div className='khung'>
                <div className='dau'><h2>Tầm nhìn</h2></div>
                <div className='luoi ba'>
                    {tamNhin.map(([nam, ten, y]) => (
                        <div className='loi' key={nam}>
                            <small>{nam}</small><h3>{ten}</h3>
                            <ul className='tick'>{y.map(d => <li key={d}>{d}</li>)}</ul>
                        </div>
                    ))}
                </div>
                <p><b>Kết nối nguồn lực - Tối ưu vận hành - Kiến tạo giá trị bền vững.</b></p>
            </div>
        </section>
        <section className='nen'>
            <div className='khung'>
                <div className='dau'><h2>Giá trị cốt lõi</h2></div>
                <div className='hang'>
                    {giaTri.map(([chu, ten, mota]) => (
                        <div className='loi' key={chu}><b>{chu}</b><h3>{ten}</h3><p>{mota}</p></div>
                    ))}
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
