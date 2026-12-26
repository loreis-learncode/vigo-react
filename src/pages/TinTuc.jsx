export default function TinTuc() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a>
                <h1>Tin tức</h1>
                <p>Kinh nghiệm gửi hàng</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi ba'><a className='the' href='#/dong-goi'>
                    <img src='img/kho.webp' alt='Kho đóng gói hàng' loading='lazy' />
                    <div>
                        <h3>Đóng gói hàng an toàn</h3>
                        <p>Chọn thùng vừa kích thước và chèn kín khoảng trống.</p><span>Tìm hiểu thêm →</span>
                    </div>
                </a><a className='the' href='#/tin-bien-hay-bay'>
                        <img src='img/kho.webp' alt='Tàu chở container' loading='lazy' />
                        <div>
                            <h3>Đường biển hay hàng không?</h3>
                            <p>Chọn theo khối lượng, thời gian và ngân sách.</p><span>Tìm hiểu thêm →</span>
                        </div>
                    </a><a className='the' href='#/tin-quoc-te'>
                        <img src='img/duong-bo.webp' alt='Máy bay chở hàng' loading='lazy' />
                        <div>
                            <h3>Gửi hàng quốc tế</h3>
                            <p>Hỏi trước về giấy tờ và mặt hàng bị cấm.</p><span>Tìm hiểu thêm →</span>
                        </div>
                    </a></div>
            </div>
        </section>
    </>)
}
