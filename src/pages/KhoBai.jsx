export default function KhoBai() {
    return (<>
        <div className='bia' style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/banner2.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/kho-bai'>Dịch vụ kho bãi</a>
                <h1>Dịch vụ kho bãi</h1>
                <p>Lưu trữ, quản lý và đóng gói hàng hóa theo nhu cầu.</p>
            </div>
        </div>
        <section>
            <div className='khung'>
                <div className='dau'>
                    <h2>Gửi hàng vào kho, yên tâm kinh doanh</h2>
                    <p>Không cần tự thuê mặt bằng hay thêm người trông coi. Hàng được sắp xếp, ghi nhận số lượng và xuất theo yêu cầu, để bạn tập trung vào việc bán hàng.</p>
                </div>
                <div className='luoi hai trai'>
                    <div>
                        <h2>Phù hợp với</h2>
                        <ul className='tick'>
                            <li><b>Lưu kho linh hoạt:</b> ngắn hạn theo mùa hoặc dài hạn.</li>
                            <li><b>Shop online:</b> đóng gói, chia đơn trước khi giao.</li>
                            <li><b>Doanh nghiệp:</b> làm điểm trung chuyển, phân phối.</li>
                            <li><b>Quản lý xuất nhập:</b> đối chiếu số lượng khi nhận và giao.</li>
                        </ul>
                        <h2>Thông tin cần chuẩn bị</h2>
                        <ul className='tick'>
                            <li>Loại hàng, số lượng, kích thước.</li>
                            <li>Thời gian dự kiến lưu kho.</li>
                            <li>Yêu cầu bảo quản.</li>
                            <li>Tần suất xuất, nhập hàng.</li>
                        </ul>
                    </div><img className='hinh' src='img/dv-kho-bai.webp' alt='Dịch vụ kho bãi' />
                </div>
            </div>
        </section>
        <section className='cta'>
            <div className='khung'>
                <h2>Bạn cần gửi hàng vào kho?</h2>
                <p>Cho VIGO biết loại hàng, số lượng và thời gian lưu.</p>
                <a className='nut' href='#/lien-he'>Nhận báo giá</a>
            </div>
        </section>
    </>)
}