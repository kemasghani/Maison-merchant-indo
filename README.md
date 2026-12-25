# FireCommerce Indonesia

Situs jasa pembuatan website ecommerce untuk brand Indonesia. Astro statis, ditambah satu Worker kecil untuk formulir kontak, siap untuk Cloudflare Workers. Terpisah dari `fireecommerce.com` (produk skill Claude).

## Menjalankan

```sh
npm install
npm run dev             # http://localhost:4321, tanpa pengiriman formulir
npm test                # aturan formulir dan kalkulator
npm run build           # cek tipe, lalu build ke dist/
npm run preview:worker  # build + runtime Cloudflare lokal, termasuk formulir
```

Untuk mencoba formulir di lokal, buat `.dev.vars` berisi `CONTACT_TO=kamu@contoh.com`. Emailnya hanya ditulis ke file, tidak benar-benar dikirim.

## Sebelum tayang

1. **Domain.** Ubah `src/data/url.mjs`, lalu aktifkan `routes` di `wrangler.jsonc` dengan domain yang sama.
2. **WhatsApp.** Isi `whatsapp` di `src/data/situs.ts` (contoh `6281234567890`). Tombolnya muncul otomatis di seluruh situs.
3. **Janji layanan.** Baca bagian di bawah ini dan sesuaikan kalau ada yang berbeda.

## Deploy ke Cloudflare

```sh
npx wrangler login
npm run deploy
npx wrangler secret put CONTACT_TO
```

Formulir menampilkan pesan gagal sampai `CONTACT_TO` diisi, jadi isi sebelum situsnya diumumkan. `CONTACT_TO` harus alamat yang sudah diverifikasi di Email Routing, dan zona `fireecommerce.com` harus punya Email Routing aktif karena pengirimnya `form@fireecommerce.com`. `namespace_id` di `ratelimits` harus unik di akun kamu.

Kalau memakai Workers Builds: build command `npm run build`, deploy command `npx wrangler deploy`.

## Janji layanan yang tertulis di situs

Ditulis sebagai rancangan dan perlu dipastikan pemilik. Sebagian besar ada di `src/data/layanan.ts`; sisanya di `src/pages/index.astro` (bagian struk), `src/pages/cara-kerja.astro`, dan `src/pages/kebijakan-privasi.astro`.

- Penawaran tertulis dengan harga per bagian, jadwal, dan hal yang tidak termasuk.
- Akun toko dan domain atas nama klien; kami bekerja lewat akses staf.
- Platformnya Shopify.
- Teks bahasa Indonesia ikut ditulis.
- Kecepatan diuji sebelum dan sesudah untuk desain ulang.
- Desain ulang dikerjakan di salinan toko, jadi toko lama tetap buka.
- Uji belanja dengan setiap metode bayar yang aktif, dan pendampingan saat toko dibuka.

## Angka yang perlu dicek berkala

Tarif Shopee, Tokopedia, Shopify, dan data BPS ada di `src/data/fakta.ts` dan `src/content/panduan/`. Terakhir dicek 25 Desember 2026.
