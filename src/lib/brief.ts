/**
 * Aturan formulir kontak, dipakai bersama oleh halaman dan Worker. Tanpa import, supaya Worker bisa
 * membundelnya dan `node --test` bisa menjalankannya langsung.
 */
export const LIMITS = { brand: 80, nama: 120, kontak: 254, tautan: 300, cerita: 2000 } as const;

export interface Brief {
  brand: string;
  kategori: string;
  kebutuhan: string[];
  tautan: string;
  cerita: string;
  nama: string;
  kontak: { jenis: 'email' | 'whatsapp'; nilai: string };
}
export type BriefField = 'brand' | 'nama' | 'kontak';

interface FormLike {
  get(name: string): unknown;
  getAll(name: string): unknown[];
}
interface Pilihan {
  kategori: readonly string[];
  kebutuhan: readonly string[];
}

const text = (v: unknown) => (typeof v === 'string' ? v : '');
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f]/g;

/** Satu baris teks biasa: tanpa karakter kontrol, spasi dirapikan, dipotong ke `max`. */
export const satuBaris = (v: string, max: number) => v.replace(CONTROL, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

const paragraf = (v: string, max: number) =>
  v.replace(/\r\n?/g, '\n').replace(CONTROL, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);

/** Nomor WhatsApp seperti orang menulisnya (0812-3456-7890, +62 812…, 62812…) menjadi 62812…; selain itu undefined. */
export function nomorWhatsApp(input: string): string | undefined {
  if (!/^\+?[\d\s().-]+$/.test(input.trim())) return undefined;
  const d = input.replace(/\D/g, '').replace(/^6208/, '628');
  // nomor luar negeri hanya kalau ditulis dengan +; dicek dulu karena +81, +84, dan +852 juga diawali angka 8
  if (input.trim().startsWith('+') && !d.startsWith('62')) return d.length >= 8 && d.length <= 15 ? d : undefined;
  if (/^08\d{7,11}$/.test(d)) return `62${d.slice(1)}`;
  if (/^628\d{7,11}$/.test(d)) return d;
  if (/^8\d{8,11}$/.test(d)) return `62${d}`;
  return undefined;
}

export const isEmail = (v: string) => v.length <= LIMITS.kontak && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z\d-]{2,}$/i.test(v);

/** Satu kolom untuk dua jenis balasan: email atau nomor WhatsApp. */
export function bacaKontak(input: string): Brief['kontak'] | undefined {
  const v = satuBaris(input, LIMITS.kontak + 1);
  if (isEmail(v)) return { jenis: 'email', nilai: v };
  const wa = nomorWhatsApp(v);
  return wa ? { jenis: 'whatsapp', nilai: wa } : undefined;
}

export function parseBrief(form: FormLike, pilihan: Pilihan): { ok: true; value: Brief } | { ok: false; fields: BriefField[] } {
  const brand = satuBaris(text(form.get('brand')), LIMITS.brand);
  const nama = satuBaris(text(form.get('nama')), LIMITS.nama);
  const kontak = bacaKontak(text(form.get('kontak')));
  const fields: BriefField[] = [];
  if (!brand) fields.push('brand');
  if (!nama) fields.push('nama');
  if (!kontak) fields.push('kontak');
  if (!kontak || fields.length) return { ok: false, fields };
  const dipilih = new Set(form.getAll('kebutuhan').map(text));
  const kategori = text(form.get('kategori'));
  return {
    ok: true,
    value: {
      brand,
      nama,
      kontak,
      kategori: pilihan.kategori.includes(kategori) ? kategori : '',
      kebutuhan: pilihan.kebutuhan.filter((k) => dipilih.has(k)),
      tautan: satuBaris(text(form.get('tautan')), LIMITS.tautan),
      cerita: paragraf(text(form.get('cerita')), LIMITS.cerita),
    },
  };
}

/** Email teks biasa yang kami terima untuk satu brief. */
export function emailBrief(b: Brief, waktu: Date): { subject: string; text: string } {
  const atau = (v: string) => v || '(tidak diisi)';
  return {
    subject: satuBaris(`Brief baru: ${b.brand}`, 200),
    text: [
      `Brand: ${b.brand}`,
      `Kategori: ${atau(b.kategori)}`,
      `Kebutuhan: ${atau(b.kebutuhan.join(', '))}`,
      `Tautan sekarang: ${atau(b.tautan)}`,
      '',
      `Nama: ${b.nama}`,
      b.kontak.jenis === 'email' ? `Email: ${b.kontak.nilai}` : `WhatsApp: https://wa.me/${b.kontak.nilai}`,
      '',
      'Cerita:',
      atau(b.cerita),
      '',
      `Dikirim ${waktu.toISOString().slice(0, 16).replace('T', ' ')} UTC lewat formulir kontak situs Indonesia`,
    ].join('\n'),
  };
}
