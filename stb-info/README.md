# Portal Informasi Akademik & Chatbot Keyword Matching
**Studi Kasus: STIMIK Tunas Bangsa Banjarnegara**

Aplikasi portal informasi akademik berbasis web yang dibangun menggunakan stack **JavaScript** (**React + Vite + Tailwind + GSAP** di frontend dan **Node.js + Express** di backend) dengan metode *rule-based Keyword Matching*.

## Struktur Proyek

```text
yogi-metopen-keyword_matching/
├── frontend/                  # Aplikasi React (Vite)
│   ├── index.html
│   ├── package.json
│   ├── eslint.config.js
│   └── src/
│       ├── App.jsx
│       ├── components/        # Header, Footer, ChatWidget
│       ├── pages/             # PortalPage, CardDetailPage
│       ├── data/              # initialData.js (22+ topik kampus)
│       └── utils/             # matcher.js (Keyword Matching)
└── backend/                   # REST API Node.js (Express)
    ├── package.json
    ├── server.js
    └── matcher.js
```

## Fitur Utama

1. **Portal Informasi Akademik (Single Page)**:
   - 22+ topik informasi kampus STIMIK Tunas Bangsa Banjarnegara.
   - Pencarian instan, filter kategori, tombol **Tanya AI**, dan popover **Detail** mengambang.
2. **Chatbot Keyword Matching (Panel Info & Chat)**:
   - Preprocessing Bahasa Indonesia (*case folding*, hapus tanda baca, tokenisasi, *stopword removal*).
   - Perhitungan skor `Skor(q, i) = |Tq ∩ Ki| / |Ki|`, aturan seri, ambang batas `θ = 0.5`, dan pesan fallback.
   - Panel kanan statik (*sticky*), bisa digeser lebarnya (*resize splitter*), atau disembunyikan menjadi ikon mini di pojok kanan bawah.
   - Animasi GSAP halus (pop-up teks blur ke tajam dan orb bot bergaya Gemini + Siri AI).

## Cara Menjalankan

### 1. Menjalankan Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Buka URL yang tampil di terminal (default `http://localhost:5173`).

### 2. Menjalankan Backend (Node.js + Express)
```bash
cd backend
npm install
npm start
```
Server API berjalan di `http://127.0.0.1:5000`.

## Pengujian & Linting

```bash
cd frontend
npm run lint
npm run build
```

