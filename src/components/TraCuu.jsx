import { useState } from 'react'
const linkSheet = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSfg3DYfvM3An_bx7Xr7XfrD3kXeKOibcPnv_bvQlvkc1fhOj52tA-hq0puyMUeNd2ycwaYBjnzhtha/pub?gid=0&single=true&output=csv"
const sach = s => s.replace(/^"|"$/g, '').trim()

export default function TraCuu() {
  const [ma, setMa] = useState('')
  const [ketQua, setKetQua] = useState('')
  const tra = async () => {
    const can = ma.trim().toUpperCase()
    if (!can) return setKetQua('Bạn hãy nhập mã vận đơn.')
    setKetQua('Đang tra cứu...')
    try {
      const res = await fetch(linkSheet)
      if (!res.ok) throw new Error()
      const dong = (await res.text()).split(/\r?\n/).slice(1)
      const thay = dong.map(d => d.split(',')).find(c => sach(c[0]).toUpperCase() === can)
      setKetQua(thay ? sach(thay.slice(1).join(',')) : 'Không tìm thấy đơn hàng. Hãy kiểm tra lại mã.')
    } catch {
      setKetQua('Chưa tra cứu được. Vui lòng gọi 0367 959 616.')
    }
  }
  return (
    <section id="tracuu">
      <div className="khung">
        <h2>Tra cứu vận đơn</h2>
        <div className="tim">
          <input aria-label="Mã vận đơn" placeholder="Nhập mã, ví dụ: VG001" value={ma}
            onChange={e => setMa(e.target.value)} onKeyDown={e => e.key === 'Enter' && tra()} />
          <button className="nut" onClick={tra}>Tra cứu</button>
        </div>
        <p aria-live="polite">{ketQua}</p>
      </div>
    </section>
  )
}
