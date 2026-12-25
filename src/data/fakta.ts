/** Fakta pihak ketiga untuk halaman (artikel di content/panduan menulis angka dan sumbernya sendiri). Setiap angka dibaca di sumber aslinya pada 25 Desember 2026; perbarui tanggalnya kalau dicek ulang. */
export const dicek = '25 Desember 2026';

export const bps = {
  sumber: 'BPS, Statistik E-Commerce 2024 (40.335 usaha, satu usaha bisa memakai lebih dari satu saluran)',
  url: 'https://www.bps.go.id/id/publication/2025/11/28/647323224ecc656c2933571b/statistik-e-commerce-2024.html',
  saluran: [
    { nama: 'Aplikasi chat', persen: 94.76 },
    { nama: 'Media sosial', persen: 29.66 },
    { nama: 'Marketplace', persen: 17.23 },
    { nama: 'Website', persen: 1.36 },
  ],
} as const;

export const shopee = { url: 'https://seller.shopee.co.id/edu/article/3489', bawah: 2.5, atas: 10, proses: 1250, tanggal: '1 Desember 2026' } as const;
export const tokopedia = { url: 'https://seller-id.tokopedia.com/university/essay?knowledge_id=7753828090824449&lang=en' } as const;
export const shopify = { url: 'https://www.shopify.com/id/pricing', paket: 'Basic', bulanan: 445_000, transaksi: 2 } as const;

export const persen = (n: number) => `${String(n).replace('.', ',')}%`;
