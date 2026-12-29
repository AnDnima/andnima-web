import { giaBan, giam, tien } from "@/lib/data";

// Giá đang bán, kèm giá gốc gạch ngang khi có giảm giá.
export const Gia = ({ n, tu }: { n: number; tu?: boolean }) => (
  <p className="gia">{tu && "Từ "}{tien(giaBan(n))}{giam > 0 && <><span className="an"> Giá gốc </span><s>{tien(n)}</s><em>−{giam}%</em></>}</p>
);
