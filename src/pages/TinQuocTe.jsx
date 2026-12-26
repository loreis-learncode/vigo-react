export default function TinQuocTe() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a> / <a href='#/tin-quoc-te'>Gửi hàng quốc tế</a>
                <h1>Gửi hàng quốc tế</h1>
                <p>Hỏi trước về giấy tờ và mặt hàng bị cấm.</p>
            </div>
        </div>
        <section className='bai'>
            <div className='khung'>
                <ul className='tick'>
                    <li>Mỗi nước có quy định riêng về hàng cấm và hàng hạn chế.</li>
                    <li>Chuẩn bị mô tả hàng, giá trị và thông tin người nhận chính xác.</li>
                    <li>Thuế và phí nhập khẩu có thể phát sinh, nên thống nhất trước ai trả.</li>
                </ul><a href='#/tin-tuc'>← Tất cả tin tức</a>
            </div>
        </section>
    </>)
}
