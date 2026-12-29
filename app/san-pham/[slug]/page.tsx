import { notFound } from "next/navigation";
import { TrangChiTiet } from "@/components/trang";
import { anh, sanPham } from "@/lib/data";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => sanPham.map(({ slug }) => ({ slug }));
const tim = async (p: P) => { const { slug } = await p.params; return sanPham.find((s) => s.slug === slug) ?? notFound(); };
export async function generateMetadata(p: P) {
  const s = await tim(p);
  return { title: s.ten, description: s.moTa, openGraph: { images: [anh(s.anh[0].file)] } };
}
export default async function Page(p: P) { return <TrangChiTiet sp={await tim(p)} />; }
