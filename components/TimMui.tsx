"use client";
import Link from "next/link";
import { useState } from "react";
import { muiCham } from "@/lib/data";

const hoi: { q: string; c: [string, Record<string, number>][] }[] = [
  { q: "Bạn muốn buổi tối nay thế nào?", c: [["Chậm lại", { "dan-huong": 2, "tam-dao": 2, "linh-lan": 1 }], ["Vui lên", { "qua-mong": 2, "xoai-kiwi": 2 }], ["Dịu dàng", { "hoa-hue": 2, "linh-lan": 2, "qua-mong": 1 }]] },
  { q: "Bạn hay thích mùi gì?", c: [["Gỗ", { "dan-huong": 3, "tam-dao": 3 }], ["Trái cây", { "qua-mong": 3, "xoai-kiwi": 3 }], ["Hoa", { "hoa-hue": 3, "linh-lan": 3 }]] },
  { q: "Bạn sẽ đốt nến ở đâu?", c: [["Bàn làm việc", { "tam-dao": 1, "xoai-kiwi": 1, "linh-lan": 1 }], ["Phòng khách", { "hoa-hue": 1, "dan-huong": 1, "xoai-kiwi": 1 }], ["Góc đọc sách", { "dan-huong": 1, "linh-lan": 1, "qua-mong": 1 }]] },
];

export function TimMui() {
  const [chon, setChon] = useState([0, 0, 0]);
  const diem = (id: string) => chon.reduce((a, c, i) => a + (hoi[i].c[c][1][id] ?? 0), 0);
  const [nhat, nhi] = [...muiCham].sort((a, b) => diem(b.id) - diem(a.id));
  return (
    <div className="tim">
      <div>
        {hoi.map((h, i) => (
          <fieldset key={h.q}><legend>{h.q}</legend>
            {h.c.map(([t], k) => <label key={t} className="vien"><input type="radio" name={"tim" + i} checked={chon[i] === k} onChange={() => setChon(chon.map((x, j) => (j === i ? k : x)))} /><span>{t}</span></label>)}
          </fieldset>
        ))}
      </div>
      <div className="ket" aria-live="polite">
        <p>Mùi hợp với bạn</p>
        <h3>{nhat.ten}</h3>
        <p><b>{nhat.tinh}.</b> {nhat.moTa}</p>
        <p>Có thể bạn cũng thích: {nhi.ten}.</p>
        <Link className="nut" href="/san-pham/cham-lucky-candle">Chọn hũ Chạm</Link>
      </div>
    </div>
  );
}
