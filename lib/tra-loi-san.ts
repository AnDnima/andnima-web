// Câu trả lời soạn sẵn, dùng khi AI chưa bật hoặc đang lỗi.
import { giaBan, giam, lienHe, muiCham, sanPham, tien } from "./data";

const thuong = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const [thap, cham] = sanPham;
const ds = (x: { ten: string }[]) => x.map((m) => m.ten).join(", ");

const bo: [RegExp, string][] = [
  [/\b(dia chi|cua hang|ban do|chi duong)\b/, `An ở ${lienHe.diaChi}. Trang Liên hệ có nút chỉ đường trên Google Maps. Trước khi ghé, bạn nhắn Zalo ${lienHe.dienThoai} giúp An nhé.`],
  [/\b(gia|bao nhieu|tien|dat|re)\b/, `Chạm nhỏ 80g giá ${tien(giaBan(cham.loai.chon[0].gia))}, Chạm lớn 160g giá ${tien(giaBan(cham.loai.chon[1].gia))}. Sắc Hương Đô Thành giá ${tien(giaBan(thap.loai.chon[0].gia))}, có hộp quà và thiệp. ${giam ? `Giá đã giảm ${giam}%, ` : "Giá "}chưa gồm phí giao hàng.`],
  [/\b(ngu|thu gian|met|stress|an yen|cham lai)\b/, "Nếu muốn chậm lại, bạn thử gỗ đàn hương (trầm ấm) hoặc Tam Đảo (gỗ, sương lạnh) nhé. Nhớ tắt nến trước khi ngủ."],
  [/\b(qua|tang|sinh nhat|thiep|hop)\b/, "Sắc Hương Đô Thành có sẵn hộp quà và thiệp lời chúc, hợp để tặng người yêu Hà Nội. Muốn quà nhỏ xinh thì Chạm với cỏ bốn lá là lời chúc may mắn rất dễ thương."],
  [/\b(bac|khoi|lan dau|bao quan|an toan|muoi|cach dot)\b/, "Lần đầu, hãy đốt tới khi mặt sáp chảy đều ra thành hũ. Trước mỗi lần đốt, cắt bấc còn khoảng 5 mm. Không đốt quá 4 giờ liền và đừng rời mắt khỏi nến."],
  [/\b(chay|lau|gio)\b/, "Chạm 80g cháy khoảng 20 giờ, 160g khoảng 40 giờ. Sắc Hương Đô Thành có tầng 200g khoảng 45 giờ và tầng 100g khoảng 22 giờ."],
  [/\b(mui|huong|thom)\b/, `Chạm có ${muiCham.length} mùi: ${ds(muiCham)}. Sắc Hương Đô Thành có 4 mùi: ${ds(thap.mui)}.`],
  [/\b(mua|dat hang|giao|ship|thanh toan|lien he|zalo)\b/, `Bạn chọn nến, thêm vào giỏ rồi gửi đơn qua Zalo ${lienHe.dienThoai}. An sẽ xác nhận phí giao và cách thanh toán với bạn.`],
  [/\b(chao|hello|hi|alo)\b/, "Chào bạn! Bạn đang tìm nến cho mình hay để tặng ai?"],
];

export function traLoiSan(cau: string) {
  const c = thuong(cau);
  return bo.find(([r]) => r.test(c))?.[1] ?? `Câu này An cần trả lời trực tiếp. Bạn nhắn Zalo ${lienHe.dienThoai} giúp nhé.`;
}
