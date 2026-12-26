export default function Footer() {
    return (<footer>
        <div className='khung cot'>
            <div><img src='img/logo-chan.webp' alt='VIGO Logistics' className='logo-chan' />
                <p className="lienhe-chan">
                    Hotline: <a href="tel:0367959616">0367 959 616</a><br />
                    Email: <a href="mailto:Vigo.logistics2027@gmail.com">Vigo.logistics2027@gmail.com</a><br />
                    Địa chỉ: <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('24 Đường 329, Ấp Nhân Thuận, Xã Xuyên Mộc, TP.HCM, Việt Nam')} target="_blank" rel="noopener">24 Đường 329, Ấp Nhân Thuận, Xã Xuyên Mộc, TP.HCM, VN</a>                </p>
            </div>
            <div>
                <h4>Dịch vụ</h4><a href='#/noi-dia'>Vận tải nội địa</a><a href='#/duong-bo'>Vận tải đường bộ</a><a href='#/giao-nhan'>Giao nhận hàng hóa</a><a href='#/giai-phap'>Giải pháp logistics</a><a href="#/kho-bai">Dịch vụ kho bãi</a>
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
