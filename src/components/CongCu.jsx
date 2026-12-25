import { useState } from 'react'
import tuDien from '../i18n.js'
import './congcu.css'

const chuan = s => s.replace(/\s+/g, ' ').trim().normalize('NFC')
const bang = new Map(Object.entries(tuDien).map(([vi, en]) => [chuan(vi), en]))
const daDich = new WeakMap()
let ngu = localStorage.getItem('ngu') || 'vi'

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
// Dịch cả những nội dung mới hiện ra (đổi trang, mở khung hỗ trợ...)
new MutationObserver(ds => ds.forEach(d => d.type === 'characterData' ? dichNut(d.target) : d.addedNodes.forEach(n => dich(n))))
  .observe(document.body, { childList: true, subtree: true, characterData: true })

document.documentElement.dataset.theme = localStorage.getItem('theme') || 'sang'
setTimeout(dich)

export default function CongCu() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [lang, setLang] = useState(ngu)
  const doiTheme = () => {
    const moi = theme === 'toi' ? 'sang' : 'toi'
    document.documentElement.dataset.theme = moi
    localStorage.setItem('theme', moi)
    setTheme(moi)
  }
  const doiNgu = () => {
    ngu = lang === 'vi' ? 'en' : 'vi'
    localStorage.setItem('ngu', ngu)
    document.documentElement.lang = ngu
    setLang(ngu)
    dich()
  }
  return (
    <div className="cong-cu">
      <button onClick={doiTheme} aria-label="Chế độ sáng tối">{theme === 'toi' ? '🌙' : '☀️'}</button>
      <button onClick={doiNgu} aria-label="Đổi ngôn ngữ">
        <span className={'co ' + lang}>{lang === 'vi' ? '★' : 'GB'}</span>{lang.toUpperCase()}
      </button>
    </div>
  )
}
