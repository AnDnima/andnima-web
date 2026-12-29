import { baiViet } from "@/lib/bai-viet";
import { sanPham } from "@/lib/data";
export const dynamic = "force-static";
const goc = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export default function sitemap() {
  return ["", "/san-pham", ...sanPham.map((s) => `/san-pham/${s.slug}`), "/tim-hieu", ...baiViet.map((b) => `/tim-hieu/${b.slug}`), "/gioi-thieu", "/lien-he"].map((u) => ({ url: goc + u }));
}
