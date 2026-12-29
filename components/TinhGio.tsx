"use client";
import { useState } from "react";
import { gioChay } from "@/lib/data";

export function TinhGio() {
  const [g, setG] = useState(2);
  return (
    <div className="tinh">
      <label htmlFor="gio-dot">Mỗi tối bạn đốt nến <b>{g.toLocaleString("vi-VN")} giờ</b></label>
      <input id="gio-dot" type="range" min="1" max="4" step="0.5" value={g} onChange={(e) => setG(+e.target.value)} />
      <ul>{gioChay.map((x) => <li key={x.ten}><span>{x.ten}</span><div><i style={{ width: (Math.floor(x.gio / g) / 67) * 100 + "%" }} /></div><b>{Math.floor(x.gio / g)} tối</b></li>)}</ul>
    </div>
  );
}
