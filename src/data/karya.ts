/**
 * Konsep desain ulang halaman produk. Setiap perubahan diringkas dari catatan audit asli, dan angka kecepatan berasal
 * dari satu kali uji Lighthouse 13.7.0 (mobile, 7 Desember 2026). Jangan tambahkan klaim penjualan atau konversi.
 */
import { bidang } from './warna';
import type { ImageMetadata } from 'astro';

export interface Ukur { skor: number; lcp: number; kb: number }
export interface Karya {
  slug: string;
  brand: string;
  produk: string;
  kategori: string;
  negara: string;
  /** Warna bidang di belakang tangkapan layar. */
  warna: string;
  judul: string;
  ringkas: string;
  perubahan: { bagian: string; sebelum: string; sesudah: string }[];
  ukur: { sebelum: Ukur; sesudah: Ukur };
}

export const karya: Karya[] = [
  {
    slug: 'lume',
    brand: 'LÜME',
    produk: 'Granola kayu manis dan almond',
    kategori: 'Makanan',
    negara: 'Amerika Serikat',
    warna: bidang.skincare,
    judul: 'Syarat gratis ongkir yang sama dari atas sampai checkout',
    ringkas: 'Di halaman aslinya, batas gratis ongkir disebut $65 di satu tempat dan $75 di tempat lain. Kami mulai dari situ, lalu merapikan foto, harga, dan info gizinya.',
    perubahan: [
      { bagian: 'Gratis ongkir', sebelum: 'Bar pengumuman menulis $65, kebijakan pengiriman menulis $75.', sesudah: 'Satu angka di semua tempat, lengkap dengan penanda sisa belanja di dekat tombol beli.' },
      { bagian: 'Foto utama', sebelum: 'Foto ramai berisi gelas, buah, dan kemasan yang mengecil di ponsel.', sesudah: 'Kemasan tampak depan, jadi produknya langsung dikenali.' },
      { bagian: 'Harga', sebelum: 'Hanya harga total, tanpa pembanding antar ukuran.', sesudah: 'Harga per ons dan jumlah porsi ditulis di bawah harga.' },
      { bagian: 'Info gizi', sebelum: 'Tabel gizi berupa gambar di urutan terakhir galeri.', sesudah: 'Tabel yang bisa dibaca, dengan angka penting di atasnya.' },
    ],
    ukur: { sebelum: { skor: 34, lcp: 5.7, kb: 44648 }, sesudah: { skor: 100, lcp: 1.3, kb: 340 } },
  },
  {
    slug: 'kachel',
    brand: 'Kachel',
    produk: 'Cecilia Maxi Dress',
    kategori: 'Fashion',
    negara: 'Australia',
    warna: bidang.fashion,
    judul: 'Ukuran, bahan, dan retur terbaca sebelum tombol beli',
    ringkas: 'Deskripsi dan ukuran model tadinya ada jauh di bawah galeri. Sekarang semuanya ada di samping pilihan ukuran, saat pembeli memang membutuhkannya.',
    perubahan: [
      { bagian: 'Informasi produk', sebelum: 'Deskripsi dan ukuran model ada di bawah tujuh foto.', sesudah: 'Panjang gaun, ikat pinggang, kerah, dan saku ditulis di sebelah tombol beli.' },
      { bagian: 'Tombol beli', sebelum: 'Tombol keranjang hanya bergaris, kalah menonjol dari tombol pembayaran ungu.', sesudah: 'Satu tombol utama dengan warna brand dan harga di dalamnya.' },
      { bagian: 'Retur barang diskon', sebelum: 'Aturannya ada di tautan kecil dan berbeda dengan data untuk mesin pencari.', sesudah: 'Aturan yang sebenarnya ditulis di dekat tombol beli.' },
      { bagian: 'Pengiriman', sebelum: 'Lama pengiriman hanya ada di halaman kebijakan.', sesudah: 'Waktu kirim dan sisa belanja untuk gratis ongkir tampil di halaman produk.' },
    ],
    ukur: { sebelum: { skor: 52, lcp: 4.65, kb: 15639 }, sesudah: { skor: 100, lcp: 1.22, kb: 420 } },
  },
  {
    slug: 'really-well-made',
    brand: 'Really Well Made',
    produk: 'Clam Portable Lamp',
    kategori: 'Rumah',
    negara: 'Inggris',
    warna: bidang.rumah,
    judul: 'Barang pesanan khusus yang jelas kapan sampainya',
    ringkas: 'Lampu ini dibuat setelah dipesan. Kami menjelaskan urutannya di halaman produk, supaya pembeli tahu apa yang terjadi selama menunggu.',
    perubahan: [
      { bagian: 'Waktu pembuatan', sebelum: 'Tertulis 3 sampai 4 minggu, dan catatan bahwa waktu kirim belum termasuk ada di kotak yang tertutup.', sesudah: 'Empat langkah dari pesan sampai kirim, ditulis di dekat tombol beli.' },
      { bagian: 'Pilihan warna', sebelum: 'Warna dipilih dua kali, lewat menu dan lingkaran tanpa nama.', sesudah: 'Satu baris pilihan bernama yang ikut mengganti foto utama.' },
      { bagian: 'Ukuran', sebelum: 'Dimensi tersembunyi di dalam paragraf panjang.', sesudah: 'Tabel spesifikasi dan foto lampu di atas meja sebagai pembanding.' },
      { bagian: 'Ruang kosong', sebelum: 'Ada blok hitam kosong setinggi 400 piksel.', sesudah: 'Diisi manfaat produk dan gambaran ukurannya.' },
    ],
    ukur: { sebelum: { skor: 66, lcp: 2.47, kb: 6124 }, sesudah: { skor: 100, lcp: 1.1, kb: 179 } },
  },
  {
    slug: 'hayaa',
    brand: 'HAYAA',
    produk: 'Jameela Abaya',
    kategori: 'Busana muslim',
    negara: 'Australia',
    warna: bidang.lila,
    judul: 'Stok habis, tapi calon pembeli tetap bisa minta dikabari',
    ringkas: 'Semua ukuran sedang habis dan halamannya berhenti di situ. Kami menambahkan jalan supaya orang bisa minta dikabari saat ukurannya kembali.',
    perubahan: [
      { bagian: 'Stok habis', sebelum: 'Tombol abu-abu, tanpa cara untuk menunggu restock.', sesudah: 'Tombol “kabari saya” untuk ukuran yang dicari.' },
      { bagian: 'Deskripsi', sebelum: 'Tidak ada deskripsi sama sekali.', sesudah: 'Ringkasan, detail jahitan, serta tabel bahan dan perawatan.' },
      { bagian: 'Panduan ukuran', sebelum: 'Sembilan pilihan ukuran tanpa keterangan.', sesudah: 'Tabel lingkar dada, pinggang, pinggul, dan panjang abaya.' },
      { bagian: 'Judul', sebelum: 'Huruf besar semua, sampai empat baris di desktop.', sesudah: 'Nama produk saja, dengan rentang ukuran di bawahnya.' },
    ],
    ukur: { sebelum: { skor: 52, lcp: 4.41, kb: 1502 }, sesudah: { skor: 100, lcp: 1.17, kb: 252 } },
  },
  {
    slug: 'pinkhill',
    brand: 'Pinkhill',
    produk: 'Lav-Ish Sydney Crystal Sneakers',
    kategori: 'Sepatu',
    negara: 'Australia',
    warna: bidang.skincare,
    judul: 'Nama, warna, dan ukuran sepatunya akhirnya cocok',
    ringkas: 'Judulnya menyebut putih, deskripsinya menyebut bronze. Kami samakan dulu isinya, baru merapikan tampilannya.',
    perubahan: [
      { bagian: 'Deskripsi', sebelum: 'Judul menulis putih, isi deskripsi menulis bronze.', sesudah: 'Judul, ringkasan, dan spesifikasi menyebut produk yang sama.' },
      { bagian: 'Ukuran', sebelum: 'Urutannya 37 sampai 43, lalu 36 di belakang.', sesudah: 'Urut dari 36, dengan panduan konversi dan panjang kaki.' },
      { bagian: 'Widget', sebelum: 'Chat, peta, bahasa, dan tombol AI menutupi foto di ponsel.', sesudah: 'Satu tautan bantuan di dekat tombol beli.' },
      { bagian: 'Foto', sebelum: 'Tidak ada foto dekat untuk sol kristalnya.', sesudah: 'Foto dekat sol kristal, karena itu ciri utama sepatunya.' },
    ],
    ukur: { sebelum: { skor: 37, lcp: 6.78, kb: 6066 }, sesudah: { skor: 99, lcp: 1.17, kb: 296 } },
  },
  {
    slug: 'dovetail-social',
    brand: 'Dovetail Social',
    produk: 'Macaron isi enam',
    kategori: 'Makanan',
    negara: 'Australia',
    warna: bidang.rumah,
    judul: 'Ambil di toko, dan itu tertulis sejak awal',
    ringkas: 'Macaron ini hanya bisa diambil langsung, tapi halamannya sempat menyebut ongkos kirim. Kami tulis tempat, jam, dan syarat pesannya di dekat harga.',
    perubahan: [
      { bagian: 'Cara ambil', sebelum: 'Tertulis ongkir dihitung saat checkout, padahal hanya bisa diambil.', sesudah: 'Alamat, jam ambil, dan pesan sehari sebelumnya ditulis di dekat tombol.' },
      { bagian: 'Alergen', sebelum: 'Hanya tertulis bebas gluten dan susu.', sesudah: 'Kacang dan telur ikut disebut di tanya jawab.' },
      { bagian: 'Harga', sebelum: 'Hanya harga satu kotak.', sesudah: 'Isi kotak dan perkiraan harga per buah.' },
      { bagian: 'Foto', sebelum: 'Foto pertama terlihat seperti berisi lebih dari enam.', sesudah: 'Ditambah kartu isi kotak dengan empat rasanya.' },
    ],
    ukur: { sebelum: { skor: 59, lcp: 4.36, kb: 1681 }, sesudah: { skor: 98, lcp: 1.39, kb: 275 } },
  },
  {
    slug: 'wicked-gear',
    brand: 'Wicked Gear',
    produk: 'Rollers Harley Desert Boot',
    kategori: 'Sepatu',
    negara: 'Australia',
    warna: bidang.makanan,
    judul: 'Rating yang bagus sekarang terlihat di dekat nama produk',
    ringkas: 'Toko ini punya ulasan bagus yang letaknya jauh di bawah. Judul panjangnya juga mendorong harga keluar dari layar pertama ponsel.',
    perubahan: [
      { bagian: 'Judul', sebelum: 'Deretan kata kunci sepanjang enam baris di ponsel.', sesudah: 'Merek dan model saja, jadi harga dan ukuran naik ke layar pertama.' },
      { bagian: 'Ulasan', sebelum: 'Rating ada di bawah deskripsi.', sesudah: 'Rating dan jumlah ulasan tepat di bawah judul.' },
      { bagian: 'Ukuran', sebelum: 'Tanpa panduan ukuran.', sesudah: 'Tabel AU, US, EU, dan sentimeter.' },
      { bagian: 'Manfaat', sebelum: 'Daftar fitur singkat tanpa penjelasan.', sesudah: 'Setiap fitur dijelaskan gunanya saat dipakai berkendara.' },
    ],
    ukur: { sebelum: { skor: 69, lcp: 3.32, kb: 3173 }, sesudah: { skor: 100, lcp: 1.32, kb: 205 } },
  },
  {
    slug: 'maddaloni',
    brand: 'Maddaloni Jewelers',
    produk: 'WOLF Module 4.1 Watch Winder',
    kategori: 'Aksesori',
    negara: 'Amerika Serikat',
    warna: bidang.fashion,
    judul: 'Produk yang jarang dikenal, dijelaskan dari fungsinya',
    ringkas: 'Tidak semua orang tahu gunanya watch winder. Halaman aslinya hanya punya satu kalimat deskripsi, jadi kami mulai dari penjelasan fungsinya.',
    perubahan: [
      { bagian: 'Deskripsi', sebelum: 'Satu kalimat, ditambah tabel perhiasan yang kosong.', sesudah: 'Penjelasan fungsi, spesifikasi, isi kotak, dan tanya jawab.' },
      { bagian: 'Produk serupa', sebelum: 'Empat produk tanpa keterangan bedanya.', sesudah: 'Diurutkan menurut jumlah jam yang bisa disimpan.' },
      { bagian: 'Widget', sebelum: 'Chat menutupi judul dan harga di ponsel.', sesudah: 'Dipindahkan supaya foto dan tombol beli tetap terlihat.' },
      { bagian: 'Retur', sebelum: 'Aturan retur tidak ada di halaman produk.', sesudah: 'Pengiriman, ambil di toko, dan retur ditulis dekat tombol.' },
    ],
    ukur: { sebelum: { skor: 56, lcp: 3.77, kb: 4087 }, sesudah: { skor: 100, lcp: 1.08, kb: 174 } },
  },
];

