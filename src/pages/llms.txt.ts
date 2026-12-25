import { daftarPanduan } from '@/lib/panduan';
import type { APIRoute } from 'astro';
import { layanan, tanyaUmum } from '@/data/layanan';
import { absUrl, catatanKarya, situs } from '@/data/situs';
export const GET: APIRoute = async () => {
  const panduan = await daftarPanduan();
  return new Response(
    [
      `# ${situs.nama}`, '', `> ${situs.ringkas}`, '',
      '## Layanan', ...layanan.map((l) => `- [${l.nama}](${absUrl(`/layanan/${l.slug}/`)}): ${l.singkat}`), '',
      '## Panduan', ...panduan.map((p) => `- [${p.data.judul}](${absUrl(`/panduan/${p.id}/`)}): ${p.data.deskripsi}`), '',
      '## Tanya jawab', ...tanyaUmum.flatMap((x) => [`### ${x.t}`, x.j, '']),
      '## Tentang karya', catatanKarya, '', `Kontak: ${situs.email}`, '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
