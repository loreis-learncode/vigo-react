export default function CaNhan() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/kh-ca-nhan.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/ca-nhan'>Cá nhân & Shop online</a>
                <h1>Khách hàng cá nhân & Shop online</h1>
                <p>Gửi một món quà hay hàng trăm đơn.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>VIGO hỗ trợ</h2>
                        <ul className='tick'>
                            <li>Gửi hàng trong nước và quốc tế</li>
                            <li>Chuyển nhà, chuyển đồ</li>
                            <li>Giao đơn cho shop online</li>
                        </ul><a className='nut' href='#/lien-he'>Nhận báo giá</a>
                    </div><img className='hinh' src='img/banner3.webp' alt='Dịch vụ VIGO Logistics' />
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
