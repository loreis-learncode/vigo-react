export default function TinTuc() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a>
                <h1>Tin tức</h1>
                <p>Kinh nghiệm & Tin tức</p>
            </div>
        </div>
        <section className='nen'>
            <div className='khung'>
                <div className='dau'><small>Kinh nghiệm</small>
                </div>
                <div className='luoi ba'><a className='the' href='#/dong-goi'>
                    <img src='img/kho.webp' alt='Kho đóng gói hàng' loading='lazy' />
                    <div>
                        <h3>Đóng gói hàng an toàn</h3>
                        <p>Chọn thùng vừa kích thước và chèn kín khoảng trống.</p><span>Tìm hiểu thêm →</span>
                    </div>
                </a><a className='the' href='#/tin-hang-ghep'>
                        <img src='img/kho.webp' alt='Hàng ghép và hàng nguyên chuyến' loading='lazy' />
                        <div>
                            <h3>Hàng ghép hay nguyên chuyến?</h3>
                            <p>Chọn theo khối lượng hàng, thời gian và chi phí.</p><span>Tìm hiểu thêm →</span>
                        </div>
                    </a><a className='the' href='#/tin-chuan-bi'>
                        <img src='img/duong-bo.webp' alt='Chuẩn bị hàng trước khi gửi' loading='lazy' />
                        <div>
                            <h3>Chuẩn bị gì trước khi gửi hàng?</h3>
                            <p>Thông tin người nhận, kích thước, cân nặng và chứng từ cần có.</p><span>Tìm hiểu thêm →</span>
                        </div>
                    </a></div>
            </div>
            <div className='khung'>
                <div className='dau'><small>Tin tức</small>
                </div>

            </div>
        </section>
    </>)
}