export default function HangKhong() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/hang-khong.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a>
                <h1>Vận tải hàng không</h1>
                <p>Gửi hàng nhanh đi quốc tế.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li>Chứng từ, hàng mẫu cần gấp</li>
                            <li>Hàng giá trị cao</li>
                            <li>Hàng có thời hạn giao ngắn</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Mô tả hàng và giá trị khai báo</li>
                            <li>Nước đến</li>
                            <li>Kích thước và khối lượng từng kiện</li>
                        </ul>
                    </div><img className='hinh' src='img/hang-khong.webp' alt='Vận tải hàng không' />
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
