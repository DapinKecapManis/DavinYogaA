# Davin Yoga Ardiyansyah — Portfolio

Portfolio pribadi modern, premium, dan responsive dibangun dengan Next.js 14 (App Router), React, TypeScript, Tailwind CSS, dan Framer Motion.

## ✨ Fitur

- Single Page Portfolio: Hero, About, Skills, Projects, Journey Timeline, Certificates, Contact
- Halaman detail project dinamis: `/projects/[slug]`
- Interactive 3D Profile Card (mouse tilt di desktop, touch gesture di mobile)
- Animasi menyeluruh dengan Framer Motion (fade, slide, scale, stagger, scroll reveal, parallax progress line)
- Sticky navbar dengan active-section indicator & smooth scroll
- Dark, glassmorphism design system sesuai brief (`#050816` / `#6C63FF` / `#00E5FF` / `#FF4D9D`)
- SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`
- Aksesibilitas: skip-to-content link, visible focus ring, `prefers-reduced-motion` dihormati
- Custom cursor ringan (nonaktif otomatis di touch device / reduced motion)
- Loading screen, page transition, scroll progress bar
- Custom 404 page

## 🚀 Menjalankan secara lokal

Prasyarat: Node.js 18.18+ (disarankan 20+).

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## 📦 Build untuk production

```bash
npm run build
npm run start
```

## 🌐 Deploy

Project ini siap di-deploy ke [Vercel](https://vercel.com). Karena aplikasi berada di subfolder repository, atur **Root Directory** project Vercel ke `Portofolio-main`:

1. Push repository ini ke GitHub.
2. Import repository di Vercel dan set **Root Directory** ke `Portofolio-main`.
3. Tambahkan `davinyoga.my.id` sebagai custom domain project dan tetapkan sebagai **Primary Domain**. Pastikan `www.davinyoga.my.id` diarahkan ke domain apex, bukan sebaliknya. Arahkan DNS secara manual sesuai instruksi Vercel; DNS tidak diubah oleh project ini. Middleware mengalihkan host `*.vercel.app` ke domain utama dengan status 308.
4. Setelah deployment, pastikan sitemap dan robots memakai `https://davinyoga.my.id`, lalu pastikan `https://davinyoga.my.id/google6e10dbe5761386c5.html` mengembalikan HTTP 200.
5. Verifikasi domain di Google Search Console, lalu kirim sitemap `https://davinyoga.my.id/sitemap.xml`.

## 🛠️ Yang perlu kamu ganti sebelum publish

| Item | Lokasi |
|---|---|
| File CV asli (PDF) | `public/cv/` — ganti dengan file bernama `Davin-Yoga-Ardiyansyah-CV.pdf` |
| Link GitHub, LinkedIn, email asli | `lib/data.ts` → object `profile` |
| Link repo & demo tiap project | `lib/data.ts` → array `projects` |
| Thumbnail & screenshot project (saat ini placeholder SVG) | `public/images/projects/` |
| Gambar sertifikat asli (saat ini placeholder SVG) | `public/images/certificates/` |
| Domain kanonis `https://davinyoga.my.id` untuk SEO, sitemap, robots, dan redirect Vercel | Sudah dikonfigurasi di `lib/site.ts`, metadata App Router, sitemap, robots, dan `middleware.ts` |
| Form contact (saat ini simulasi, belum terhubung ke backend/email) | `components/sections/Contact.tsx` — hubungkan ke API route, Formspree, atau EmailJS |

## 📁 Struktur folder

```
app/
  layout.tsx          → root layout, SEO metadata, font, global chrome
  page.tsx             → halaman utama (menyusun semua section)
  globals.css          → design tokens & utility classes
  projects/[slug]/     → halaman detail project
  sitemap.ts, robots.ts

components/
  layout/              → Navbar, Footer, ScrollProgress, CustomCursor, LoadingScreen, PageTransition
  sections/             → Hero, About, Skills, Projects, Timeline, Certificates, Contact, ProjectDetailView
  ui/                  → SectionHeading, ProfileCard3D, ProjectCard, CertificateModal

lib/
  data.ts              → seluruh konten (profile, skills, projects, timeline, certificates)
  types.ts             → TypeScript interfaces
  utils.ts             → helper & shared Framer Motion variants
```

## 🎨 Design tokens

| Token | Value |
|---|---|
| Background | `#050816` |
| Primary | `#6C63FF` |
| Secondary | `#00E5FF` |
| Accent | `#FF4D9D` |
| Text | `#FFFFFF` |
| Text Secondary | `#B5B5B5` |
| Font | Inter (loaded via Google Fonts CDN) |

Semua token ada di `tailwind.config.ts` dan `app/globals.css`, jadi mudah untuk disesuaikan lebih lanjut.
