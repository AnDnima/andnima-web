"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { lienHe } from "@/lib/data";
import { traLoiSan } from "@/lib/tra-loi-san";

type Tin = { role: "user" | "assistant"; content: string; san?: boolean };
const goiY = ["Mùi nào giúp thư giãn?", "Tôi muốn mua quà tặng", "Đốt nến lần đầu thế nào?"];

export function Chat() {
  const [mo, setMo] = useState(false), [tin, setTin] = useState<Tin[]>([]), [cho, setCho] = useState(false), [go, setGo] = useState("");
  const cuoi = useRef<HTMLDivElement>(null), o = useRef<HTMLInputElement>(null), nut = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (mo) o.current?.focus(); }, [mo]);
  useEffect(() => { const e = cuoi.current; if (e) e.scrollTop = e.scrollHeight; }, [tin, cho]);
  const dong = () => { setMo(false); nut.current?.focus(); };

  async function gui(cau: string) {
    cau = cau.trim();
    if (!cau || cho) return;
    const moi: Tin[] = [...tin, { role: "user", content: cau }];
    setTin(moi); setGo(""); setCho(true);
    let tra: Tin;
    try {
      if (process.env.NEXT_PUBLIC_XEM_THU) throw 0;
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: moi.slice(-19).map(({ role, content }) => ({ role, content })) }) });
      if (!r.ok) throw 0;
      tra = { role: "assistant", content: (await r.json()).text };
    } catch { tra = { role: "assistant", content: traLoiSan(cau), san: true }; }
    setTin([...moi, tra]); setCho(false);
  }

  return (
    <>
      <button ref={nut} className="chat-nut" hidden={mo} onClick={() => setMo(true)}>Hỏi trợ lý AI</button>
      {mo && (
        <section className="chat" role="dialog" aria-label="Trợ lý AI của An" onKeyDown={(e) => e.key === "Escape" && dong()}>
          <div className="chat-dau"><b>Trợ lý AI của An</b><button onClick={dong}>Đóng</button></div>
          <div className="chat-tin" ref={cuoi} aria-live="polite">
            <p className="ai">Chào bạn, An có thể gợi ý mùi hương, chọn quà hoặc chỉ cách đốt nến.</p>
            {tin.map((t, i) => <p key={i} className={t.role === "user" ? "toi" : "ai"}>{t.content}{t.san && <small>Câu trả lời soạn sẵn</small>}</p>)}
            {cho && <p className="ai">Đang trả lời…</p>}
            {!tin.length && <div className="goi-y">{goiY.map((g) => <button key={g} onClick={() => gui(g)}>{g}</button>)}</div>}
          </div>
          <form onSubmit={(e: FormEvent) => { e.preventDefault(); gui(go); }}>
            <input id="chat-o" ref={o} value={go} onChange={(e) => setGo(e.target.value)} maxLength={1000} placeholder="Nhập câu hỏi" aria-label="Câu hỏi" autoComplete="off" />
            <button disabled={cho || !go.trim()}>Gửi</button>
          </form>
          <small className="chat-luu">Bạn đang nói chuyện với AI, có thể sai. Đừng gửi thông tin riêng tư. Gặp người thật: <a href={lienHe.zalo}>Zalo {lienHe.dienThoai}</a></small>
        </section>
      )}
    </>
  );
}
