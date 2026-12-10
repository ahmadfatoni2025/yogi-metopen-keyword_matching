PRD: Chatbot Berbasis Web untuk Layanan Informasi Akademik Mahasiswa
Product Requirements Document · Versi 0.3 · 9 Desember 2026 · Objek: STIMIK Tunas Bangsa Banjarnegara · Teknologi: React, Node.js, MySQL
1. Ringkasan
1.1 Ringkasan produk
Aplikasi web berupa chatbot yang menjawab pertanyaan mahasiswa seputar informasi akademik dan administrasi (KRS, UKT, cuti, ujian, surat keterangan aktif kuliah, dan sejenisnya). Jawaban diambil dari basis pengetahuan yang disusun dari dokumen resmi kampus dan dikelola admin melalui dashboard. Chatbot memakai pendekatan rule-based dengan Keyword Matching, tanpa AI generatif, sehingga jawabannya terkendali dan dapat dipertanggungjawabkan.
Selain chatbot, aplikasi memiliki beranda portal info kampus bergaya Pinterest: kartu informasi tersusun masonry dengan pencarian dan filter kategori. Kartu dan jawaban chatbot berasal dari satu sumber data yang sama. Rancangan tampilannya ada di desain beranda.
Tumpukan teknologi: seluruh aplikasi memakai JavaScript, tanpa kode Python. Tampilan dibangun dengan React (Vite, React Router) dan Tailwind CSS. Server memakai Node.js (Express) dengan REST/JSON dan MySQL. Seluruh isi basis pengetahuan memakai data nyata kampus yang sudah dimiliki pemilik proyek, bukan data contoh atau dummy (bagian 18).
1.2 Masalah yang diselesaikan
• Informasi akademik tersebar di website, papan pengumuman, grup pesan, dan bagian akademik.
• Pertanyaan yang sama diajukan berulang kali kepada bagian akademik atau dosen wali.
• Layanan tatap muka dan pesan terbatas pada jam kerja.
• Chatbot yang ada belum tentu bisa diperbarui admin tanpa mengubah kode.
Konteks di STIMIK Tunas Bangsa. Penelitian Nazilah, Rahmawati, dan Ulkhaq (2024) di kampus yang sama melaporkan masalah serupa: pertanyaan yang sama berulang, petugas tidak selalu berada di ruang layanan, waktu layanan terbatas, dan SIAKAD sulit dibuka. Tingkat kepuasan mahasiswa terhadap pelayanan akademik saat itu 76,62%. Penelitian tersebut membuat chatbot dengan Dialogflow untuk 8 topik (beasiswa, pembayaran, pendaftaran mahasiswa baru, jadwal kuliah, KP, skripsi, KHS, KRS). Produk ini melanjutkannya dengan pendekatan Keyword Matching berbasis web, dashboard admin, dan portal info bergaya kartu.
1.3 Tujuan produk
1.  Mahasiswa mendapat jawaban informasi akademik dalam hitungan detik, kapan saja.
2.  Admin dapat menambah, mengubah, dan menonaktifkan informasi tanpa menyentuh kode.
3.  Sistem tidak mengarang jawaban: jika tidak ada yang cocok, chatbot mengarahkan ke bagian akademik.
4.  Sistem dapat diuji dan dievaluasi sebagai bahan penelitian Metopen (fungsionalitas, kesesuaian jawaban, usability).
1.4 Metrik keberhasilan
Metrik
Cara ukur
Target
Fungsionalitas
Skenario Black Box yang sesuai
100%
Kesesuaian jawaban
Jawaban sesuai dari 50 pertanyaan uji
≥ 80% [sepakati dengan dosen]
Ketepatan fallback
Pertanyaan di luar cakupan yang ditolak dengan benar (10 pertanyaan)
≥ 80% [tetapkan]
Usability
Rata-rata skor SUS
≥ 68
Kecepatan
Waktu respons chat
< 3 detik [tetapkan]
2. Pengguna
Peran
Deskripsi
Kebutuhan utama
Mahasiswa
Mahasiswa aktif STIMIK Tunas Bangsa Banjarnegara, mengakses lewat ponsel atau laptop
Jawaban cepat, bahasa mudah, tanpa login
Admin akademik
Staf yang memegang informasi akademik
Mengelola pertanyaan, jawaban, kata kunci, dan kategori; melihat pertanyaan yang tidak terjawab
Mahasiswa tidak perlu login agar akses mudah. Identitas mahasiswa tidak dikumpulkan.
3. Ruang Lingkup
3.1 Termasuk (in scope)
• Halaman chat untuk mahasiswa, dengan daftar pertanyaan yang sering diajukan (FAQ).
• Pencocokan pertanyaan dengan Keyword Matching dan pesan fallback.
• Dashboard admin: login, kelola basis pengetahuan, kategori, dan riwayat pertanyaan.
• Pencatatan riwayat percakapan tanpa identitas pengguna.
• Antarmuka responsif di browser.
3.2 Tidak termasuk (out of scope)
• AI generatif dan jawaban bebas.
• Konsultasi akademik yang membutuhkan keputusan dosen.
• Login mahasiswa, integrasi data pribadi (nilai, KRS pribadi) dari sistem akademik.
• Aplikasi mobile native dan integrasi WhatsApp atau Telegram.
• Dukungan banyak bahasa (hanya Bahasa Indonesia).
4. Kebutuhan Fungsional
Prioritas memakai MoSCoW: M = Must, S = Should, C = Could.
Kode
Kebutuhan
Prioritas
Kriteria penerimaan
KF-01
Mahasiswa mengirim pertanyaan lewat kolom chat
M
Pesan terkirim dengan tombol Kirim atau Enter, masukan kosong ditolak
KF-02
Sistem menampilkan jawaban dan kategori informasi
M
Jawaban dengan skor tertinggi ≥ θ tampil beserta kategorinya
KF-03
Sistem menampilkan pesan fallback jika tidak ada yang cocok
M
Skor < θ menghasilkan pesan arahan ke bagian akademik, tanpa jawaban karangan
KF-04
Mahasiswa memilih pertanyaan dari daftar FAQ
S
Klik FAQ langsung memunculkan jawabannya
KF-05
Admin login
M
Kredensial benar masuk dashboard, salah ditolak dengan pesan galat
KF-06
Admin menambah, mengubah, menghapus pertanyaan, kata kunci, jawaban, kategori
M
Perubahan tersimpan dan langsung memengaruhi jawaban chatbot
KF-07
Admin mengaktifkan atau menonaktifkan informasi
M
Informasi nonaktif tidak pernah muncul sebagai jawaban
KF-08
Admin melihat riwayat pertanyaan
M
Riwayat memuat pertanyaan, jawaban, skor, status fallback, dan waktu
KF-09
Admin melihat daftar pertanyaan yang tidak terjawab
S
Daftar menampilkan pertanyaan fallback terbanyak agar basis pengetahuan bisa ditambah
KF-10
Admin mengekspor riwayat ke CSV
C
File CSV terunduh dan terbuka di spreadsheet
KF-11
Admin mengatur ambang batas θ
C
Nilai θ tersimpan dan dipakai pada pencocokan berikutnya
Cerita pengguna (user stories)
• Sebagai mahasiswa, saya ingin bertanya "kapan KRS dibuka?" agar tidak perlu mencari di banyak tempat.
• Sebagai mahasiswa, saya ingin tahu kalau chatbot tidak punya jawabannya agar saya menghubungi bagian akademik, bukan percaya jawaban salah.
• Sebagai admin, saya ingin memperbarui jadwal tanpa menunggu programmer.
• Sebagai admin, saya ingin melihat pertanyaan yang gagal dijawab agar saya tahu informasi apa yang harus ditambah.
5. Kebutuhan Nonfungsional
Kode
Kebutuhan
Target
KNF-01
Responsif di ponsel (lebar 360 px) dan laptop
Tidak ada elemen terpotong
KNF-02
Waktu respons chat
< 3 detik
KNF-03
Keamanan kata sandi admin
Disimpan sebagai hash, bukan teks asli
KNF-04
Privasi
Tidak menyimpan nama, NIM, atau data pribadi mahasiswa
KNF-05
Ketersediaan
Dapat diakses selama masa pengujian [tetapkan]
KNF-06
Kemudahan perawatan
Informasi diubah lewat dashboard tanpa mengubah kode
KNF-07
Aksesibilitas dasar
Kontras warna cukup, ukuran huruf terbaca, dapat dipakai dengan keyboard
6. Logika Chatbot
6.1 Alur pemrosesan
1.  Mahasiswa mengirim pertanyaan q (maksimal 300 karakter).
2.  Preprocessing: case folding, pembersihan tanda baca, tokenisasi, penghapusan stopword. Normalisasi atau stemming bersifat opsional.
3.  Untuk setiap entri aktif i, hitung skor:
Skor(q, i) = \frac{|T_q \cap K_i|}{|K_i|}
Keterangan: Tq adalah kata hasil preprocessing dan Ki adalah kata kunci entri.
Langkah 4. Pilih entri dengan skor tertinggi. Jika seri, pilih yang jumlah kata kunci cocoknya lebih banyak.
Langkah 5. Jika skor tertinggi ≥ θ, tampilkan jawaban. Jika tidak, tampilkan pesan fallback.
Langkah 6. Simpan pertanyaan, jawaban, skor, dan status ke riwayat.
Nilai awal θ = 0,5 [sesuaikan lewat uji coba prototipe].
6.2 Pesan fallback
"Maaf, informasi yang kamu tanyakan belum tersedia. Silakan hubungi bagian akademik." [tambahkan kontak resmi kampus]
6.3 Contoh
Pertanyaan "Kapan jadwal pengisian KRS dibuka?" menjadi {jadwal, pengisian, krs, dibuka}. Entri KRS memiliki kata kunci {krs, pengisian, jadwal}, sehingga skor = 3/3 = 1,0 dan jawabannya ditampilkan.
7. Arsitektur dan Teknologi
Lapisan
Teknologi
Catatan
Frontend
React (Vite), React Router, Tailwind CSS
SPA: beranda kartu, chat mengambang, dashboard admin
Backend
Node.js dengan Express (REST/JSON), JavaScript ES modules
Endpoint kartu dan chat, Keyword Matching, autentikasi admin
Database
MySQL, diakses dengan mysql2
Basis pengetahuan, kategori, riwayat, admin, pengaturan
Pustaka teks
Implementasi sendiri dalam JavaScript
Stopword dan pembersihan teks Bahasa Indonesia; stemming opsional
Server produksi
Nginx menyajikan hasil npm run build dan meneruskan /api ke proses Node.js (systemd atau PM2)
VPS atau hosting kampus [tetapkan]; pengembangan lokal di Linux
Pengujian
Vitest dan Supertest (backend), Vitest dan Testing Library (frontend), Black Box manual, 50 pertanyaan uji, SUS
Sesuai rencana Metopen
Arsitektur: browser (aplikasi React) → Express (REST/JSON) → MySQL. Komponen React memanggil /api/... lewat fetch. Saat pengembangan, Vite meneruskan /api ke Express di port 5000, sehingga tidak perlu pengaturan CORS khusus.
8. Model Data
8.1 ERD
Satu tabel knowledge_base melayani dua kebutuhan: menjadi kartu di beranda dan menjadi jawaban chatbot, sehingga admin cukup mengisi satu kali. Kolom lengkap ada di kamus data berikut.
8.2 Kamus Data
Tabel
Kolom
Tipe
Keterangan
admins
id
INT, PK, auto increment


