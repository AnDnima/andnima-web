import { notFound } from "next/navigation";
import { TrangBaiViet } from "@/components/BaiViet";
import { baiViet } from "@/lib/bai-viet";
import { anh } from "@/lib/data";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => baiViet.map(({ slug }) => ({ slug }));
const tim = async (p: P) => { const { slug } = await p.params; return baiViet.find((b) => b.slug === slug) ?? notFound(); };
export async function generateMetadata(p: P) {
  const b = await tim(p);
  return { title: b.ten, description: b.tomTat, openGraph: { type: "article", images: [anh(b.anh)] } };
}
export default async function Page(p: P) { return <TrangBaiViet b={await tim(p)} />; }
