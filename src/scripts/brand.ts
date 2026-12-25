/**
 * Nama brand yang diketik di hero ikut disebut di ajakan penutup halaman yang sama. Tidak disimpan ke mana pun.
 */
export function sebutBrand(v: string) {
  const nama = v.trim().replace(/\s+/g, ' ');
  for (const el of document.querySelectorAll<HTMLElement>('[data-sebut]')) {
    el.textContent = nama || el.dataset.sebut!;
  }
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-bawa-brand]')) {
    a.href = nama ? `/kontak/?brand=${encodeURIComponent(nama)}` : '/kontak/';
  }
}
