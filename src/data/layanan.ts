/** Layanan. Isi di sini menentukan apa yang dijanjikan ke calon klien: ubah hanya kalau memang begitu cara kerjanya. */
import type { kebutuhan } from './pilihan';
import type { Bidang } from './warna';

export interface Layanan {
  slug: string;
  nama: string;
  /** Nilai yang tercentang di formulir kontak. */
  kebutuhan: (typeof kebutuhan)[number];
  singkat: string;
  judul: string;
  intro: string;
  warna: Bidang;
  /** Slug karya yang ditampilkan sebagai contoh. */
  contoh: string[];
  seo: { judul: string; deskripsi: string };
  cocok: string[];
  dapat: { nama: string; isi: string }[];
  siapkan: string[];
  tanya: { t: string; j: string }[];
}

export const layanan: Layanan[] = [
  {
    slug: 'website-ecommerce',
    warna: 'makanan',
    contoh: ['kachel', 'really-well-made'],
    nama: 'Website ecommerce baru',
    kebutuhan: 'Website ecommerce baru',
    singkat: 'Untuk brand yang selama ini jualan lewat chat, Instagram, atau marketplace dan mau punya toko sendiri.',
    judul: 'Toko pertama yang memang milik brand kamu',
    intro: 'Kami buat tokonya dari awal: susunan halaman, desain, isi produk, pembayaran, sampai pengiriman. Kamu cukup menyiapkan produk, foto, dan aturan tokonya.',
    seo: { judul: 'Jasa Website Ecommerce untuk Brand | FireCommerce', deskripsi: 'Jasa pembuatan website ecommerce untuk brand Indonesia. Desain khusus, halaman produk, QRIS dan virtual account, sampai pengaturan pengiriman.' },
    cocok: ['Pesanan masih dicatat satu per satu dari chat.', 'Pembeli sering bertanya hal yang sama: ukuran, stok, ongkir.', 'Brand sudah punya pelanggan, tapi belum punya tempat belanja sendiri.'],
    dapat: [
      { nama: 'Susunan toko', isi: 'Beranda, halaman kategori, halaman produk, tentang brand, dan halaman kebijakan.' },
      { nama: 'Desain khusus', isi: 'Dibuat dari karakter brand kamu, dimulai dari ukuran ponsel.' },
      { nama: 'Pembayaran', isi: 'Payment gateway Indonesia untuk QRIS, virtual account, dan e-wallet, sesuai yang disetujui untuk usaha kamu.' },
      { nama: 'Pengiriman', isi: 'Pilihan kurir dan ongkir disusun mengikuti cara kamu mengirim barang sekarang.' },
      { nama: 'Uji belanja', isi: 'Kami coba belanja dengan setiap metode bayar yang aktif, termasuk pembayaran yang dibiarkan kedaluwarsa.' },
      { nama: 'Serah terima', isi: 'Kami tunjukkan cara mengganti harga, foto, dan stok, supaya kamu bisa mengurusnya sendiri.' },
    ],
    siapkan: ['Daftar produk, harga, dan stok', 'Foto produk yang sudah ada', 'Logo dan warna brand', 'Aturan pengiriman dan retur', 'Dokumen usaha untuk pendaftaran payment gateway'],
    tanya: [
      { t: 'Kalau produknya baru sedikit, bisa?', j: 'Bisa. Satu produk pun bisa dibuatkan toko. Susunan halamannya kami sesuaikan, jadi tokonya tidak terlihat kosong.' },
      { t: 'Belum punya foto produk yang bagus. Bagaimana?', j: 'Kirim dulu foto yang ada. Kami beri tahu mana yang bisa dipakai dan foto apa saja yang sebaiknya diambil ulang.' },
    ],
  },
  {
    slug: 'desain-ulang',
    warna: 'rumah',
    contoh: ['lume', 'pinkhill'],
    nama: 'Desain ulang toko',
    kebutuhan: 'Desain ulang toko',
    singkat: 'Untuk website yang sudah jalan, tapi tampilannya tertinggal dari produknya atau lambat dibuka di ponsel.',
    judul: 'Produknya sudah berkembang, tokonya menyusul',
    intro: 'Kami periksa dulu toko yang sekarang, halaman demi halaman. Yang sudah bekerja dengan baik kami pertahankan, sisanya kami rancang ulang beserta alasannya.',
    seo: { judul: 'Jasa Desain Ulang Website Toko Online | FireCommerce', deskripsi: 'Desain ulang website toko online: periksa halaman yang sekarang, rapikan informasi produk, dan ringankan tokonya di ponsel.' },
    cocok: ['Toko dibuat beberapa tahun lalu dan belum banyak berubah.', 'Halamannya lambat dibuka, terutama di ponsel.', 'Aplikasi tambahan sudah menumpuk dan tidak jelas mana yang masih dipakai.'],
    dapat: [
      { nama: 'Catatan pemeriksaan', isi: 'Apa yang menghambat pembeli, ditulis per halaman dengan contoh dari toko kamu.' },
      { nama: 'Desain baru', isi: 'Beranda, kategori, produk, dan keranjang dengan gaya yang seragam.' },
      { nama: 'Pembersihan', isi: 'Aplikasi dan kode yang tidak terpakai dikurangi, supaya tokonya lebih ringan.' },
      { nama: 'Alamat halaman tetap jalan', isi: 'Kalau ada alamat yang berubah, kami arahkan ke yang baru supaya tautan lama tidak mati.' },
      { nama: 'Ukuran kecepatan', isi: 'Diuji sebelum dan sesudah dengan alat yang sama, jadi perbedaannya bisa kamu lihat sendiri.' },
    ],
    siapkan: ['Akses staf ke toko yang sekarang', 'Data analitik kalau ada', 'Keluhan atau pertanyaan yang sering masuk dari pembeli', 'Contoh toko yang kamu suka'],
    tanya: [
      { t: 'Apakah toko harus tutup selama dikerjakan?', j: 'Tidak. Desain baru dikerjakan di salinan toko, sementara toko yang sekarang tetap menerima pesanan. Penggantian dilakukan setelah kamu setuju.' },
      { t: 'Apakah penjualan pasti naik?', j: 'Tidak ada yang bisa memastikan itu, karena penjualan juga ditentukan harga, produk, dan iklan. Yang kami kerjakan adalah mengurangi hal yang menghambat orang membeli.' },
    ],
  },
  {
    slug: 'pindah-platform',
    warna: 'fashion',
    contoh: ['wicked-gear', 'maddaloni'],
    nama: 'Pindah platform',
    kebutuhan: 'Pindah platform',
    singkat: 'Untuk brand yang mau pindah ke Shopify dari platform lain, tanpa mengetik ulang semua produk.',
    judul: 'Pindahan toko, barangnya didata dulu',
    intro: 'Produk, pelanggan, dan alamat halaman kami daftar dulu sebelum ada yang dipindahkan. Dengan begitu kamu tahu apa saja yang ikut, dan apa yang memang tidak bisa dibawa.',
    seo: { judul: 'Jasa Pindah ke Shopify untuk Brand | FireCommerce', deskripsi: 'Pindah toko online ke Shopify: data produk, pelanggan, dan alamat halaman didaftar dulu, dipindahkan, lalu dicek sebelum toko baru dibuka.' },
    cocok: ['Platform sekarang sulit diubah tampilannya.', 'Setiap perubahan kecil harus menunggu developer.', 'Produk sudah banyak dan tidak mungkin diketik ulang.'],
    dapat: [
      { nama: 'Daftar pindahan', isi: 'Data apa saja yang ikut, apa yang tidak, dan apa penggantinya.' },
      { nama: 'Produk dan pelanggan', isi: 'Dipindahkan sejauh data itu bisa diekspor dari platform lama.' },
      { nama: 'Pengalihan alamat', isi: 'Halaman lama diarahkan ke halaman baru yang sesuai.' },
      { nama: 'Uji sebelum buka', isi: 'Pesan, bayar, dan kirim dicoba dulu sampai selesai.' },
    ],
    siapkan: ['Akses admin ke platform lama', 'Akses pengaturan domain', 'Daftar aplikasi atau sistem yang tersambung', 'Tanggal yang harus dihindari, misalnya saat kampanye besar'],
    tanya: [
      { t: 'Apakah data pelanggan bisa ikut pindah?', j: 'Bisa, sejauh platform lama mengizinkan ekspor. Kata sandi pelanggan biasanya tidak bisa dibawa, jadi mereka perlu masuk dengan cara baru.' },
      { t: 'Kalau dari Shopee atau Tokopedia?', j: 'Data produk bisa kami pakai sebagai bahan awal. Data kontak pembeli di marketplace umumnya tidak bisa dibawa, jadi daftar pelanggan dimulai dari toko baru.' },
    ],
  },
  {
    slug: 'halaman-produk',
    warna: 'skincare',
    contoh: ['hayaa', 'dovetail-social'],
    nama: 'Halaman produk',
    kebutuhan: 'Halaman produk',
    singkat: 'Untuk satu produk andalan yang sering diiklankan, tapi banyak pengunjungnya pergi sebelum membeli.',
    judul: 'Satu halaman yang menjawab semua sebelum ditanya',
    intro: 'Pembeli tidak bisa memegang barangnya, jadi halaman produk harus menjelaskan sebanyak mungkin. Kami susun ulang foto, harga, ukuran, ongkir, dan tombol belinya.',
    seo: { judul: 'Jasa Desain Halaman Produk Ecommerce | FireCommerce', deskripsi: 'Desain ulang halaman produk ecommerce: foto, harga, ukuran, pengiriman, dan tombol beli disusun ulang dari pertanyaan yang sering muncul.' },
    cocok: ['Iklan mengarah ke satu atau dua produk yang sama.', 'Banyak yang bertanya lewat chat padahal jawabannya ada di halaman.', 'Belum siap mengganti seluruh website.'],
    dapat: [
      { nama: 'Pemeriksaan halaman', isi: 'Kami baca halaman kamu seperti pembeli baru, lalu catat bagian yang membingungkan.' },
      { nama: 'Susunan dan teks', isi: 'Urutan informasi dan kalimatnya ditulis ulang dalam bahasa Indonesia yang wajar.' },
      { nama: 'Desain ponsel dan desktop', isi: 'Dimulai dari ponsel, termasuk tombol beli yang tetap terjangkau.' },
      { nama: 'Pemasangan', isi: 'Dipasang di tema toko kamu, jadi bisa dipakai untuk produk lain juga.' },
    ],
    siapkan: ['Tautan halaman produknya', 'Pertanyaan yang sering masuk dari pembeli', 'Foto asli beresolusi besar', 'Aturan pengiriman dan retur'],
    tanya: [
      { t: 'Bisa mulai dari satu halaman dulu?', j: 'Bisa. Kalau hasilnya cocok, susunan yang sama bisa diterapkan ke produk lain.' },
      { t: 'Teksnya kalian yang tulis?', j: 'Ya. Kami tulis dari informasi yang kamu berikan, lalu kamu periksa kebenarannya sebelum dipasang.' },
    ],
  },
];

