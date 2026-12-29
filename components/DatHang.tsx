"use client";
import Link from "next/link";
import { useState } from "react";
import { anh, giam, lienHe, tien } from "@/lib/data";
import { chiTiet, useGio } from "./Gio";

export function DatHang() {
  const { gio, dat, xoa } = useGio();
  const [tt, setTt] = useState({ ten: "", sdt: "", dc: "", loi: "" }), [buoc, setBuoc] = useState(""), [chep, setChep] = useState("");
  const mon = gio.flatMap((m, i) => { const c = chiTiet(m); return c ? [{ ...c, m, i }] : []; });
  const tong = mon.reduce((a, c) => a + c.tong, 0);
  const bot = mon.reduce((a, c) => a + c.goc, 0) - tong;
  if (!mon.length) return <div className="khung trang"><h1>Giỏ hàng</h1><p>Giỏ đang trống. Bạn thử bắt đầu với một mùi hương nhé.</p><Link className="nut" href="/san-pham">Xem sản phẩm</Link></div>;

  const don = ["Chào An, mình muốn đặt:", ...mon.map((c) => `- ${c.m.sl} x ${c.sp.ten}, ${c.loai.ten}, mùi ${c.mui.ten}: ${tien(c.tong)}`), `Tạm tính: ${tien(tong)} (${bot ? `đã giảm ${giam}%, ` : ""}chưa gồm phí giao)`, "", `Người nhận: ${tt.ten}`, `Điện thoại: ${tt.sdt}`, `Địa chỉ: ${tt.dc}`, ...(tt.loi ? [`Lời chúc trên thiệp: ${tt.loi}`] : [])].join("\n");
  const o = (k: keyof typeof tt) => ({ id: "dh-" + k, value: tt[k], onChange: (e: { target: { value: string } }) => { setTt({ ...tt, [k]: e.target.value }); setBuoc(""); } });
  const doi = (i: number, n: number) => { dat(i, n); setBuoc(""); };

  return (
    <div className="khung trang"><h1>Giỏ hàng</h1><div className="hai">
      <div>
        <ul className="mon">{mon.map((c) => (
          <li key={c.i}><img src={anh(c.sp.anh[0].file)} alt="" /><div><b>{c.sp.ten}</b><span>{c.loai.ten}, {c.mui.ten}</span><span>{tien(c.tong)}</span></div>
            <div className="sl"><button aria-label={`Bớt ${c.sp.ten}`} onClick={() => doi(c.i, c.m.sl - 1)}>−</button><span>{c.m.sl}</span><button aria-label={`Thêm ${c.sp.ten}`} onClick={() => doi(c.i, c.m.sl + 1)}>+</button></div></li>
        ))}</ul>
        {bot > 0 && <p>Giảm {giam}%: bớt {tien(bot)} so với giá gốc {tien(tong + bot)}.</p>}<p className="tong">Tạm tính <b>{tien(tong)}</b></p><p>Chưa gồm phí giao hàng. An sẽ báo phí và cách thanh toán khi xác nhận đơn.</p>
      </div>
      <form className="phieu" onSubmit={(e) => { e.preventDefault(); setBuoc(don); setChep(""); }}>
        <h2>Người nhận</h2>
        <label htmlFor="dh-ten">Họ tên</label><input {...o("ten")} required autoComplete="name" maxLength={80} />
        <label htmlFor="dh-sdt">Số điện thoại</label><input {...o("sdt")} required type="tel" autoComplete="tel" pattern="[0-9+ .]{9,16}" title="Nhập 9 đến 16 chữ số" />
        <label htmlFor="dh-dc">Địa chỉ giao hàng</label><textarea {...o("dc")} required autoComplete="street-address" rows={2} maxLength={300} />
        <label htmlFor="dh-loi">Lời chúc trên thiệp (không bắt buộc)</label><textarea {...o("loi")} rows={2} maxLength={300} />
        {!buoc ? <button className="nut">Soạn đơn hàng</button> : (
          <div className="don"><p><b>Đơn chưa được gửi.</b> Sao chép nội dung này rồi dán vào Zalo của An.</p><pre>{buoc}</pre>
            <div className="hang">
              <button type="button" className="nut" onClick={async () => { try { await navigator.clipboard.writeText(buoc); setChep("Đã sao chép."); } catch { setChep("Không sao chép được. Bạn bôi đen nội dung để chép nhé."); } }}>Sao chép đơn</button>
              <a className="nut phu" href={lienHe.zalo} target="_blank" rel="noopener">Mở Zalo {lienHe.dienThoai}</a>
            </div>
            <p role="status">{chep}</p><button type="button" className="chu" onClick={xoa}>Đã gửi xong, xóa giỏ hàng</button></div>
        )}
      </form>
    </div></div>
  );
}
