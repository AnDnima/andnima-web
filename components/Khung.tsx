"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { chiDuong, lienHe } from "@/lib/data";
import { Chat } from "./Chat";
import { GioProvider, useGio } from "./Gio";
import { Logo } from "./Logo";
import { NguSac, ThuyBa } from "./Van";

const muc = [["/san-pham", "Sản phẩm"], ["/tim-hieu", "Tìm hiểu nến thơm"], ["/gioi-thieu", "Giới thiệu"], ["/lien-he", "Liên hệ"]];

function Dau() {
  const p = usePathname(), { gio } = useGio(), [mo, setMo] = useState(false);
  const n = gio.reduce((a, m) => a + m.sl, 0);
  useEffect(() => setMo(false), [p]);
  return (
    <header>
      <NguSac />
      <div className="khung dau">
        <Link href="/" className="ten"><Logo /><span>An D.nima<small>Making Psy &amp; Art</small></span></Link>
        <button className="nut-menu" aria-expanded={mo} aria-controls="menu" onClick={() => setMo(!mo)}>{mo ? "Đóng" : "Menu"}</button>
        <nav id="menu" className={mo ? "mo" : ""}>
          {muc.map(([h, t]) => <Link key={h} href={h} aria-current={p.startsWith(h) ? "page" : undefined}>{t}</Link>)}
        </nav>
        <Link href="/gio-hang" className="gio">Giỏ hàng{n > 0 && <b>{n}</b>}</Link>
      </div>
    </header>
  );
}

export function Khung({ children }: { children: ReactNode }) {
  return (
    <GioProvider>
      <a className="nhay" href="#noi-dung">Tới nội dung</a>
      <Dau />
      <main id="noi-dung" tabIndex={-1}>{children}</main>
      <footer>
        <ThuyBa />
        <div className="chan"><div className="khung">
          <div><p className="lon">Nơi nắng chạm tâm hồn</p><p>Nến thơm thủ công, kể chuyện văn hóa Việt.</p></div>
          <ul>{muc.map(([h, t]) => <li key={h}><Link href={h}>{t}</Link></li>)}<li><Link href="/rieng-tu">Quyền riêng tư</Link></li></ul>
          <address><a href={lienHe.zalo}>Zalo {lienHe.dienThoai}</a><a href={`mailto:${lienHe.email}`}>{lienHe.email}</a><a href={chiDuong} target="_blank" rel="noopener">{lienHe.diaChi}</a></address>
        </div></div>
      </footer>
      <Chat />
    </GioProvider>
  );
}
