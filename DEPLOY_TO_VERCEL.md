# Panduan Deployment ke Vercel

Website CV Duta Engineering sudah siap untuk deploy ke Vercel! Berikut adalah panduan langkah demi langkah.

## ✅ Perbaikan yang Sudah Dilakukan

### 1. Package.json
- ✅ Script build diperbaiki: `prisma generate && next build`
- ✅ Script start diperbaiki: `next start`
- ✅ Added `postinstall` script untuk Prisma generate otomatis

### 2. Next Config
- ✅ Removed `output: "standalone"` (tidak diperlukan di Vercel)
- ✅ React strict mode di-enable
- ✅ Image optimization dikonfigurasi
- ✅ TypeScript errors tidak di-ignore

### 3. TypeScript Config
- ✅ Folder `skills` dan `examples` diexclude dari TypeScript

### 4. Vercel Config
- ✅ Created `.vercelignore` untuk mengabaikan folder yang tidak diperlukan

## 📋 Langkah Deployment ke Vercel

### Step 1: Persiapan Git Repository

1. Push project ke GitHub/GitLab/Bitbucket
2. Pastikan file-file penting sudah ter-commit:
   ```
   git init
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

### Step 2: Deploy ke Vercel

#### Cara 1: Via Vercel Dashboard (Recommended)

1. Buka [vercel.com](https://vercel.com)
2. Login dengan GitHub/GitLab/Bitbucket account
3. Click **"Add New..."** → **"Project"**
4. Import repository `my-project`
5. Configure project:

   **Framework Preset:**
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

   **Environment Variables:**
   - `DATABASE_URL` = `file:./prisma/dev.db` (untuk development)
   - `NEXTAUTH_SECRET` = generate secret key baru
   - `NEXTAUTH_URL` = domain website Anda
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = (opsional) GA4 Measurement ID

6. Click **"Deploy"**

#### Cara 2: Via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login ke Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Ikuti instruksi di command line

### Step 3: Konfigurasi Domain (Opsional)

1. Buka project dashboard di Vercel
2. Click **"Settings"** → **"Domains"**
3. Tambahkan domain custom (misal: `dutaengineering.com`)
4. Ikuti instruksi DNS setup:
   - A Record: `76.76.21.21`
   - CNAME: `cname.vercel-dns.com`

## 🔧 Konfigurasi Environment Variables

### Required Variables:

```env
DATABASE_URL=file:./prisma/dev.db
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=https://your-domain.vercel.app
```

### Optional Variables:

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Generate NEXTAUTH_SECRET:

```bash
# Linux/Mac
openssl rand -base64 32

# Windows PowerShell
New-Object Byte[] 32 | % {[Convert]::ToBase64String($_)}
```

## 📊 Database di Vercel

Untuk production, database SQLite tidak direkomendasikan. Gunakan salah satu opsi ini:

### Opsi 1: Vercel Postgres (Recommended)

1. Buka Vercel Dashboard
2. Go ke **"Storage"**
3. Create Postgres database
4. Update `DATABASE_URL` di environment variables

### Opsi 2: External Database

Gunakan database hosting seperti:
- Supabase (PostgreSQL)
- PlanetScale (MySQL)
- Railway (PostgreSQL, MySQL)
- Neon (PostgreSQL)

## 🐛 Troubleshooting

### Error: "Build failed"

**Masalah:** Build gagal dengan TypeScript error

**Solusi:**
1. Cek apakah folder `skills` atau `examples` di-exclude di tsconfig.json
2. Pastikan file `.vercelignore` sudah ada
3. Coba build lokal: `npm run build`

### Error: "Prisma Client not generated"

**Masalah:** Prisma Client tidak ter-generate saat build

**Solusi:**
1. Pastikan `postinstall` script ada di package.json
2. Cek environment variable `DATABASE_URL`

### Error: "Module not found"

**Masalah:** Dependencies tidak terinstall

**Solusi:**
1. Cek `package.json` untuk dependencies yang missing
2. Run: `npm install`

### Error: "Image optimization failed"

**Masalah:** Gambar dari domain eksternal tidak bisa di-optimasi

**Solusi:**
1. Tambahkan domain ke `next.config.ts` di `images.remotePatterns`
2. Pastikan gambar di folder `public/` tidak perlu konfigurasi

## 📝 Checklist Sebelum Deploy

- [ ] Build lokal berhasil (`npm run build`)
- [ ] Semua environment variables sudah diset
- [ ] Logo ada di folder `public/logo.png`
- [ ] Database sudah terkonfigurasi
- [ ] SEO metadata sudah lengkap
- [ ] Sitemap dan robots.txt sudah ada
- [ ] Google Analytics sudah terkonfigurasi (opsional)

## 🚀 Setelah Deploy Berhasil

1. **Testing:**
   - Cek homepage
   - Test navigation
   - Test contact form
   - Test admin panel (jika ada)

2. **Google Search Console:**
   - Submit sitemap: `https://your-domain.com/sitemap.xml`
   - Submit robots.txt: `https://your-domain.com/robots.txt`
   - Request indexing

3. **Analytics:**
   - Cek Google Analytics traffic
   - Setup conversion goals

4. **Monitoring:**
   - Setup Vercel Analytics
   - Setup uptime monitoring

## 📞 Bantuan

Jika mengalami masalah:
1. Cek Vercel build logs
2. Cek documentation: https://vercel.com/docs
3. Hubungi support Vercel

## 📚 Resources

- Vercel Next.js Docs: https://vercel.com/docs/frameworks/nextjs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Prisma Deployment: https://www.prisma.io/docs/guides/deployment/vercel

---

**Selamat!** Website Anda sudah siap untuk deploy ke Vercel 🎉
