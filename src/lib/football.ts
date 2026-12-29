import { z } from 'zod';
export const directorySearch = z.object({ q: z.string().optional(), league: z.string().optional(), club: z.string().optional(), position: z.string().optional(), rank: z.string().optional(), nationality: z.string().optional(), min: z.string().optional(), max: z.string().optional(), profile: z.string().optional(), active: z.boolean().optional(), sort: z.string().optional(), page: z.number().optional(), lang: z.string().optional() });
export type DirectoryFilters = z.infer<typeof directorySearch>;
export const ranks = ['X', 'S', 'A', 'B', 'C', 'D', 'E'];
export function pageNumber(page?: number) { return Math.max(1, Math.floor(page || 1)); }
export function valueLabel(value: number) { return value >= 1000000 ? `${(value / 1000000).toFixed(2)} Mn €` : `${Math.round(value / 1000)} Bin €`; }
export function rankOrder(rank: string) { const index = ranks.indexOf(rank); return index < 0 ? ranks.length : index; }
export function countryFlag(country: string) { return country.toUpperCase().replace(/./g, (letter) => String.fromCodePoint(letter.charCodeAt(0) + 127397)); }
export const pageSize = 12;
export function meta(title: string, description = 'Oyuncuları keşfet, kulüpleri takip et ve futbol topluluğunun tüm istatistiklerine ulaş.') { return { meta: [{ title: `${title} · Squad Sheet` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} · Squad Sheet` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
