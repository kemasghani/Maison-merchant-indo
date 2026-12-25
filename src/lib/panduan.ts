import { getCollection } from 'astro:content';

/** Semua panduan sesuai urutan tampil. */
export const daftarPanduan = async () => (await getCollection('panduan')).sort((a, b) => a.data.urutan - b.data.urutan);
