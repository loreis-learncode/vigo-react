import DoiTac from '../components/DoiTac.jsx'
import Banner from '../components/Banner.jsx'
import { useState } from 'react'
export default function Index() {
    return (<>
        <div className='hero'><Banner />
            <div className='khung'>
                <div className='chu'>
                    <small>VIGO Logistics</small>
                    <h1>Kết nối <em>mọi hành trình</em></h1>
                    <p>Vận tải, giao nhận và giải pháp logistics cho cá nhân lẫn doanh nghiệp.</p>
                    <ul className='tick'>
                        <li>Phương tiện linh hoạt theo từng lô hàng</li>
                        <li>Lưu kho, đóng gói, phân phối</li>
                    </ul>
                    <a className='nut' href='#/lien-he'>Nhận báo giá</a> <a className='nut vien' href='#/index/dichvu'>Xem dịch
                        vụ</a>
                </div>
            </div>
        </div>
        <section className='noibat'>
            <div className='khung'>
                <div className='solieu'>
                    <div><b>5</b>Loại hình dịch vụ</div>
                    <div><b>🚚</b>Vận chuyển linh hoạt</div>
                    <div><b>📦</b>Trọn gói từ kho đến tay</div>
                    <div><b>🤝</b>Một đầu mối, hỗ trợ tận tình</div>
                </div>
            </div>

        </section>
        <section className='nen' id='dichvu'>
            <div className='khung'>
                <div className='dau'>
                    <h2>Lĩnh vực hoạt động</h2>
                    <p>Giải pháp logistics trọn vẹn, từ vận tải đến giao nhận và tư vấn.</p>
                </div>
                <div className='luoi bon'>
                    <a className='the' href='#/noi-dia'><img src='img/dv-noi-dia.webp' alt='' loading='lazy' />
                        <div>
                            <h3>Vận tải nội địa</h3>
                            <p>Kết nối và điều phối phương tiện vận tải phù hợp với nhu cầu giao nhận hàng hóa.</p><span>Xem chi tiết</span>
                        </div>
                    </a>
                    <a className='the' href='#/duong-bo'><img src='img/dv-duong-bo.webp' alt='' loading='lazy' />
                        <div>
                            <h3>Vận tải đường bộ</h3>
                            <p>Tổ chức vận chuyển hàng hóa thông qua mạng lưới đối tác vận tải.</p><span>Xem chi tiết</span>
                        </div>
                    </a>
                    <a className='the' href='#/giao-nhan'><img src='img/dv-giao-nhan.webp' alt='' loading='lazy' />
                        <div>
                            <h3>Giao nhận hàng hóa</h3>
                            <p>Phối hợp tiếp nhận, giao nhận và theo dõi tiến độ vận chuyển.</p><span>Xem chi tiết</span>
                        </div>
                    </a>
                    <a className='the' href='#/giai-phap'><img src='img/dv-giai-phap.webp' alt='' loading='lazy' />
                        <div>
                            <h3>Giải pháp logistics</h3>
                            <p>Tư vấn và phối hợp giải pháp vận chuyển theo đặc thù hàng hóa và nhu cầu khách hàng.</p><span>Xem chi tiết</span>
                        </div>
                    </a>
                    <a className='the' href='#/kho-bai'><img src='img/dv-kho-bai.webp' alt='' loading='lazy' />
                        <div>
                            <h3>Dịch vụ kho bãi</h3>
                            <p>Lưu trữ, quản lý và đóng gói hàng hóa theo nhu cầu.</p><span>Xem chi tiết</span>
                        </div>
                    </a>
                </div>
            </div>
        </section>
        <section>
            <div className='khung'>
                <div className='dau'>
                    <h2>Năng lực vận tải</h2>
                    <p>Cung cấp đa dạng phương tiện, đáp ứng linh hoạt từng loại hàng và quãng đường.</p>
                </div>
                <div className='luoi ba'>
                    <div className='xe'><img src='img/xevan.webp' alt='Xe van' loading='lazy' />
                        <h3>Xe van</h3>
                        <dl><dt>Tải trọng:</dt><dd>500 - 950kg</dd></dl>
                        <p>Giao hàng nhanh chóng. Phù hợp cho hàng hóa nhỏ, linh hoạt trong đô thị.</p>
                    </div>
                    <div className='xe'><img src='img/xetaithungkin.webp' alt='Xe tải thùng kín' loading='lazy' />
                        <h3>Xe tải thùng kín</h3>
                        <dl><dt>Tải trọng:</dt><dd>2,5 - 20 tấn</dd></dl>
                        <p>Đa dạng tải trọng. Đáp ứng mọi nhu cầu vận chuyển, vận tải hàng ghép liên tỉnh.</p>
                    </div>
                    <div className='xe'><img src='img/xecontainer.webp' alt='Xe container' loading='lazy' />
                        <h3>Xe container</h3>
                        <dl><dt>Tải trọng:</dt><dd>20'/40' và cont lạnh</dd></dl>
                        <p>Vận chuyển hàng hóa số lượng lớn, hàng nguyên container.</p>
                    </div>
                </div>
            </div>
        </section>
        <section className='nen'>
            <div className='khung'>
                <div className='dau'><small>Vì sao chọn VIGO</small>
                    <h2>Hàng của bạn, chúng tôi chăm chút</h2>
                    <p></p>
                </div>
                <div className='luoi ba'>
                    <div className='loi'><b>🎯</b>
                        <h3>Đúng nhu cầu, hợp chi phí</h3>
                        <p>Tư vấn loại xe và hình thức gửi theo hàng hóa, để bạn không trả cho phần không cần đến.</p>
                    </div>
                    <div className='loi'><b>🛡️</b>
                        <h3>Cẩn trọng từng kiện hàng</h3>
                        <p>Lưu ý cách đóng gói, chèn lót và bốc xếp phù hợp với từng loại hàng.</p>
                    </div>
                    <div className='loi'><b>📍</b>
                        <h3>Nắm rõ hành trình</h3>
                        <p>Phối hợp theo dõi tiến độ và thông tin đến bạn trong quá trình vận chuyển.</p>
                    </div>
                </div>
            </div>
        </section>
        <section id='khachhang'>
            <div className='khung'>
                <div className='dau'><small>Khách hàng</small>
                    <h2>Đồng hành cùng đối tác cá nhân và doanh nghiệp</h2>
                    <p></p>
                </div>
                <div className='luoi hai'><a className='the' href='#/ca-nhan'><img src='img/kh-ca-nhan.webp' alt=''
                    loading='lazy' />
                    <div>
                        <h3>Khách hàng cá nhân & Shop online</h3>
                        <p>Gửi hàng, chuyển nhà, giao đơn bán online.</p><span>Xem chi tiết</span>
                    </div>
                </a><a className='the' href='#/doanh-nghiep'><img src='img/kh-doanh-nghiep.webp' alt='' loading='lazy' />
                        <div>
                            <h3>Khách hàng doanh nghiệp</h3>
                            <p>Vận chuyển định kỳ, kho và phân phối.</p><span>Xem chi tiết</span>
                        </div>
                    </a></div>
            </div>
        </section>
        <DoiTac />
        <section className='nen'>
            <div className='khung'>
                <div className='dau'><small>Tin tức</small>
                    <h2>Kinh nghiệm gửi hàng</h2>
                    <p></p>
                </div>
                <div className='luoi ba'><a className='the' href='#/dong-goi'>
                    <img src='img/chuan-bi.webp' alt='Kho đóng gói hàng' loading='lazy' />
                    <div>
                        <h3>Đóng gói hàng an toàn</h3>
                        <p>Chọn thùng vừa kích thước và chèn kín khoảng trống.</p><span>Xem chi tiết</span>
                    </div>
                </a><a className='the' href='#/hang-ghep'>
                        <img src='img/hang-ghep.webp' alt='Hàng ghép và hàng nguyên chuyến' loading='lazy' />
                        <div>
                            <h3>Hàng ghép hay nguyên chuyến?</h3>
                            <p>Chọn theo khối lượng hàng, thời gian và chi phí.</p><span>Xem chi tiết</span>
                        </div>
                    </a><a className='the' href='#/chuan-bi'>
                        <img src='img/dong-goi.webp' alt='Chuẩn bị hàng trước khi gửi' loading='lazy' />
                        <div>
                            <h3>Chuẩn bị gì trước khi gửi hàng?</h3>
                            <p>Thông tin người nhận, kích thước, cân nặng và chứng từ cần có.</p><span>Xem chi tiết</span>
                        </div>
                    </a>
                    <a className='nut the-them' href='#/tin-tuc'>Xem thêm →</a>

                </div>
            </div>
        </section>
    </>)
}