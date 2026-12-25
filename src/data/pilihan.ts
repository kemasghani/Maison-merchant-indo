/** Pilihan di formulir, dipakai halaman dan Worker. `id` kategori juga dipakai pratinjau toko di beranda. */
export const kategori = [
  { id: 'makanan', label: 'Makanan & minuman' },
  { id: 'skincare', label: 'Skincare & kecantikan' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'rumah', label: 'Rumah & dekorasi' },
] as const;
export type KategoriId = (typeof kategori)[number]['id'];

export const kebutuhan = ['Website ecommerce baru', 'Desain ulang toko', 'Pindah platform', 'Halaman produk', 'Belum yakin'] as const;

export const pilihanBrief = { kategori: [...kategori.map((k) => k.label), 'Lainnya'], kebutuhan: [...kebutuhan] };
