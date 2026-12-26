export default function LienHe() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/duong-bo.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/lien-he'>Nhận báo giá</a>
                <h1>Nhận báo giá</h1>
                <p>Hotline <a href="tel:0367959616">0367 959 616</a> & <a href="mailto:Vigo.logistics2027@gmail.com">Vigo.logistics2027@gmail.com</a></p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <form action='https://formspree.io/f/xnpvlqky' method='POST'><input name='ten' placeholder='Họ tên'
                        aria-label='Họ tên' required /><input name='sdt' type='tel' placeholder='Số điện thoại'
                        aria-label='Số điện thoại' required /><textarea name='noidung' rows='4'
                        placeholder='Hàng gì, gửi từ đâu đến đâu?' aria-label='Nội dung'></textarea><button
                        className='nut'>Gửi yêu cầu</button></form>
            </div>
        </section>
    </>)
}
