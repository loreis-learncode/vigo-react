import dsTin from '../data/docTin.js'

export default function BaiViet() {
  const bai = dsTin.find(b => b.ma === location.hash.split('/')[1])
  if (!bai) return null
  return (<>
    <div className='bia'
      style={{ backgroundImage: "linear-gradient(90deg,rgba(6,38,90,.9),rgba(6,38,90,.35)),url('img/bia.webp')" }}>
      <div className='khung'><a href='#/'>Trang chủ</a> / <a href='#/tin-tuc'>Tin tức</a> / <a href={'#/' + bai.ma}>{bai.ten}</a>
        <h1>{bai.ten}</h1>
        <p>{bai.tom}</p>
      </div>
    </div>
    <section className='bai'>
      <div className='khung'>
        {bai.noiDung.map((d, i) => d.startsWith('##')
          ? <h3 key={i}>{d.replace(/^#+\s*/, '')}</h3>
          : <p key={i}>{d}</p>)}
        <p><b>Cần tư vấn?</b> Gọi <a href='tel:0367959616'>0367 959 616</a>.</p>
        <a href='#/tin-tuc'>← Tất cả tin tức</a>
      </div>
    </section>
  </>)
}
