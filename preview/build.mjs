// Gói cùng các trang thành một bản xem thử tĩnh (điều hướng bằng #). Chạy: npm run preview:build
import { build } from "esbuild";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const goc = fileURLToPath(new URL("..", import.meta.url)), ra = goc + "preview/out";
rmSync(ra, { recursive: true, force: true }); mkdirSync(ra, { recursive: true });
cpSync(goc + "public/anh", ra + "/anh", { recursive: true });
await build({ absWorkingDir: goc, entryPoints: { app: "preview/main.tsx" }, outdir: ra, bundle: true, format: "iife", jsx: "automatic", target: "es2022",
  alias: { "@": goc, "next/link": goc + "preview/link.tsx", "next/navigation": goc + "preview/link.tsx" }, loader: { ".woff2": "file", ".woff": "empty" }, assetNames: "font/[name]", minify: true,
  define: { "process.env.NEXT_PUBLIC_ANH": '"anh/"', "process.env.NEXT_PUBLIC_XEM_THU": '"1"', "process.env.NODE_ENV": '"production"' } });
writeFileSync(ra + "/index.html", `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>An D.nima Candle</title>
<meta name="claude:search" content="Bản xem thử website bán nến thơm An D.nima Candle. Có trang sản phẩm, tìm mùi hương, hướng dẫn đốt nến, giỏ hàng soạn đơn qua Zalo và trợ lý chat. Nền trắng, nhấn xanh da trời nhạt, vân mây bay theo hoa văn áo Nhật Bình.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="app.css"></head>
<body><div id="goc"></div><script src="app.js"></script></body></html>
`);
