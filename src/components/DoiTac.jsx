const doiTac = [
  ['mixue', 'Mixue'], ['mega-market', 'Mega Market'], ['thien-long', 'Thiên Long'],
  ['viettel-post', 'Viettel Post'], ['vintrans', 'Vintrans'], ['247express', '247Express'],
  ['coopmart', 'Co.opmart'], ['aeon', 'AEON'], ['emart', 'Emart'], ['bach-hoa-xanh', 'Bách hóa Xanh'],
]

export default function DoiTac() {
  return (
    <section className="doitac">
      <h2 className="doitac-ten">Đối tác đồng hành cùng VIGO</h2>
      <div className="doitac-khung">
        <div className="doitac-bang">
          {/* Lặp 2 lần để chạy liền mạch */}
          {[...doiTac, ...doiTac, ...doiTac, ...doiTac].map(([file, ten], i) => (
            <img key={i} src={`img/${file}.webp`} alt={i < doiTac.length ? ten : ''} />
          ))}
        </div>
      </div>
    </section>
  )
}