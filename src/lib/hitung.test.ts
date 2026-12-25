import { test } from 'node:test';
import assert from 'node:assert/strict';
import { angka, hitung, rupiah } from './hitung.ts';

const tarif = { prosesPesanan: 1250, langgananWebsite: 445_000, transaksiWebsite: 2 };

test('biaya per bulan dihitung dari tarif', () => {
  const h = hitung({ penjualan: 50_000_000, pesanan: 250, potonganMarketplace: 10, gateway: 2 }, tarif);
  assert.deepEqual(h, { marketplace: 5_312_500, website: 2_445_000, selisih: 2_867_500 });
});
test('penjualan kecil: marketplace bisa lebih murah', () => {
  assert.ok(hitung({ penjualan: 3_000_000, pesanan: 20, potonganMarketplace: 5, gateway: 2 }, tarif).selisih < 0);
});
test('isian kosong atau aneh dianggap nol', () => {
  assert.deepEqual(hitung({ penjualan: NaN, pesanan: -3, potonganMarketplace: 8, gateway: 2 }, tarif), { marketplace: 0, website: 445_000, selisih: -445_000 });
});
test('format dan baca rupiah', () => {
  assert.equal(rupiah(1234567), 'Rp1.234.567');
  assert.equal(angka('Rp 50.000.000'), 50_000_000);
  assert.equal(angka(''), 0);
});
