import Link from "next/link";
export const metadata = { title: "Không tìm thấy trang" };
export default function KhongThay() {
  return <div className="khung trang"><h1>Không tìm thấy trang này</h1><p>Có thể đường dẫn đã đổi. Mời bạn quay lại xem các bộ sưu tập nến.</p><Link className="nut" href="/san-pham">Xem sản phẩm</Link></div>;
}
