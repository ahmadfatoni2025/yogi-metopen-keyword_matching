import { Link } from "react-router-dom";

export default function Header({ onOpenChat }) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-2xl py-md bg-ink-chrome text-on-ink-chrome border-b border-white/10">
      <Link to="/" className="flex items-center gap-sm rounded-sm focus-visible:outline-none">
        <span className="font-headline text-headline-md text-on-ink-chrome tracking-tight">Dei</span>
        <span className="text-label-md text-ink-muted">· STB Info Akademik</span>
      </Link>

      <nav aria-label="Navigasi utama" className="flex items-center gap-lg sm:gap-2xl">
        <Link to="/" className="relative flex items-center gap-sm px-md py-xs text-on-ink-chrome font-label text-label-lg">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">smart_toy</span>
          <span>Asisten Akademik</span>
        </Link>
        <Link to="/?category=akademik" aria-label="Panduan Akademik" className="p-sm rounded-full text-ink-muted hover:text-on-ink-chrome transition-colors">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">menu_book</span>
        </Link>
        <Link to="/?category=administrasi" aria-label="Jadwal Kuliah" className="p-sm rounded-full text-ink-muted hover:text-on-ink-chrome transition-colors">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">calendar_month</span>
        </Link>
        <Link to="/?category=keuangan" aria-label="KRS & Nilai" className="p-sm rounded-full text-ink-muted hover:text-on-ink-chrome transition-colors">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">receipt_long</span>
        </Link>
        <button
          type="button"
          onClick={() => onOpenChat("")}
          aria-label="Buka Chatbot"
          className="p-sm rounded-full text-ink-muted hover:text-on-ink-chrome transition-colors"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">tune</span>
        </button>
      </nav>

      <div className="flex items-center gap-md py-xs px-sm">
        <div className="w-9 h-9 rounded-full bg-mint text-on-mint font-bold flex items-center justify-center text-sm">
          RP
        </div>
        <div className="flex flex-col">
          <span className="font-label text-label-lg text-on-ink-chrome">Raka Pratama</span>
          <span className="font-label text-label-sm text-ink-muted">raka@kampus.ac.id</span>
        </div>
      </div>
    </header>
  );
}

