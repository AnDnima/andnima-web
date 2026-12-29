import Link from "next/link";
import { baiViet, type BaiViet } from "@/lib/bai-viet";
import { anh } from "@/lib/data";

export const DanhSachBai = ({ bo }: { bo?: string }) => (
  <ul className="ds-bai">{baiViet.filter((b) => b.slug !== bo).map((b) => (
    <li key={b.slug}><Link href={`/tim-hieu/${b.slug}`}><img src={anh(b.anh)} alt="" loading="lazy" /><small>{b.chuDe}</small><h3>{b.ten}</h3></Link><p>{b.tomTat}</p></li>
  ))}</ul>
);

// Đổi [1] trong câu thành link tới nguồn số 1.
const Chu = ({ t, b }: { t: string; b: BaiViet }) => <>{t.split(/(\s\[\d\])/).map((s, i) => {
  const so = i % 2 ? +s.trim()[1] : 0, n = b.nguon[so - 1];
  return n ? <sup key={i}><a href={n.url} target="_blank" rel="noopener" aria-label={`Nguồn ${so}: ${n.ten}`}>[{so}]</a></sup> : s;
})}</>;

export const TrangBaiViet = ({ b }: { b: BaiViet }) => (
  <>
    <article className="khung trang bai">
      <p><Link href="/tim-hieu">Tất cả bài viết</Link></p>
      <p className="chu-de">{b.chuDe}</p><h1>{b.ten}</h1>
      {b.moDau.map((d) => <p key={d} className="lon">{d}</p>)}
      {b.phan.map((p) => (
        <section key={p.tieuDe}><h2>{p.tieuDe}</h2>
          {p.anh && <img src={anh(p.anh.file)} alt={p.anh.alt} loading="lazy" />}
          {p.doan.map((d) => <p key={d}><Chu t={d} b={b} /></p>)}
          {p.y && <ul>{p.y.map(([a, c]) => <li key={a}><b>{a}:</b> <Chu t={c} b={b} /></li>)}</ul>}
        </section>
      ))}
      <aside><h2>Nguồn tham khảo</h2><ol>{b.nguon.map((n) => <li key={n.url}><a href={n.url} target="_blank" rel="noopener">{n.ten}</a></li>)}</ol>
        <p>Bài viết được biên tập từ loạt bài Chorus of Aroma trên <a href="https://www.facebook.com/people/An-Dnima-Healing/61577342334699/" target="_blank" rel="noopener">fanpage An D.nima Healing</a>. Nội dung để tham khảo, không thay cho tư vấn của bác sĩ hay chuyên gia tâm lý.</p></aside>
    </article>
    <section className="nen-hong"><div className="khung doan"><h2>Đọc tiếp</h2><DanhSachBai bo={b.slug} /></div></section>
  </>
);
