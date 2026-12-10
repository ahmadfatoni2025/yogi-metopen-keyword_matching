# Portal Informasi Akademik & Chatbot Keyword Matching
**Studi Kasus: STIMIK Tunas Bangsa Banjarnegara**

Aplikasi portal informasi akademik berbasis web yang menggabungkan:
1. **Portal Informasi (Masonry Grid)**: Pencarian, filter kategori dengan parameter URL, pagination 24 kartu/halaman, dan halaman detail kartu.
2. **Chatbot Layanan Informasi Akademik**: Menggunakan metode *rule-based Keyword Matching* (`Skor(q, i) = |Tq ∩ Ki| / |Ki|`) dengan preprocessing (case folding, hapus tanda baca, tokenisasi, stopword removal), ambang batas `θ` (default `0.5`), dan pesan fallback terkelola.
3. **Dashboard Admin (Bootstrap 5)**: Autentikasi admin, CRUD basis pengetahuan & kategori, riwayat percakapan, daftar pertanyaan fallback, ekspor CSV, pengaturan threshold/fallback, dan audit log.

## Instalasi

```bash
cd stb-info
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

## Konfigurasi Database

### Menggunakan MySQL (Produksi / Default)
1. Buat database dan jalankan `db/schema.sql` serta `db/seed.sql`, atau atur `.env` lalu jalankan:
```bash
flask init-db
flask create-admin
```

### Menggunakan SQLite (Pengembangan Lokal Cepat)
Atur di `.env`:
```env
DB_BACKEND=sqlite
SQLITE_PATH=stb_info.db
```
Lalu jalankan:
```bash
flask init-db
flask create-admin
```

## Menjalankan Aplikasi

```bash
flask run
```
Akses portal publik di `http://127.0.0.1:5000` dan dashboard admin di `http://127.0.0.1:5000/admin/login`.

## Menjalankan Pengujian

```bash
pytest -v
```

## Deployment (Produksi)
Gunakan Gunicorn + Nginx dengan `FLASK_ENV=production` dan `SECRET_KEY` yang kuat pada environment variable:
```bash
gunicorn -w 4 -b 127.0.0.1:8000 "app:app"
```

# yogi-metopen-keyword_matching
# yogi-metopen-keyword_matching
