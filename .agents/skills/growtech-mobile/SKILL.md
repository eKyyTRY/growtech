---
name: growtech-mobile
description: Panduan responsif mobile untuk situs GrowTech Innovation (Next.js 16, Tailwind 4). Pakai saat membuat, mengubah, atau mereview layout, komponen, halaman, navbar, grid, form, tabel admin, atau saat memperbaiki tampilan di layar kecil (HP/tablet).
---

# GrowTech Mobile Responsive

Skill pendamping `growtech-fullstack` dan `antislop-layoutmobile`. Fokusnya membuat semua halaman GrowTech rapi di HP (360–430px), tablet (640–1024px), dan desktop tanpa mengubah desain desktop yang sudah ada.

## Prinsip

1. **Mobile adalah layout sendiri**, bukan desktop yang dikecilkan. Kolom jadi bertumpuk, ukuran turun, urutan bisa berubah.
2. **Jangan pernah ada horizontal scroll** (`document.documentElement.scrollWidth <= window.innerWidth`) di lebar 360px ke atas.
3. **Minimal font 12px** di seluruh situs dan admin. Jangan pakai `text-[9px]`–`text-[11px]`.
4. **Target sentuh minimal 44×44px** (`min-h-11`, `size-11`) untuk tombol, link nav, dan ikon aksi; beri jarak minimal 8px antar target.
5. **Pakai token warna** (`bg-surface`, `text-ink`, `border-line`, `bg-accent`, dst), bukan warna mentah, dan uji tema terang + gelap.
6. **Hanya ubah yang perlu**; jangan merombak struktur desktop untuk memperbaiki mobile.

## Breakpoint proyek

| Lebar | Tailwind | Perilaku |
| --- | --- | --- |
| < 640px | default | Mobile: 1 kolom, padding section lebih kecil, nav pakai menu hamburger |
| 640–1023px | `sm:` | Tablet: grid 2 kolom, announcement bar tampil, tombol WhatsApp navbar tampil |
| ≥ 1024px | `lg:` | Desktop: nav lengkap + mega menu, grid multi-kolom |
| ≥ 1280px | `xl:` | Rel dekoratif sisi homepage (`.home-rails`) muncul |

Breakpoint ditentukan dari kapan konten mulai sesak, bukan daftar device. Kalau konten sudah tidak nyaman di 640px, stack lebih awal.

## Pola yang dipakai di proyek

- **Grid**: `grid gap-6 md:grid-cols-2 lg:grid-cols-3` (contoh: `Services`, `Pricing`, `Process`, `BlogCards`). Selalu `minmax(0, 1fr)` atau `min-w-0` pada anak grid agar teks panjang tidak mendorong lebar.
- **Hero**: judul memakai `clamp()` dan `HeroTitle` rotator; pastikan frasa panjang boleh wrap (`flex-wrap`) dan tinggi baris tidak melompat. Section memakai `min-h-[calc(100svh-260px)]`, bukan `100vh`.
- **Padding section**: `.section-y` sudah fluid (`clamp()`); jangan menambah `py-24` hardcoded di mobile.
- **Navbar** (`SiteHeader`): desktop nav `hidden lg:flex`; menu mobile `fixed inset-0 z-[110] lg:hidden`; tombol aksi kanan `hidden sm:inline-flex` bila tidak muat di HP. Announcement bar `hidden sm:block`.
- **Tabel admin**: bungkus dengan `overflow-x-auto` dan `min-w-[640px]` pada tabel, jangan biarkan halaman yang scroll.
- **Form** (`ContactForm`, form admin): input minimal `text-[16px]` di mobile (mencegah zoom otomatis iOS) atau set `font-size: 16px`; tombol submit full-width di mobile (`w-full sm:w-auto`).
- **Modal / drawer**: `max-h-[88dvh]`, `overflow-y-auto overscroll-contain`, dan kunci scroll body saat terbuka.
- **Footer** (`SiteFooter`): grid kolom stack di mobile, ikon sosial minimal `size-10` dengan jarak `gap-2`, jangan memaksa 5 kolom.
- **Elemen dekoratif** (`SiteBackdrop`, `SectionDecor`, rail): `pointer-events-none` dan `overflow-hidden`, boleh disembunyikan di mobile bila mengganggu.
- **Animasi**: hormati `prefers-reduced-motion`; jangan animasikan properti layout (width/height) yang memicu reflow.

## Cek komponen saat audit mobile

- `SiteHeader`: logo tidak terpotong, tombol tema + WhatsApp/hamburger muat dalam satu baris di 360px, menu mobile bisa di-scroll sampai link terakhir.
- `Hero` + `HeroTitle`: rotator tidak overflow, teks tetap terbaca, tombol CTA wrap rapi.
- `Services`, `Pricing`, `AppShowcase`, `Process`, `FaqSection`, `ContactSection`, `SiteFooter`: cek 1 kolom di 390px, tidak ada kartu melebar atau teks terpotong.
- Halaman dalam: `/layanan`, `/layanan/[slug]`, `/harga`, `/tentang`, `/blog`, `/blog/[slug]`, `/faq`, `/kontak`, `/login`, `/admin/*`.
- Tabel/daftar di admin: scroll horizontal di dalam wrapper, aksi tetap bisa diklik.

## Verifikasi wajib

1. `npm run lint` harus lolos.
2. Screenshot di beberapa lebar (dev server di http://localhost:3000):

```bash
google-chrome --headless --disable-gpu --no-sandbox --window-size=390,844 \
  --hide-scrollbars --virtual-time-budget=1500 --screenshot=/tmp/mobile-390.png http://localhost:3000/
google-chrome --headless --disable-gpu --no-sandbox --window-size=768,1024 \
  --hide-scrollbars --virtual-time-budget=1500 --screenshot=/tmp/tablet-768.png http://localhost:3000/
```

3. Cek overflow horizontal lewat DevTools/CDP atau console browser:

```js
document.documentElement.scrollWidth <= window.innerWidth
```

4. Uji tema gelap (`localStorage.setItem("gt-theme","dark")` lalu reload) dan terang.
5. Untuk perubahan interaktif (menu mobile, accordion FAQ, modal), cek buka/tutup dan pastikan target sentuh cukup besar.

## Checklist akhir

- [ ] Tidak ada horizontal scroll di 360px, 390px, 768px, 1440px
- [ ] Semua grid stack rapi di mobile dan tidak ada teks terpotong
- [ ] Font ≥ 12px, target sentuh ≥ 44px, jarak antar target cukup
- [ ] Navbar & menu mobile berfungsi, CTA terlihat
- [ ] Form nyaman diisi di HP (input 16px, tombol mudah dijangkau)
- [ ] Tema terang & gelap sama-sama benar
- [ ] `npm run lint` lolos
