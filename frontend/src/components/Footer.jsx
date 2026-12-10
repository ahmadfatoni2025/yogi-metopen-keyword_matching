export default function Footer({ onOpenChat }) {
  return (
    <footer className="bg-ink-chrome text-ink-muted px-2xl py-lg border-t border-white/10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-md text-body-sm">
        <span>
          &copy; {new Date().getFullYear()} Layanan Informasi Akademik &amp; Chatbot Keyword Matching — STIMIK Tunas Bangsa Banjarnegara
        </span>
        <div className="flex items-center gap-lg">
          <button
            type="button"
            onClick={() => onOpenChat("")}
            className="text-on-ink-chrome hover:underline font-label text-label-md"
          >
            Buka Chatbot
          </button>
        </div>
      </div>
    </footer>
  );
}

