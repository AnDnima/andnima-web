// Mây cuộn xanh da trời và sóng thủy ba, phỏng theo hoa văn cổ. Mây là ảnh tự vẽ trong public/anh, sóng vẽ bằng SVG.
import { anh } from "@/lib/data";

// dau: đầu trang chủ. goc: góc các mảng nền xanh.
export function MayXanh({ kieu }: { kieu: "dau" | "goc" }) {
  const may = kieu === "dau" ? ["phai", "nho", "nho"] : ["nho"];
  return <div className={"may-xanh " + kieu} aria-hidden="true">{may.map((m, i) => <img key={i} src={anh(`may-${m}.webp`)} alt="" />)}</div>;
}

// Sóng thủy ba: các vòng cung lồng nhau.
const vong = [1, 0.87, 0.74, 0.61, 0.48, 0.35, 0.22], vongMau = ["#fff", "#bfe2f4", "#fff", "#d6edf8", "#fff", "#e6f4fb", "#fff"];
const Cung = ({ x, y, r }: { x: number; y: number; r: number }) => <g>{vong.map((k, i) => <circle key={k} cx={x} cy={y} r={r * k} fill={vongMau[i]} stroke="#7dbfe0" strokeWidth="1.6" />)}</g>;
export function ThuyBa() {
  const sau = [40, 250, 470, 700, 910, 1130, 1350, 1560], truoc = [-30, 150, 360, 580, 800, 1020, 1240, 1450, 1640];
  return (
    <svg className="thuy-ba" viewBox="0 0 1600 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {sau.map((x, i) => <Cung key={x} x={x} y={250} r={i % 2 ? 128 : 144} />)}
      {truoc.map((x, i) => <Cung key={x} x={x} y={300} r={i % 2 ? 122 : 108} />)}
    </svg>
  );
}

export const NguSac = () => <div className="ngusac" aria-hidden="true"><i /><i /><i /><i /><i /></div>;