username
VARCHAR(50), unik
Nama login

password_hash
VARCHAR(255)
Hasil hash, bukan kata sandi asli

display_name
VARCHAR(100)
Nama tampilan

last_login_at
DATETIME, boleh kosong


created_at
DATETIME

categories
id
INT, PK


name
VARCHAR(100), unik
Contoh: Akademik, Administrasi, Keuangan, Program Studi, Kontak

slug
VARCHAR(100), unik
Untuk filter di URL

color
CHAR(7)
Warna kartu bawaan, misalnya #DCEBB8

sort_order
INT
Urutan chip kategori
knowledge_base
id
INT, PK


category_id
INT, FK ke categories


title
VARCHAR(150)
Judul kartu

summary
VARCHAR(200)
Teks pendek di kartu

question
VARCHAR(255)
Pertanyaan baku untuk chatbot

keywords
VARCHAR(255)
Kata kunci huruf kecil dipisah koma

answer
TEXT
Jawaban chatbot dan isi detail kartu

tile_color
CHAR(7), boleh kosong
Kosong berarti pakai warna kategori

tile_height
ENUM('s','m','l')
Tinggi kartu di grid

source_note
VARCHAR(255), boleh kosong
Sumber dokumen resmi

is_faq
TINYINT(1)
Tampil sebagai pertanyaan cepat di chat

