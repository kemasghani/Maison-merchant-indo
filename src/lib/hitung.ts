/** Hitungan kasar biaya jualan per bulan di marketplace dan di website sendiri. Iklan dan ongkir tidak ikut dihitung. */
export interface Isian {
  /** Penjualan sebulan, rupiah. */
  penjualan: number;
  pesanan: number;
  /** Potongan marketplace, persen. */
  potonganMarketplace: number;
  /** Biaya payment gateway, persen. */
  gateway: number;
}
export interface Tarif {
  prosesPesanan: number;
  langgananWebsite: number;
  transaksiWebsite: number;
}
export interface Hasil { marketplace: number; website: number; selisih: number }

const aman = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function hitung(i: Isian, t: Tarif): Hasil {
  const jual = aman(i.penjualan);
  const marketplace = Math.round((jual * aman(i.potonganMarketplace)) / 100 + aman(i.pesanan) * t.prosesPesanan);
  const website = Math.round(t.langgananWebsite + (jual * (t.transaksiWebsite + aman(i.gateway))) / 100);
  return { marketplace, website, selisih: marketplace - website };
}

export const rupiah = (n: number) => `Rp${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

/** Angka dari isian yang boleh memakai titik ribuan atau "Rp". */
export const angka = (v: string) => Number(v.replace(/\D/g, '')) || 0;

export const kesimpulan = (selisih: number) =>
  selisih > 0 ? `Di hitungan ini, website lebih hemat ${rupiah(selisih)} sebulan sebelum iklan.`
  : selisih < 0 ? `Di hitungan ini, marketplace masih lebih murah ${rupiah(-selisih)} sebulan.`
  : 'Di hitungan ini, biayanya sama.';
