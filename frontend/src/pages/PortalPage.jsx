import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { matchQuestion } from "../utils/matcher";

gsap.registerPlugin(useGSAP);

export default function PortalPage({ entries, categories, settings, prefillQuestion, clearPrefill }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Halo! Silakan ajukan pertanyaan seputar informasi akademik STIMIK Tunas Bangsa Banjarnegara, atau klik centang (✓) pada topik di samping.",
      meta: "",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [showHighlight, setShowHighlight] = useState(true);
  const [activeHighlight, setActiveHighlight] = useState(null);
  const [checkedIds, setCheckedIds] = useState([]);
  const [activeDetailId, setActiveDetailId] = useState(null);
  const [chatWidth, setChatWidth] = useState(440);
  const [chatHidden, setChatHidden] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const endRef = useRef(null);
  const portalScopeRef = useRef(null);
  const chatListRef = useRef(null);
  const botOrbRef = useRef(null);
  const chatPanelRef = useRef(null);
  const miniFabRef = useRef(null);
  const prevMsgCountRef = useRef(1);

  const selectedCategory = searchParams.get("category") || "";
  const activeEntries = entries.filter((e) => e.status === "active" && e.show_on_home);
  const faqs = entries.filter((e) => e.status === "active" && e.is_faq);

  const filtered = activeEntries.filter((e) => {
    const matchCat = !selectedCategory || e.category_slug === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.summary.toLowerCase().includes(q) ||
      e.keywords.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  useEffect(() => {
    if (prefillQuestion) {
      sendQuestion(prefillQuestion);
      clearPrefill?.();
    }
  }, [prefillQuestion]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Windows Explorer-style drag-to-resize for the right chat panel
  useEffect(() => {
    if (!isResizing) return;
    function onPointerMove(e) {
      const nextWidth = Math.min(760, Math.max(320, window.innerWidth - e.clientX));
      setChatWidth(nextWidth);
    }
    function onPointerUp() {
      setIsResizing(false);
    }
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isResizing]);

  // Siri AI + Gemini ambient orb breathing & initial portal entrance
  useGSAP(
    () => {
      if (botOrbRef.current) {
        gsap.to(botOrbRef.current, {
          scale: 1.05,
          boxShadow: "0 14px 36px rgba(37, 99, 235, 0.45), 0 0 0 10px rgba(147, 197, 253, 0.28)",
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      gsap.from(".portal-card-anim", {
        opacity: 0,
        y: 14,
        filter: "blur(6px)",
        duration: 0.6,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "filter,transform",
      });
    },
    { scope: portalScopeRef }
  );

  // Smooth Gemini + Siri text pop-up (blur -> sharp, upward glide, 0 -> 100% opacity)
  useGSAP(
    () => {
      const container = chatListRef.current;
      if (!container) return;
      const items = container.querySelectorAll(".chat-msg-anim");
      const newCount = items.length - prevMsgCountRef.current;
      if (newCount > 0) {
        const targets = Array.from(items).slice(-newCount);
        gsap.fromTo(
          targets,
          { opacity: 0, y: 18, scale: 0.97, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.62,
            stagger: 0.16,
            ease: "power3.out",
            clearProps: "filter,transform",
          }
        );
        if (botOrbRef.current) {
          gsap.fromTo(
            botOrbRef.current,
            { scale: 1.12 },
            { scale: 1, duration: 0.55, ease: "sine.out" }
          );
        }
      }
      prevMsgCountRef.current = items.length;
    },
    { scope: chatListRef, dependencies: [messages.length] }
  );

  // Smooth transition when showing/hiding chat panel & mini icon
  useGSAP(
    () => {
      if (!chatHidden && chatPanelRef.current) {
        gsap.fromTo(
          chatPanelRef.current,
          { opacity: 0, x: 24, filter: "blur(8px)" },
          { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.45, ease: "power3.out", clearProps: "filter,transform" }
        );
      } else if (chatHidden && miniFabRef.current) {
        gsap.fromTo(
          miniFabRef.current,
          { opacity: 0, scale: 0.6, y: 16 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.8)", clearProps: "transform" }
        );
      }
    },
    { dependencies: [chatHidden] }
  );

  function sendQuestion(text, expandOnAsk = false) {
    const q = text.trim();
    if (!q || q.length > 300) return;

    if (expandOnAsk) {
      setChatHidden(false);
      setChatWidth((w) => Math.max(w, 520));
    }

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

  function handleCheckTopic(card) {
    setCheckedIds((prev) => (prev.includes(card.id) ? prev : [...prev, card.id]));
    setActiveHighlight(card);
    setShowHighlight(true);
    setChatHidden(false);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: card.question || card.title, meta: "" },
      {
        role: "bot",
        text: card.answer,
        meta: `Kategori: ${card.category_name} · Sumber: ${card.source_note || "Bagian Akademik"}`,
      },
    ]);
  }

  function toggleDetailPopover(id) {
    setActiveDetailId((prev) => (prev === id ? null : id));
  }

  function selectCategory(slug) {
    const next = new URLSearchParams(searchParams);
    if (slug) next.set("category", slug);
    else next.delete("category");
    setSearchParams(next);
  }

  function handleChatSubmit(e) {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput;
    setChatInput("");
    sendQuestion(q);
  }

  return (
    <div ref={portalScopeRef} className="lg:col-span-12 flex flex-col lg:flex-row w-full min-h-full select-none">
      {/* Left/Center Academic Portal Canvas */}
      <section aria-label="Layanan Informasi Akademik" className="flex-1 min-w-0 relative flex flex-col justify-between p-2xl lg:p-3xl bg-canvas-alabaster select-text">
        <div className="flex flex-wrap items-center justify-between gap-lg mb-2xl">
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-light-on-surface">
            Layanan Akademik
          </h1>

          <div className="flex items-center gap-sm px-lg py-sm rounded-full bg-muted-pill text-on-muted-pill w-full sm:w-72">
            <span className="material-symbols-outlined text-title-md text-light-on-surface-variant" aria-hidden="true">search</span>
            <input
              type="search"
              placeholder="Cari topik akademik..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-none p-0 text-body-md text-light-on-surface placeholder-light-on-surface-variant focus:ring-0"
            />
          </div>
        </div>

        {/* Category Menu Options */}
        <div className="flex items-center gap-sm flex-wrap mb-xl" role="tablist" aria-label="Menu Kategori Layanan Akademik">
          <button
            type="button"
            onClick={() => selectCategory("")}
            className={`px-lg py-xs rounded-full font-label text-label-md transition-colors ${!selectedCategory
                ? "bg-ink-chrome text-on-ink-chrome"
                : "bg-white text-light-on-surface border border-light-outline-variant hover:bg-muted-pill"
              }`}
          >
            Semua ({activeEntries.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.slug)}
              className={`px-lg py-xs rounded-full font-label text-label-md transition-colors ${selectedCategory === cat.slug
                  ? "bg-ink-chrome text-on-ink-chrome"
                  : "bg-white text-light-on-surface border border-light-outline-variant hover:bg-muted-pill"
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-3xl gap-y-2xl pb-3xl">
          <div className="relative z-10 flex flex-col gap-2xl">
            <article
              onClick={() => sendQuestion("Kapan jadwal pengisian KRS dibuka?", true)}
              className="cursor-pointer relative rounded-xl bg-lavender text-on-lavender p-2xl shadow-md transition-shadow hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-md mb-lg">
                <div className="flex-1">
                  <h2 className="font-title text-title-lg text-on-lavender">Konsultasi Chatbot</h2>
                  <p className="font-body text-body-sm text-on-lavender mt-xs">
                    Klik untuk langsung menanyakan jadwal KRS, transkrip, atau cuti kuliah di panel kanan.
                  </p>
                </div>
                <span className="w-12 h-12 rounded-full bg-light-surface-container-lowest text-ink-chrome flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">chat</span>
                </span>
              </div>
              <footer className="flex items-center justify-between gap-sm">
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-md">
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">schedule</span>
                  <span>Keyword Matching Aktif</span>
                </span>
              </footer>
            </article>

            {filtered.filter((_, i) => i % 2 === 0).map((c) => (
              <article
                key={c.id}
                className={`portal-card-anim relative rounded-xl bg-light-surface-container-lowest text-light-on-surface p-2xl shadow-sm border border-light-outline-variant transition-shadow duration-200 hover:shadow-md ${
                  activeDetailId === c.id ? "z-30" : "z-10"
                }`}
              >
                <header className="mb-lg">
                  <h2 className="font-title text-title-lg text-light-on-surface">{c.title}</h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-xs">{c.summary}</p>
                </header>
                <footer className="flex items-center justify-between gap-sm">
                  <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-mint text-on-mint font-label text-label-md">
                    <span>{c.category_name}</span>
                  </span>
                  <div className="flex items-center gap-xs">
                    <button
                      type="button"
                      onClick={() => handleCheckTopic(c)}
                      className={`inline-flex items-center gap-1 px-md py-1.5 rounded-full font-label text-label-md transition-colors ${checkedIds.includes(c.id)
                          ? "bg-light-primary text-white"
                          : "bg-ink-chrome text-on-ink-chrome hover:opacity-90"
                        }`}
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">smart_toy</span>
                      <span>Tanya AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleDetailPopover(c.id)}
                      aria-expanded={activeDetailId === c.id}
                      aria-label="Lihat Detail"
                      title={activeDetailId === c.id ? "Tutup detail" : "Lihat detail"}
                      className={`inline-flex items-center gap-1 px-md py-1.5 rounded-full font-label text-label-md transition-colors ${
                        activeDetailId === c.id
                          ? "bg-ink-chrome text-on-ink-chrome"
                          : "bg-muted-pill text-on-muted-pill hover:bg-light-surface-container-highest"
                      }`}
                    >
                      <span>Detail</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        {activeDetailId === c.id ? "close" : "expand_more"}
                      </span>
                    </button>
                  </div>
                </footer>
                {activeDetailId === c.id && (
                  <div
                    className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl p-lg shadow-xl border border-light-outline-variant text-body-sm text-light-on-surface"
                    style={{ background: "rgba(255, 255, 255, 0.96)", backdropFilter: "blur(12px)" }}
                  >
                    <div className="flex items-center justify-between gap-sm mb-sm">
                      <span className="font-title text-label-lg text-ink-chrome">{c.title}</span>
                      <button
                        type="button"
                        onClick={() => setActiveDetailId(null)}
                        aria-label="Tutup detail"
                        className="w-6 h-6 rounded-full bg-muted-pill text-on-muted-pill flex items-center justify-center text-xs hover:bg-light-surface-container-highest"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="m-0 whitespace-pre-line text-light-on-surface">{c.answer}</p>
                    <div className="flex flex-wrap justify-between items-center gap-sm mt-md pt-sm border-t border-light-outline-variant text-label-sm text-light-on-surface-variant">
                      <span><strong>Sumber:</strong> {c.source_note || "Bagian Akademik"}</span>
                      <span><strong>Diperbarui:</strong> {c.updated_at}</span>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="relative z-10 flex flex-col gap-2xl">
            <div className="grid grid-cols-3 gap-md">
              <div className="rounded-lg bg-sky text-on-sky p-lg text-center">
                <div className="font-headline text-headline-lg tabular-nums">{entries.length}</div>
                <div className="font-label text-label-md mt-xs">Topik</div>
              </div>
              <div className="rounded-lg bg-mint text-on-mint p-lg text-center">
                <div className="font-headline text-headline-lg tabular-nums">{activeEntries.length}</div>
                <div className="font-label text-label-md mt-xs">Aktif</div>
              </div>
              <div className="rounded-lg bg-muted-pill text-on-muted-pill p-lg text-center">
                <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">{categories.length}</div>
                <div className="font-label text-label-md mt-xs">Kategori</div>
              </div>
            </div>

            {filtered.filter((_, i) => i % 2 === 1).map((c) => (
              <article
                key={c.id}
                className={`portal-card-anim relative rounded-xl bg-light-surface-container-lowest text-light-on-surface p-2xl shadow-sm border border-light-outline-variant transition-shadow duration-200 hover:shadow-md ${
                  activeDetailId === c.id ? "z-30" : "z-10"
                }`}
              >
                <header className="mb-lg">
                  <h2 className="font-title text-title-lg text-light-on-surface">{c.title}</h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-xs">{c.summary}</p>
                </header>
                <footer className="flex items-center justify-between gap-sm">
                  <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-mint text-on-mint font-label text-label-md">
                    <span>{c.category_name}</span>
                  </span>
                  <div className="flex items-center gap-xs">
                    <button
                      type="button"
                      onClick={() => handleCheckTopic(c)}
                      className={`inline-flex items-center gap-1 px-md py-1.5 rounded-full font-label text-label-md transition-colors ${checkedIds.includes(c.id)
                          ? "bg-light-primary text-white"
                          : "bg-ink-chrome text-on-ink-chrome hover:opacity-90"
                        }`}
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">smart_toy</span>
                      <span>Tanya AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleDetailPopover(c.id)}
                      aria-expanded={activeDetailId === c.id}
                      aria-label="Lihat Detail"
                      title={activeDetailId === c.id ? "Tutup detail" : "Lihat detail"}
                      className={`inline-flex items-center gap-1 px-md py-1.5 rounded-full font-label text-label-md transition-colors ${
                        activeDetailId === c.id
                          ? "bg-ink-chrome text-on-ink-chrome"
                          : "bg-muted-pill text-on-muted-pill hover:bg-light-surface-container-highest"
                      }`}
                    >
                      <span>Detail</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        {activeDetailId === c.id ? "close" : "expand_more"}
                      </span>
                    </button>
                  </div>
                </footer>
                {activeDetailId === c.id && (
                  <div
                    className="absolute left-0 right-0 top-full mt-2 z-40 rounded-2xl p-lg shadow-xl border border-light-outline-variant text-body-sm text-light-on-surface"
                    style={{ background: "rgba(255, 255, 255, 0.96)", backdropFilter: "blur(12px)" }}
                  >
                    <div className="flex items-center justify-between gap-sm mb-sm">
                      <span className="font-title text-label-lg text-ink-chrome">{c.title}</span>
                      <button
                        type="button"
                        onClick={() => setActiveDetailId(null)}
                        aria-label="Tutup detail"
                        className="w-6 h-6 rounded-full bg-muted-pill text-on-muted-pill flex items-center justify-center text-xs hover:bg-light-surface-container-highest"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="m-0 whitespace-pre-line text-light-on-surface">{c.answer}</p>
                    <div className="flex flex-wrap justify-between items-center gap-sm mt-md pt-sm border-t border-light-outline-variant text-label-sm text-light-on-surface-variant">
                      <span><strong>Sumber:</strong> {c.source_note || "Bagian Akademik"}</span>
                      <span><strong>Diperbarui:</strong> {c.updated_at}</span>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Resizable Right Sidebar: Sleek Glassmorphic Info & Chat */}
      {!chatHidden ? (
        <aside
          ref={chatPanelRef}
          aria-label="Info dan Asisten Informasi Akademik"
          style={{ width: typeof window !== "undefined" && window.innerWidth >= 1024 ? `${chatWidth}px` : undefined }}
          className="relative flex-shrink-0 w-full lg:w-auto lg:sticky lg:top-[64px] lg:h-[calc(100vh-64px)] p-lg lg:p-xl bg-sidebar-cream border-l border-light-outline-variant flex flex-col select-text"
        >
          {/* Windows Explorer-style Left Resize Splitter */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Geser untuk mengubah ukuran area chat"
            onPointerDown={() => setIsResizing(true)}
            className="hidden lg:flex items-center justify-center absolute left-0 top-0 bottom-0 w-2 -ml-1 cursor-col-resize group z-20"
            title="Geser kiri/kanan untuk ubah ukuran"
          >
            <span className={`w-1 h-12 rounded-full transition-colors ${isResizing ? "bg-blue-500" : "bg-black/10 group-hover:bg-blue-400"}`} />
          </div>

          <div
            className="flex-1 flex flex-col justify-between rounded-[28px] p-lg lg:p-xl relative overflow-hidden shadow-lg border border-white/80 min-h-[680px]"
            style={{
              background: "linear-gradient(180deg, #FFFFFF 0%, #F4F8FF 40%, #6CA0FF 82%, #2B6BFF 100%)",
            }}
          >
            {/* Compact Top Glowing 3D Bot Avatar + Hide Control */}
            <div className="flex items-center justify-between gap-md pb-sm border-b border-black/5">
              <div className="flex items-center gap-md">
                <div
                  ref={botOrbRef}
                  className="relative w-12 h-12 rounded-[16px] flex items-center justify-center shadow-md flex-shrink-0"
                  style={{
                    background: "linear-gradient(145deg, #4F8BFF 0%, #1D4ED8 100%)",
                    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.3), 0 0 0 5px rgba(147, 197, 253, 0.25)",
                  }}
                >
                  <div className="flex gap-1.5">
                    <span className="w-2 h-3 rounded-sm bg-white/95" />
                    <span className="w-2 h-3 rounded-sm bg-white/95" />
                  </div>
                </div>
                <div>
                  <h2 className="font-headline text-title-lg text-ink-chrome m-0">Info &amp; Chat</h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant m-0">
                    Asisten Informasi Akademik · θ = {settings.threshold}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatHidden(true)}
                title="Sembunyikan chat"
                aria-label="Sembunyikan chat"
                className="w-8 h-8 rounded-full bg-white/80 hover:bg-white text-ink-chrome flex items-center justify-center shadow-sm transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  visibility_off
                </span>
              </button>
            </div>

            {/* Expanded Scrollable Chat Messages Area */}
            <div
              ref={chatListRef}
              className="flex-1 overflow-y-auto my-md px-xs flex flex-col gap-sm min-h-[360px] max-h-[500px]"
            >
              {messages.map((m, idx) => (
                <div key={idx} className={`chat-msg chat-msg-anim ${m.role}`}>
                  <div
                    className="chat-bubble"
                    style={
                      m.role === "user"
                        ? { background: "#1D4ED8", color: "#FFFFFF", border: "none" }
                        : { background: "rgba(255,255,255,0.88)", backdropFilter: "blur(8px)", color: "#181D1A" }
                    }
                  >
                    {m.text}
                  </div>
                  {m.meta && <div className="chat-meta">{m.meta}</div>}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Bottom Frosted Glass Highlight Card + Input */}
            <div className="flex flex-col gap-md mt-auto">
              {showHighlight && (
                <div
                  className="rounded-2xl p-lg border border-white/70 shadow-sm relative"
                  style={{
                    background: "rgba(255, 255, 255, 0.72)",
                    backdropFilter: "blur(14px)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setShowHighlight(false)}
                    aria-label="Tutup info"
                    className="absolute top-3 right-3 text-light-on-surface-variant hover:text-ink-chrome text-sm"
                  >
                    ✕
                  </button>
                  <div className="flex items-start gap-md">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-blue-600 flex-shrink-0">
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">school</span>
                    </div>
                    <div className="pr-4">
                      <div className="font-title text-title-md text-ink-chrome">
                        {activeHighlight ? activeHighlight.title : "Info KRS & Akademik"}
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 mb-sm">
                        {activeHighlight
                          ? activeHighlight.summary
                          : "Pengisian KRS semester genap dibuka melalui portal SIAKAD kampus."}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          sendQuestion(
                            activeHighlight ? activeHighlight.question || activeHighlight.title : "Kapan jadwal pengisian KRS dibuka?",
                            true
                          )
                        }
                        className="text-blue-600 font-label text-label-md hover:underline inline-flex items-center gap-1"
                      >
                        <span>Tanya Detail</span>
                        <span>&rsaquo;</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick FAQ Pills */}
              {faqs.length > 0 && (
                <div className="flex gap-1.5 flex-wrap">
                  {faqs.slice(0, 4).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => sendQuestion(f.question || f.title)}
                      className="px-2.5 py-1 rounded-full text-label-sm bg-white/75 hover:bg-white text-ink-chrome border border-white/80 transition-colors"
                    >
                      {f.title}
                    </button>
                  ))}
                </div>
              )}

              {/* Glassmorphic Pill Input Bar */}
              <form
                onSubmit={handleChatSubmit}
                className="flex items-center gap-sm rounded-full p-1.5 pl-4 border border-white/50"
                style={{
                  background: "rgba(255, 255, 255, 0.22)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <input
                  type="text"
                  maxLength={300}
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tulis pertanyaan akademik..."
                  className="flex-1 bg-transparent border-none text-white placeholder-white/85 text-body-md focus:ring-0 p-0"
                  required
                />
                <button
                  type="submit"
                  aria-label="Kirim pertanyaan"
                  className="w-10 h-10 rounded-2xl bg-white text-blue-600 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
                </button>
              </form>
            </div>
          </div>
        </aside>
      ) : (
        <button
          ref={miniFabRef}
          type="button"
          onClick={() => setChatHidden(false)}
          aria-label="Tampilkan Info & Chat"
          title="Buka Info & Chat"
          className="fixed right-5 bottom-5 z-50 w-13 h-13 w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          style={{
            background: "linear-gradient(145deg, #4F8BFF 0%, #1D4ED8 100%)",
            boxShadow: "0 10px 26px rgba(37, 99, 235, 0.42), 0 0 0 4px rgba(255,255,255,0.85)",
          }}
        >
          <div className="flex gap-1.5">
            <span className="w-2 h-3 rounded-sm bg-white/95" />
            <span className="w-2 h-3 rounded-sm bg-white/95" />
          </div>
        </button>
      )}
    </div>
  );
}
