# FireCommerce Indonesia (Astro, Cloudflare Workers)

Situs jasa website ecommerce untuk brand Indonesia. Perintah, langkah tayang, dan daftar janji layanan ada di `README.md`.

## Yang boleh ditulis di situs

- Karya di `src/data/karya.ts` adalah konsep, bukan klien. Halaman yang menampilkannya wajib memuat `catatanKarya`.
- Jangan sebut jumlah toko atau halaman yang pernah dirancang ulang.
- Tidak ada testimoni, logo klien, angka penjualan, atau konversi sampai ada yang nyata.
- Angka kecepatan hanya dari hasil uji, dan selalu bersama `caraUkur`.
- Fakta pihak ketiga masuk `src/data/fakta.ts` dengan sumber asli dan tanggal cek. Artikel di `src/content/panduan/` mengulang tarif itu sebagai teks; ubah keduanya bersamaan.
- Harga jasa, garansi, dan waktu balas belum pernah diberikan pemilik. Jangan mengarangnya.

## Suara

`docs/riset-copywriting.md` berisi risetnya. Ringkasnya: *kamu* dan *kami*, kalimat lengkap yang wajar diucapkan, tanpa tanda pisah panjang, tanpa "solusi terbaik", tanpa "bukan sekadar". Tombol menyebut apa yang terjadi.

## Struktur

- `src/data/`: semua isi. `url.mjs` satu-satunya tempat domain. `layanan.ts` menentukan layanan, langkah, dan tanya jawab.
- `src/data/pilihan.ts` dan `src/lib/brief.ts` dipakai halaman dan Worker; jaga supaya hanya memakai import relatif berakhiran `.ts`.
- `src/components/beranda/Toko.astro`: pratinjau toko di hero. Kategori diganti dengan CSS `:has()`, nama dengan JavaScript; tanpa JavaScript tombolnya tetap membuka `/kontak/`, tapi namanya diketik lagi di sana.
- `src/styles/global.css`: token. Dasarnya kertas dan tinta, warnanya empat bidang kategori, ditambah lila untuk karya. Di luar CSS pakai `src/data/warna.ts`; ubah keduanya bersamaan. Teks di atas bidang selalu tinta.
- Situs tidak memasang cookie atau analitik. Kalau ditambah, `/kebijakan-privasi/` diubah bersamaan.
