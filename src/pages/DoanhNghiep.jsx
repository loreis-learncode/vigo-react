export default function DoanhNghiep() {
    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/doanh-nghiep'>Khách hàng doanh nghiệp</a>
                <h1>Khách hàng doanh nghiệp</h1>
                <p>Vận chuyển và kho vận cho hoạt động thường xuyên.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Đối tác vận chuyển cho doanh nghiệp</h2>
                        <p>Hàng đi đúng kế hoạch giúp việc sản xuất và bán hàng không bị gián đoạn. VIGO đồng hành từ khâu lưu kho, điều phối phương tiện đến giao nhận, với một đầu mối liên hệ rõ ràng.</p>
                        <ul className='tick'>
                            <li><b>Vận chuyển định kỳ:</b> lên lịch theo tuyến và sản lượng.</li>
                            <li><b>Lưu kho và phân phối:</b> nhận, sắp xếp và xuất hàng theo yêu cầu.</li>
                            <li><b>Giao nhận theo kế hoạch:</b> phối hợp thời gian, theo dõi tiến độ.</li>
                            <li><b>Phương tiện linh hoạt:</b> xe van, xe tải thùng kín, xe container.</li>
                        </ul><a className='nut' href='#/lien-he'>Nhận báo giá</a>
                    </div><img className='hinh' src='img/kh-doanh-nghiep.webp' alt='Dịch vụ VIGO Logistics' />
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