"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { type SanPham } from "@/lib/data";
import { Gia } from "./Gia";
import { useGio } from "./Gio";

export function ChonMua({ sp }: { sp: SanPham }) {
  const { them } = useGio();
  const [loai, setLoai] = useState(sp.loai.chon[0].id), [mui, setMui] = useState(sp.mui[0].id), [sl, setSl] = useState(1), [xong, setXong] = useState(false);
  const [san, setSan] = useState(false); // khóa form tới khi JavaScript chạy, tránh bấm mà không thêm được hàng
  useEffect(() => setSan(true), []);
  const l = sp.loai.chon.find((c) => c.id === loai)!, m = sp.mui.find((x) => x.id === mui)!;
  return (
    <form className="mua" onSubmit={(e) => { e.preventDefault(); them({ slug: sp.slug, loai, mui, sl }); setXong(true); }} onChange={() => setXong(false)}>
      <Gia n={l.gia} />
      <fieldset disabled={!san}><legend>{sp.loai.nhan}</legend>{sp.loai.chon.map((c) => <label key={c.id} className="vien"><input type="radio" name="loai" checked={loai === c.id} onChange={() => setLoai(c.id)} /><span>{c.ten}</span></label>)}</fieldset>
      <fieldset disabled={!san}><legend>Mùi hương</legend>{sp.mui.map((c) => <label key={c.id} className="vien"><input type="radio" name="mui" checked={mui === c.id} onChange={() => setMui(c.id)} /><span>{c.ten}</span></label>)}</fieldset>
      {m.moTa && <p className="ta-mui"><b>{m.tinh}.</b> {m.moTa}</p>}
      <div className="hang">
        <label htmlFor="sl">Số lượng</label>
        <select id="sl" value={sl} onChange={(e) => setSl(+e.target.value)}>{Array.from({ length: 10 }, (_, i) => <option key={i}>{i + 1}</option>)}</select>
        <button className="nut" disabled={!san}>Thêm vào giỏ</button>
      </div>
      <p role="status">{xong && <>Đã thêm vào giỏ. <Link href="/gio-hang">Xem giỏ hàng</Link></>}</p>
    </form>
  );
}
