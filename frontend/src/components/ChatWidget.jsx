import { useEffect, useRef, useState } from "react";
import { matchQuestion } from "../utils/matcher";

export default function ChatWidget({
  open,
  setOpen,
  prefillQuestion,
  clearPrefill,
  entries,
  settings,
}) {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Halo! Silakan ajukan pertanyaan seputar informasi akademik STIMIK Tunas Bangsa Banjarnegara, atau pilih topik FAQ di bawah.",
      meta: "",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  const faqs = entries.filter((e) => e.status === "active" && e.is_faq);

  useEffect(() => {
    if (prefillQuestion) {
      setInput(prefillQuestion);
      clearPrefill?.();
    }
  }, [prefillQuestion, clearPrefill]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function sendQuestion(text) {
    const q = text.trim();
    if (!q || q.length > 300) return;

    const res = matchQuestion(
      q,
      entries,
      Number(settings.threshold ?? 0.5),
      `${settings.fallback_message} Kontak: ${settings.contact_phone}`
    );

    const meta = res.fallback
      ? "Fallback · Bagian Akademik"
      : `Kategori: ${res.category} · Skor: ${res.score}`;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: q, meta: "" },
      { role: "bot", text: res.answer, meta },
    ]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input;
    setInput("");
    sendQuestion(q);
  }

  return (
    <>
      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        💬 Tanya Akademik
      </button>

      {open && (
        <section className="chat-panel" aria-label="Chatbot Layanan Informasi Akademik">
          <header className="chat-header">
            <div>
              <strong>Asisten Informasi Akademik</strong>
              <small>Keyword Matching · θ = {settings.threshold}</small>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)}>
              &times;
            </button>
          </header>

          <div className="chat-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-msg ${m.role}`}>
                <div className="chat-bubble">{m.text}</div>
                {m.meta && <div className="chat-meta">{m.meta}</div>}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {faqs.length > 0 && (
            <div className="chat-faq">
              {faqs.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="faq-btn"
                  onClick={() => sendQuestion(f.question || f.title)}
                >
                  {f.title}
                </button>
              ))}
            </div>
          )}

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              maxLength={300}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan (1–300 karakter)..."
              required
            />
            <button type="submit" className="btn-primary">
              Kirim
            </button>
          </form>
        </section>
      )}
    </>
  );
}

