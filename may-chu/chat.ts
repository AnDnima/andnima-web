import Anthropic from "@anthropic-ai/sdk";
import { giaBan, giam, lienHe, sanPham, tien } from "@/lib/data";

const LUOT_TOI_DA = 20, KY_TU_TOI_DA = 1000;

// Giới hạn theo IP trong bộ nhớ: đủ cho một máy chủ, cần kho chung nếu chạy nhiều máy.
const dem = new Map<string, { n: number; het: number }>();
function quaNhanh(ip: string) {
  const now = Date.now();
  if (dem.size > 5000) for (const [k, v] of dem) if (v.het < now) dem.delete(k);
  const v = dem.get(ip);
  if (!v || v.het < now) { dem.set(ip, { n: 1, het: now + 600_000 }); return false; }
  return ++v.n > 20;
}

const duLieu = sanPham.map((s) => [
  `# ${s.ten}: ${s.moTa}`,
  `${s.loai.nhan}: ${s.loai.chon.map((c) => `${c.ten} ${tien(giaBan(c.gia))}${giam ? ` (giá gốc ${tien(c.gia)})` : ""}`).join("; ")}`,
  `Mùi: ${s.mui.map((m) => m.ten + (m.moTa ? ` (${m.moTa})` : "")).join("; ")}`,
  ...s.thongSo.map(([a, b]) => `${a}: ${b}`),
].join("\n")).join("\n\n");

const system = `Bạn là trợ lý AI của An D.nima, thương hiệu nến thơm thủ công Việt Nam. Bạn tư vấn cho khách trên website.

Cách trả lời: tiếng Việt thân thiện (hoặc theo ngôn ngữ của khách), 1 đến 4 câu, chữ thường không markdown. Xưng "An", gọi khách là "bạn". Nếu được hỏi, nói rõ bạn là AI.
Chỉ dùng dữ liệu dưới đây khi nói về sản phẩm. Không tự nghĩ ra khuyến mãi, phí giao, tồn kho, thành phần sáp hay chứng nhận. Khi không có thông tin, hoặc khách khiếu nại, mời khách nhắn Zalo ${lienHe.dienThoai}.
Không nói nến chữa bệnh hay điều trị tâm lý. Với người mang thai, trẻ nhỏ, thú cưng, dị ứng hoặc bệnh hô hấp, khuyên hỏi bác sĩ trước.
Không xin mật khẩu, thẻ ngân hàng, địa chỉ nhà. Bạn không tạo được đơn: khách thêm vào giỏ rồi gửi đơn qua Zalo.
Địa chỉ của An: ${lienHe.diaChi}. Khách muốn ghé thì nên nhắn Zalo trước.
An toàn: cắt bấc khoảng 5 mm, đốt không quá 4 giờ liền, không để nến cháy khi vắng người hoặc khi ngủ.

${giam ? `Đang giảm ${giam}% cho tất cả sản phẩm, giá dưới đây đã trừ.\n\n` : ""}${duLieu}`;

type Tin = { role: "user" | "assistant"; content: string };
function doc(x: unknown): Tin[] | null {
  const m = (x as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(m) || !m.length || m.length > LUOT_TOI_DA) return null;
  const ok = m.every((t, i) => t && t.role === (i % 2 ? "assistant" : "user") && typeof t.content === "string" && t.content.trim() && t.content.length <= (i % 2 ? 4000 : KY_TU_TOI_DA));
  return ok && m.length % 2 ? m.map((t) => ({ role: t.role, content: t.content })) : null;
}

export async function POST(req: Request) {
  const messages = doc(await req.json().catch(() => null));
  if (!messages) return Response.json({ loi: "khong-hop-le" }, { status: 400 });
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ loi: "chua-bat" }, { status: 503 });
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "?";
  if (quaNhanh(ip)) return Response.json({ loi: "qua-nhanh" }, { status: 429 });
  try {
    const r = await new Anthropic({ timeout: 25_000, maxRetries: 1 }).messages.create({
      model: process.env.CHAT_MODEL || "claude-haiku-5-5",
      max_tokens: 3000,
      output_config: { effort: "low" },
      system, messages,
    });
    const text = r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("").trim();
    if (r.stop_reason !== "end_turn" || !text) return Response.json({ loi: "khong-tra-loi" }, { status: 502 });
    return Response.json({ text });
  } catch (e) {
    if (e instanceof Anthropic.APIError) console.error("chat", e.status, e.name);
    else console.error("chat", e);
    return Response.json({ loi: "ai-loi" }, { status: 502 });
  }
}
