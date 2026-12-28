import { useState } from 'react'
import dsTin from '../data/docTin.js'

// [đường dẫn, ảnh, tiêu đề, mô tả] - bài mới thêm vào ĐẦU danh sách
const dsBai = [
    ...dsTin.map(b => [b.ma, b.anh, b.ten, b.tom]),
    ['dong-goi', 'chuan-bi', 'Đóng gói hàng an toàn', 'Chọn thùng vừa kích thước và chèn kín khoảng trống.'],
    ['hang-ghep', 'hang-ghep', 'Hàng ghép hay nguyên chuyến?', 'Chọn theo khối lượng hàng, thời gian và chi phí.'],
    ['chuan-bi', 'dong-goi', 'Chuẩn bị gì trước khi gửi hàng?', 'Thông tin người nhận, kích thước, cân nặng và chứng từ cần có.'],
]
const moiTrang = 6

export default function TinTuc() {
    const [trang, setTrang] = useState(1)
    const soTrang = Math.ceil(dsBai.length / moiTrang)
    const doiTrang = so => {
        setTrang(so)
        document.getElementById('ds-tin').scrollIntoView({ behavior: 'smooth' })
    }

    return (<>
        <div className='bia'
            style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/bia.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a>
                <h1>Tin tức</h1>
                <p>Kinh nghiệm & Tin tức</p>
            </div>
        </div>
        <section className='nen' id='ds-tin'>
            <div className='khung tin'>
                <div className='dau'><small>Kinh nghiệm</small></div>
                <div className='luoi ba'>
                    {dsBai.slice((trang - 1) * moiTrang, trang * moiTrang).map(([duongDan, anh, tieuDe, moTa]) => (
                        <a className='the' key={duongDan} href={'#/' + duongDan}>
                            <img src={'img/' + anh + '.webp'} alt={tieuDe} loading='lazy' />
                            <div><h3>{tieuDe}</h3><p>{moTa}</p><span>Tìm hiểu thêm →</span></div>
                        </a>
                    ))}
                </div>
                {soTrang > 1 && (
                    <div className='so-trang'>
                        {Array.from({ length: soTrang }, (_, i) => (
                            <button key={i} className={trang === i + 1 ? 'chon' : ''} onClick={() => doiTrang(i + 1)}>{i + 1}</button>
                        ))}
                    </div>
                )}
            </div>
        </section>
    </>)
}