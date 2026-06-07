# Penjelasan Tampilan Website Portfolio - Ihza Maherdi

## Identitas Website
- **Nama Project:** portofolio4
- **Developer:** Ihza Maherdi
- **Tech Stack:** React 19 + Vite + React Router
- **Tema:** Minecraft Style (Pixel/Block aesthetic)

---

## 1. Tema & Desain Visual

### Konsep
Website ini mengusung tema **Minecraft** yang kental. Semua elemen UI menggunakan gaya kotak/blok dengan border tebal dan efek bayangan seperti di game Minecraft. Warna dominan adalah biru terang (*sky blue* #38bdf8) sebagai aksen, dengan latar belakang gelap *slate navy* (#0f172a).

### Warna Utama
| Warna | Hex | Fungsi |
|-------|-----|--------|
| Primary BG | `#0f172a` | Latar belakang utama (dark slate) |
| Secondary BG | `#1e293b` | Card/bg sekunder |
| Tertiary BG | `#334155` | Border/separator |
| Accent | `#38bdf8` | Biru terang - tombol, link, highlight |
| Text Primary | `#f8fafc` | Teks utama (putih) |
| Text Secondary | `#94a3b8` | Teks pendukung (abu-abu) |
| Gold | `#fbbf24` | Aksen kuning untuk splash/stat |
| Green | `#4ade80` | Progress bar |

### Font
- **Display/Font Khusus:** Minecraft (dari CDN) - untuk judul, navbar, tombol
- **Body:** Inter (dari Google Fonts) - untuk teks konten

### Efek Khas Minecraft
- **Inset Box Shadow:** Setiap elemen (card, tombol, navbar) punya border style khas Minecraft: `inset 2px 2px 0 var(--mc-border-light)` dan `inset -2px -2px 0 var(--mc-border-dark)` — memberikan efek 3D blok
- **Grid Background:** Body memiliki pola grid 32px transparan, seperti grid di Minecraft
- **Sudut Kotak:** Semua border-radius hanya 2px (tidak membulat), sesuai gaya blok

---

## 2. Navigasi (Navbar)

### Posisi & Perilaku
- **Fixed di atas**, selalu terlihat meskipun scroll
- Saat di-scroll ( > 50px ), background menjadi semi-transparan dengan efek **blur** dan border bawah biru
- **Logo** "Ihza Maherdi." dengan titik berwarna aksen

### Menu
- 4 link: **Home, About, Project, Contact**
- Efek hover: border bawah gradient yang melebar dari tengah
- Link active: berwarna biru terang dengan efek glow

### Mobile
- Tombol hamburger (3 garis) muncul di layar kecil
- Saat diklik, berubah jadi tanda X (animasi)
- Menu dropdown dengan backdrop blur

---

## 3. Halaman Home (Hero Section)

### Layout
- **Full-screen** (100vh), konten di tengah
- Background: partikel warna-warni (20 kotak kecil) yang melayang dengan animasi
- Gradient overlay multi-warna transparan

### Avatar Minecraft
- Kotak 160x160px dengan border gelap dan efek inset shadow khas Minecraft
- **Avatar:** SVG pixel art 8x8 grid
  - Wajah dengan rambut coklat (#5a3d2b)
  - Kulit (#c4956a)
  - Mata putih dengan pupil biru (#2d5a9e)
  - Mulut coklat (#8b5e3c)
  - Style kotak/pixel seperti karakter Minecraft

### Identitas
- Nama: **"Ihza Maherdi"** — font Minecraft, ukuran besar (3.5rem), huruf kapital, shadow tebal
- **Splash Text:** Kalimat acak bertema Minecraft (contoh: "Creeper? Aww man!", "Diamonds forever!") dengan tanda kutip dekoratif
- **Tagline:** 3 badge Minecraft-style: Designer • Frontend Developer • Creative Learner

### Statistik
Deretan 3 stat: **8 Project** | **9 Skill** | **3+ Tahun** (dengan efek Minecraft border)

### Tombol CTA
- **"Lihat Project"** — tombol biru gradient (primary)
- **"Hubungi Saya"** — tombol outline biru
- Keduanya punya efek tekan (active) — bayangan berubah saat diklik

### Scroll Indicator
Panah di bawah yang beranimasi floating, dengan teks "SCROLL"

---

## 4. Halaman About

### Layout
- Grid card dengan judul "Tentang Saya"
- Dekorasi: diamond emas/biru melayang di pojok

### Profile Card
- Avatar dengan inisial "IM" dan gradient pink-ungu di background
- Nama, title, dan detail kontak (umur, lokasi, email, telepon)
- Paragraf deskripsi diri

### Pendidikan
3 kartu pendidikan (SDIT Al-Adzievie, SMP Tahfidz IDN, SMA IT HSI Boarding School) dengan layout grid

### Timeline
3 item timeline dengan layout horizontal:
- **2024** - Awal Perjalanan Desain
- **2025** - Mulai Ngoding  
- **2026** - ReactJS Journey

### Skills
Grid kartu skill dengan:
- Nama skill
- Badge kategori
- **Progress bar** hijau dengan animasi stripe bergerak (seperti XP bar Minecraft)
- Persentase

---

## 5. Halaman Project

### Layout
- Judul "Project" dengan subtitle
- Dekorasi: simbol spade di pojok kanan atas

### Filter
Tombol filter: **All, React, Tahfidz, English**
- Style Minecraft inset border
- Active filter: gradient biru terang

### Kartu Project
Grid kartu (min 320px lebar) menampilkan:
- **Gambar** dengan efek zoom hover dan gradient overlay
- **Badge kategori** di pojok kiri atas
- Nama project (berubah warna biru saat hover)
- Deskripsi (clamp 3 baris)
- **Tag teknologi** dengan border biru
- Tombol "Lihat Project" dengan efek hover dan tekan

---

## 6. Halaman Contact

### Layout
2 kolom: **Form (1.5fr)** dan **Info Card (1fr)**
Dekorasi: bintang di pojok kanan bawah

### Form Kontak (ContactForm)
- 3 field: **Nama, Email, Pesan**
- Label UPPERCASE
- Input dengan background gelap dan efek inset shadow
- **Validasi:** Nama & Pesan required, Email harus format valid
- Error: border merah + pesan error di bawah field
- Focus: border biru dengan glow

### Info Cards
4 kartu: **Email, WhatsApp, Instagram, Location** dengan icon emoji

### Guestbook (Buku Tamu)
- Pesan disimpan di **localStorage**
- Menampilkan avatar (huruf pertama nama), nama, tanggal (format Indonesia), email, pesan
- Tombol hapus (merah) per pesan
- Counter pesan di subtitle
- Empty state: "Belum ada pesan. Jadilah yang pertama meninggalkan pesan!"

---

## 7. Footer

### Layout
3 kolom grid:
1. **Brand** - Logo "Ihza." + tagline "Building ideas into interactive experiences."
2. **Quick Links** - Home, About, Project, Contact
3. **Connect** - Email, WhatsApp, Instagram dengan icon

### Efek
- Background gradient dengan pola strip dekoratif di atas
- Link hover: slide ke kanan + highlight biru

### Copyright Bar
- Nama + tahun + lokasi (Depok, Indonesia)

---

## 8. Fitur Interaktif Global

### Sparkle Click Effect
Saat mengklik di mana saja di halaman, muncul 6 partikel kecil warna-warni yang meledak dari titik klik (seperti particle effect Minecraft)

### Back to Top Button
Tombol Minecraft-style muncul setelah scroll > 400px, membawa ke atas halaman saat diklik

### Animasi
| Animasi | Fungsi |
|---------|--------|
| `fadeInUp` | Konten naik dari bawah saat muncul |
| `float` | Partikel dan scroll indicator melayang |
| `pulse` | Efek kedip |
| `gradientMove` | Background gradient bergerak |
| `blockBreak` | Efek seperti block dihancurkan |

### Responsive Design
| Breakpoint | Perubahan |
|------------|-----------|
| 768px | Ukuran font mengecil, layout grid jadi 1 kolom, tagline stacked |
| 480px | Tombol full-width, padding lebih kecil |

---

## 9. Routing (React Router)
- `/` → Home
- `/about` → About
- `/project` → Project
- `/contact` → Contact
- Scroll ke atas otomatis saat pindah halaman

---

## 10. Data & State Management
- **projects.js** — Array of objects (8 project) untuk ditampilkan di halaman Project
- **skills.js** — Array of objects (9 skill) untuk halaman About
- **localStorage** — Guestbook messages di halaman Contact
- **React useState** — Untuk form, filter, splash text, navbar scroll, sparkle effect

---

## Catatan Penting untuk Ujian
- Website ini adalah **Single Page Application (SPA)** menggunakan React + React Router
- Semua komponen terpisah per folder (Component-Based Architecture)
- Styling menggunakan **CSS murni** (bukan Tailwind/bootstrap), dengan file CSS terpisah per komponen
- Tema Minecraft dipilih untuk menunjukkan kreativitas dan tematik yang konsisten
- Tidak ada backend — data statis dari file JS dan localStorage untuk guestbook
