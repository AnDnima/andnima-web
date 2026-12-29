import { useSyncExternalStore, type AnchorHTMLAttributes } from "react";
const nghe = (f: () => void) => { addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); };
export const usePathname = () => {
  const h = useSyncExternalStore(nghe, () => location.hash.slice(1));
  return "/" + (h === "trang-chu" || h === "noi-dung" ? "" : h.replace("--", "/"));
};
export default function Link({ href, ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={"#" + (href.slice(1).replace("/", "--") || "trang-chu")} {...p} />;
}
