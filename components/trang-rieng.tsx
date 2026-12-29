// Dựng trang riêng cho từng sản phẩm, từng bài viết. Mỗi trang có thư mục riêng trong app/ thay vì dùng [slug]:
// với [slug], Next tạo file có ký tự "$" trong tên và Cloudflare chuyển hướng các file đó vòng lặp.
import type { Metadata } from "next";
import { baiViet } from "@/lib/bai-viet";
import { anh, sanPham } from "@/lib/data";
import { TrangBaiViet } from "./BaiViet";
import { TrangChiTiet } from "./trang";

function tim<T extends { slug: string }>(ds: T[], slug: string) {
  const x = ds.find((d) => d.slug === slug);
  if (!x) throw new Error("Không có nội dung cho " + slug);
  return x;
}
export function trangSanPham(slug: string) {
  const s = tim(sanPham, slug);
  const metadata: Metadata = { title: s.ten, description: s.moTa, openGraph: { images: [anh(s.anh[0].file)] } };
  return { metadata, Trang: () => <TrangChiTiet sp={s} /> };
}
export function trangBaiViet(slug: string) {
  const b = tim(baiViet, slug);
  const metadata: Metadata = { title: b.ten, description: b.tomTat, openGraph: { type: "article", images: [anh(b.anh)] } };
  return { metadata, Trang: () => <TrangBaiViet b={b} /> };
}