export const langkah = [
  { nama: 'Ceritakan brandnya', isi: 'Isi formulir singkat. Kalau sudah punya toko atau akun marketplace, kirim tautannya supaya kami bisa melihat dulu.', kamu: 'Mengisi formulir', kami: 'Membaca dan mempelajari toko kamu' },
  { nama: 'Terima penawaran tertulis', isi: 'Isinya pekerjaan, harga per bagian, jadwal, dan apa saja yang tidak termasuk. Pekerjaan dimulai setelah kamu setuju.', kamu: 'Bertanya sampai jelas', kami: 'Menulis lingkup, harga, dan jadwal' },
  { nama: 'Lihat desainnya', isi: 'Kami mulai dari halaman produk di ponsel, karena di situ orang memutuskan membeli. Setelah cocok, halaman lain mengikuti.', kamu: 'Memberi masukan', kami: 'Merancang dan merevisi' },
  { nama: 'Toko dibangun dan diuji', isi: 'Produk, pembayaran, dan pengiriman dipasang. Lalu kami coba belanja dari awal sampai pesanannya masuk.', kamu: 'Memeriksa isi dan harga', kami: 'Membangun dan mencoba semua alur' },
  { nama: 'Toko dibuka', isi: 'Kami bantu saat domain dipindahkan dan pesanan pertama masuk. Setelah itu kamu pegang kendali penuh atas tokonya.', kamu: 'Mulai jualan', kami: 'Serah terima dan mendampingi pembukaan' },
];

