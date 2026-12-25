/** Fakta dan tautan yang dipakai di seluruh situs. */
import { SITE_URL } from './url.mjs';

export const situs = {
  nama: 'FireCommerce',
  url: SITE_URL as string,
  email: 'hello@fireecommerce.com',
  /**
   * Nomor WhatsApp bisnis, hanya angka dengan kode negara (62812…). Selama kosong, tidak ada tombol WhatsApp di situs.
   */
  whatsapp: '' as string,
  ringkas: 'FireCommerce membuat website ecommerce untuk brand Indonesia: desain, halaman produk, pembayaran, dan pengiriman.',
} as const;

export const nav = [
  { label: 'Karya', href: '/karya/' },
  { label: 'Layanan', href: '/layanan/' },
  { label: 'Cara kerja', href: '/cara-kerja/' },
  { label: 'Panduan', href: '/panduan/' },
  { label: 'Tentang', href: '/tentang/' },
] as const;

export const ajakan = { label: 'Ceritakan brand kamu', href: '/kontak/' } as const;

/** Wajib tampil di setiap halaman yang memperlihatkan karya: toko-toko itu bukan klien kami. */
export const catatanKarya =
  'Semua karya di sini adalah konsep independen yang kami buat dari halaman produk yang bisa dibuka siapa saja. Brand yang ditampilkan bukan klien FireCommerce, tidak memesan, dan tidak mendukung karya ini. Nama, foto, dan logo produk milik pemiliknya masing-masing.';

export const absUrl = (path: string) => new URL(path, situs.url).href;
export const waLink = (pesan = 'Halo FireCommerce, saya mau tanya soal website ecommerce.') => (situs.whatsapp ? `https://wa.me/${situs.whatsapp}?text=${encodeURIComponent(pesan)}` : undefined);
