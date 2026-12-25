/** Warna bidang yang juga dipakai di luar CSS (theme-color, artikel, karya). Nilainya sama dengan token di global.css. */
export const bidang = { makanan: '#ff6a3d', skincare: '#ffb3cb', fashion: '#ffc933', rumah: '#8fb5ff', lila: '#d9d3ff' } as const;
export type Bidang = keyof typeof bidang;
export const namaBidang = Object.keys(bidang) as [Bidang, ...Bidang[]];
