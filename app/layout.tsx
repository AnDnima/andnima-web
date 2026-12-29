import "@fontsource/noto-serif-display/vietnamese-500.css";
import "@fontsource/noto-serif-display/latin-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-600.css";
import "@fontsource/be-vietnam-pro/latin-600.css";
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Khung } from "@/components/Khung";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "An D.nima Candle", template: "%s | An D.nima Candle" },
  description: "Nến thơm thủ công kể chuyện văn hóa Việt: Sắc Hương Đô Thành và Chạm Lucky Candle.",
  openGraph: { images: ["/anh/thap-vang.jpg"], locale: "vi_VN", type: "website" },
};
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi"><body><Khung>{children}</Khung></body></html>;
}
