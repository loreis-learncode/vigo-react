import { useState } from 'react'

const diaChi = '24 Đường 329, Ấp Nhân Thuận, Xã Xuyên Mộc, TP.HCM, Việt Nam'

export default function LienHe() {
    const [trangThai, setTrangThai] = useState('')
    const gui = async e => {
        e.preventDefault()
        const form = e.target
        setTrangThai('dang')
        try {
            const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
            if (!res.ok) throw new Error()
            form.reset()
            setTrangThai('ok')
        } catch {
            setTrangThai('loi')
        }
    }
    return (<>
        <div className='bia' style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/bia.webp')" }}>
            <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/lien-he'>Liên hệ</a>
                <h1>Liên hệ và nhận báo giá</h1>
                <p>Điền thông tin bên dưới hoặc liên hệ qua Hotline/Email để được hỗ trợ!</p>
            </div>
        </div>
        <section className='lh'>
            <div className='khung'>
                <h2>Công ty TNHH VIGO Logistics</h2>
                <p>
                    <b>Địa chỉ:</b> <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(diaChi)} target='_blank' rel='noopener'>{diaChi}</a><br />
                    <b>Hotline:</b> <a href='tel:0367959616'>0367 959 616</a><br />
                    <b>Email:</b> <a href='mailto:Vigo.logistics68@gmail.com'>Vigo.logistics68@gmail.com</a>
                </p>
                <img src='img/lienhe.webp' alt='Nhân viên VIGO tư vấn khách hàng' className='anh-lh' loading='lazy' />
                <h3>LIÊN HỆ NGAY VỚI VIGO HOẶC ĐIỀN THÔNG TIN BÊN DƯỚI ĐỂ NHẬN BÁO GIÁ
                </h3>
                <form action='https://formspree.io/f/xnpvlqky' method='POST' onSubmit={gui}>
                    <label><b>Họ tên</b><input name='ten' required
                        placeholder='Vui lòng nhập tên'
                        pattern='.*\S.*' title='Vui lòng nhập họ tên' /></label>
                    <label><b>Email</b><input name='email' type='email' required
                        placeholder='Ví dụ: abcd@gmail.com'
                        onInput={e => {
                            const o = e.target, v = o.value
                            const coDau = /[^\x00-\x7F]/.test(v) || v.includes('xn--')
                            let loi = ''
                            if (coDau) loi = 'Email không được có dấu'
                            else if (v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) loi = 'Vui lòng nhập email đầy đủ, ví dụ: abc@gmail.com'
                            o.setCustomValidity(loi)
                            if (coDau) o.reportValidity()
                        }} /></label>
                    <label><b>Số điện thoại</b><input name='sdt' type='tel' required
                        placeholder='Ví dụ: 0987654321'
                        inputMode='numeric'
                        pattern='0[0-9]{9}'
                        title='Số điện thoại gồm 10 số, bắt đầu bằng số 0'
                        onInput={e => e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10)} /></label>
                    <label><b>Nội dung</b><textarea name='noidung' rows='5' placeholder='Ghi rõ thông tin cần hỗ trợ (kích thước hàng, khối lượng hàng, địa điểm giao nhận hàng,...)' required
                        onInput={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Vui lòng nhập nội dung')}></textarea></label>
                    <label style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: 8, textAlign: 'left' }}>
                        <input type='checkbox' name='dong_y' required style={{ width: 18, height: 18, margin: '3px 0 0', flexShrink: 0 }} />
                        <span>Tôi đồng ý để VIGO sử dụng thông tin này để liên hệ tư vấn, theo <a href='#/bao-mat' target='_blank' rel='noopener'>Chính sách bảo mật</a>.</span>
                    </label>
                    <input type='text' name='_gotcha' tabIndex='-1' autoComplete='off' style={{ display: 'none' }} />
                    <button className='nut' disabled={trangThai === 'dang'}>{trangThai === 'dang' ? 'Đang gửi...' : 'Gửi yêu cầu'}</button>
                    <p role='status'>
                        {trangThai === 'ok' && '✅ Gửi thành công! VIGO sẽ liên hệ với bạn sớm.'}
                        {trangThai === 'loi' && 'Chưa gửi được. Vui lòng thử lại hoặc gọi 0367 959 616.'}
                    </p>
                </form>
            </div>
        </section>
    </>)
}