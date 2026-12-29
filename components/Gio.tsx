"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { giaBan, sanPham } from "@/lib/data";

export type Mon = { slug: string; loai: string; mui: string; sl: number };
type G = { gio: Mon[]; them: (m: Mon) => void; dat: (i: number, sl: number) => void; xoa: () => void };
const C = createContext<G>({ gio: [], them() {}, dat() {}, xoa() {} });
export const useGio = () => useContext(C);
const KHOA = "andnima-gio";

export function chiTiet(m: Mon) {
  const sp = sanPham.find((s) => s.slug === m.slug);
  const loai = sp?.loai.chon.find((c) => c.id === m.loai);
  const mui = sp?.mui.find((x) => x.id === m.mui);
  return sp && loai && mui ? { sp, loai, mui, goc: loai.gia * m.sl, tong: giaBan(loai.gia) * m.sl } : null;
}
const hopLe = (m: Mon) => m && Number.isInteger(m.sl) && m.sl > 0 && m.sl < 100 && chiTiet(m);

export function GioProvider({ children }: { children: ReactNode }) {
  const [gio, setGio] = useState<Mon[]>([]);
  useEffect(() => {
    try { const x = JSON.parse(localStorage.getItem(KHOA) ?? "[]"); if (Array.isArray(x)) setGio(x.filter(hopLe)); } catch {}
  }, []);
  const luu = (g: Mon[]) => { setGio(g); try { localStorage.setItem(KHOA, JSON.stringify(g)); } catch {} };
  return (
    <C.Provider value={{
      gio,
      them: (m) => {
        const i = gio.findIndex((x) => x.slug === m.slug && x.loai === m.loai && x.mui === m.mui);
        luu(i < 0 ? [...gio, m] : gio.map((x, k) => (k === i ? { ...x, sl: Math.min(99, x.sl + m.sl) } : x)));
      },
      dat: (i, sl) => luu(sl < 1 ? gio.filter((_, k) => k !== i) : gio.map((x, k) => (k === i ? { ...x, sl: Math.min(99, sl) } : x))),
      xoa: () => luu([]),
    }}>{children}</C.Provider>
  );
}
