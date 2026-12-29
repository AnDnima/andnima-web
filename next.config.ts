import type { NextConfig } from "next";
// Xuất toàn bộ trang thành file tĩnh, đặt trên máy chủ nào cũng được.
export default { output: "export", images: { unoptimized: true } } satisfies NextConfig;
