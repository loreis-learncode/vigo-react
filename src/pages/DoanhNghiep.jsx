export default function DoanhNghiep() {
  return (<>
        <div className='bia'
            style={{backgroundImage:"linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/kh-doanh-nghiep.webp')"}}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/doanh-nghiep'>Khách hàng doanh nghiệp</a>
                <h1>Khách hàng doanh nghiệp</h1>
                <p>Vận chuyển và kho vận cho hoạt động thường xuyên.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>VIGO hỗ trợ</h2>
                        <ul className='tick'>
                            <li>Vận chuyển định kỳ theo tuyến</li>
                            <li>Lưu kho và phân phối</li>
                            <li>Giao nhận hàng hóa theo kế hoạch</li>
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
