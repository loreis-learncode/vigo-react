import vanBan from './tin-tuc.txt?raw'

// Tạo đường dẫn từ tiêu đề: "Gửi hàng mùa mưa" -> "bai-gui-hang-mua-mua"
const taoMa = s => 'bai-' + s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const lay = (khoi, nhan) => {
  const dong = khoi.split('\n').find(d => d.trim().normalize('NFC').startsWith(nhan + ':'))
  return dong ? dong.slice(dong.indexOf(':') + 1).trim() : ''
}

export default vanBan.replace(/\r/g, '').normalize('NFC').split(/^===\s*$/m)
  .map(khoi => {
    const ten = lay(khoi, 'Tiêu đề')
    const dong = khoi.split('\n').map(d => d.trim())
    const sauMoTa = dong.findIndex(d => d.startsWith('Mô tả:')) + 1
    return {
      ma: taoMa(ten), ten, anh: lay(khoi, 'Ảnh') || 'bia', tom: lay(khoi, 'Mô tả'),
      noiDung: dong.slice(sauMoTa).filter(d => d && !/^(Tiêu đề|Ảnh):/.test(d)),
    }
  })
  .filter(b => b.ten)
