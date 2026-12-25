/**
 * Satu-satunya kode server. Halaman statis disajikan langsung dari ./dist; Worker ini hanya jalan untuk /api/*.
 *
 * POST /api/kontak memeriksa formulir lalu mengirimkannya ke email kami lewat binding send_email. Penerimanya ada di
 * secret CONTACT_TO, jadi tidak ada alamat di repo. Tidak ada yang disimpan. Dengan JavaScript halaman meminta JSON;
 * tanpa JavaScript formulir dikirim biasa dan dijawab dengan redirect atau halaman galat singkat.
 */
import { emailBrief, parseBrief } from '../src/lib/brief.ts';
import { pilihanBrief } from '../src/data/pilihan.ts';
import { situs } from '../src/data/situs.ts';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MAIL: {
    send(message: { to: string; from: { email: string; name: string }; replyTo?: string; subject: string; text: string }): Promise<unknown>;
  };
  CONTACT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  CONTACT_TO?: string;
}

const MAX_BODY = 16 * 1024;
const MIN_FILL_MS = 2500;
const FROM = { email: 'form@fireecommerce.com', name: 'Formulir FireCommerce Indonesia' };

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (/^\/api\/kontak\/?$/.test(url.pathname)) return kontak(request, env, url);
    if (url.pathname.startsWith('/api/')) return new Response('Tidak ditemukan', { status: 404 });
    return env.ASSETS.fetch(request);
  },
};

async function kontak(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method !== 'POST') return new Response('Metode tidak didukung', { status: 405, headers: { Allow: 'POST' } });
  const json = (request.headers.get('Accept') ?? '').includes('application/json');
  const gagal = (status: number, error: string, fields?: string[]) =>
    json ? Response.json({ ok: false, error, fields }, { status, headers: { 'Cache-Control': 'no-store' } }) : halamanGagal(status, url.origin);
  const beres = () =>
    json ? Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } }) : Response.redirect(`${url.origin}/kontak/terkirim/`, 303);

  if (request.headers.get('Origin') !== url.origin) return gagal(403, 'origin');
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) return gagal(413, 'ukuran');

  const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' });
  if (!success) return gagal(429, 'terlalu-sering');

  let form: FormData;
  try {
    const body = await request.arrayBuffer();
    if (body.byteLength > MAX_BODY) return gagal(413, 'ukuran');
    form = await new Response(body, { headers: { 'Content-Type': request.headers.get('Content-Type') ?? '' } }).formData();
  } catch {
    return gagal(400, 'formulir');
  }

  // bot yang mengisi kolom tersembunyi dijawab seolah berhasil
  if (String(form.get('website') ?? '') !== '') return beres();
  // terlalu cepat untuk diketik orang: dijawab gagal, supaya orang yang memakai isi otomatis tahu dan bisa mengirim lagi
  const lama = Number(form.get('lama'));
  if (lama > 0 && lama < MIN_FILL_MS) return gagal(400, 'terlalu-cepat');

  const brief = parseBrief(form, pilihanBrief);
  if (!brief.ok) return gagal(422, 'isian', brief.fields);

  if (!env.CONTACT_TO) {
    console.error('kontak: secret CONTACT_TO belum diisi');
    return gagal(502, 'kirim');
  }
  const { subject, text } = emailBrief(brief.value, new Date());
  const { jenis, nilai } = brief.value.kontak;
  try {
    await env.MAIL.send({ to: env.CONTACT_TO, from: FROM, ...(jenis === 'email' ? { replyTo: nilai } : {}), subject, text });
  } catch (e) {
    console.error('kontak: gagal mengirim', (e as Error).message);
    return gagal(502, 'kirim');
  }
  return beres();
}

function halamanGagal(status: number, origin: string): Response {
  const sebab =
    status === 422 ? 'Cek lagi nama brand, nama kamu, dan email atau nomor WhatsApp, lalu kirim ulang.'
    : status === 429 ? 'Terlalu banyak kiriman dalam semenit. Tunggu sebentar, lalu kirim ulang.'
    : status === 413 ? 'Isiannya terlalu panjang. Pendekkan ceritanya, lalu kirim ulang.'
    : 'Ada gangguan di sisi kami, jadi coba kirim sekali lagi.';
  const html = `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Belum terkirim | FireCommerce</title><body style="font:17px/1.6 system-ui,sans-serif;max-width:34rem;margin:4rem auto;padding:0 1.25rem"><h1>Brief-nya belum terkirim</h1><p>${sebab} Bisa juga langsung tulis ke <a href="mailto:${situs.email}">${situs.email}</a>.</p><p><a href="${origin}/kontak/">Kembali ke formulir</a></p></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
