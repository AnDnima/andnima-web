// Phần trăm giảm giá cho tất cả sản phẩm. Hết khuyến mãi thì đổi thành 0.
export const giam: number = 10;

// Toàn bộ thông tin cửa hàng nằm ở đây. Sửa giá, mùi, liên hệ thì chỉ sửa file này.
export const lienHe = {
  dienThoai: "0819.680.091",
  tel: "tel:+84819680091",
  zalo: "https://zalo.me/0819680091",
  email: "andnima.company@gmail.com",
  diaChi: "140/20 Đường số 6, Phường Đông Hòa, TP. Hồ Chí Minh",
};
// Mở chỉ đường trên Google Maps tới địa chỉ ở trên.
export const chiDuong = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lienHe.diaChi);

export type Mui = { id: string; ten: string; en?: string; nhom?: string; tinh?: string; moTa?: string };

export const muiCham: Mui[] = [
  { id: "dan-huong", ten: "Gỗ đàn hương", en: "Sandalwood", nhom: "Gỗ", tinh: "Trầm ấm, ổn định", moTa: "Mùi gỗ cổ điển, mang lại cảm giác an yên và vững chãi." },
  { id: "tam-dao", ten: "Tam Đảo", en: "Tam Dao", nhom: "Gỗ", tinh: "Sương khói, lạnh mát", moTa: "Hương gỗ tự nhiên, có chút ẩm và sương lạnh, gợi không khí núi rừng thanh bình." },
  { id: "qua-mong", ten: "Quả mọng", en: "Berries", nhom: "Trái cây", tinh: "Tươi tắn, ngọt dịu", moTa: "Vị nhẹ nhàng, sống động, tượng trưng cho sức sống và sự tươi mới." },
  { id: "xoai-kiwi", ten: "Xoài & kiwi", en: "Mango & Kiwi", nhom: "Trái cây", tinh: "Nhiệt đới, năng lượng", moTa: "Mùi hương vui tươi, mang lại sự sảng khoái và hứng khởi." },
  { id: "hoa-hue", ten: "Hoa huệ", en: "Tuberose", nhom: "Hoa", tinh: "Sang trọng, nồng nàn", moTa: "Hương hoa trắng kem sữa, quyến rũ, hợp với không gian cần sự thanh lịch." },
  { id: "linh-lan", ten: "Hoa linh lan", en: "Lily of the Valley", nhom: "Hoa", tinh: "Tinh khôi, trong lành", moTa: "Mùi hoa cỏ nhẹ nhàng, đại diện cho sự thuần khiết và tối giản." },
];

const muiDoThanh: Mui[] = [
  { id: "la-dua", ten: "Lá dứa" },
  { id: "hoa-hue", ten: "Hoa huệ" },
  { id: "sua-gao", ten: "Sữa gạo" },
  { id: "ca-phe-sua", ten: "Cà phê sữa" },
];

export type SanPham = {
  slug: string; ten: string; phu: string; moTa: string; gioiThieu: string[];
  anh: { file: string; alt: string }[];
  loai: { nhan: string; chon: { id: string; ten: string; gia: number }[] };
  mui: Mui[];
  thongSo: [string, string][];
};

export const sanPham: SanPham[] = [
  {
    slug: "sac-huong-do-thanh",
    ten: "Sắc Hương Đô Thành",
    phu: "Nơi lưu giữ ký ức Hà Nội",
    moTa: "Tháp Rùa thu nhỏ, hai tầng nến, bốn mùi hương Việt.",
    gioiThieu: [
      "Bộ sưu tập ra mắt nhân 80 năm Quốc khánh, lấy cảm hứng từ Tháp Rùa giữa Hồ Gươm.",
      "Mỗi tầng tháp là một cây nến riêng. Nhấc mái, đốt tầng trên, rồi tới tầng dưới. Khi nến cháy hết, ngọn tháp vẫn ở lại trên bàn của bạn.",
    ],
    anh: [
      { file: "thap-vang.jpg", alt: "Nến Tháp Rùa màu vàng đứng giữa ba chú rùa" },
      { file: "thap-tang.jpg", alt: "Ba phần của tháp được tách rời, lộ hai tầng nến bấc gỗ" },
      { file: "thap-xanh.jpg", alt: "Hai bàn tay nâng tầng tháp màu xanh" },
      { file: "hop-qua.jpg", alt: "Hộp quà trắng in hoa sen và Tháp Rùa ánh vàng" },
    ],
    loai: { nhan: "Màu tháp", chon: [{ id: "vang", ten: "Vàng", gia: 449000 }, { id: "xanh", ten: "Xanh lá", gia: 449000 }] },
    mui: muiDoThanh,
    thongSo: [["Tầng 1", "200g, cháy khoảng 45 giờ"], ["Tầng 2", "100g, cháy khoảng 22 giờ"], ["Tặng kèm", "Thiệp lời chúc và hộp quà cao cấp"]],
  },
  {
    slug: "cham-lucky-candle",
    ten: "Chạm Lucky Candle",
    phu: "Hũ nến cỏ bốn lá",
    moTa: "Hũ thủy tinh nắp bần, sáu mùi hương, hai cỡ.",
    gioiThieu: [
      "Một bộ sưu tập rất tích cực từ nhà An. Mỗi hũ mang một nhánh cỏ bốn lá trên nắp bần, để dành cho mình hoặc gửi cho người cần thêm một chút may mắn.",
      "Cỡ nhỏ vừa cho bàn học. Cỡ lớn đủ cho nhiều buổi tối chậm rãi.",
    ],
    anh: [
      { file: "cham-tay.jpg", alt: "Bàn tay nâng hai hũ nến Chạm giữa vườn cây" },
      { file: "cham-ban.jpg", alt: "Hai hũ nến Chạm trên bàn tre trong nắng" },
      { file: "cham-nang.jpg", alt: "Hũ nến Chạm với cỏ bốn lá trên nắp bần" },
      { file: "cham-cam.jpg", alt: "Tay cầm một hũ nến Chạm thủy tinh nâu" },
    ],
    loai: { nhan: "Cỡ hũ", chon: [{ id: "nho", ten: "Nhỏ, 80g", gia: 89000 }, { id: "lon", ten: "Lớn, 160g", gia: 139000 }] },
    mui: muiCham,
    thongSo: [["Hũ nhỏ", "80g, cháy khoảng 20 giờ"], ["Hũ lớn", "160g, cháy khoảng 40 giờ"]],
  },
];

export const gioChay = [
  { ten: "Chạm nhỏ, 80g", gio: 20 },
  { ten: "Chạm lớn, 160g", gio: 40 },
  { ten: "Sắc Hương Đô Thành, cả hai tầng", gio: 67 },
];

// "gia" trong sanPham là giá gốc. Giá khách trả là giaBan(gia).
export const giaBan = (gia: number) => Math.round((gia * (100 - giam)) / 100);
export const tien = (n: number) => n.toLocaleString("vi-VN") + "đ";
export const anh = (file: string) => (process.env.NEXT_PUBLIC_ANH ?? "/anh/") + file;
