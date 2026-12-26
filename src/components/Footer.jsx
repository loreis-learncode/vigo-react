export default function Footer() {
    return (<footer>
        <div className='khung cot'>
            <div><img src='img/logo.png' alt='VIGO Logistics' className='logo-chan' />
                <p className="lienhe-chan">
                    Hotline: <a href="tel:0367959616">0367 959 616</a><br />
                    Email: <a href="mailto:Vigo.logistics2027@gmail.com">Vigo.logistics2027@gmail.com</a><br />
                    Địa chỉ: Phường Tân Sơn, Thành phố Hồ Chí Minh
                </p>
            </div>
            <div>
                <h4>Dịch vụ</h4><a href='#/duong-bo'>Vận tải đường bộ</a><a href='#/hang-khong'>Vận tải hàng
                    không</a><a href='#/duong-bien'>Vận tải đường biển</a><a href='#/logistics'>Dịch vụ
                        Logistics</a>
            </div>
            <div>
                <h4>Công ty</h4><a href='#/gioi-thieu'>Giới thiệu</a><a href='#/tin-tuc'>Tin tức</a>
            </div>
            <div>
                <h4>Hỗ trợ</h4><a href='#/hoi-dap'>Câu hỏi thường gặp</a><a href='#/index/tracuu'>Tra cứu vận đơn</a><a href='#/lien-he'>Liên hệ</a>
            </div>

        </div>
        <p className='ban'>© VIGO Logistics</p>
    </footer>)
}
