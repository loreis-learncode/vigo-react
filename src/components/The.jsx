export default function The({ href, anh, ten, mota }) {
  return (
    <a className="the" href={href}>
      <img src={`img/${anh}.webp`} alt="" loading="lazy" />
      <div><h3>{ten}</h3><p>{mota}</p><span>Tìm hiểu thêm →</span></div>
    </a>
  )
}