show_on_home
TINYINT(1)
Tampil sebagai kartu di beranda

sort_order
INT
Urutan kartu

status
ENUM('aktif','nonaktif')
Nonaktif tidak dijawab dan tidak tampil

created_by, updated_by
INT, FK ke admins


created_at, updated_at
DATETIME

chat_history
id
BIGINT, PK


session_id
CHAR(32)
Acak, tanpa identitas mahasiswa

user_question
VARCHAR(300)


matched_entry_id
INT, FK, boleh kosong
Kosong saat fallback

score
DECIMAL(4,3)
Skor Keyword Matching

is_fallback
TINYINT(1)


bot_answer
TEXT


response_ms
INT
Waktu respons

created_at
DATETIME

audit_logs
id
BIGINT, PK


admin_id
INT, FK


action
ENUM('login','create','update','delete')


entity, entity_id
VARCHAR(50), INT
Data yang diubah

created_at
DATETIME

settings
setting_key
VARCHAR(50), PK
Contoh: threshold, fallback_message, contact_phone

setting_value
VARCHAR(255)


updated_at
DATETIME

Relasi: categories 1–N knowledge_base; admins 1–N knowledge_base (pembuat dan pengubah); knowledge_base 1–N chat_history (boleh kosong); admins 1–N audit_logs. Tabel settings berdiri sendiri.
8.3 Skema SQL (MySQL)
CREATE TABLE admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  last_login_at DATETIME NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  color CHAR(7) NOT NULL DEFAULT '#DCEBB8',
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE knowledge_base (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  summary VARCHAR(200) NOT NULL,
  question VARCHAR(255) NOT NULL,
  keywords VARCHAR(255) NOT NULL,
  answer TEXT NOT NULL,
  tile_color CHAR(7) NULL,
  tile_height ENUM('s','m','l') NOT NULL DEFAULT 'm',
  source_note VARCHAR(255) NULL,
  is_faq TINYINT(1) NOT NULL DEFAULT 0,
  show_on_home TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  status ENUM('aktif','nonaktif') NOT NULL DEFAULT 'aktif',
  created_by INT NOT NULL,
  updated_by INT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (created_by) REFERENCES admins(id),
  FOREIGN KEY (updated_by) REFERENCES admins(id),
  INDEX idx_status (status)
);

