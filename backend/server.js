import express from "express";
import cors from "cors";
import { matchQuestion } from "./matcher.js";

const app = express();
app.use(cors());
app.use(express.json());

const categories = [
  { id: 1, name: "Profil", slug: "profil", color: "#CCF3D0" },
  { id: 2, name: "Akademik", slug: "akademik", color: "#DFF4FC" },
  { id: 3, name: "Administrasi", slug: "administrasi", color: "#FCEEC5" },
  { id: 4, name: "Keuangan", slug: "keuangan", color: "#FFD9B8" },
  { id: 5, name: "Program Studi", slug: "program-studi", color: "#EBD7FF" },
  { id: 6, name: "Kontak", slug: "kontak", color: "#F9C6DC" },
];

const knowledgeBase = [
  {
    id: 1,
    category_id: 1,
    category_name: "Profil",
    category_slug: "profil",
    title: "Profil Kampus",
    summary: "Informasi umum mengenai STIMIK Tunas Bangsa Banjarnegara.",
    question: "Apa itu STIMIK Tunas Bangsa Banjarnegara?",
    keywords: "profil, kampus, stimik, tunas, bangsa, tentang",
    answer: "STIMIK Tunas Bangsa Banjarnegara merupakan perguruan tinggi bidang teknologi informasi di Banjarnegara.",
    tile_color: "#CCF3D0",
    source_note: "Dokumen Profil Resmi Kampus",
    is_faq: true,
    show_on_home: true,
    status: "active",
    updated_at: "2026-12-09",
  },
  {
    id: 2,
    category_id: 2,
    category_name: "Akademik",
    category_slug: "akademik",
    title: "Pengisian KRS & Perwalian",
    summary: "Panduan jadwal pengisian KRS, batas SKS, dan persetujuan dosen wali.",
    question: "Kapan jadwal pengisian KRS dibuka?",
    keywords: "krs, pengisian, jadwal, kartu, rencana, studi",
    answer: "Pengisian KRS dilakukan mahasiswa aktif melalui sistem akademik sebelum perkuliahan dimulai sesuai jadwal kalender akademik dan persetujuan dosen wali.",
    tile_color: "#DFF4FC",
    source_note: "Panduan Akademik Bagian Akademik",
    is_faq: true,
    show_on_home: true,
    status: "active",
    updated_at: "2026-12-09",
  },
  {
    id: 3,
    category_id: 4,
    category_name: "Keuangan",
    category_slug: "keuangan",
    title: "Biaya Kuliah & SPP",
    summary: "Informasi pembayaran SPP dan biaya perkuliahan.",
    question: "Bagaimana ketentuan pembayaran biaya kuliah dan SPP?",
    keywords: "biaya, kuliah, spp, bayar, pembayaran",
    answer: "Pembayaran biaya kuliah dan SPP dilakukan sesuai jadwal registrasi semester melalui kanal pembayaran resmi kampus.",
    tile_color: "#FFD9B8",
    source_note: "Surat Edaran Bagian Keuangan",
    is_faq: true,
    show_on_home: true,
    status: "active",
    updated_at: "2026-12-09",
  },
  {
    id: 4,
    category_id: 2,
    category_name: "Akademik",
    category_slug: "akademik",
    title: "Skripsi / Tugas Akhir",
    summary: "Syarat pengajuan dan format template skripsi.",
    question: "Bagaimana syarat dan template penulisan skripsi?",
    keywords: "skripsi, tugas, akhir, template, format",
    answer: "Pengajuan skripsi mensyaratkan mahasiswa telah menyelesaikan mata kuliah prasyarat dan memenuhi jumlah SKS minimal.",
    tile_color: "#DFF4FC",
    source_note: "Buku Pedoman Skripsi",
    is_faq: true,
    show_on_home: true,
    status: "active",
    updated_at: "2026-12-09",
  },
];

const chatHistory = [];
const settings = {
  threshold: 0.5,
  fallback_message: "Maaf, informasi yang kamu tanyakan belum tersedia. Silakan hubungi bagian akademik.",
};

app.get("/api/categories", (req, res) => {
  res.json({ categories });
});

app.get("/api/cards", (req, res) => {
  const { category = "", q = "" } = req.query;
  const query = String(q).trim().toLowerCase();
  const cards = knowledgeBase.filter((e) => {
    if (e.status !== "active" || !e.show_on_home) return false;
    if (category && e.category_slug !== category) return false;
    if (query && !e.title.toLowerCase().includes(query) && !e.summary.toLowerCase().includes(query) && !e.keywords.toLowerCase().includes(query)) {
      return false;
    }
    return true;
  });
  res.json({ cards, total: cards.length });
});

app.get("/api/cards/:id", (req, res) => {
  const card = knowledgeBase.find((e) => String(e.id) === req.params.id && e.status === "active");
  if (!card) return res.status(404).json({ error: "Kartu tidak ditemukan" });
  res.json({ card });
});

app.get("/api/faq", (req, res) => {
  res.json({ faq: knowledgeBase.filter((e) => e.status === "active" && e.is_faq) });
});

app.post("/api/chat", (req, res) => {
  const message = String(req.body?.message || "").trim();
  if (!message || message.length > 300) {
    return res.status(400).json({ error: "Pertanyaan harus diisi dengan panjang 1–300 karakter." });
  }
  const result = matchQuestion(message, knowledgeBase, settings.threshold, settings.fallback_message);
  chatHistory.unshift({
    id: Date.now(),
    user_question: message,
    ...result,
    created_at: new Date().toISOString(),
  });
  res.json(result);
});

app.get("/api/history", (req, res) => {
  res.json({ history: chatHistory });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend STB Info berjalan di http://127.0.0.1:${PORT}`);
});

