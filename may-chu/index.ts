// Máy chủ nhỏ trên Cloudflare: chỉ xử lý chatbot. Các trang còn lại là file tĩnh trong thư mục out.
import { POST } from "./chat";

export default {
  async fetch(req: Request) {
    if (new URL(req.url).pathname !== "/api/chat") return new Response("Không tìm thấy", { status: 404 });
    if (req.method !== "POST") return new Response(null, { status: 405, headers: { allow: "POST" } });
    return POST(req);
  },
};