CREATE TABLE chat_history (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  session_id CHAR(32) NOT NULL,
  user_question VARCHAR(300) NOT NULL,
  matched_entry_id INT NULL,
  score DECIMAL(4,3) NOT NULL DEFAULT 0,
  is_fallback TINYINT(1) NOT NULL DEFAULT 0,
  bot_answer TEXT NOT NULL,
  response_ms INT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (matched_entry_id) REFERENCES knowledge_base(id) ON DELETE SET NULL,
  INDEX idx_created (created_at)
);

CREATE TABLE audit_logs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  admin_id INT NOT NULL,
  action ENUM('login','create','update','delete') NOT NULL,
  entity VARCHAR(50) NULL,
  entity_id INT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_id) REFERENCES admins(id)
);

CREATE TABLE settings (
  setting_key VARCHAR(50) PRIMARY KEY,
  setting_value VARCHAR(255) NOT NULL,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
9. Antarmuka dan Endpoint
9.1 Halaman
Halaman
Isi
Chat mahasiswa (/)
Kolom chat, balasan chatbot dengan label kategori, tombol FAQ, indikator mengetik
Login admin (/admin/login)
Form username dan kata sandi
Dashboard (/admin)
Ringkasan: jumlah pertanyaan, jumlah fallback, entri aktif
Basis pengetahuan (/admin/knowledge)
Tabel, pencarian, tambah, ubah, hapus, aktif/nonaktif
Kategori (/admin/categories)
Kelola kategori
Riwayat (/admin/history)
Daftar percakapan, filter fallback, ekspor CSV
9.2 Endpoint
Metode
Path
Fungsi
Akses
POST
/api/chat
Kirim pertanyaan, terima jawaban, kategori, skor, status fallback
Publik
GET
/api/faq
Daftar FAQ aktif
Publik
POST
/admin/login
Autentikasi admin
Publik
POST
/admin/logout
Keluar
Admin
GET, POST, PUT, DELETE
/admin/api/knowledge
CRUD basis pengetahuan
Admin
GET, POST, PUT, DELETE
/admin/api/categories
CRUD kategori
Admin
GET
/admin/api/history
Riwayat, mendukung filter dan ekspor
Admin
Contoh respons POST /api/chat:
{
  "answer": "...",
  "category": "Akademik",
  "score": 1.0,
  "fallback": false
}
10. Keamanan dan Privasi
• Kata sandi admin di-hash dengan bcrypt, tidak pernah disimpan sebagai teks asli.
• Semua query memakai parameter (prepared statement) untuk mencegah SQL injection.
• Keluaran di-escape untuk mencegah XSS. Jawaban dari admin dianggap teks biasa.
• Formulir admin dilindungi token CSRF dan sesi memakai cookie aman.
• Batas panjang pertanyaan 300 karakter dan pembatasan laju (rate limit) pada /api/chat.
• Riwayat hanya menyimpan session_id acak, bukan identitas mahasiswa.
• Akun admin awal dibuat lewat skrip, kata sandi bawaan tidak boleh dipakai di produksi.
11. Rencana Pengujian
Jenis
Isi
Alat
Black Box
11 skenario (chat, fallback, masukan kosong, login, CRUD, riwayat)
Tabel pengujian manual
Kesesuaian jawaban
50 pertanyaan: 30 baku, 10 variasi kalimat, 10 di luar cakupan
Tabel pengujian dan rumus persentase
Usability
Kuesioner SUS pada [jumlah] mahasiswa
Formulir daring
Uji beban ringan
Beberapa pengguna bersamaan, waktu respons
Pengujian manual atau skrip sederhana
12. Rencana Pengembangan (Prototype)
Tahap
Hasil
Waktu
1. Pengumpulan kebutuhan dan data
Dokumen akademik terkumpul, 30–50 entri awal basis pengetahuan
Bulan 1
2. Desain
ERD, use case, activity diagram, mockup
Bulan 2
3. Prototipe 1
Chat, Keyword Matching, basis data, CRUD admin
Bulan 2–3
4. Uji pengguna dan perbaikan
Masukan mahasiswa, penyetelan θ dan kata kunci
Bulan 3
5. Pengujian akhir
Black Box, 50 pertanyaan, SUS
Bulan 3–4
6. Laporan
Hasil dan analisis
Bulan 4
13. Risiko dan Mitigasi
Risiko
Dampak
Mitigasi
Mahasiswa salah ketik atau memakai kata tidak baku
Jawaban gagal ditemukan
Tambah variasi kata kunci, uji 10 pertanyaan variasi, pertimbangkan normalisasi
Informasi kedaluwarsa
Jawaban salah
Admin memperbarui lewat dashboard, tambahkan tanggal pembaruan
Dokumen resmi kampus sulit diakses
Basis pengetahuan tidak lengkap
Wawancara bagian akademik, mulai dari topik yang dokumennya tersedia
Pertanyaan ambigu cocok ke banyak entri
Jawaban keliru
Aturan seri, ambang batas θ, tampilkan kategori agar mahasiswa bisa menilai
Responden SUS sedikit
Hasil kurang kuat
Targetkan minimal 10 responden, laporkan sebagai keterbatasan
14. Asumsi dan Pertanyaan Terbuka
1.  Apakah dokumen akademik kampus boleh dipakai sebagai sumber basis pengetahuan?
2.  Di mana sistem dihosting selama pengujian (lokal, VPS, atau server kampus)?
3.  Berapa jumlah responden SUS dan bagaimana cara merekrutnya?
4.  Siapa admin yang memelihara basis pengetahuan setelah penelitian?
5.  Apakah perlu stemming, atau Keyword Matching dasar sudah cukup pada uji coba awal?
6.  Nilai akhir θ dan target kesesuaian jawaban disepakati dengan dosen pembimbing.
Catatan kebaruan. Chatbot pelayanan akademik berbasis Dialogflow sudah pernah diteliti di STIMIK Tunas Bangsa (Nazilah dkk., 2024). Proposal Metopen perlu mengutipnya dan menyebut perbedaannya: berbasis web dengan dashboard admin, Keyword Matching tanpa layanan cloud, serta evaluasi 50 pertanyaan uji dan SUS. Pernyataan "belum tersedia media tanya-jawab otomatis" di Metopen sebaiknya diubah.
15. Portal Info Kampus (Tampilan Pinterest)
15.1 Kebutuhan tambahan
Kode
Kebutuhan
Prioritas
Kriteria penerimaan
KF-12
Beranda menampilkan kartu informasi bergaya masonry
M
Hanya entri aktif dengan show_on_home = 1, urut sort_order
KF-13
Filter kategori lewat chip
M
Klik chip memuat kartu kategori itu, URL berubah ke ?kategori=<slug>
KF-14
Pencarian kartu
M
Mencari di judul, ringkasan, dan kata kunci; hasil tampil < 1 detik
KF-15
Detail kartu
M
Klik kartu membuka modal berisi jawaban lengkap, kategori, sumber, tanggal pembaruan
KF-16
Muat bertahap
S
24 kartu per halaman, tombol "Muat lebih banyak" atau infinite scroll
KF-17
Chat mengambang
M
Tombol di kanan bawah membuka panel chat di semua halaman
KF-18
Tombol "Tanya chatbot tentang ini" di detail kartu
C
Mengisi pertanyaan awal dengan judul kartu
KF-19
Admin mengatur warna, tinggi, dan urutan kartu
S
Perubahan terlihat di beranda setelah disimpan
15.2 Aturan tampilan
Elemen
Aturan
Grid
Tailwind: columns-2 md:columns-3 xl:columns-4 gap-4 pada pembungkus, dan break-inside-avoid pada tiap kartu (2 kolom di ponsel, 3 kolom ≥ 768 px, 4 kolom ≥ 1280 px)
Kartu
Sudut membulat 20 px, batas tipis, tanpa bayangan; break-inside: avoid
Blok warna
Tinggi menurut tile_height: s = 120 px, m = 180 px, l = 240 px; warna dari tile_color, kosong berarti warna kategori
Palet blok
#DCEBB8, #FDE9A9, #F9C9C0, #C9E4F2, #E4D9F5, #FFD9B8 dengan teks #1C1917
Aksen
Hijau #3F6212 untuk tombol utama dan tautan, hitam #1C1917 untuk menu aktif
Font
Inter (400, 600, 800) dengan cadangan system-ui
Navigasi
Logo "STB Info", menu Beranda, Akademik, Program Studi, kolom pencarian besar, tombol "Tanya Chatbot"
Aksesibilitas
Tombol dan tautan asli, aria-label pada kolom cari, target sentuh ≥ 44 px, kontras teks ≥ 4,5:1
Tanpa foto
Kartu berupa teks di atas blok warna; foto kampus opsional di tahap berikutnya
15.3 Rute halaman
Rute
Isi
/
Beranda, mendukung ?kategori= dan ?q=
/kartu/<id>
Beranda dengan modal detail kartu terbuka (bisa dibagikan)
/admin/...
Dashboard admin (bagian 9)
16. Spesifikasi API
Semua respons JSON. Galat memakai format {"error": "pesan singkat"} dengan kode HTTP yang sesuai (400, 401, 404, 429).
Metode
Path
Parameter
Respons
GET
/api/categories

[{id, name, slug, color}]
GET
/api/cards
kategori, q, page (1), limit (24, maks 48)
{items:[{id, title, summary, category, tile_color, tile_height}], page, has_more}
GET
/api/cards/<id>

{id, title, answer, category, source_note, updated_at}
GET
/api/faq

[{id, question}]
POST
/api/chat
body {message, session_id}
{answer, category, score, fallback, entry_id}
Aturan /api/chat: message wajib, 1–300 karakter, selain itu 400. Maksimal 30 permintaan per menit per IP, selebihnya 429. session_id dibuat di sisi client (UUID tanpa tanda hubung) dan disimpan di sessionStorage.
17. Struktur Proyek dan Konfigurasi
17.1 Struktur folder
stb-info/
  backend/
    package.json
    .env.example
    db/schema.sql           # skema bagian 8.3
    src/
      server.js             # aplikasi Express
      config.js             # membaca .env
      db.js                 # kolam koneksi mysql2
      core/
        matcher.js          # preprocessing dan Keyword Matching
        stopwords.js
      routes/
        public.js           # /api/cards, /api/categories, /api/faq
        chat.js             # /api/chat
        admin.js            # login, CRUD, riwayat, ekspor CSV
      middleware/
        auth.js             # sesi admin
        csrf.js
        rateLimit.js
      models/               # akses data MySQL
    scripts/
      import-data.js        # impor data nyata dari data/knowledge_base.csv
      create-admin.js
    tests/
      matcher.test.js
      api.test.js
  frontend/
    index.html
    package.json
    vite.config.js          # proxy /api ke http://localhost:5000
    src/
      main.jsx
      App.jsx               # React Router
      index.css             # Tailwind
      api/client.js         # pembungkus fetch
      hooks/
        useCards.js
        useChat.js
      components/
        NavBar.jsx
        CategoryChips.jsx
        CardGrid.jsx
        InfoCard.jsx
        CardModal.jsx
        ChatWidget.jsx
      pages/
        HomePage.jsx
      admin/
        AdminLogin.jsx
        Dashboard.jsx
        KnowledgeList.jsx
        KnowledgeForm.jsx
        Categories.jsx
        History.jsx
  data/
    knowledge_base.csv      # data nyata kampus, diisi pemilik proyek
  README.md
17.2 Variabel lingkungan (.env.example)
# backend/.env.example
NODE_ENV=development
PORT=5000
SESSION_SECRET=ganti-dengan-string-acak
DB_HOST=localhost
DB_PORT=3306
DB_NAME=stb_info
DB_USER=stb_user
DB_PASSWORD=ganti-ini
MATCH_THRESHOLD=0.5
FALLBACK_MESSAGE=Maaf, informasi yang kamu tanyakan belum tersedia. Silakan hubungi bagian akademik.

# frontend/.env.example
VITE_API_BASE=/api
17.3 Dependensi
Backend (Node.js LTS): express, mysql2, dotenv, express-session, bcrypt, helmet, express-rate-limit, csv-parse (untuk impor data), vitest, supertest. Token CSRF dibuat sendiri, disimpan di sesi, dan dikirim lewat header X-CSRF-Token.
Frontend (Node.js LTS): react, react-dom, react-router-dom, vite, tailwindcss, vitest, @testing-library/react.
17.4 Contoh fungsi inti
import { STOPWORDS } from './stopwords.js';

export function preprocess(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  return new Set(cleaned.split(/\s+/).filter((t) => t && !STOPWORDS.has(t)));
}

export function bestMatch(question, entries, threshold) {
  const tokens = preprocess(question);
  let best = null;
  let bestScore = 0;
  let bestHits = 0;
  for (const e of entries) { // hanya entri aktif
    const kw = new Set(e.keywords.split(',').map((k) => k.trim()).filter(Boolean));
    if (kw.size === 0) continue;
    let hits = 0;
    for (const k of kw) if (tokens.has(k)) hits += 1;
    const score = hits / kw.size;
    if (score > bestScore || (score === bestScore && hits > bestHits)) {
      best = e;
      bestScore = score;
      bestHits = hits;
    }
  }
  if (best && bestScore >= threshold) return { entry: best, score: bestScore };
  return { entry: null, score: bestScore };
}
Daftar awal stopword: yang, di, ke, dari, untuk, apa, bagaimana, kapan, dimana, saya, aku, kamu, dong, ya, nih, dan, atau, dengan, adalah, itu, ini, bisa, cara, mau, ingin, tolong, mohon.
18. Data Nyata Kampus
Aturan data: aplikasi ini tidak memakai data contoh atau dummy. Seluruh isi basis pengetahuan berasal dari data resmi STIMIK Tunas Bangsa yang sudah dimiliki pemilik proyek, dimasukkan lewat berkas data/knowledge_base.csv. Developer dan alat AI dilarang membuat atau mengarang isi jawaban.
18.1 Sumber data
Sumber
Isi
Keterangan
BAAK STIMIK Tunas Bangsa
Prosedur dan jadwal layanan akademik
Sumber utama. Penelitian Nazilah dkk. (2024) juga memakai wawancara dengan Kepala BAAK
Situs resmi kampus (stb.ac.id)
Profil, pendaftaran, template skripsi, pengumuman
Cek halaman terbaru sebelum impor
Dokumen akademik kampus
Kalender akademik, pedoman akademik, aturan KRS, cuti, ujian
Tulis nama dokumen dan tahunnya di kolom source_note
Kontak resmi
Sokayasa, Jl. Kalisemi, Parakancanggah, Banjarnegara 53412; telepon (0286) 5985903; stb.ac.id
Data publik dari direktori web, cocokkan dengan situs resmi
18.2 Format berkas data/knowledge_base.csv
UTF-8, satu baris per entri, kolom bernilai koma ditulis dalam tanda kutip ganda. Kolom:
category,title,summary,question,keywords,answer,source_note,is_faq,show_on_home,tile_height,sort_order,status
Aturan: keywords berupa kata huruf kecil dipisah koma; is_faq dan show_on_home bernilai 0 atau 1; tile_height bernilai s, m, atau l; status bernilai aktif atau nonaktif; summary maksimal 200 karakter. Skrip impor menolak baris dengan kolom wajib kosong atau teks seperti [isi, TODO, dan lorem, lalu melaporkan jumlah baris yang diimpor dan ditolak.
18.3 Topik yang harus tercakup
Topik
Kategori
Sumber data
Keterangan
Profil kampus
Profil
Situs resmi

Program studi Informatika dan Sistem Informasi
Program Studi
Situs resmi, BAAK
Kurikulum dan akreditasi
Pendaftaran mahasiswa baru
Administrasi
Situs resmi, BAAK
Satu dari 8 topik penelitian 2024
Beasiswa
Keuangan
BAAK, situs resmi
Satu dari 8 topik penelitian 2024
Pembayaran
Keuangan
BAAK
Satu dari 8 topik penelitian 2024
Jadwal kuliah
Akademik
BAAK
Satu dari 8 topik penelitian 2024
KRS
Akademik
BAAK, pedoman akademik
Satu dari 8 topik penelitian 2024
KHS dan nilai
Akademik
BAAK
Satu dari 8 topik penelitian 2024
KP atau KKL
Akademik
BAAK, pedoman
Pakai istilah yang dipakai kampus
Skripsi
Akademik
Template di stb.ac.id, BAAK
Satu dari 8 topik penelitian 2024
Kalender akademik
Akademik
Dokumen akademik

Cuti kuliah
Administrasi
Pedoman akademik

Surat aktif kuliah
Administrasi
BAAK

Kontak dan lokasi
Kontak
Situs resmi
Alamat, telepon, situs
19. Urutan Pengerjaan untuk Vibe Coding
Kerjakan berurutan. Setelah tiap langkah, jalankan aplikasi dan uji sebelum lanjut. Tempel PRD ini (atau bagian yang disebut) sebagai konteks, lalu pakai perintah berikut.
Langkah 1. Kerangka proyek dan database
Buat monorepo stb-info dengan folder backend (Node.js + Express + mysql2, JavaScript ES modules) dan frontend (React + Vite + Tailwind CSS) mengikuti PRD bagian 17.1. Jangan memakai Python. Backend: muat .env dengan dotenv (bagian 17.2), buat kolam koneksi MySQL di src/db.js, buat db/schema.sql dari PRD bagian 8.3, dan skrip scripts/create-admin.js yang menerima username dan kata sandi dari terminal lalu menyimpan hash bcrypt. Frontend: buat dengan Vite template React, pasang tailwindcss dan react-router-dom, atur proxy /api ke http://localhost:5000 di vite.config.js. Jangan menulis kata sandi bawaan di kode.
Langkah 2. Impor data nyata kampus
Buat backend/scripts/import-data.js (Node.js, paket csv-parse) yang membaca data/knowledge_base.csv (format PRD bagian 18.2) dan memasukkannya ke tabel categories dan knowledge_base dengan query berparameter. Dilarang membuat data contoh, data dummy, atau mengarang isi jawaban. Jika berkas tidak ada, berhenti dengan pesan yang jelas. Tolak baris dengan kolom wajib kosong atau teks seperti [isi, TODO, dan lorem, lalu tampilkan jumlah baris yang diimpor dan ditolak beserta alasannya. Skrip harus aman dijalankan ulang: perbarui entri dengan title yang sama, jangan menggandakan.
Langkah 3. Mesin pencocokan
Buat backend/src/core/matcher.js dan backend/src/core/stopwords.js mengikuti PRD bagian 6 dan 17.4 (fungsi preprocess dan bestMatch). Tambahkan tests/matcher.test.js dengan Vitest, minimal 10 kasus: pertanyaan baku, variasi kalimat, huruf besar dan tanda baca, pertanyaan kosong, pertanyaan di luar cakupan (harus fallback), dan kasus seri. Jalankan tes sampai lulus.
Langkah 4. API publik
Di backend Express, buat endpoint pada PRD bagian 16: /api/categories, /api/cards, /api/cards/:id, /api/faq, dan /api/chat. Pakai mysql2 dengan placeholder ?, validasi panjang pesan 1 sampai 300 karakter, batasi 30 permintaan per menit per IP dengan express-rate-limit, pasang helmet, dan simpan setiap chat ke chat_history beserta skor, is_fallback, dan response_ms. Hanya entri berstatus aktif yang boleh dijawab atau ditampilkan. Tidak perlu CORS karena Vite memakai proxy. Tambahkan tests/api.test.js dengan Vitest dan Supertest.
Langkah 5. Beranda bergaya Pinterest
Di frontend, buat beranda sesuai PRD bagian 15 dan desain di https://claude.ai/artifact/GvJCJB2YGiuKT9RtPacvE8. Buat komponen NavBar, CategoryChips, CardGrid, InfoCard, dan CardModal, hook useCards, serta halaman HomePage dengan React Router untuk rute / dan /kartu/:id (membuka modal detail). Ambil data dari /api/categories dan /api/cards (parameter kategori, q, page). Pakai Tailwind untuk grid masonry (columns-2 md:columns-3 xl:columns-4), tombol Muat lebih banyak, serta keadaan memuat, kosong, dan galat. Pakai elemen button dan a asli, aria-label pada kolom cari, dan pastikan responsif di lebar 360 px. Tulis tes Vitest untuk CardGrid dan CategoryChips.
Langkah 6. Widget chat
Buat komponen ChatWidget (tombol mengambang di kanan bawah) dan hook useChat di frontend (PRD KF-01 sampai KF-04 dan KF-17). Panel menampilkan pertanyaan cepat dari /api/faq, mengirim pesan ke /api/chat, menampilkan jawaban dengan label kategori, indikator mengetik, dan pesan fallback dari server. Simpan session_id (UUID tanpa tanda hubung) di sessionStorage. Tampilkan semua teks sebagai teks biasa, jangan pakai dangerouslySetInnerHTML. Tambahkan tombol Tanya chatbot tentang ini di CardModal.
Langkah 7. Dashboard admin
Buat area admin sesuai PRD bagian 9 dan 10. Backend Express: login dengan express-session (cookie httpOnly, sameSite lax, secure di produksi) dan bcrypt, token CSRF di sesi yang diambil lewat /admin/api/csrf dan diperiksa dari header X-CSRF-Token, CRUD knowledge_base dan categories, riwayat dengan filter fallback, daftar pertanyaan tak terjawab, ekspor CSV, pengaturan ambang batas, dan catatan ke audit_logs. Frontend: rute /admin/* di React Router dengan ProtectedRoute, halaman AdminLogin, Dashboard, KnowledgeList, KnowledgeForm (warna, tinggi, urutan, status), Categories, dan History, memakai Tailwind. Semua fetch admin memakai credentials: 'include' dan menyertakan token CSRF.
Langkah 8. Pengamanan dan penyelesaian
Periksa PRD bagian 10: hash bcrypt, query berparameter, escape keluaran, CSRF, cookie sesi aman, dan rate limit. Jalankan vitest di backend dan frontend, lalu perbaiki yang gagal. Siapkan build produksi (npm run build) dan contoh konfigurasi Nginx yang menyajikan frontend/dist serta meneruskan /api ke proses Node.js (contoh unit systemd). Tulis README untuk Linux (Fedora): paket yang dibutuhkan (Node.js, MySQL), .env, schema, impor data, membuat admin, serta cara menjalankan backend dan frontend.
20. Definisi Selesai (Definition of Done)
[ ] Semua kebutuhan Must (KF-01 sampai KF-03, KF-05 sampai KF-08, KF-12 sampai KF-15, KF-17) berfungsi.
[ ] 11 skenario Black Box lulus (bagian 11).
[ ] 50 pertanyaan uji sudah disusun dengan jawaban acuan dari dokumen resmi.
[ ] Basis pengetahuan berisi data nyata kampus dari data/knowledge_base.csv, tanpa data contoh dan tanpa teks [isi].
[ ] Tidak ada kata sandi atau kunci rahasia di repositori.
[ ] Beranda dan chat berfungsi di ponsel 360 px dan laptop.
[ ] README menjelaskan instalasi dari nol.