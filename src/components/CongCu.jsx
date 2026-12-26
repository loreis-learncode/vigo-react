import { useEffect, useState } from 'react'
import tuDien from '../i18n.js'
import './congcu.css'

const chuan = s => s.replace(/\s+/g, ' ').trim().normalize('NFC')
const bang = new Map(Object.entries(tuDien).map(([vi, en]) => [chuan(vi), en]))
const daDich = new WeakMap()
let ngu = 'vi' // mặc định tiếng Việt

function dichNut(node) {
  const cu = daDich.get(node)
  const goc = cu && cu.moi === node.nodeValue ? cu.goc : node.nodeValue
  const en = ngu === 'en' && bang.get(chuan(goc))
  const moi = en ? goc.match(/^\s*/)[0] + en + goc.match(/\s*$/)[0] : goc
  daDich.set(node, { goc, moi })
  if (node.nodeValue !== moi) node.nodeValue = moi
}
function dichO(el) {
  if (!el.placeholder) return
  el.dataset.goc ||= el.placeholder
  const moi = (ngu === 'en' && bang.get(chuan(el.dataset.goc))) || el.dataset.goc
  if (el.placeholder !== moi) el.placeholder = moi
}
function dich(goc = document.body) {
  if (goc.nodeType === 3) return dichNut(goc)
  const w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT)
  while (w.nextNode()) dichNut(w.currentNode)
  goc.querySelectorAll?.('input, textarea').forEach(dichO)
}
new MutationObserver(ds => ds.forEach(d => d.type === 'characterData' ? dichNut(d.target) : d.addedNodes.forEach(n => dich(n))))
  .observe(document.body, { childList: true, subtree: true, characterData: true })

document.documentElement.dataset.theme = 'sang' // mặc định giao diện sáng

const CoVN = () => (
  <svg className="co" viewBox="0 0 30 20" aria-hidden="true">
    <rect width="30" height="20" fill="#da251d" />
    <polygon fill="#ff0" points="15,4 16.35,8.15 20.7,8.15 17.18,10.71 18.53,14.85 15,12.29 11.47,14.85 12.82,10.71 9.3,8.15 13.65,8.15" />
  </svg>
)
const CoMy = () => (
  <svg className="co" viewBox="0 0 30 20" aria-hidden="true">
    <rect width="30" height="20" fill="#fff" />
    {[0, 1, 2, 3, 4, 5, 6].map(i => <rect key={i} y={i * 3.08} width="30" height="1.54" fill="#b22234" />)}
    <rect width="13" height="10.8" fill="#3c3b6e" />
    {[2, 5, 8].map(y => [2, 5, 8, 11].map(x => <circle key={x + '-' + y} cx={x} cy={y} r="0.7" fill="#fff" />))}
  </svg>
)
const ngonNgu = [
  { ma: 'en', ten: 'English', Co: CoMy },
  { ma: 'vi', ten: 'Tiếng Việt', Co: CoVN },
]

export default function CongCu() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [lang, setLang] = useState(ngu)
  const [mo, setMo] = useState(false)
  const dangChon = ngonNgu.find(n => n.ma === lang)

  useEffect(() => {
    if (!mo) return
    const bamNgoai = e => { if (!e.target.closest('.chon-ngu')) setMo(false) }
    window.addEventListener('pointerdown', bamNgoai, true)
    return () => window.removeEventListener('pointerdown', bamNgoai, true)
  }, [mo])

  const doiTheme = () => {
    const moi = theme === 'toi' ? 'sang' : 'toi'
    document.documentElement.dataset.theme = moi
    setTheme(moi)
  }
  const chon = ma => {
    ngu = ma
    document.documentElement.lang = ma
    setLang(ma)
    setMo(false)
    dich()
  }

  return (
    <div className="cong-cu">
      <button onClick={doiTheme} aria-label="Chế độ sáng tối">{theme === 'toi' ? '🌙' : '☀️'}</button>
      <div className="chon-ngu">
        <button className="ngu-nut" onClick={() => setMo(!mo)} aria-expanded={mo}>
          <dangChon.Co />{lang.toUpperCase()} <span>{mo ? '▴' : '▾'}</span>
        </button>
        {mo && (
          <div className="ngu-ds">
            {ngonNgu.map(({ ma, ten, Co }) => (
              <button key={ma} className={ma === lang ? 'dang' : ''} onClick={() => chon(ma)}><Co />{ten}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


