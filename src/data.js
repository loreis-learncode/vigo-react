export const SDT = '0367959616'
export const EMAIL = '72nhung.do@gmail.com'
export const DIA_CHI = 'Phường Tân Sơn Nhì, Thành phố Hồ Chí Minh'
export const FORM = 'https://formspree.io/f/xnpvlqky'
export const SHEET = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSfg3DYfvM3An_bx7Xr7XfrD3kXeKOibcPnv_bvQlvkc1fhOj52tA-hq0puyMUeNd2ycwaYBjnzhtha/pub?gid=0&single=true&output=csv'

export const dichVu = [
  { id: 'duong-bo', ten: 'Vận tải đường bộ', mota: 'Giao hàng bằng xe tải trên toàn quốc.', y: ['Hàng lẻ và hàng nguyên chuyến', 'Giao nhận tận nơi', 'Chuyển kho, chuyển văn phòng'] },
  { id: 'hang-khong', ten: 'Vận tải hàng không', mota: 'Gửi hàng nhanh đi quốc tế.', y: ['Chứng từ, hàng mẫu cần gấp', 'Hàng giá trị cao', 'Hàng có thời hạn giao ngắn'] },
  { id: 'duong-bien', ten: 'Vận tải đường biển', mota: 'Vận chuyển container, hàng số lượng lớn.', y: ['Hàng nguyên container (FCL)', 'Hàng lẻ ghép container (LCL)', 'Hàng nặng, không gấp'] },
  { id: 'logistics', ten: 'Dịch vụ Logistics', mota: 'Lưu kho, đóng gói và phân phối.', y: ['Lưu kho', 'Đóng gói', 'Phân phối đến điểm bán'] },
]
export const khachHang = [
  { id: 'ca-nhan', ten: 'Cá nhân & Shop online', anh: 'xe-van', mota: 'Gửi hàng, chuyển nhà, giao đơn bán online.', y: ['Gửi hàng trong nước và quốc tế', 'Chuyển nhà, chuyển đồ', 'Giao đơn cho shop online'] },
  { id: 'doanh-nghiep', ten: 'Doanh nghiệp', anh: 'kho', mota: 'Vận chuyển định kỳ, kho và phân phối.', y: ['Vận chuyển định kỳ theo tuyến', 'Lưu kho và phân phối', 'Xuất nhập hàng đường biển, hàng không'] },
]
// Thêm tin mới: chép một dòng và sửa nội dung
export const tinTuc = [
  { id: 'dong-goi', anh: 'kho', ten: 'Đóng gói hàng an toàn', mota: 'Chọn thùng vừa kích thước và chèn kín khoảng trống.', y: ['Chọn thùng vừa với món hàng và đủ cứng.', 'Bọc riêng từng món dễ vỡ, chèn kín khoảng trống.', 'Dán kín các mép, đánh dấu hàng dễ vỡ.'] },
  { id: 'bien-hay-bay', anh: 'duong-bien', ten: 'Đường biển hay hàng không?', mota: 'Chọn theo khối lượng, thời gian và ngân sách.', y: ['Đường biển thường tiết kiệm hơn cho hàng nặng, không gấp.', 'Hàng không phù hợp khi cần nhanh.', 'Hãy hỏi báo giá cả hai phương án.'] },
  { id: 'quoc-te', anh: 'hang-khong', ten: 'Gửi hàng quốc tế', mota: 'Hỏi trước về giấy tờ và mặt hàng bị cấm.', y: ['Mỗi nước có quy định riêng về hàng cấm.', 'Chuẩn bị mô tả hàng và thông tin người nhận.', 'Thống nhất trước ai trả thuế nhập khẩu.'] },
]
export const hoiDap = [
  ['Làm sao để nhận báo giá?', 'Điền form ở trang Liên hệ hoặc gọi 0367 959 616.'],
  ['VIGO vận chuyển bằng những hình thức nào?', 'Đường bộ, hàng không, đường biển và logistics.'],
  ['Tôi tra cứu đơn hàng bằng cách nào?', 'Nhập mã vận đơn vào ô Tra cứu trên trang chủ.'],
]
