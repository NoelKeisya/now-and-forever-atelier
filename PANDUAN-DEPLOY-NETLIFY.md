# Panduan Deploy ke Netlify — NG Production

Project ini adalah **Next.js App Router**, dan sudah saya siapkan agar bisa langsung di-deploy
ke Netlify (Netlify punya Next.js Runtime resmi, jadi API routes, middleware, dan semua fitur
booking/admin tetap jalan — tidak perlu diubah jadi HTML statis).

Yang sudah saya tambahkan ke project:
- `netlify.toml` — konfigurasi build (`npm run build`, publish `.next`, plugin `@netlify/plugin-nextjs`)
- `@netlify/plugin-nextjs` di `devDependencies` (package.json)

## 1. Lengkapi aset media (wajib sebelum deploy)

Folder berikut masih kosong (cuma ada `.gitkeep`), isi dulu sebelum build:
- `public/videos/` → video hero background
- `public/images/portfolio/` → foto-foto portfolio
- `public/images/testimonials/` → foto testimoni klien

## 2. Siapkan Supabase

1. Buat project baru di [supabase.com](https://supabase.com).
2. Buka **SQL Editor**, jalankan seluruh isi file `supabase/schema.sql`.
3. Ambil **Project URL** dan **anon public key** dari **Project Settings → API**.

## 3. Upload project ke GitHub

Netlify deploy paling gampang lewat GitHub repo:

```bash
cd production-house
git init
git add .
git commit -m "Initial commit - NG Production website"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

(Ganti `USERNAME/NAMA-REPO` dengan repo GitHub kamu sendiri. Buat repo baru dulu di github.com kalau belum ada.)

## 4. Deploy di Netlify

1. Login ke [app.netlify.com](https://app.netlify.com)
2. **Add new site → Import an existing project**
3. Pilih GitHub, lalu pilih repo yang barusan di-push
4. Build settings biasanya otomatis kebaca dari `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Sebelum klik Deploy, buka **Environment variables** dan tambahkan:

   | Key | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase kamu |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key Supabase kamu |
   | `NEXT_PUBLIC_WHATSAPP_NUMBER` | nomor WA format internasional, mis. `62812xxxxxxx` |
   | `NEXT_PUBLIC_SITE_NAME` | `NG Production` |

6. Klik **Deploy site**.

## 5. Setelah deploy

- Netlify akan kasih domain gratis seperti `nama-acak.netlify.app` — bisa diganti nama di **Site settings → Domain management**, atau hubungkan domain sendiri.
- Setiap kali kamu `git push` ke branch `main`, Netlify otomatis build & deploy ulang.

## Alternatif: deploy tanpa GitHub (drag & drop)

Kalau tidak mau pakai Git, bisa juga lewat Netlify CLI dari komputer kamu sendiri:

```bash
npm install -g netlify-cli
cd production-house
npm install
netlify login
netlify init
netlify deploy --prod
```

CLI akan menuntun proses hubungkan ke akun Netlify dan set environment variables.

## Kalau ingin coba lokal dulu sebelum deploy

```bash
npm install
cp .env.local.example .env.local
# isi .env.local dengan kredensial Supabase kamu
npm run dev
```

Buka `http://localhost:3000`.
