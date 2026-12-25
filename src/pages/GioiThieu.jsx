export default function GioiThieu() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a>
                <h1>Về VIGO Logistics</h1>
                <p>Kết nối mọi hành trình</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <h2>Câu chuyện của VIGO</h2>
                <p>VIGO Logistics thành lập năm 2027 với mong muốn giúp việc gửi hàng trở nên đơn giản hơn. Chúng tôi
                    cung cấp dịch vụ vận tải đường bộ, hàng không, đường biển và logistics cho cá nhân, shop online và
                    doanh nghiệp.</p>

                <h2>Sứ mệnh</h2>
                <p>Kết nối mọi hành trình: đưa hàng hoá đến đúng nơi, đúng hẹn và an toàn, với chi phí rõ ràng.</p>

                <h2>Tầm nhìn</h2>
                <p>Trở thành đối tác vận chuyển được khách hàng Việt Nam tin chọn, trong nước và quốc tế.</p>

                <h2>Giá trị cốt lõi</h2>
                <p><b>Đúng hẹn:</b> tôn trọng thời gian của khách hàng.<br />
                    <b>An toàn:</b> giữ gìn từng kiện hàng.<br />
                    <b>Minh bạch:</b> báo giá và tình trạng đơn hàng rõ ràng.<br />
                    <b>Tận tâm:</b> lắng nghe và hỗ trợ đến khi giao xong.
                </p><img className='hinh' src='img/banner.webp' alt='VIGO Logistics' />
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
