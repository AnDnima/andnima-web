import NextLink from "next/link";
import type { ComponentProps } from "react";

// Link tới từng sản phẩm, từng bài viết thì mở trang bình thường. Nếu dùng link của Next, trình duyệt sẽ
// tải trước file có ký tự "$" trong tên, và Cloudflare chuyển hướng những file đó vòng lặp.
export default function Link(p: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  if (!process.env.NEXT_PUBLIC_XEM_THU && /^\/(san-pham|tim-hieu)\/./.test(p.href)) return <a {...(p as ComponentProps<"a">)} />;
  return <NextLink {...p} />;
}