export const isiToko = [
  ['Beranda dan halaman kategori', 'desain khusus'],
  ['Halaman produk', 'ponsel + desktop'],
  ['Teks bahasa Indonesia', 'ditulis ulang'],
  ['QRIS, VA, e-wallet', 'lewat gateway'],
  ['Kurir dan ongkir', 'disiapkan'],
  ['Halaman kebijakan', 'kirim, retur'],
  ['Uji belanja', 'sampai selesai'],
  ['Akun toko', 'atas nama kamu'],
] as const;

export const tanyaUmum: { t: string; j: string }[] = [
  { t: 'Berapa biayanya?', j: 'Paling tergantung pada berapa jenis halaman yang perlu dirancang, berapa banyak isi produk yang perlu disiapkan, dan apakah ada data yang perlu dipindahkan. Setelah membaca brief kamu, kami kirim penawaran tertulis dengan harga per bagian. Biaya langganan platform, domain, dan payment gateway dibayar langsung ke penyedianya, jadi kami tulis terpisah.' },
  { t: 'Berapa lama pengerjaannya?', j: 'Jadwalnya ditulis di penawaran, karena toko dengan sepuluh produk jelas berbeda dengan yang seribu. Yang paling sering memengaruhi jadwal adalah kesiapan foto dan data produk, jadi daftar kebutuhannya kami kirim dari awal.' },
  { t: 'Tokonya nanti milik siapa?', j: 'Milik kamu. Akun toko dan domain didaftarkan atas nama kamu, dan kami bekerja lewat akses staf yang bisa kamu cabut kapan saja.' },
  { t: 'Kalau sudah ramai di marketplace, masih perlu website?', j: 'Tergantung tujuannya. Marketplace bagus untuk ditemukan pembeli baru. Website lebih cocok untuk pelanggan yang sudah kenal brand kamu, dan untuk iklan yang kamu bayar sendiri. Keduanya bisa jalan bersamaan, jadi tidak ada yang perlu ditutup.' },
  { t: 'Bisa bayar pakai QRIS dan virtual account?', j: 'Bisa, lewat payment gateway Indonesia seperti Midtrans, Xendit, atau DOKU yang tersambung ke Shopify. Metode yang aktif tergantung gateway yang dipilih dan persetujuan untuk usaha kamu.' },
  { t: 'Pakai platform apa?', j: 'Shopify, karena tim kamu bisa mengurus produk dan pesanan tanpa menulis kode. Untuk pembayaran di Indonesia, Shopify perlu disambungkan ke payment gateway lokal dan mengenakan biaya transaksi sendiri. Kami jelaskan hitungannya sebelum kamu memutuskan.' },
  { t: 'Setelah tayang, saya bisa mengubah isinya sendiri?', j: 'Bisa. Harga, foto, stok, dan teks bisa kamu ubah dari dashboard. Kami tunjukkan caranya saat serah terima.' },
];
