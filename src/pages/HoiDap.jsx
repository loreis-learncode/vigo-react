export default function HoiDap() {
    return (<>
        <div className='bia' style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/hoi-dap'>Các câu hỏi thường gặp</a>
                <h1>Các câu hỏi thường gặp</h1>
                <p>Giải thích các vấn đề liên quan đến vận chuyển hàng hóa</p>
            </div>
        </div>
        <section className='hoidap'>
            <div className='khung'>
                <h1>Câu hỏi thường gặp</h1>
                <details>
                    <summary>Làm sao để nhận báo giá?</summary>
                    <p>Bạn điền form ở trang <a href='#/lien-he'>Liên hệ</a> hoặc gọi <a href='tel:0367959616'>0367
                        959 616</a>. Hãy cho biết loại hàng, nơi gửi và nơi nhận.</p>
                </details>
                <details>
                    <summary>VIGO vận chuyển bằng những hình thức nào?</summary>
                    <p>Vận tải nội địa, vận tải đường bộ, giao nhận hàng hóa và giải pháp logistics.</p>
                </details>
                <details>
                    <summary>Tôi tra cứu đơn hàng bằng cách nào?</summary>
                    <p>Nhập mã vận đơn vào ô <a href='#/index/tracuu'>Tra cứu vận đơn</a> trên trang chủ.</p>
                </details>
                <details>
                    <summary>Tôi nên đóng gói hàng thế nào?</summary>
                    <p>Xem hướng dẫn tại bài <a href='#/dong-goi'>Đóng gói hàng an toàn</a>.</p>
                </details>
            </div>
        </section>
    </>)
}
