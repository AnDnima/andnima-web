import "@fontsource/noto-serif-display/vietnamese-500.css";
import "@fontsource/noto-serif-display/latin-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-600.css";
import "@fontsource/be-vietnam-pro/latin-600.css";
import "@/app/globals.css";
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { DatHang } from "@/components/DatHang";
import { Khung } from "@/components/Khung";
import * as T from "@/components/trang";
import { TrangBaiViet } from "@/components/BaiViet";
import { baiViet } from "@/lib/bai-viet";
import { sanPham } from "@/lib/data";
import { usePathname } from "./link";

const trang: Record<string, React.ReactNode> = { "/san-pham": <T.TrangSanPham />, "/gioi-thieu": <T.TrangGioiThieu />, "/tim-hieu": <T.TrangTimHieu />, "/lien-he": <T.TrangLienHe />, "/rieng-tu": <T.TrangRiengTu />, "/gio-hang": <DatHang />, ...Object.fromEntries(baiViet.map((b) => ["/tim-hieu/" + b.slug, <TrangBaiViet key={b.slug} b={b} />])), ...Object.fromEntries(sanPham.map((s) => ["/san-pham/" + s.slug, <T.TrangChiTiet key={s.slug} sp={s} />])) };
function App() {
  const p = usePathname();
  useEffect(() => { scrollTo(0, 0); }, [p]);
  return <Khung>{trang[p] ?? <T.TrangChu />}</Khung>;
}
createRoot(document.getElementById("goc")!).render(<App />);
