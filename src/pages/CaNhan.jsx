export default function CaNhan() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/ca-nhan'>Cá nhân & Shop online</a>
                <h1>Khách hàng cá nhân & Shop online</h1>
                <p>Gửi một món quà hay hàng trăm đơn.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Gửi hàng dễ dàng cùng VIGO</h2>
                        <p>Dù là một món quà gửi người thân, đồ đạc khi chuyển nhà hay đơn hàng mỗi ngày của shop, VIGO giúp bạn chọn cách gửi phù hợp với hàng hóa và ngân sách.</p>
                        <ul className='tick'>
                            <li><b>Gửi hàng cá nhân:</b> quà tặng, hành lý, đồ dùng gia đình.</li>
                            <li><b>Chuyển nhà, chuyển đồ:</b> sắp xếp xe phù hợp với lượng đồ.</li>
                            <li><b>Shop online:</b> giao đơn theo nhu cầu, theo dõi tiến độ.</li>
                            <li><b>Tư vấn đóng gói:</b> giúp hàng đến nơi nguyên vẹn.</li>
                        </ul><a className='nut' href='#/lien-he'>Nhận báo giá</a>
                    </div><img className='hinh' src='img/kh-ca-nhan.webp' alt='Dịch vụ VIGO Logistics' />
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