const gambar = import.meta.glob<ImageMetadata>('/src/assets/karya/*/*.jpg', { eager: true, import: 'default' });

export type Gambar = 'after-desktop-fold' | 'before-mobile-fold' | 'after-mobile-fold' | 'after-mobile-bar';
export function gambarKarya(slug: string, nama: Gambar): ImageMetadata {
  const g = gambar[`/src/assets/karya/${slug}/${nama}.jpg`];
  if (!g) throw new Error(`Gambar tidak ada: ${slug}/${nama}`);
  return g;
}
/** Tangkapan layar penuh, terpotong per bagian supaya browser tidak memuat satu gambar raksasa. */
export function potongan(slug: string, sisi: 'before' | 'after'): ImageMetadata[] {
  const awal = `/src/assets/karya/${slug}/${sisi}-mobile-full-`;
  const hasil = Object.keys(gambar).filter((k) => k.startsWith(awal)).sort().map((k) => gambar[k]!);
  if (!hasil.length) throw new Error(`Potongan layar tidak ada: ${slug}/${sisi}`);
  return hasil;
}

const rata = (f: (k: Karya) => number) => karya.reduce((n, k) => n + f(k), 0) / karya.length;
export const rataUkur = {
  skor: { sebelum: Math.round(rata((k) => k.ukur.sebelum.skor)), sesudah: Math.round(rata((k) => k.ukur.sesudah.skor)) },
  lcp: { sebelum: rata((k) => k.ukur.sebelum.lcp), sesudah: rata((k) => k.ukur.sesudah.lcp) },
};
/** Wajib tampil di setiap halaman yang memuat angka kecepatan. */
export const caraUkur =
  'Diuji satu kali per halaman dengan Lighthouse 13.7.0 mode ponsel pada 7 Desember 2026. Halaman asli diuji di toko yang sedang berjalan, lengkap dengan aplikasi dan pelacaknya. Konsep kami diuji sebagai halaman statis di komputer kami, jadi toko yang sudah tayang bisa mendapat angka berbeda.';

/** "1,3 detik" */
export const detik = (n: number) => `${n.toFixed(1).replace('.', ',')} detik`;
