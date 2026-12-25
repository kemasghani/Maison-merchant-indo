import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bacaKontak, emailBrief, nomorWhatsApp, parseBrief } from './brief.ts';

const pilihan = { kategori: ['Fashion'], kebutuhan: ['Website baru', 'Halaman produk'] };
const form = (o: Record<string, string | string[]>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) for (const x of [v].flat()) f.append(k, x);
  return f;
};

test('nomor WhatsApp diterima dalam bentuk yang biasa ditulis orang', () => {
  for (const n of ['0812-3456-7890', '+62 812 3456 7890', '6281234567890', '81234567890']) assert.equal(nomorWhatsApp(n), '6281234567890', n);
  assert.equal(nomorWhatsApp('+60 12-345 6789'), '60123456789');
  assert.equal(nomorWhatsApp('+62 0812 3456 7890'), '6281234567890');
});
test('kode negara yang diawali 8 tidak dikira nomor Indonesia', () => {
  assert.equal(nomorWhatsApp('+81 90 1234 5678'), '819012345678');
  assert.equal(nomorWhatsApp('+84 912 345 678'), '84912345678');
  assert.equal(nomorWhatsApp('+852 9123 4567'), '85291234567');
});
test('yang bukan nomor ponsel ditolak', () => {
  for (const n of ['', '12345', '021-555-1234', 'telepon 0812', '08123']) assert.equal(nomorWhatsApp(n), undefined, n);
});
test('kolom kontak mengenali email dan WhatsApp', () => {
  assert.deepEqual(bacaKontak(' a@b.co.id '), { jenis: 'email', nilai: 'a@b.co.id' });
  assert.equal(bacaKontak('081234567890')?.jenis, 'whatsapp');
  assert.equal(bacaKontak('a@b'), undefined);
});
test('kolom wajib yang kosong dilaporkan satu per satu', () => {
  const r = parseBrief(form({ brand: ' ', nama: '', kontak: 'x' }), pilihan);
  assert.deepEqual(r, { ok: false, fields: ['brand', 'nama', 'kontak'] });
});
test('pilihan yang tidak ada di daftar dibuang', () => {
  const r = parseBrief(form({ brand: 'A', nama: 'B', kontak: 'a@b.id', kategori: '<b>', kebutuhan: ['Halaman produk', 'Lainnya?'] }), pilihan);
  assert.ok(r.ok);
  assert.equal(r.value.kategori, '');
  assert.deepEqual(r.value.kebutuhan, ['Halaman produk']);
});
test('subjek email tidak bisa disisipi baris baru', () => {
  const r = parseBrief(form({ brand: 'A\r\nBcc: x@y.z', nama: 'B', kontak: 'a@b.id' }), pilihan);
  assert.ok(r.ok);
  assert.doesNotMatch(emailBrief(r.value, new Date(0)).subject, /[\r\n]/);
});
