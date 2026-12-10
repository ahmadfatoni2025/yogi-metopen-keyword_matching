import { Link, useParams } from "react-router-dom";

export default function CardDetailPage({ entries, onAskChatbot }) {
  const { id } = useParams();
  const card = entries.find((e) => String(e.id) === String(id) && e.status === "active");

  if (!card) {
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-xl p-2xl border border-light-outline-variant">
        <Link to="/" className="font-label text-label-lg text-ink-chrome">&larr; Kembali ke Beranda</Link>
        <p className="mt-lg">Kartu informasi tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto rounded-xl p-2xl border border-light-outline-variant" style={{ backgroundColor: card.tile_color || "#FFFFFF" }}>
      <Link to="/" className="font-label text-label-lg text-ink-chrome">&larr; Kembali ke Beranda</Link>
      <h1 className="font-headline text-headline-lg mt-lg">{card.title}</h1>
      <p className="font-body text-body-md mt-sm">{card.summary}</p>
      <div className="bg-white/80 rounded-lg p-xl my-lg">
        <h2 className="font-title text-title-md mb-sm">Informasi Lengkap</h2>
        <p className="font-body text-body-md whitespace-pre-line">{card.answer}</p>
      </div>
      <button type="button" className="btn-primary" onClick={() => onAskChatbot(card.question || card.title)}>
        Tanya Chatbot tentang topik ini
      </button>
    </div>
  );
}

